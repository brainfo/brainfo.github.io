# The reading voice

Makes `../../voice/`: one MP3 per couplet (`voice/N/K.mp3`: line 1, the speaker's pause, line 2) and
`voice/index.js`, which tells `js/voice.js` when each clip starts and when each character is spoken. The page only
plays these files; nothing here runs in the browser. While the voice reads, it leads the scene's clock (see Timing).

```bash
tools/voice/build.sh                     # everything that is missing or out of date
tools/voice/build.sh --poems 12,290-300  # only these poems
```

It is incremental. A couplet is recorded again only when its text, its reading (`overrides.json`) or the voice
(`voice.json`) changed; `pack` then re-cuts only those clips and rewrites `index.js`. After adding poems, run it again.

## What it needs

- `node`, `ffmpeg` (with libmp3lame), an NVIDIA GPU.
- Two Python environments, because the speech model and the checker pin different `transformers` versions.
  `build.sh` looks for them in `$VOICE_ENV` (default `<repo>/.claude/scratch/voice`):

  ```bash
  cd <repo>/.claude/scratch/voice
  uv venv --python 3.12 .venv     && uv pip install --python .venv/bin/python     torch torchaudio --index-url https://download.pytorch.org/whl/cu130
  uv pip install --python .venv/bin/python     qwen-tts pypinyin opencc-python-reimplemented soundfile numpy
  uv venv --python 3.12 .venv-asr && uv pip install --python .venv-asr/bin/python torch torchaudio --index-url https://download.pytorch.org/whl/cu130
  uv pip install --python .venv-asr/bin/python qwen-asr pypinyin opencc-python-reimplemented soundfile numpy
  ```
- Work files (recordings as the model made them `*.raw.wav`, the first readings cut from them `*.wav`, verdicts,
  `plan.json`, `report.json`) go to `$VOICE_WORK` (default `$VOICE_ENV/work`). They are a cache: deleting them only
  means recording again.

## The steps (`voice.py <step>`)

| step | what it does |
|---|---|
| `lines.mjs` | reads the poem data the way `prepare()` in `js/player.js` does → every couplet's lines, punctuation, `cps`, `dur` |
| `plan` | the reading of every character, and the text sent to the model (a line recited in metre carries its break) |
| `synth` | records the couplets that have no accepted recording (Qwen3-TTS, a fixed preset voice, 24 couplets at a time), each one said twice |
| `check` | cuts the first reading out of each recording, transcribes it and aligns it to the text; accepts or rejects it |
| `pack` | cuts at the pause between the lines, lays the two lines out (a line in metre on its beat), evens out loudness, encodes, writes `index.js` |
| `status` | counts, failures, and the readings that could not be forced → `report.json` |
| `review` | prints every line with its reading and its English, for proof-reading |
| `sounds` | rebuilds `sounds.json` (needs `wordfreq`; only when pypinyin is upgraded) |

A rejected recording is made again, up to `tries` times: tries 0 and 1 with the planned text, later tries with the
characters the transcript got wrong replaced by stand-ins (below). `build.sh` runs synth → check four times.

Why twice: said once, the model's file ends within 50 ms of its last loud moment, in one recording in five before the
sound has died away. Said twice in one go, the first reading is followed by its own silence; `check` keeps it up to the
first 80 ms of silence and drops the rest. A recording whose first reading runs into the second without that silence
is rejected.

## Readings

The model is given characters, not pinyin, so a polyphonic character is made unambiguous before it is sent:

1. `plan` drafts each line's reading with pypinyin on the simplified text. A character inside a word pypinyin knows
   keeps that word's reading; a lone character takes its usual reading in verse from `verse.json` (長 cháng, 還 huán,
   了 liǎo …). 一 and 不 keep their citation tones (the model applies the sandhi).
2. `overrides.json` corrects the draft: `{"290.3.1": {"爲": "wei2"}}` = poem 290, couplet 3, line 1. A key `"重@5"`
   means the fifth character only. Readings are pinyin with a tone digit, ü written `v`.
   The standard is modern Mandarin as dictionaries give it for the sense in context; no rhyme-driven old readings.
3. A character is sent as itself when the wanted reading is the one a modern speaker gives it by default
   (`sounds.json` → `dom`). Otherwise it is replaced by a common character that has only that sound
   (`sounds.json` → `homo`): 還 read huán is sent as 环, 朝 read zhāo as 招. Characters with no clear default
   (爲, 長, 重, 行 …) are always replaced, and so is any character outside GB2312, which a model may never have met
   (for those `sounds.json` → `rare` supplies a less common stand-in when `homo` has none). The listener hears the
   same syllable; only the model sees the stand-in.
4. Where no stand-in exists (更 gèng, 樂 lè, 了 liǎo …) the character is sent as it is; these are listed in
   `report.json` under `unforced`.
5. When the model still will not say a couplet right, give the text to send outright (simplified, one character per
   syllable, with the punctuation): `{"443.7": {"say": "晡糟醉方熟，洒面呼不醒。"}}`. The readings above are still what
   the recording is checked against.

What `check` can and cannot tell: it catches missing, extra and wrong syllables, runaway recordings, lines run
together. It cannot hear tones, and a transcript does not show which reading of a polyphonic character was spoken
(it writes 還 for both), so the readings rest on steps 1–3, and on ears.

`check` hears a recording twice when needed. The first hearing is blind (the transcriber is not told the text) and
often writes a likelier modern word for a correct sound. A recording rejected only for one or two such syllables,
with the right number of syllables, is heard again with the text as a hint; if the hinted transcript agrees, it is
accepted. Anything with a syllable too many or too few is recorded again instead. If no try passes, the nearest miss
(at most two syllables heard differently) is used and listed in `report.json` under `doubt`; listen to those.

## Metre

A line of seven characters is recited four and three, on the pattern `½ ½ ½ ½ · 1 1 1` in beats: four quick
characters, a rest of one beat, the last three a beat each. `voice.json` says which lines are recited in metre and how:

- `"metre": {"7": 4}`: a line of seven characters breaks after its fourth. Every other line is left as the speaker
  says it. (`{"5": 2, "7": 4}` would lay a five-character line out as `½ ½ · 1 1 1` as well; its couplets are then
  recorded again, with their break.)
- `"beat": [0.40, 0.48]`: the bounds of a beat in seconds.
- `"quick": 0.6`: how long each character before the break lasts, in beats. The pattern says 0.5; at that the first
  four came out at 0.61 of their recorded length and were heard as too short, so they get a little more. The rest
  stays one beat and the last three a beat each: the line is 6.4 beats instead of 6. Changing it needs only `pack`.

The model reads all seven characters at one pace, whatever its instruction says about rhythm, so the metre is made in
two steps:

1. `plan` sends such a line with a comma after its fourth character, and the speaker breaks there. `check` rejects a
   recording that has no silence at the break. (A `say` override for such a line must carry the comma itself.)
2. `pack` cuts the line in that silence into its two groups and changes the length of each as a whole, at the same
   pitch (`wsola()`): the first group to 4 × `quick` beats from its first sound to its last, the second to three, a
   rest of one beat between them; line 2 begins one beat after line 1 has ended. Within a group the speaker's own
   timing stays.

The beat is chosen per couplet, within the bounds: the one at which the strict pattern changes the speaker's pace
least (`quick` does not move it). In `index.js` the
characters of such a line have the pattern's own times, so the inscription is written in the metre too. If no try gives
a line its break, the line stays as spoken, and `pack` names the couplet.

## Timing

A clip is laid out on the voice's own clock, in seconds from the start of its scene: 0.10 s of silence, line 1 with
its first sound at 0.62 s (the scene starts writing line 1 at `l1 = 0.5`; a character begins to appear 0.12 s before it
sounds), the pause between the lines (the speaker's own, kept within 0.45–0.85 s; one beat after a line in metre),
line 2, and 0.20 s of silence to close. `index.js` holds, per couplet,
`[id, t0, d, e2, [line-1 character times], [line-2 character times]]` in hundredths of a second: when the clip starts,
how long it is, how far into it line 2 starts, and when each character is spoken.

`js/voice.js` then runs the scene's clock to the voice's. The scene has three beats of its own: its start, `l1`, and
`l2 = l1 + n1·cps + 0.3` (line 2 begins; `beatTimes()` in `js/stage.js`). The voice's clock is matched to them where
line 1 and line 2 are about to sound, and the scene ends about a second after the voice's last sound, at its staged end
(`scene.end`: the moment line 2's staging is complete, or later if something is staged later). Between those moments
scene time runs evenly, never faster than 1.5×; a scene with much staged after line 2 outlasts the voice instead.
So line 1's picture plays while line 1 is read and line 2's while line 2 is read, and a couplet lasts about as long
as its voice: 7–8 s for seven-character lines, where the scene alone takes 14 s.

## Changing the voice

Edit `voice.json` (`speaker`: one of the model's preset voices; `instruct`: how to read) and run `build.sh`: every
couplet is recorded again. To try a voice without touching the site:

```bash
VOICE_WORK=/some/dir tools/voice/build.sh --config my-voice.json --out /some/dir/voice --poems 94,95
```
