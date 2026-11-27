#!/usr/bin/env python3
"""The reading voice of Poems in Ink: from the poems' text to voice/N/K.mp3 and voice/index.js.

    voice.py plan     lines.json + sounds.json + verse.json + overrides.json → plan.json: for every couplet the reading
                      of each character and the text sent to the speech model
    voice.py review   print every line with its reading, for proof-reading (corrections go into overrides.json)
    voice.py synth    record the couplets that have no good recording yet, each said twice      (needs qwen-tts)
    voice.py check    keep the first reading, transcribe and align it, accept or reject it; then reject the
                      recordings whose voice is unlike all the others                           (needs qwen-asr)
    voice.py pack     cut at the pause, lay the lines out on the voice's clock (a line in metre on its beat),
                      encode → ../../voice/                                                      (needs ffmpeg)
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
PACK_VERSION = 5     # raise when pack lays clips out differently: every clip is then made again
METRE_VERSION = 1    # the same for a line recited in metre: only the couplets that have one are made again
RECORDING = 'twice'  # how a couplet is recorded (cmd_synth); part of every recording's identity
LEAD_IN = .10        # silence at the head of every clip (js/voice.js starts a late clip from here)
ONSET = .12          # a character's sound comes this long after it starts to appear (LEAD in js/voice.js)
L1 = .5              # the scene begins to write line 1 at this time (beatTimes() in js/stage.js)
PAUSE = (.45, .85)   # the silence between the two lines: the speaker's own, kept within these bounds
CLOSE = .20          # silence that closes every clip, so that nothing which ends playback a little early touches the voice
BEAT = [.40, .48]    # the bounds of the beat of a couplet recited in metre, when voice.json gives none (seconds)
QUICK = .5           # how long each character before the break of such a line lasts, in beats, when voice.json does not say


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

def metre(py):
    """where the break falls in a line recited in metre (after this many characters), None for a line said as the speaker
    says it; py = the line's readings, '' for anything in it that is not read. voice.json says which lines: "metre":
    {"7": 4} = a line of seven characters, four and three."""
    return CFG.get('metre', {}).get(str(len(py))) if all(py) else None

def reference(py):
    """The recording that every take of a couplet starts from, when voice.json names references: (file, the text spoken
    in it) of the one whose line is nearest in length to the couplet's first line. None: the model's preset speaker."""
    R = CFG.get('reference')
    if not R: return None
    n = len(py[0]); return R[min(R, key=lambda k: (abs(int(k) - n), -int(k)))]

def voice_of(py):
    """what, beyond its text, makes a couplet's recording what it is: a change here means recording again"""
    r = reference(py)
    who = [hashlib.sha1((HERE / r[0]).read_bytes()).hexdigest()[:10], r[1]] if r else [CFG['speaker'], CFG['instruct']]
    return [CFG['model'], *who, RECORDING] + ([CFG['generate']] if CFG.get('generate') else [])

def han(ch):
    """a character that is read aloud (anything else in a line, such as the wide space of a 3+3 line, is a pause)"""
    o = ord(ch)
    return 0x4E00 <= o <= 0x9FFF or 0x3400 <= o <= 0x4DBF or 0xF900 <= o <= 0xFAFF or 0x20000 <= o <= 0x3134F

def level(ch):
    """how well a model can be expected to know a character: 1 = one of the 3,755 common characters (GB2312 level 1),
    2 = one of the 3,008 of level 2, 0 = outside GB2312"""
    try: b = ch.encode('gb2312')
    except UnicodeEncodeError: return 0
    return 1 if 0xB0 <= b[0] <= 0xD7 else 2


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
                at = metre(r)
                if at: out.insert(at, '，')                # so that the speaker breaks the line there
                py.append(r); say += ''.join(out) + c['p'][li]
            given = over.get(key, {}).get('say')            # the text to send, written out by hand
            if given:
                used.add(key)
                if sum(map(han, given)) != sum(bool(r) for line in py for r in line): sys.exit(f'overrides.json {key}: "say" must have one character per syllable')
                say = given
            made = over.get(key, {}).get('take')            # a recording made by hand: the file is used, the model is not asked
            if made:
                used.add(key)
                if not (HERE / made).exists(): sys.exit(f'overrides.json {key}: there is no {made}')
            plan[key] = dict(n=p['n'], k=k, l=c['l'], cps=c['cps'], dur=c['dur'], py=py, say=say, subs=subs,
                             h=sha(say, 'take', hashlib.sha1((HERE / made).read_bytes()).hexdigest()[:10]) if made else sha(say, *voice_of(py)),
                             **({'take': made} if made else {}))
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


# ---------------------------------------------------------------- sound

def envelope(x, sr):
    """how loud the recording is, every 10 ms"""
    import numpy as np
    hop = int(sr * .01); win = 2 * hop
    return np.array([np.sqrt(np.mean(x[i:i + win] ** 2) + 1e-12) for i in range(0, max(1, len(x) - win), hop)])

def lines_of(env, thr, sp, n1, two):
    """where the lines of a recording are → [(a, b, spans, on, off)]: the line lies in frames a..b, its sound runs from
    frame on to frame off. Two lines are parted at the quietest moment between them."""
    import numpy as np
    F = lambda sec: int(round(sec / .01)); cut = len(env)
    if two:
        a, b = F(sp[n1 - 1][1]) - 8, F(sp[n1][0]) + 6; a = max(1, min(a, len(env) - 8)); b = max(a + 7, min(b, len(env) - 1))
        cut = a + int(np.argmin(np.convolve(env[a:b], np.ones(6) / 6, mode='valid'))) + 3
    out = []
    for a, b, s in [(0, cut, sp[:n1])] + ([(cut, len(env), sp[n1:])] if two else []):
        idx = np.nonzero(env[a:b] > thr)[0]
        out.append((a, b, s) + ((a + int(idx[0]), a + int(idx[-1])) if len(idx) else (a, b - 1)))
    return out

def caesura(env, thr, on, off, spans, at):
    """The break of a line recited in metre, whose sound runs from frame on to frame off: the longest silence (40 ms or
    more) that falls between character `at` and the next → (its first frame, the frame after its last). None when there
    is none there, or when the two groups it leaves are not plausibly `at` characters and the rest (the aligner's times
    can be a character off around a pause; the lengths of the groups cannot)."""
    F = lambda sec: int(round(sec / .01)); runs = []; st = None
    for f in range(on, off + 2):
        quiet = f <= off and env[f] < thr
        if quiet and st is None: st = f
        if not quiet and st is not None: runs.append((st, f)); st = None
    # (the aligner now and then gives the character after the break no length at all: it is taken to last 120 ms at least)
    near = [r for r in runs if r[1] - r[0] >= 4 and r[1] > F(spans[at - 1][0]) + 8 and r[0] < max(F(spans[at][1]) - 8, F(spans[at][0]) + 4)]
    if not near: return None
    c = max(near, key=lambda r: r[1] - r[0]); each = ((c[0] - on) / at) / ((off + 1 - c[1]) / (len(spans) - at))
    return c if .65 <= each <= 1.7 else None

def wsola(y, sr, f, win=.028, tol=.010):
    """y made f times as long at the same pitch: frames of it are overlap-added at a new spacing, each one taken, within
    tol of where it belongs, at the place that best continues the frame before it (WSOLA). Compared on these recordings
    with ffmpeg's atempo and rubberband, between x0.6 and x1.45 this stays closest to the recording's own spectrum."""
    import numpy as np
    N = int(sr * win) // 2 * 2; H = N // 2; K = int(sr * tol); w = np.hanning(N + 1)[:N].astype('float32'); ones = np.ones(N, 'float32')
    x = np.concatenate([np.zeros(N + K, 'float32'), y.astype('float32'), np.zeros(int(N / f) + 3 * N + 2 * K, 'float32')])
    n = int(round(len(y) * f)); out = np.zeros(n + 3 * N, 'float32'); k = 0; prev = None
    while k * H < n + N:
        ideal = int(round(k * H / f)) + H + K
        if prev is None: p = ideal
        elif abs(prev + H - ideal) <= K: p = prev + H       # the frame before simply goes on
        else:
            ref = x[prev + H:prev + H + N]; lo = ideal - K; cand = x[lo:lo + 2 * K + N]
            p = lo + int(np.argmax(np.correlate(cand, ref, mode='valid') / np.sqrt(np.convolve(cand ** 2, ones, mode='valid') + 1e-9)))
        out[k * H:k * H + N] += x[p:p + N] * w; prev = p; k += 1
    return out[H:H + n]


# ---------------------------------------------------------------- recordings

def take(key, it, t, ext):
    """the files of try t of a couplet: .raw.wav what the model said (the couplet twice), .wav the first reading cut
    from it, .txt the couplet's text as sent, .json the check's verdict, .npy its voice (cmd_check)"""
    return WORK / 'take' / f"{key}.{it['h']}.{t}.{ext}"

HARD = ('alignment lost', 'no silence after', 'noise before', 's per character', 'held too long')
def doubt(chk):
    """how far a rejected recording is from good: None = unusable (broken, or more than two syllables off), else smaller is better"""
    if any(h in w for w in chk['why'] for h in HARD) or len(chk['miss']) + chk['extra'] > 2: return None
    return ((len(chk['miss']) + chk['extra']) * 10 + 5 * len(chk.get('unsure', []))    # a guessed character is worse than a stand-in misheard
            + sum(not w.startswith('heard') for w in chk['why']) + min(.9, 1 - chk.get('like', 1)))   # of equals, the voice most like the rest

def tries(key, it):
    """the state of a couplet's recordings: ('ok', t) try t was accepted | ('check', t) a recording waits to be checked |
    ('need', t) try t is to be recorded | ('doubt', t) no try passed and t is the nearest miss (one or two syllables
    heard differently): it is used, and listed in report.json for a human ear | ('failed', last t) nothing usable"""
    seen = []; n = 1 if it.get('take') else CFG['tries']     # a recording made by hand is the one try there is
    for t in range(n):
        chk = jload(take(key, it, t, 'json'))
        if chk is None: return ('check' if take(key, it, t, 'raw.wav').exists() else 'need'), t
        if chk['ok']: return 'ok', t
        seen.append(doubt(chk))
    best = [t for t, d in enumerate(seen) if d is not None]
    if not best: return 'failed', n - 1
    t = min(best, key=lambda t: (seen[t], t))
    return ('ok' if seen[t] < 10 else 'doubt'), t           # under 10: every syllable right, only the pacing is off

def usable(key, it):
    st, t = tries(key, it)
    return t if st in ('ok', 'doubt') else None

def text_for(key, it, t, S):
    """Try 0 says the planned text. A later try keeps the last try's text and gives the model, for each character the
    check heard wrong, a common character with the wanted sound that was not tried at that place before (S = the
    stand-ins: sounds.json, then "standin" in voice.json). After try 0 that is done only where the check could not
    vouch for the character sent (cmd_check); any other first failure is said again as it was."""
    say = it['say']
    if t == 0: return say
    chk = jload(take(key, it, t - 1, 'json')) or {}
    texts = [p.read_text(encoding='utf-8') for p in (take(key, it, k, 'txt') for k in range(t)) if p.exists()]
    flat = [r for line in it['py'] for r in line if r]
    out = list(texts[-1] if texts else say); chars = [i for i, ch in enumerate(out) if han(ch)]
    for j in (chk.get('miss', []) if t >= 2 else chk.get('unsure', [])):
        if j >= len(chars) or j >= len(flat): continue
        tried = {[ch for ch in x if han(ch)][j] for x in texts if sum(map(han, x)) == len(chars)}
        new = [c for c in S['homo'].get(flat[j], '') + S['rare'].get(flat[j], '') + CFG.get('standin', {}).get(flat[j], '') if c not in tried]
        if new: out[chars[j]] = new[0]
    return ''.join(out)

def cmd_synth(a):
    """Said once, the model's file ends within 50 ms of its last loud moment, in one recording in five before the sound
    has died away. So every couplet is said twice in one go and only the first reading is kept (cmd_check cuts it):
    that one is followed by its own silence.

    One voice. A speech model draws every utterance afresh: left to its preset speaker, two takes of the same couplet
    come out up to half an octave apart, brighter or darker, and a few in what is no longer the same voice, whatever
    the sampling settings (measured; sampling less only breaks takes). With "reference" in voice.json every take
    instead continues one fixed recording (the model is the voice-clone one): its pitch, pace and timbre carry over.

    A recording made by hand. The model reads characters, not pinyin, and a few syllables no character it knows
    carries (ruán, ě, qūn, jiōng, cuán): whatever it is given, it says another tone or another syllable. For such a
    couplet overrides.json names a file, {"150.1": {"say": ..., "take": "takes/150.1.flac"}}: one reading of the
    couplet, made elsewhere (by a model that takes pinyin and imitates the same reference, or by this model saying a
    word in which the sound comes out right, with the extra syllable cut off). It is laid down here as the couplet's
    only try, twice with silence between, which is the form the check expects; "say" stays the text the check aligns
    and compares. The check then judges it as it does any recording, its voice included."""
    S = jload(HERE / 'sounds.json'); todo = []
    for key, it in items(a).items():
        st, t = tries(key, it)
        if st == 'need': todo.append((key, it, t, text_for(key, it, t, S)))
    made = [x for x in todo if x[1].get('take')]; todo = [x for x in todo if not x[1].get('take')]
    if made:
        import numpy as np, soundfile as sf
        (WORK / 'take').mkdir(parents=True, exist_ok=True)
        for key, it, t, text in made:
            y, sr = sf.read(str(HERE / it['take']), dtype='float32'); gap = np.zeros(int(sr * .6), 'float32')
            take(key, it, t, 'txt').write_text(text, encoding='utf-8'); sf.write(str(take(key, it, t, 'raw.wav')), np.concatenate([y, gap, y, gap]), sr)
        print(f'synth: {len(made)} couplets have a recording made by hand', flush=True)
    print(f'synth: {len(todo)} couplets to record', flush=True)
    if not todo: return
    import torch, soundfile as sf
    from qwen_tts import Qwen3TTSModel
    model = Qwen3TTSModel.from_pretrained(CFG['model'], device_map='cuda:0', dtype=torch.bfloat16)
    gen = dict(max_new_tokens=CFG.get('max_new_tokens', 520), **CFG.get('generate', {}))
    start = {f: model.create_voice_clone_prompt(ref_audio=str(HERE / f), ref_text=said)[0] for f, said in CFG.get('reference', {}).values()}
    todo.sort(key=lambda x: len(x[3])); B = CFG['batch']; (WORK / 'take').mkdir(parents=True, exist_ok=True)
    for i in range(0, len(todo), B):
        part = todo[i:i + B]; n = len(part)
        torch.manual_seed(int(sha(part[0][0], part[0][1]['h'], part[0][2], n=8), 16))
        # (when a try has run the two readings together, the next parts them more firmly: a full stop, then a dash as well)
        twice = [(x[3] if x[2] == 0 else x[3][:-1] + ('。' if x[2] == 1 else '。——')) + x[3] for x in part]
        if start: wavs, sr = model.generate_voice_clone(text=twice, language=['Chinese'] * n, voice_clone_prompt=[start[reference(x[1]['py'])[0]] for x in part], **gen)
        else: wavs, sr = model.generate_custom_voice(text=twice, language=['Chinese'] * n, speaker=[CFG['speaker']] * n, instruct=[CFG['instruct']] * n, **gen)
        for (key, it, t, text), w in zip(part, wavs):
            take(key, it, t, 'txt').write_text(text, encoding='utf-8'); sf.write(str(take(key, it, t, 'raw.wav')), w, sr)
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

def unvouched(it, text, first, all_of):
    """The second hearing is given the text, and a transcriber copies from it a character it hardly knows. So of the
    syllables the first hearing (first) wrote differently it cannot vouch for those where the model was given (text) a
    character outside the 3,755 common ones, whose sound the model may have guessed, or where the first hearing wrote
    another reading of the very character sent: the model chose between its readings. → their positions"""
    want = [fuzzy(base(r)) for line in it['py'] for r in line if r]
    sent = [ch for ch in text if han(ch)]; got = [ch for ch in first if han(ch)]
    if not len(sent) == len(got) == len(want): return []
    snd = lambda ch: {fuzzy(base(r)) for r in all_of(ch)}
    return [j for j, w in enumerate(want) if w not in snd(got[j]) and (level(sent[j]) != 1 or snd(got[j]) & (snd(sent[j]) - {w}))]

def voice_listener():
    """→ a function from recordings (files) to their voices: unit vectors that lie close together when one speaker is
    heard (the x-vectors of a speaker-verification model)"""
    import torch, torchaudio, soundfile as sf
    from transformers import AutoFeatureExtractor, WavLMForXVector
    name = CFG['voice']['model']; fe = AutoFeatureExtractor.from_pretrained(name); sv = WavLMForXVector.from_pretrained(name).eval().to('cuda:0')
    def hear(files):
        ys = []
        for f in files:
            x, sr = sf.read(f, dtype='float32'); ys.append(torchaudio.functional.resample(torch.from_numpy(x if x.ndim == 1 else x.mean(axis=1)), sr, 16000).numpy())
        with torch.no_grad(): e = sv(**fe(ys, sampling_rate=16000, return_tensors='pt', padding=True).to('cuda:0')).embeddings
        return torch.nn.functional.normalize(e, dim=-1).cpu().numpy()
    return hear

def one_voice(its):
    """The voice of every recording in use is compared with the average voice of them all (of the whole plan, not only
    of its), and with the average of the other couplets of its own poem (a poem of four couplets or more). One that is
    too unlike either ("unlike", "apart" in voice.json) is rejected, so that it is recorded again. Every verdict gets
    its likeness to the whole. → how many of its were rejected"""
    import numpy as np
    lim = CFG.get('voice', {}).get('unlike'); apart = CFG.get('voice', {}).get('apart', 0)
    if not lim: return 0
    used = []; poem = collections.defaultdict(list)
    for key, it in jload(WORK / 'plan.json').items():
        st, t = tries(key, it)
        if st in ('ok', 'doubt') and take(key, it, t, 'npy').exists(): used.append((key, it, t, np.load(take(key, it, t, 'npy')))); poem[it['n']].append(used[-1][3])
    if len(used) < 20: return 0                               # too few to say what the voice is
    unit = lambda v: v / np.linalg.norm(v); mean = unit(np.mean([e for *_, e in used], axis=0)); out = 0
    for key, it, t, e in used:
        like = round(float(e @ mean), 3); chk = jload(take(key, it, t, 'json')); why = None; mates = poem[it['n']]
        if like < lim: why = f'the voice is unlike the rest ({like:.2f})'
        elif len(mates) >= 4:
            own = float(e @ unit(np.sum(mates, axis=0) - e))
            if own < apart: why = f'the voice is unlike the rest of its poem ({own:.2f})'
        off = bool(why) and chk['ok'] and key in its
        if off: chk.update(ok=False, why=[why]); out += 1
        if off or chk.get('like') != like: chk['like'] = like; jdump(take(key, it, t, 'json'), chk)
    return out

def cmd_check(a):
    """Two hearings. The first is blind: the transcriber does not know the text. Verse is full of words it has never met,
    so it often writes a likelier word for a correct sound (蔡河 → 太和). A recording rejected only for that (the right
    number of syllables, one or two of them different) is heard again with the text as a hint: measured on this corpus,
    the hinted transcriber still reports 4 in 5 syllables that really differ, and stops mishearing the ones that do not.
    It is deaf to anything extra, though (it wrote the text and left out a burst of laughter between the lines), so a
    recording with a syllable too many or too few is never given the second hearing. And it cannot vouch for a
    character it may only have copied from the hint (unvouched): such a recording is sent back, and the next try gives
    the model a common character with the wanted sound instead (text_for)."""
    todo, again = [], []; all_of = reader()[0]; back = 0
    for key, it in items(a).items():                           # verdicts given before the second hearing was held to that
        st, t = tries(key, it); chk = jload(take(key, it, t, 'json')) or {}
        if st != 'ok' or not chk.get('ok') or 'hinted' not in chk: continue
        unsure = unvouched(it, take(key, it, t, 'txt').read_text(encoding='utf-8'), chk['asr'], all_of)
        if unsure: chk.update(ok=False, why=[f'heard {chk["asr"]}'], miss=unsure, unsure=unsure); jdump(take(key, it, t, 'json'), chk); back += 1
    if back: print(f'check: {back} recordings accepted on the second hearing are sent back: it could not vouch for a character in them', flush=True)
    for key, it in items(a).items():
        st, t = tries(key, it)
        if st == 'check': todo.append((key, it, t))
        for k in range(CFG['tries']):
            chk = jload(take(key, it, k, 'json'))
            if chk and not chk['ok'] and 'hinted' not in chk and chk.get('mishearing'): again.append((key, it, k))
    print(f'check: {len(todo)} recordings, {len(again)} earlier verdicts to hear again with the text', flush=True)
    if not todo and not again:
        n = one_voice(items(a))
        if n: print(f'  {n} recordings rejected for a voice unlike the rest', flush=True)
        return
    import numpy as np, torch, soundfile as sf
    from qwen_asr import Qwen3ASRModel, Qwen3ForcedAligner
    asr =Qwen3ASRModel.from_pretrained(CFG['asr'], dtype=torch.bfloat16, device_map='cuda:0', max_inference_batch_size=32, max_new_tokens=128)
    fa = Qwen3ForcedAligner.from_pretrained(CFG['aligner'], dtype=torch.bfloat16, device_map='cuda:0')
    hans = lambda s: [ch for ch in s if han(ch)]
    wanted_of = lambda it: [fuzzy(base(r)) for line in it['py'] for r in line if r]
    sounds = lambda text: [{fuzzy(base(r)) for r in all_of(ch)} for ch in hans(text)]
    def hear_again(part):
        """part = [(key, it, t)] of recordings rejected only for what was heard"""
        files = [str(take(k, it, t, 'wav')) for k, it, t in part]; said = [take(k, it, t, 'txt').read_text(encoding='utf-8') for k, it, t in part]
        cleared = 0
        for (key, it, t), text, h in zip(part, said, asr.transcribe(audio=files, context=said, language=['Chinese'] * len(part))):
            chk = jload(take(key, it, t, 'json')); miss, extra = compare(wanted_of(it), sounds(h.text))
            unsure = unvouched(it, text, chk['asr'], all_of)
            chk.update(hinted=h.text, miss=sorted(set(miss) | set(unsure)), extra=extra, **({'unsure': unsure} if unsure else {}))
            if not chk['miss'] and not extra: chk.update(ok=True, why=[]); cleared += 1
            else: chk['why'] = [f'heard {h.text if miss or extra else chk["asr"]}']
            jdump(take(key, it, t, 'json'), chk)
        return cleared
    def first_reading(part):
        """A recording holds the couplet twice (cmd_synth). Keep the first reading: cut once the sound has died away and
        stayed away for 80 ms, before the second reading begins. → the recordings that could be cut"""
        import numpy as np
        raws = [str(take(k, it, t, 'raw.wav')) for k, it, t in part]; said = [take(k, it, t, 'txt').read_text(encoding='utf-8') for k, it, t in part]
        kept = []
        for (key, it, t), raw, text, al in zip(part, raws, said, fa.align(audio=raws, text=[x + x for x in said], language=['Chinese'] * len(part))):
            n = len(hans(text)); sp = [(float(x.start_time), float(x.end_time)) for x in al]; x, sr = sf.read(raw, dtype='float32'); why = None
            if x.ndim > 1: x = x.mean(axis=1)
            if len(sp) != 2 * n: why = 'alignment lost characters'
            else:
                hop = int(sr * .01); env = np.array([np.sqrt(np.mean(x[i:i + 2 * hop] ** 2) + 1e-12) for i in range(0, max(1, len(x) - 2 * hop), hop)])
                quiet = env < np.percentile(env, 95) * 10 ** (-45 / 20); cut = None; run = 0
                for f in range(max(0, int(sp[n - 1][1] / .01) - 6), min(int(sp[n][0] / .01) + 4, len(env))):
                    run = run + 1 if quiet[f] else 0
                    if run >= 8: cut = f + 1; break
                if cut is None: why = 'no silence after the couplet'
                else:
                    y = x[:cut * hop].copy(); k = int(sr * .03); y[-k:] *= np.linspace(1, 0, k); sf.write(str(take(key, it, t, 'wav')), y, sr)
            if why: jdump(take(key, it, t, 'json'), dict(ok=False, why=[why], asr='', miss=[], extra=0, mishearing=False, spans=[], dur=round(len(x) / sr, 3)))
            else: kept.append((key, it, t))
        return kept
    for i in range(0, len(again), 32):
        n = hear_again(again[i:i + 32]); print(f'  heard again {min(i + 32, len(again))}/{len(again)}, cleared {n} of this batch', flush=True)
    bad = 0; voices = voice_listener() if CFG.get('voice') else None
    for i in range(0, len(todo), 32):
        part = first_reading(todo[i:i + 32]); bad += len(todo[i:i + 32]) - len(part)
        if not part: continue
        files = [str(take(k, it, t, 'wav')) for k, it, t in part]
        said = [take(k, it, t, 'txt').read_text(encoding='utf-8') for k, it, t in part]
        if voices:
            for (k, it, t), e in zip(part, voices(files)): np.save(take(k, it, t, 'npy'), e)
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
                if any(map(metre, it['py'])):               # a line recited in metre needs its break: pack lays the two groups out around it
                    x = sf.read(wav, dtype='float32')[0]; env = envelope(x, sf.info(wav).samplerate); thr = np.percentile(env, 95) * 10 ** (-32 / 20)
                    for li, (_, _, s, on, off) in enumerate(lines_of(env, thr, sp, n1, len(it['l']) > 1)):
                        at = metre(it['py'][li])
                        if at and not caesura(env, thr, on, off, s, at): why.append(f'no break after character {at} of line {li + 1}')
            only = len(why) == 1 and why[0].startswith('heard') and extra == 0 and len(miss) <= 2 and len(hans(h.text)) == len(want)
            jdump(take(key, it, t, 'json'), dict(ok=not why, why=why, asr=h.text, miss=miss, extra=extra, mishearing=only, spans=sp, dur=round(dur, 3)))
            if only: second.append((key, it, t))
            bad += bool(why)
        bad -= hear_again(second) if second else 0
        print(f'  {min(i + 32, len(todo))}/{len(todo)}  rejected so far {bad}', flush=True)
    n = one_voice(items(a))
    if n: print(f'  {n} recordings rejected for a voice unlike the rest', flush=True)


# ---------------------------------------------------------------- clips

def laid(it):
    """what, beyond the recording, decides a couplet's clip: the metre of its lines that are recited in metre, and the
    slowing of those that are not (nothing for a couplet as spoken at its own pace)"""
    m = [metre(py) for py in it['py']]
    return ([m, CFG.get('beat', BEAT), METRE_VERSION, CFG.get('quick', QUICK)] if any(m) else []) + ([CFG['slow']] if CFG.get('slow', 1) != 1 and not all(m) else [])

def pack_one(key, it, t, out):
    import numpy as np, soundfile as sf
    chk = jload(take(key, it, t, 'json'))
    x, sr = sf.read(str(take(key, it, t, 'wav')), dtype='float32')
    if x.ndim > 1: x = x.mean(axis=1)
    hop = int(sr * .01); win = 2 * hop; env = envelope(x, sr)
    loud = np.percentile(env, 95); thr = loud * 10 ** (-32 / 20)
    sp = chk['spans']; n1 = sum(map(bool, it['py'][0])); two = len(it['l']) > 1
    lines = lines_of(env, thr, sp, n1, two)
    def piece(f0, f1, lo, hi, length=None):
        """the sound from frame f0 to frame f1, with a little before it and its dying away after it (never outside
        lo..hi); with length, made to last that many seconds from its first sound to its last → the samples, where
        the first sound is in them"""
        s0 = max(lo, f0 - 3); s1 = min(hi, f1 + 18)
        y = x[s0 * hop:min(len(x), s1 * hop + win)].copy(); fi, fo = int(sr * .008), int(sr * .05)
        if len(y) > fi + fo: y[:fi] *= np.linspace(0, 1, fi); y[-fo:] *= .5 + .5 * np.cos(np.linspace(0, np.pi, fo))
        f = 1 if length is None else length / ((f1 + 1 - f0) * .01)
        return (y if f == 1 else wsola(y, sr, f)), (f0 - s0) * .01 * f
    def spoken(a, b, s, on, off):
        """a line as the speaker said it, at "slow" times its length when voice.json says so (the reference voice reads
        faster than its recitation should go) → its samples, when each character starts in them, when its last sound
        ends in them"""
        f = CFG.get('slow', 1); y, pre = piece(on, off, a, b, None if f == 1 else (off + 1 - on) * .01 * f)
        ts = [max(0., pre + (v - on * .01) * f) for v, _ in s]; ts[0] = pre
        for j in range(1, len(ts)): ts[j] = max(ts[j], ts[j - 1] + .04)
        return y, ts, pre + (off + 1 - on) * .01 * f
    def on_the_beat(a, b, s, on, off, br, at, beat):
        """A line recited in metre → as spoken(). Its first `at` characters are made to last q of a beat each (QUICK),
        from their first sound to their last; then a rest of one beat; then the others, a beat each. Each group is one
        piece of the recording, cut in the silence of the break and changed in length as a whole, so what the speaker
        did inside a group stays. The characters' times are the metre's own."""
        k = len(s) - at; mid = (br[0] + br[1]) // 2; g = at * CFG.get('quick', QUICK)        # the first group, in beats
        y1, p1 = piece(on, br[0] - 1, a, mid, g * beat)
        y2, p2 = piece(br[1], off, mid, b, k * beat)
        i = int(round((p1 + (g + 1) * beat - p2) * sr))
        y = np.zeros(max(len(y1), i + len(y2)), 'float32'); y[:len(y1)] += y1; y[i:i + len(y2)] += y2
        return y, [p1 + j * g / at * beat for j in range(at)] + [p1 + (g + 1 + j) * beat for j in range(k)], p1 + (g + 1 + k) * beat
    # The couplet's beat, when it has a line in metre: the one at which the strict pattern (half a beat for each of the
    # first characters) changes the speaker's pace least. Lengthening is heard sooner than shortening, so the group that
    # is lengthened counts double. QUICK does not move the beat: it only gives the first group more or less of it.
    brk = [caesura(env, thr, on, off, s, metre(py)) if metre(py) else None for (_, _, s, on, off), py in zip(lines, it['py'])]
    beat = None
    if any(brk):
        v = [np.log((c[0] - on) * .01 / (metre(py) / 2)) + 2 * np.log((off + 1 - c[1]) * .01 / (len(s) - metre(py)))
             for (_, _, s, on, off), py, c in zip(lines, it['py'], brk) if c]
        lo, hi = CFG.get('beat', BEAT); beat = min(hi, max(lo, float(np.exp(sum(v) / (3 * len(v))))))
    made = [on_the_beat(*ln, c, metre(py), beat) if c else spoken(*ln) for ln, py, c in zip(lines, it['py'], brk)]
    # The clip is laid out on the voice's own clock, in seconds from the start of the scene: line 1's first sound at
    # L1 + ONSET, then the pause (the speaker's own; one beat after a line in metre), then line 2. js/voice.js runs the
    # scene's clock to these times.
    y1, c1, e1 = made[0]
    t0 = L1 + ONSET - LEAD_IN - c1[0]                    # when the clip starts
    parts = [np.zeros(int(sr * LEAD_IN), dtype='float32'), y1]; times = [[t0 + LEAD_IN + c for c in c1]]; e2 = None; pause = 0.
    if two:
        y2, c2, _ = made[1]
        pause = beat if brk[0] else min(PAUSE[1], max(PAUSE[0], (lines[1][3] - lines[0][4]) * .01))
        gap = max(0., pause - (len(y1) / sr - e1) - c2[0]); start2 = t0 + LEAD_IN + len(y1) / sr + gap
        parts += [np.zeros(int(round(gap * sr)), dtype='float32'), y2]; e2 = start2 - t0; times.append([start2 + c for c in c2])
    y = np.concatenate(parts + [np.zeros(int(sr * CLOSE), dtype='float32')])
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
    return dict(e=[sha(it['h'], t, PACK_VERSION, *laid(it), n=4), cs(t0), cs(d), None if e2 is None else cs(e2)] + [[cs(v) for v in line] for line in times],
                pause=round(pause, 2), end=round(t0 + d, 2), bytes=dst.stat().st_size, beat=beat and round(beat, 3),
                unmetred=sum(1 for py, c in zip(it['py'], brk) if metre(py) and not c))

def cmd_pack(a):
    out = pathlib.Path(a.out) if a.out else POEMS / 'voice'; out.mkdir(parents=True, exist_ok=True)
    memo = WORK / f'packed-{sha(str(out.resolve()), n=8)}.json'; state = jload(memo, {})      # what was packed into this folder
    its = items(a); jobs = []; missing = []
    for key, it in its.items():
        t = usable(key, it)
        if t is None: missing.append(key); continue
        sig = sha(it['h'], t, PACK_VERSION, CFG.get('mp3_q', 6), it['cps'], *laid(it))
        if state.get(key, {}).get('sig') != sig or not (out / str(it['n']) / f"{it['k']}.mp3").exists(): jobs.append((key, it, t, sig))
    print(f'pack: {len(jobs)} clips to make, {len(missing)} couplets without a good recording', flush=True)
    def run(j):
        key, it, t, sig = j; r = pack_one(key, it, t, out); r['sig'] = sig; return key, r
    with ThreadPoolExecutor(8) as ex:
        for key, r in ex.map(run, jobs): state[key] = r
    jdump(memo, state)
    # the index holds every couplet that has a clip on disk, whatever --poems said
    plan = jload(WORK / 'plan.json'); poems = collections.defaultdict(dict)
    for key, it in plan.items():
        if key in state and usable(key, it) is not None and (out / str(it['n']) / f"{it['k']}.mp3").exists(): poems[it['n']][it['k']] = state[key]['e']
    known = {(it['n'], it['k']) for it in plan.values()}
    for d in out.iterdir():                                 # clips of couplets that no longer exist (one that only waits to be
        if d.is_dir() and d.name.isdigit():                 # recorded again keeps its file, and has no place in the index)
            for f in d.glob('*.mp3'):
                if (int(d.name), int(f.stem)) not in known: f.unlink()
            if not any(d.iterdir()): d.rmdir()
    body = ',\n'.join(f'{n}:' + json.dumps([poems[n].get(k) for k in range(1, max(poems[n]) + 1)], ensure_ascii=False, separators=(',', ':'))
                      for n in sorted(poems))
    (out / 'index.js').write_text("// Written by tools/voice (voice.py pack): each couplet's clip on the voice's clock, hundredths of a second from the scene's start.\n"
                                  "// p[poem][couplet-1] = [id, t0, d, e2, [line-1 times], [line-2 times]]: the clip starts at t0 and lasts d, line 2 starts e2 into it,\n"
                                  "// and each character is spoken at its time. js/voice.js runs the scene's clock to these.\n"
                                  'Voice.def({p:{\n' + body + '\n}});\n', encoding='utf-8')
    done = [state[k] for k, it in plan.items() if it['n'] in poems and it['k'] in poems[it['n']]]
    if done:
        size = sum(r['bytes'] for r in done); end = sorted(r['end'] for r in done); pause = sorted(r['pause'] for r in done if r['pause'])
        print(f'index.js: {len(poems)} poems, {len(done)} clips, {size / 1e6:.1f} MB; the voice ends {end[len(end) // 2]:.1f} s into its scene '
              f'(median; shortest {end[0]:.1f}, longest {end[-1]:.1f}); pause between the lines: median {pause[len(pause) // 2]:.2f} s')
        beats = sorted(r['beat'] for r in done if r.get('beat')); loose = [k for k, it in plan.items() if state.get(k, {}).get('unmetred')]
        if beats: print(f'in metre: {len(beats)} couplets, beat {beats[0]:.2f}-{beats[-1]:.2f} s (median {beats[len(beats) // 2]:.2f}); '
                        f'{len(loose)} couplets have a line left as spoken, for want of a break: {" ".join(loose[:40])}')

def cmd_status(a):
    c = collections.Counter(); failed = []; doubts = []; unlike = []; hinted = 0
    for key, it in items(a).items():
        st, t = tries(key, it); c[st] += 1; c[f'{st} at try {t}'] += 1
        if st == 'failed':
            failed.append([key, '，'.join(it['l']), [jload(take(key, it, k, 'json'))['why'] for k in range(CFG['tries'])]])
        elif st == 'doubt':
            chk = jload(take(key, it, t, 'json')); doubts.append([key, '，'.join(it['l']), take(key, it, t, 'txt').read_text(encoding='utf-8'), chk['why']])
        elif st == 'ok': hinted += 'hinted' in jload(take(key, it, t, 'json'))
        if st in ('ok', 'doubt'):
            chk = jload(take(key, it, t, 'json'))
            if any('voice' in w for w in chk['why']): unlike.append([key, '，'.join(it['l']), chk.get('like')])
    print(dict(c), f'; {hinted} accepted on the second hearing')
    for f in failed: print('FAILED', *f)
    for d in doubts: print('DOUBT', *d)
    if unlike: print(f'{len(unlike)} couplets are used although no try gave a voice like the rest:', ' '.join(f'{k} ({v})' for k, _, v in unlike[:40]))
    jdump(WORK / 'report.json', dict(counts=dict(c), failed=failed, doubt=doubts, unlike=unlike, unforced=jload(WORK / 'unforced.json', [])), indent=0)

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
