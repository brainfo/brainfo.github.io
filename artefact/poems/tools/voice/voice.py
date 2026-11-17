#!/usr/bin/env python3
"""The reading voice of Poems in Ink: from the poems' text to voice/N/K.mp3 and voice/index.js.

    voice.py plan     lines.json + sounds.json + verse.json + overrides.json → plan.json: for every couplet the reading
                      of each character and the text sent to the speech model
    voice.py review   print every line with its reading, for proof-reading (corrections go into overrides.json)
    voice.py synth    record the couplets that have no good recording yet            (needs qwen-tts)
    voice.py check    transcribe and align the new recordings, accept or reject them (needs qwen-asr)
    voice.py pack     cut, place on the scene's clock, encode → ../../voice/         (needs ffmpeg)
    voice.py status   what is recorded, what failed, which readings could not be forced
    voice.py sounds   rebuild sounds.json (needs wordfreq; only when pypinyin changes)

build.sh runs them in order. README.md explains the why. Work files live in $VOICE_WORK
(default <repo>/.claude/scratch/voice/work); nothing there is needed by the page.
"""
import argparse, collections, hashlib, json, os, pathlib, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor

HERE = pathlib.Path(__file__).resolve().parent
POEMS = HERE.parent.parent
WORK = pathlib.Path(os.environ.get('VOICE_WORK') or POEMS.parent.parent / '.claude/scratch/voice/work')
CFG = {}
PACK_VERSION = 3
LEAD_IN = .10        # silence at the head of every clip (js/voice.js starts a late clip from here)
ONSET = .12          # a character's sound comes this long after it starts to appear (LEAD in js/voice.js)
GAP = .28            # the least silence between the two lines


def sha(*parts, n=10):
    return hashlib.sha1(json.dumps(parts, ensure_ascii=False).encode()).hexdigest()[:n]

def jload(p, default=None):
    p = pathlib.Path(p)
    return json.loads(p.read_text(encoding='utf-8')) if p.exists() else default

def jdump(p, obj, **kw):
    p = pathlib.Path(p); p.parent.mkdir(parents=True, exist_ok=True)
    tmp = p.with_suffix(p.suffix + '.tmp'); tmp.write_text(json.dumps(obj, ensure_ascii=False, **kw), encoding='utf-8'); tmp.replace(p)

def wanted(a):
    """the poem numbers named by --poems 12,290-300 (None = all)"""
    if not a.poems: return None
    out = set()
    for part in a.poems.split(','):
        lo, _, hi = part.partition('-'); out.update(range(int(lo), int(hi or lo) + 1))
    return out

def items(a):
    plan = jload(WORK / 'plan.json') or sys.exit('no plan.json: run "voice.py plan" first')
    w = wanted(a)
    return {k: v for k, v in plan.items() if w is None or v['n'] in w}

def base(r): return r.rstrip('012345')

def han(ch):
    """a character that is read aloud (anything else in a line, such as the wide space of a 3+3 line, is a pause)"""
    o = ord(ch)
    return 0x4E00 <= o <= 0x9FFF or 0x3400 <= o <= 0x4DBF or 0xF900 <= o <= 0xFAFF or 0x20000 <= o <= 0x3134F


# ---------------------------------------------------------------- readings

def reader():
    from pypinyin import pinyin, lazy_pinyin, Style
    from pypinyin.constants import PHRASES_DICT
    def all_of(ch): return pinyin(ch, style=Style.TONE3, heteronym=True, neutral_tone_with_five=True)[0]
    def primary(ch):
        r = [x for x in all_of(ch) if x[-1:] in '1234']
        return r[0] if r else ''
    def full(ch, r):
        """a reading with a real tone: verse is recited without neutral tones"""
        if r[-1:] in '1234': return r
        same = [x for x in all_of(ch) if base(x) == base(r) and x[-1:] in '1234']
        return same[0] if same else primary(ch)
    def draft(s, verse):
        r = lazy_pinyin(s, style=Style.TONE3, neutral_tone_with_five=True)
        if len(r) != len(s): r = [lazy_pinyin(ch, style=Style.TONE3, neutral_tone_with_five=True)[0] for ch in s]
        inword = [False] * len(s)                      # characters inside a word the dictionary knows keep its reading
        for n in (4, 3, 2):
            for i in range(len(s) - n + 1):
                if s[i:i + n] in PHRASES_DICT: inword[i:i + n] = [True] * n
        cite = {'一': 'yi1', '不': 'bu4'}              # their citation tones: the model applies the sandhi itself
        return [cite.get(ch) or (verse[ch] if (not inword[j] and ch in verse) else full(ch, r[j])) if han(ch) else '' for j, ch in enumerate(s)]
    return all_of, primary, draft

def simplify():
    import opencc
    cc = opencc.OpenCC('t2s')
    def f(line):
        s = cc.convert(line)
        return s if len(s) == len(line) else ''.join((cc.convert(ch) or ch)[:1] for ch in line)
    return f

def cmd_plan(a):
    all_of, primary, draft = reader(); simp = simplify()
    S = jload(HERE / 'sounds.json'); homo, dom = S['homo'], S['dom']
    verse = jload(HERE / 'verse.json'); over = jload(HERE / 'overrides.json', {})
    used, plan, unforced = set(), {}, []
    def spoken(ch, r):
        """the character the model is given for ch read as r: ch itself when r is what it would say anyway, else a
        common character that has only that sound"""
        d = dom.get(ch, primary(ch))
        try: ch.encode('gb2312'); known = True           # a character outside GB2312 is one a model may never have met
        except UnicodeEncodeError: known = False
        if not r or (d == r and known): return ch, True
        h = homo.get(r) or (not known and S['rare'].get(r))
        return (h[0], True) if h else (ch, False)
    for p in jload(WORK / 'lines.json') or sys.exit('no lines.json: run lines.mjs first'):
        for k, c in enumerate(p['c'], 1):
            key = f"{p['n']}.{k}"; py, say, subs = [], '', []
            for li, line in enumerate(c['l']):
                s = simp(line); r = draft(s, verse); ov = over.get(f'{key}.{li + 1}')
                if ov:
                    used.add(f'{key}.{li + 1}')
                    for who, val in ov.items():
                        ch, _, pos = who.partition('@')
                        hit = [j for j in range(len(s)) if (ch in (s[j], line[j])) and (not pos or j == int(pos) - 1)]
                        if not hit: sys.exit(f'overrides.json {key}.{li + 1}: no {who} in {line}')
                        for j in hit: r[j] = val
                out = []
                for j, ch in enumerate(s):
                    if not han(ch): out.append('，'); continue
                    g, forced = spoken(ch, r[j]); out.append(g)
                    if g != ch: subs.append([li, j, line[j], g, r[j]])
                    if not forced: unforced.append([f'{key}.{li + 1}', line, line[j], r[j]])
                py.append(r); say += ''.join(out) + c['p'][li]
            given = over.get(key, {}).get('say')            # the text to send, written out by hand
            if given:
                used.add(key)
                if sum(map(han, given)) != sum(bool(r) for line in py for r in line): sys.exit(f'overrides.json {key}: "say" must have one character per syllable')
                say = given
            plan[key] = dict(n=p['n'], k=k, l=c['l'], cps=c['cps'], dur=c['dur'], py=py, say=say, subs=subs,
                             h=sha(say, CFG['model'], CFG['speaker'], CFG['instruct']))
    stale = sorted(set(over) - used - {'_'})
    if stale: sys.exit('overrides.json names lines that do not exist: ' + ', '.join(stale[:10]))
    blank = [k for k, v in plan.items() if any(han(ch) and not r for line, rs in zip(v['l'], v['py']) for ch, r in zip(line, rs))]
    if blank: sys.exit('no reading for a character in ' + ', '.join(blank[:20]) + ': give it one in overrides.json')
    jdump(WORK / 'plan.json', plan); jdump(WORK / 'unforced.json', unforced, indent=0)
    n = sum(bool(r) for v in plan.values() for x in v['py'] for r in x)
    print(f'plan: {len(plan)} couplets, {n} characters, {sum(len(v["subs"]) for v in plan.values())} stand-in characters, '
          f'{len(unforced)} readings that cannot be forced (unforced.json), {len(used)} lines with overrides')

def cmd_review(a):
    dom = jload(HERE / 'sounds.json')['dom']; simp = simplify(); en = {}
    for p in jload(WORK / 'lines.json'):
        for k, c in enumerate(p['c'], 1): en[f"{p['n']}.{k}"] = c['en']
    for key, it in items(a).items():
        for li, line in enumerate(it['l']):
            s = simp(line)
            py = ' '.join(r + ('*' if s[j] in dom else '') for j, r in enumerate(it['py'][li]))
            print(f'{key}.{li + 1}\t{line}\t{py}\t{(en[key] + ["", ""])[li]}')


# ---------------------------------------------------------------- recordings

def take(key, it, t, ext):
    """the files of try t of a couplet: .wav the recording, .txt the text that was said, .json the check's verdict"""
    return WORK / 'take' / f"{key}.{it['h']}.{t}.{ext}"

HARD = ('alignment lost', 'noise before', 's per character', 'held too long')
def doubt(chk):
    """how far a rejected recording is from good: None = unusable (broken, or more than two syllables off), else smaller is better"""
    if any(h in w for w in chk['why'] for h in HARD) or len(chk['miss']) + chk['extra'] > 2: return None
    return (len(chk['miss']) + chk['extra']) * 10 + sum(not w.startswith('heard') for w in chk['why'])

def tries(key, it):
    """the state of a couplet's recordings: ('ok', t) try t was accepted | ('check', t) a recording waits to be checked |
    ('need', t) try t is to be recorded | ('doubt', t) no try passed and t is the nearest miss (one or two syllables
    heard differently): it is used, and listed in report.json for a human ear | ('failed', last t) nothing usable"""
    seen = []
    for t in range(CFG['tries']):
        chk = jload(take(key, it, t, 'json'))
        if chk is None: return ('check' if take(key, it, t, 'wav').exists() else 'need'), t
        if chk['ok']: return 'ok', t
        seen.append(doubt(chk))
    best = [t for t, d in enumerate(seen) if d is not None]
    if not best: return 'failed', CFG['tries'] - 1
    t = min(best, key=lambda t: (seen[t], t))
    return ('ok' if seen[t] < 10 else 'doubt'), t           # under 10: every syllable right, only the pacing is off

def usable(key, it):
    st, t = tries(key, it)
    return t if st in ('ok', 'doubt') else None

def text_for(key, it, t, homo):
    """tries 0 and 1 say the planned text; later tries also replace the characters the check heard wrong"""
    say = it['say']
    if t < 2: return say
    chk = jload(take(key, it, t - 1, 'json')) or {}
    flat = [r for line in it['py'] for r in line if r]; chars = [i for i, ch in enumerate(say) if han(ch)]
    out = list(say)
    for j in chk.get('miss', []):
        h = homo.get(flat[j])
        if h and j < len(chars): out[chars[j]] = h[1 % len(h)] if out[chars[j]] == h[0] else h[0]
    return ''.join(out)

def cmd_synth(a):
    homo = jload(HERE / 'sounds.json')['homo']; todo = []
    for key, it in items(a).items():
        st, t = tries(key, it)
        if st == 'need': todo.append((key, it, t, text_for(key, it, t, homo)))
    print(f'synth: {len(todo)} couplets to record', flush=True)
    if not todo: return
    import torch, soundfile as sf
    from qwen_tts import Qwen3TTSModel
    model = Qwen3TTSModel.from_pretrained(CFG['model'], device_map='cuda:0', dtype=torch.bfloat16)
    todo.sort(key=lambda x: len(x[3])); B = CFG['batch']; (WORK / 'take').mkdir(parents=True, exist_ok=True)
    for i in range(0, len(todo), B):
        part = todo[i:i + B]; n = len(part)
        torch.manual_seed(int(sha(part[0][0], part[0][1]['h'], part[0][2], n=8), 16))
        wavs, sr = model.generate_custom_voice(text=[x[3] for x in part], language=['Chinese'] * n, speaker=[CFG['speaker']] * n,
                                               instruct=[CFG['instruct']] * n, max_new_tokens=CFG.get('max_new_tokens', 300))
        for (key, it, t, text), w in zip(part, wavs):
            take(key, it, t, 'txt').write_text(text, encoding='utf-8'); sf.write(str(take(key, it, t, 'wav')), w, sr)
        if (i // B) % 10 == 0: print(f'  {i + n}/{len(todo)}', flush=True)

FUZZ = [(r'^zh', 'z'), (r'^ch', 'c'), (r'^sh', 's'), (r'^n', 'l'), (r'ing$', 'in'), (r'eng$', 'en')]
def fuzzy(s):
    """sounds a transcriber mixes up freely are not counted as differences"""
    for a, b in FUZZ: s = re.sub(a, b, s)
    return s

def compare(want, heard):
    """edit-distance alignment of the syllables wanted with the characters heard (each a set of the sounds that character
    can have: a transcript cannot tell which reading of 還 it heard) → (positions of want not heard, number of extras)"""
    n, m = len(want), len(heard); D = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n + 1): D[i][0] = i
    for j in range(m + 1): D[0][j] = j
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            D[i][j] = min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (want[i - 1] not in heard[j - 1]))
    miss, extra, i, j = [], 0, n, m
    while i or j:
        if i and j and D[i][j] == D[i - 1][j - 1] + (want[i - 1] not in heard[j - 1]):
            if want[i - 1] not in heard[j - 1]: miss.append(i - 1)
            i, j = i - 1, j - 1
        elif i and D[i][j] == D[i - 1][j] + 1: miss.append(i - 1); i -= 1
        else: extra += 1; j -= 1
    return sorted(miss), extra

def cmd_check(a):
    """Two hearings. The first is blind: the transcriber does not know the text. Verse is full of words it has never met,
    so it often writes a likelier word for a correct sound (蔡河 → 太和). A recording rejected only for that (the right
    number of syllables, one or two of them different) is heard again with the text as a hint: measured on this corpus,
    the hinted transcriber still reports 4 in 5 syllables that really differ, and stops mishearing the ones that do not.
    It is deaf to anything extra, though (it wrote the text and left out a burst of laughter between the lines), so a
    recording with a syllable too many or too few is never given the second hearing."""
    todo, again = [], []
    for key, it in items(a).items():
        st, t = tries(key, it)
        if st == 'check': todo.append((key, it, t))
        for k in range(CFG['tries']):
            chk = jload(take(key, it, k, 'json'))
            if chk and not chk['ok'] and 'hinted' not in chk and chk.get('mishearing'): again.append((key, it, k))
    print(f'check: {len(todo)} recordings, {len(again)} earlier verdicts to hear again with the text', flush=True)
    if not todo and not again: return
    import torch, soundfile as sf
    from qwen_asr import Qwen3ASRModel, Qwen3ForcedAligner
    all_of = reader()[0]
    asr = Qwen3ASRModel.from_pretrained(CFG['asr'], dtype=torch.bfloat16, device_map='cuda:0', max_inference_batch_size=32, max_new_tokens=128)
    fa = Qwen3ForcedAligner.from_pretrained(CFG['aligner'], dtype=torch.bfloat16, device_map='cuda:0')
    hans = lambda s: [ch for ch in s if han(ch)]
    wanted_of = lambda it: [fuzzy(base(r)) for line in it['py'] for r in line if r]
    sounds = lambda text: [{fuzzy(base(r)) for r in all_of(ch)} for ch in hans(text)]
    def hear_again(part):
        """part = [(key, it, t)] of recordings rejected only for what was heard"""
        files = [str(take(k, it, t, 'wav')) for k, it, t in part]; said = [take(k, it, t, 'txt').read_text(encoding='utf-8') for k, it, t in part]
        cleared = 0
        for (key, it, t), h in zip(part, asr.transcribe(audio=files, context=said, language=['Chinese'] * len(part))):
            chk = jload(take(key, it, t, 'json')); miss, extra = compare(wanted_of(it), sounds(h.text))
            chk.update(hinted=h.text, miss=miss, extra=extra)
            if not miss and not extra: chk.update(ok=True, why=[]); cleared += 1
            else: chk['why'] = [f'heard {h.text}']
            jdump(take(key, it, t, 'json'), chk)
        return cleared
    for i in range(0, len(again), 32):
        n = hear_again(again[i:i + 32]); print(f'  heard again {min(i + 32, len(again))}/{len(again)}, cleared {n} of this batch', flush=True)
    bad = 0
    for i in range(0, len(todo), 32):
        part = todo[i:i + 32]; files = [str(take(k, it, t, 'wav')) for k, it, t in part]
        said = [take(k, it, t, 'txt').read_text(encoding='utf-8') for k, it, t in part]
        heard = asr.transcribe(audio=files, language=['Chinese'] * len(part)); second = []
        spans = fa.align(audio=files, text=said, language=['Chinese'] * len(part))
        for (key, it, t), text, wav, h, al in zip(part, said, files, heard, spans):
            want = wanted_of(it); miss, extra = compare(want, sounds(h.text))
            sp = [[round(float(x.start_time), 3), round(float(x.end_time), 3)] for x in al]
            dur = sf.info(wav).duration; why = []; n1 = sum(map(bool, it['py'][0]))
            if miss or extra: why.append(f'heard {h.text}')
            if len(sp) != len(want) or [x.text for x in al] != hans(text): why.append('alignment lost characters')
            else:
                per = (sp[-1][1] - sp[0][0]) / len(sp)
                if not .16 <= per <= .8: why.append(f'{per:.2f} s per character')
                if max(e - s for s, e in sp) > 1.8: why.append('a character held too long')
                if dur - sp[-1][1] > 1.2 or sp[0][0] > 1.2: why.append('noise before or after')
                if len(it['l']) > 1 and sp[n1][0] - sp[n1 - 1][1] < .1: why.append('no pause between the lines')
                slot = beats(it)[1] - .8                  # what the scene gives line 1 before line 2 is due
                if len(it['l']) > 1 and sp[n1 - 1][1] - sp[0][0] > slot + .6: why.append('line 1 too slow for its scene')
            only = len(why) == 1 and why[0].startswith('heard') and extra == 0 and len(miss) <= 2 and len(hans(h.text)) == len(want)
            jdump(take(key, it, t, 'json'), dict(ok=not why, why=why, asr=h.text, miss=miss, extra=extra, mishearing=only, spans=sp, dur=round(dur, 3)))
            if only: second.append((key, it, t))
            bad += bool(why)
        bad -= hear_again(second) if second else 0
        print(f'  {i + len(part)}/{len(todo)}  rejected so far {bad}', flush=True)


# ---------------------------------------------------------------- clips

def beats(it):
    """the scene's uniform beats, as beatTimes() in js/stage.js and buildIns() in js/player.js compute them"""
    n1 = len(it['l'][0]); st = it['cps'] * (.7 if n1 > 9 else 1)
    return .5, .5 + n1 * st + .3

def pack_one(key, it, t, out):
    import numpy as np, soundfile as sf
    chk = jload(take(key, it, t, 'json'))
    x, sr = sf.read(str(take(key, it, t, 'wav')), dtype='float32')
    if x.ndim > 1: x = x.mean(axis=1)
    hop = int(sr * .01); win = 2 * hop
    env = np.array([np.sqrt(np.mean(x[i:i + win] ** 2) + 1e-12) for i in range(0, max(1, len(x) - win), hop)])
    loud = np.percentile(env, 95); thr = loud * 10 ** (-32 / 20)
    def first_above(a, b):
        idx = np.nonzero(env[a:b] > thr)[0]; return a + int(idx[0]) if len(idx) else None
    def last_above(a, b):
        idx = np.nonzero(env[a:b] > thr)[0]; return a + int(idx[-1]) if len(idx) else None
    F = lambda sec: int(round(sec / .01)); sp = chk['spans']; n1 = sum(map(bool, it['py'][0])); two = len(it['l']) > 1
    cut = len(env)
    if two:                                            # the quietest moment between the two lines
        a, b = F(sp[n1 - 1][1]) - 8, F(sp[n1][0]) + 6; a = max(1, min(a, len(env) - 8)); b = max(a + 7, min(b, len(env) - 1))
        sm = np.convolve(env[a:b], np.ones(6) / 6, mode='valid'); cut = a + int(np.argmin(sm)) + 3
    def segment(a, b, spans):
        on = first_above(a, b); off = last_above(a, b)
        if on is None: on, off = a, b - 1
        s0 = max(a, on - 3); s1 = min(b, off + 9)
        y = x[s0 * hop:s1 * hop + win].copy(); f = int(sr * .012)
        if len(y) > 2 * f: ramp = .5 - .5 * np.cos(np.linspace(0, np.pi, f)); y[:f] *= ramp; y[-f:] *= ramp[::-1]
        ts = [max(0., s - s0 * .01) for s, _ in spans]; ts[0] = (on - s0) * .01          # when each character starts in y
        for j in range(1, len(ts)): ts[j] = max(ts[j], ts[j - 1] + .04)
        return y, ts
    y1, c1 = segment(0, cut, sp[:n1]); l1, l2 = beats(it)
    t0 = l1 + ONSET - LEAD_IN - c1[0]                    # scene time at which the clip starts
    parts = [np.zeros(int(sr * LEAD_IN), dtype='float32'), y1]; times = [[t0 + LEAD_IN + c for c in c1]]; e2 = None; late = 0.
    if two:
        y2, c2 = segment(cut, len(env), sp[n1:]); end1 = t0 + LEAD_IN + len(y1) / sr
        on2 = max(l2 + ONSET, end1 + GAP + c2[0]); late = on2 - (l2 + ONSET)
        start2 = on2 - c2[0]; parts += [np.zeros(max(0, int(round((start2 - end1) * sr))), dtype='float32'), y2]
        e2 = start2 - t0; times.append([start2 + c for c in c2])
    y = np.concatenate(parts + [np.zeros(int(sr * .06), dtype='float32')])
    y *= min(10 ** (-21 / 20) / loud, .89 / (np.abs(y).max() + 1e-9))
    d = len(y) / sr
    dst = out / str(it['n']) / f"{it['k']}.mp3"; dst.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(suffix='.wav', dir=WORK) as tmp:
        sf.write(tmp.name, y, sr, subtype='PCM_16')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp.name, '-ac', '1', '-ar', '24000', '-codec:a', 'libmp3lame',
                        '-q:a', str(CFG.get('mp3_q', 6)), '-map_metadata', '-1', str(dst)], check=True)
    cs = lambda v: int(round(v * 100))
    for li, line in enumerate(times):                      # a pause mark in the line appears with the character after it
        every = []; k = 0
        for r in it['py'][li]:
            every.append(line[min(k, len(line) - 1)]); k += bool(r)
        times[li] = every
    return dict(e=[sha(it['h'], t, PACK_VERSION, n=4), cs(t0), cs(d), None if e2 is None else cs(e2)] + [[cs(v) for v in line] for line in times],
                late=round(late, 2), end=round(t0 + d, 2), bytes=dst.stat().st_size)

def cmd_pack(a):
    out = pathlib.Path(a.out) if a.out else POEMS / 'voice'; out.mkdir(parents=True, exist_ok=True)
    state = jload(WORK / f'packed-{out.name}.json', {})
    its = items(a); jobs = []; missing = []
    for key, it in its.items():
        t = usable(key, it)
        if t is None: missing.append(key); continue
        sig = sha(it['h'], t, PACK_VERSION, CFG.get('mp3_q', 6), it['cps'])
        if state.get(key, {}).get('sig') != sig or not (out / str(it['n']) / f"{it['k']}.mp3").exists(): jobs.append((key, it, t, sig))
    print(f'pack: {len(jobs)} clips to make, {len(missing)} couplets without a good recording', flush=True)
    def run(j):
        key, it, t, sig = j; r = pack_one(key, it, t, out); r['sig'] = sig; return key, r
    with ThreadPoolExecutor(8) as ex:
        for key, r in ex.map(run, jobs): state[key] = r
    jdump(WORK / f'packed-{out.name}.json', state)
    # the index holds every couplet that has a clip on disk, whatever --poems said
    plan = jload(WORK / 'plan.json'); poems = collections.defaultdict(dict)
    for key, it in plan.items():
        if key in state and usable(key, it) is not None and (out / str(it['n']) / f"{it['k']}.mp3").exists(): poems[it['n']][it['k']] = state[key]['e']
    for d in out.iterdir():                                 # clips of couplets that no longer exist
        if d.is_dir() and d.name.isdigit():
            for f in d.glob('*.mp3'):
                if int(f.stem) not in poems.get(int(d.name), {}): f.unlink()
            if not any(d.iterdir()): d.rmdir()
    body = ',\n'.join(f'{n}:' + json.dumps([poems[n].get(k) for k in range(1, max(poems[n]) + 1)], ensure_ascii=False, separators=(',', ':'))
                      for n in sorted(poems))
    (out / 'index.js').write_text("// Written by tools/voice (voice.py pack): where each couplet's clip sits in its scene and when each character is spoken.\n"
                                  "// p[poem][couplet-1] = [id, t0, d, e2, [line-1 times], [line-2 times]] in hundredths of a second; see js/voice.js.\n"
                                  'Voice.def({p:{\n' + body + '\n}});\n', encoding='utf-8')
    done = [state[k] for k, it in plan.items() if it['n'] in poems and it['k'] in poems[it['n']]]
    if done:
        size = sum(r['bytes'] for r in done); late = sorted(r['late'] for r in done)
        over = [k for k, it in plan.items() if k in state and it['n'] in poems and state[k]['end'] > it['dur'] - .5]
        print(f'index.js: {len(poems)} poems, {len(done)} clips, {size / 1e6:.1f} MB; line 2 later than its beat: '
              f'median {late[len(late) // 2]:.2f} s, worst {late[-1]:.2f} s, {sum(v > .6 for v in late)} over 0.6 s; '
              f'{len(over)} clips run past their scene {over[:8]}')

def cmd_status(a):
    c = collections.Counter(); failed = []; doubts = []; hinted = 0
    for key, it in items(a).items():
        st, t = tries(key, it); c[st] += 1; c[f'{st} at try {t}'] += 1
        if st == 'failed':
            failed.append([key, '，'.join(it['l']), [jload(take(key, it, k, 'json'))['why'] for k in range(CFG['tries'])]])
        elif st == 'doubt':
            chk = jload(take(key, it, t, 'json')); doubts.append([key, '，'.join(it['l']), take(key, it, t, 'txt').read_text(encoding='utf-8'), chk['why']])
        elif st == 'ok': hinted += 'hinted' in jload(take(key, it, t, 'json'))
    print(dict(c), f'; {hinted} accepted on the second hearing')
    for f in failed: print('FAILED', *f)
    for d in doubts: print('DOUBT', *d)
    jdump(WORK / 'report.json', dict(counts=dict(c), failed=failed, doubt=doubts, unforced=jload(WORK / 'unforced.json', [])), indent=0)

def cmd_sounds(a):
    """sounds.json: homo = for each syllable, common characters that have only that sound (best first);
    rare = for syllables without one, a less common such character (used only for a character outside GB2312);
    dom = for each character with more than one reading in real use, the reading a modern speaker gives it by default
    ('' when neither clearly leads: such a character is always replaced)"""
    from wordfreq import get_frequency_dict
    from pypinyin import lazy_pinyin, Style
    from pypinyin.constants import PHRASES_DICT
    all_of, primary, _ = reader()
    freq = get_frequency_dict('zh', 'large'); cf = collections.Counter(); use = collections.defaultdict(collections.Counter)
    for w, f in freq.items():
        for ch in w:
            if han(ch): cf[ch] += f
        if len(w) > 1 and w in PHRASES_DICT:
            for ch, r in zip(w, lazy_pinyin(w, style=Style.TONE3, neutral_tone_with_five=True)):
                if r[-1:] in '1234': use[ch][r] += f
    for w in PHRASES_DICT:                                  # readings that occur in any dictionary word count as "in use"
        if len(w) > 1:
            for ch, r in zip(w, lazy_pinyin(w, style=Style.TONE3, neutral_tone_with_five=True)):
                if r[-1:] in '1234': use[ch][r] += 1e-9
    def level(ch):
        try: b = ch.encode('gb2312')
        except UnicodeEncodeError: return 0
        return 1 if 0xB0 <= b[0] <= 0xD7 else 2
    dom = {}
    for ch, u in use.items():
        if len(u) < 2 and (not u or next(iter(u)) == primary(ch)): continue
        (top, f), tot = u.most_common(1)[0], sum(u.values())
        dom[ch] = top if f / tot >= .8 else ''
    dom.update({'一': 'yi1', '不': 'bu4', '与': 'yu3'})       # 一 不: their other tones are sandhi, which the model applies itself
    dom.update({ch: '' for ch in '了着的地得'})               # everyday speech gives these a neutral tone; verse does not
    rank = {ch: i for i, (ch, _) in enumerate(cf.most_common())}
    avoid = set('的了着子一不个么们吗呢吧啊呀哦嗯儿这那哪谁啥您俺咱'); by = collections.defaultdict(list); wide = collections.defaultdict(list)
    for ch, f in cf.items():
        lv = level(ch)
        if not lv or ch in avoid or ch in dom: continue
        r = primary(ch)
        if not r or (use[ch] and set(use[ch]) != {r}): continue
        score = (f * (1 if len(all_of(ch)) == 1 else .5) * (1 if lv == 1 else .1), ch)
        wide[r].append(score)
        if rank[ch] < 3500: by[r].append(score)                # only characters any model knows well
    homo = {k: ''.join(c for _, c in sorted(v, reverse=True)[:4]) for k, v in by.items()}
    rare = {k: sorted(v, reverse=True)[0][1] for k, v in wide.items() if k not in homo}
    homo['na3'] = '哪'                                        # 那 read nǎ ("how could…") is that character
    homo['fou3'] = '否'                                       # and 不 closing a question is 否
    jdump(HERE / 'sounds.json', dict(homo=dict(sorted(homo.items())), rare=dict(sorted(rare.items())), dom=dict(sorted(dom.items()))), indent=0)
    print(f'sounds.json: {len(homo)} syllables with a stand-in, {len(dom)} characters with more than one reading in use, '
          f'{sum(1 for v in dom.values() if not v)} of them without a default')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('cmd', choices=['plan', 'review', 'synth', 'check', 'pack', 'status', 'sounds'])
    ap.add_argument('--poems', help='e.g. 12,290-300 (default: all)')
    ap.add_argument('--config', default=str(HERE / 'voice.json'), help='voice settings (default: voice.json)')
    ap.add_argument('--out', help='where pack writes (default: ../../voice)')
    a = ap.parse_args(); CFG.update(jload(a.config))
    globals()['cmd_' + a.cmd](a)

if __name__ == '__main__':
    main()
