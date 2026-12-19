#!/usr/bin/env bash
# One-time setup for the free Python tools: voice (Edge TTS, Kokoro) and caption sync (faster-whisper).
# Creates tools/.venv. Nothing here needs an API key or costs money.
set -e
cd "$(dirname "$0")"
PY=""
for c in python3.12 python3.11 python3.13; do command -v $c >/dev/null 2>&1 && PY=$c && break; done
if [ -z "$PY" ]; then echo "Need Python 3.11, 3.12 or 3.13. Mac: brew install python@3.12  Windows/Linux: python.org"; exit 1; fi
command -v ffmpeg >/dev/null 2>&1 || { echo "Need ffmpeg. Mac: brew install ffmpeg  Ubuntu: sudo apt install ffmpeg"; exit 1; }
[ -x .venv/bin/python ] || $PY -m venv .venv
./.venv/bin/pip install --quiet --upgrade pip
./.venv/bin/pip install --quiet -r voice/requirements.txt -r captions/requirements.txt
echo "Done."
echo "- Edge voice (default) works right away (needs internet)."
echo "- Kokoro (offline voice) downloads its model once (~120 MB) on first use."
echo "- Whisper caption sync (only for Kokoro / your own recording) downloads its model once (~480 MB) on first use."
