"""One continuous ElevenLabs v3 take of projects/<id>/onetake.txt -> public/reels/<id>/vo.wav + voice.words.json.
Long pauses are capped, then the whole track is sped up a little (word times are scaled to match).
Usage: python onetake.py <id> --voice VOICE_ID [--speed 1.05] [--cap 0.32] [--tempo 1.08]
The API key comes from ELEVENLABS_API_KEY (never printed)."""
import argparse, json, re, subprocess, sys, tempfile
from pathlib import Path
import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
from elevenlabs_tts import speak  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
SR = 48000

ap = argparse.ArgumentParser()
ap.add_argument("id"); ap.add_argument("--voice", required=True)
ap.add_argument("--speed", type=float, default=1.05); ap.add_argument("--cap", type=float, default=0.32)
ap.add_argument("--tempo", type=float, default=1.08)
a = ap.parse_args()

text = (ROOT / "projects" / a.id / "onetake.txt").read_text(encoding="utf-8").strip()
text = "\n".join(l for l in text.splitlines() if l.strip() and not l.startswith("#"))
mp3, words = speak(text, a.voice, style="normal", model="eleven_v3", speed=a.speed)
words = [w for w in words if not re.fullmatch(r"\[[^\]]*\]", w["word"].strip())]

with tempfile.TemporaryDirectory() as td:
    src = Path(td) / "v.mp3"; src.write_bytes(mp3)
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(src), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
x = np.frombuffer(raw, dtype=np.float32).copy()

# cap long pauses (before the first word too)
out, t_out, last = [], 0.0, 0.0
new_words = []
lead = min(words[0]["start"], 0.08)
cursor = words[0]["start"] - lead
for i, w in enumerate(words):
    if i > 0:
        gap = w["start"] - words[i - 1]["end"]
        if gap > a.cap:
            keep = a.cap / 2
            s0, s1 = words[i - 1]["end"], w["start"]
            out.append(x[int(cursor * SR):int((s0 + keep) * SR)]); t_out += (s0 + keep) - cursor
            cursor = s1 - keep
    new_words.append(dict(word=w["word"], start=t_out + (w["start"] - cursor), end=t_out + (w["end"] - cursor)))
end = min(len(x) / SR, words[-1]["end"] + 0.4)
out.append(x[int(cursor * SR):int(end * SR)])
y = np.concatenate(out)

d = ROOT / "public" / "reels" / a.id; d.mkdir(parents=True, exist_ok=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
                "-af", f"atempo={a.tempo},loudnorm=I=-15:TP=-1.5:LRA=9", "-ar", str(SR), str(d / "vo.wav")],
               input=y.tobytes(), check=True)
for w in new_words:
    w["start"] = round(w["start"] / a.tempo, 3); w["end"] = round(w["end"] / a.tempo, 3)
(d / "voice.words.json").write_text(json.dumps(new_words, ensure_ascii=False), encoding="utf-8")
print(f"ok: {len(new_words)} words, {new_words[-1]['end']:.2f} s")
