#!/usr/bin/env bash
# Make or refresh the reading voice:  tools/voice/build.sh [--poems 12,290-300] [--config other.json] [--out DIR]
# Only couplets whose text, reading or voice changed are recorded again. Environments: see README.md.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"; repo="$(cd "$here/../../../.." && pwd)"
env="${VOICE_ENV:-$repo/.claude/scratch/voice}"; export VOICE_WORK="${VOICE_WORK:-$env/work}"
tts="$env/.venv/bin/python"; asr="$env/.venv-asr/bin/python"
mkdir -p "$VOICE_WORK"
node "$here/lines.mjs" > "$VOICE_WORK/lines.json"
"$tts" "$here/voice.py" plan "$@"
for round in 1 2 3 4; do
  "$tts" "$here/voice.py" synth "$@" 2>&1 | grep -v -E 'pad_token_id|^\s*$' || true
  "$asr" "$here/voice.py" check "$@" 2>&1 | grep -v -E 'pad_token_id|generation flags|^\s*$' || true
done
"$tts" "$here/voice.py" pack "$@"
"$tts" "$here/voice.py" status "$@"
