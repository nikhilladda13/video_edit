#!/usr/bin/env python3
"""free_tts.py - free voiceover, no API key, no paid service.

Two engines:

  edge    Microsoft Edge neural voices via the `edge-tts` package. Free, no key,
          needs internet. Very natural Hindi / Hinglish / Indian-English voices.
          Also returns the exact time of every spoken word, so caption sync
          does not need Whisper.

  kokoro  Kokoro-82M, an open-weights model (Apache-2.0) that runs fully
          offline on your CPU. Great English voices. Hindi voices exist but want
          Devanagari text. No word times: caption sync uses local Whisper.

Usage
  python free_tts.py edge   --text-file voice.txt --out raw.mp3 --words-out voice.words.json [--voice hi-IN-SwaraNeural] [--rate +10%] [--pitch +0Hz]
  python free_tts.py kokoro --text-file voice.txt --out raw.wav [--voice am_michael] [--speed 1.05] [--lang en-us]
  python free_tts.py edge --list [--filter hi-IN]     # list Edge voices
  python free_tts.py kokoro --list                    # list Kokoro voices
"""
import argparse
import asyncio
import json
import os
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
MODELS = ROOT / "tools" / "models"
KOKORO_BASE = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
KOKORO_FILES = ["kokoro-v1.0.int8.onnx", "voices-v1.0.bin"]  # ~90 MB + ~28 MB, downloaded once


def use_env_ca_bundle():
    """edge-tts pins certifi's CA list. Behind a company/TLS-inspecting proxy that
    breaks, so honour SSL_CERT_FILE / REQUESTS_CA_BUNDLE when they are set."""
    ca = os.environ.get("SSL_CERT_FILE") or os.environ.get("REQUESTS_CA_BUNDLE")
    if ca and Path(ca).exists():
        import certifi
        certifi.where = lambda: ca


# ------------------------------------------------------------------ edge
async def edge_list(flt):
    use_env_ca_bundle()
    import edge_tts
    voices = await edge_tts.list_voices(proxy=os.environ.get("HTTPS_PROXY") or None)
    for v in sorted(voices, key=lambda v: v["ShortName"]):
        if not flt or flt.lower() in v["ShortName"].lower():
            print(f'{v["ShortName"]:32} {v["Gender"]:7} {v["Locale"]}')


async def edge_speak(text, voice, rate, pitch, out, words_out):
    use_env_ca_bundle()
    import edge_tts
    com = edge_tts.Communicate(
        text, voice, rate=rate, pitch=pitch, boundary="WordBoundary",
        proxy=os.environ.get("HTTPS_PROXY") or None,
    )
    words = []
    with open(out, "wb") as f:
        async for ch in com.stream():
            if ch["type"] == "audio":
                f.write(ch["data"])
            elif ch["type"] == "WordBoundary":
                start = ch["offset"] / 1e7  # 100-ns units -> seconds
                words.append({"word": ch["text"], "start": round(start, 3),
                              "end": round(start + ch["duration"] / 1e7, 3)})
    if words_out:
        Path(words_out).write_text(json.dumps(words, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"edge: {len(words)} word timings, voice {voice}")


def tighten_pauses(audio_path, words_path, max_pause):
    """Jump-cut long silences: every gap between two words longer than `max_pause`
    seconds is shortened to `max_pause`. Word times are shifted to match."""
    import subprocess
    import tempfile
    import numpy as np
    import soundfile as sf
    words = json.loads(Path(words_path).read_text(encoding="utf-8"))
    if len(words) < 2:
        return
    with tempfile.TemporaryDirectory() as td:
        wav = Path(td) / "in.wav"
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", audio_path, "-ac", "1", "-ar", "44100", str(wav)], check=True)
        x, sr = sf.read(str(wav))
        cuts = []  # (start_s, end_s) to remove
        for a, b in zip(words, words[1:]):
            gap = b["start"] - a["end"]
            if gap > max_pause:
                mid = (a["end"] + b["start"]) / 2
                remove = gap - max_pause
                cuts.append((mid - remove / 2, mid + remove / 2))
        if not cuts:
            return
        keep, pos, fade = [], 0, int(0.006 * sr)
        for s0, s1 in cuts:
            seg = x[pos:int(s0 * sr)].copy()
            if len(seg) > 2 * fade:
                seg[-fade:] *= np.linspace(1, 0, fade)
                if pos:
                    seg[:fade] *= np.linspace(0, 1, fade)
            keep.append(seg)
            pos = int(s1 * sr)
        tail = x[pos:].copy()
        if len(tail) > fade:
            tail[:fade] *= np.linspace(0, 1, fade)
        keep.append(tail)
        out_wav = Path(td) / "out.wav"
        sf.write(str(out_wav), np.concatenate(keep), sr)
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(out_wav), audio_path], check=True)

    def shift(t):
        return t - sum(min(max(t - s0, 0), s1 - s0) for s0, s1 in cuts)
    for w in words:
        w["start"], w["end"] = round(shift(w["start"]), 3), round(shift(w["end"]), 3)
    Path(words_path).write_text(json.dumps(words, ensure_ascii=False, indent=2), encoding="utf-8")
    removed = sum(s1 - s0 for s0, s1 in cuts)
    print(f"edge: tightened {len(cuts)} pauses, removed {removed:.1f} s of silence")


# ------------------------------------------------------------------ kokoro
def kokoro_model():
    MODELS.mkdir(parents=True, exist_ok=True)
    for name in KOKORO_FILES:
        dest = MODELS / name
        if not dest.exists():
            print(f"Downloading {name} once (from GitHub)...")
            tmp = dest.with_suffix(dest.suffix + ".part")
            urllib.request.urlretrieve(KOKORO_BASE + name, tmp)
            tmp.rename(dest)
    from kokoro_onnx import Kokoro
    return Kokoro(str(MODELS / KOKORO_FILES[0]), str(MODELS / KOKORO_FILES[1]))


def kokoro_speak(text, voice, speed, lang, out):
    import soundfile as sf
    k = kokoro_model()
    if not lang:
        lang = {"a": "en-us", "b": "en-gb", "h": "hi"}.get(voice[0], "en-us")
    samples, sr = k.create(text, voice=voice, speed=speed, lang=lang)
    sf.write(out, samples, sr)
    print(f"kokoro: {len(samples) / sr:.1f} s, voice {voice}, lang {lang}")


def main() -> int:
    ap = argparse.ArgumentParser(description="Free voiceover (edge or kokoro).")
    ap.add_argument("engine", choices=["edge", "kokoro"])
    ap.add_argument("--text-file")
    ap.add_argument("--out")
    ap.add_argument("--words-out", help="edge only: where to write word timings (JSON)")
    ap.add_argument("--voice")
    ap.add_argument("--rate", default="+0%", help="edge: speaking rate, e.g. +10%%")
    ap.add_argument("--pitch", default="+0Hz", help="edge: pitch, e.g. -2Hz")
    ap.add_argument("--max-pause", type=float, default=0.0, help="edge: shorten silences between words to this many seconds (0 = off)")
    ap.add_argument("--speed", type=float, default=1.0, help="kokoro: 0.5-2.0")
    ap.add_argument("--lang", default=None, help="kokoro: en-us, en-gb or hi (default: from voice)")
    ap.add_argument("--list", action="store_true", help="list voices and exit")
    ap.add_argument("--filter", default="", help="with --list (edge): e.g. hi-IN, en-IN")
    a = ap.parse_args()

    if a.list:
        if a.engine == "edge":
            asyncio.run(edge_list(a.filter))
        else:
            print("\n".join(sorted(kokoro_model().get_voices())))
        return 0

    if not a.text_file or not a.out:
        ap.error("--text-file and --out are required")
    text = Path(a.text_file).read_text(encoding="utf-8").strip()
    if not text:
        print(f"{a.text_file} is empty.", file=sys.stderr)
        return 1

    if a.engine == "edge":
        # The free service sometimes drops a connection; retry a few times with a pause.
        for attempt in range(1, 5):
            try:
                asyncio.run(edge_speak(text, a.voice or "hi-IN-SwaraNeural", a.rate, a.pitch, a.out, a.words_out))
                if a.max_pause > 0 and a.words_out:
                    tighten_pauses(a.out, a.words_out, a.max_pause)
                break
            except Exception as e:  # noqa: BLE001
                if attempt == 4:
                    raise
                wait = 5 * attempt
                print(f"edge: attempt {attempt} failed ({type(e).__name__}), retrying in {wait}s...", file=sys.stderr)
                import time
                time.sleep(wait)
    else:
        kokoro_speak(text, a.voice or "am_michael", a.speed, a.lang, a.out)
    return 0


if __name__ == "__main__":
    sys.exit(main())
