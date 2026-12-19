"""Automatic sound design: probe log -> cue sheet -> sounds synthesised in code -> one mixed track.

Called by tools/sound/cues.mjs (npm run sound -- <id>). Can be re-run alone after a change to the rules:
  tools/.venv/bin/python tools/sound/score.py <id> --fps 30 --frames 1772 [--key E-minor] [--max 90] [--gain 1.0]

Reads   out/<id>/sound/probe.jsonl   (every visible image / svg / text box on every frame)
Writes  public/reels/<id>/sfx.wav    (all sounds, mixed, 44.1 kHz stereo)
        projects/<id>/cues.json      (the cue sheet: frame, time, sound, note, why)
        out/<id>/sound/cuesheet.png  (picture of the cue sheet)
No samples and no sound library: every sound below is made from sine waves and noise.
"""
import argparse, json, math, os, re, sys, wave
import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument("id")
ap.add_argument("--fps", type=float, default=30)
ap.add_argument("--frames", type=int, default=0)
ap.add_argument("--key", default="auto", help="e.g. E-minor, A-major, or auto (from the reel's music bed)")
ap.add_argument("--max", type=int, default=90, help="most cues to place")
ap.add_argument("--gain", type=float, default=1.0)
a = ap.parse_args()

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
RID = a.id
SR = 44100
FPS = a.fps
PROBE = os.path.join(ROOT, "out", RID, "sound", "probe.jsonl")
if not os.path.exists(PROBE):
    sys.exit(f"No probe log at {PROBE}. Run: npm run sound -- {RID}")

# ---------------------------------------------------------------- read the probe log
frames = {}
scenes = {}
for line in open(PROBE):
    line = line.strip()
    if not line:
        continue
    j = json.loads(line)
    frames[j["frame"]] = {e[0]: e[1:] for e in j["els"]}  # key -> [kind,x,y,w,h,op,text]
    scenes[j["frame"]] = j["scene"]
N = a.frames or (max(frames) + 1)

# Captions that are not marked data-kind="caption": a box whose text keeps changing (a new word
# every few frames) is a caption line, not a graphic. Ignore those boxes everywhere.
texts = {}
for fr in frames.values():
    for k, e in fr.items():
        if e[0] == "text" and e[6]:
            texts.setdefault(k, set()).add(e[6])
caption_keys = {k for k, t in texts.items() if len(t) > 12}
if caption_keys:
    for fr in frames.values():
        for k in caption_keys & fr.keys():
            del fr[k]

# ---------------------------------------------------------------- music key
NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
MAJ = np.array([6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88])
MIN = np.array([6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17])


def read_wav(p):
    with wave.open(p) as w:
        sr, ch, n, sw = w.getframerate(), w.getnchannels(), w.getnframes(), w.getsampwidth()
        raw = w.readframes(n)
    dt = {2: np.int16, 4: np.int32}.get(sw, np.int16)
    x = np.frombuffer(raw, dt).astype(np.float32) / float(np.iinfo(dt).max)
    return x.reshape(-1, ch).mean(1), sr


def detect_key():
    src = os.path.join(ROOT, "src", "reels", RID, "Reel.tsx")
    m = re.search(r'MusicBed[^>]*src="([^"]+)"', open(src).read()) if os.path.exists(src) else None
    if not m:
        return None, None
    path = os.path.join(ROOT, "public", m.group(1))
    if not os.path.exists(path):
        return None, None
    x, sr = read_wav(path)
    x = x[: sr * 60]
    hop, nfft = 4096, 16384
    chroma = np.zeros(12)
    win = np.hanning(nfft)
    freqs = np.fft.rfftfreq(nfft, 1 / sr)
    ok = (freqs > 55) & (freqs < 2000)
    pcs = (np.round(12 * np.log2(freqs[ok] / 440.0)) + 9) % 12
    for i in range(0, len(x) - nfft, hop):
        mag = np.abs(np.fft.rfft(x[i : i + nfft] * win))[ok]
        np.add.at(chroma, pcs.astype(int), mag)
    best = max(((np.corrcoef(np.roll(p, r), chroma)[0, 1], r, mode) for p, mode in ((MAJ, "major"), (MIN, "minor")) for r in range(12)))
    return f"{NAMES[best[1]]}-{best[2]}", m.group(1)


key, bed = (a.key, None) if a.key != "auto" else detect_key()
if not key:
    key = "E-minor"
tonic_name, mode = key.split("-")
TONIC = NAMES.index(tonic_name)
SCALE = [0, 3, 5, 7, 10] if mode == "minor" else [0, 2, 4, 7, 9]  # pentatonic: every note fits the bed


def note_hz(step, octave):
    deg = SCALE[step % len(SCALE)] + 12 * (step // len(SCALE))
    midi = 12 * (octave + 1) + TONIC + deg
    return 440.0 * 2 ** ((midi - 69) / 12)


def note_name(step, octave):
    deg = SCALE[step % len(SCALE)] + 12 * (step // len(SCALE))
    midi = 12 * (octave + 1) + TONIC + deg
    return f"{NAMES[midi % 12]}{midi // 12 - 1}"


# ---------------------------------------------------------------- find the events
def center(e):
    return e[1] + e[3] / 2, e[2] + e[4] / 2


events = []  # (frame, type, priority, info)
vel = {}  # key -> list of velocities
for f in range(1, N):
    cur, prev = frames.get(f, {}), frames.get(f - 1, {})
    if scenes.get(f) != scenes.get(f - 1) and scenes.get(f):
        events.append((f, "scene", 10, {"scene": scenes[f], "x": 540}))
    for k, e in cur.items():
        kind, x, y, w, h, op, text = e
        p = prev.get(k)
        vis = op >= 0.3
        pvis = p is not None and p[5] >= 0.3
        area = w * h
        cx, cy = center(e)
        if vis and not pvis:
            events.append((f, "appear", 0, {"kind": kind, "area": area, "h": h, "w": w, "text": text, "x": cx, "y": cy, "key": k}))
        if vis and pvis:
            pc = center(p)
            v = abs(cx - pc[0]) + abs(cy - pc[1]) + 0.5 * (abs(w - p[3]) + abs(h - p[4]))
            hist = vel.setdefault(k, [])
            if v > 8 and len(hist) >= 5 and max(hist[-5:]) < 1.5 and area > 6000:
                events.append((f, "move", 0, {"kind": kind, "area": area, "x": cx, "y": cy, "text": text, "key": k}))
            if v < 1 and len(hist) >= 3 and min(hist[-3:]) > 6 and area > 6000:
                events.append((f, "land", 0, {"kind": kind, "area": area, "x": cx, "y": cy, "text": text, "key": k}))
            hist.append(v)
            if kind == "text" and text != p[6] and text and p[6]:
                digits = bool(re.search(r"\d", text))
                events.append((f, "count" if digits else "swap", 0, {"area": area, "x": cx, "text": text, "h": h, "key": k}))
        elif not vis:
            vel.pop(k, None)

# ---------------------------------------------------------------- group events into cues and pick a sound
events.sort(key=lambda e: e[0])
groups = []
for ev in events:
    if groups and ev[0] - groups[-1][-1][0] <= 2:
        groups[-1].append(ev)
    else:
        groups.append([ev])

BIG_TEXT = 95
cues = []
for g in groups:
    f = g[0][0]
    kinds = {e[1] for e in g}
    app = [e[3] for e in g if e[1] == "appear"]
    x = float(np.mean([e[3].get("x", 540) for e in g]))
    why = []
    big_num = [i for i in app if i["kind"] == "text" and i["h"] >= 150 and re.search(r"\d", i["text"] or "")]
    if "scene" in kinds:
        sound, pr = "whoosh", 10
        why.append("new scene: " + next(e[3]["scene"] for e in g if e[1] == "scene"))
        if any(i["area"] > 350000 for i in app):
            cues.append(dict(frame=f, sound="sub", priority=9, x=540, why="big entrance"))
    elif big_num:
        sound, pr = "shimmer", 9
        why.append(f"big number '{big_num[0]['text']}'")
        cues.append(dict(frame=f, sound="hit", priority=9, x=x, why=why[0]))
    elif any(i["kind"] == "text" and i["h"] >= BIG_TEXT for i in app):
        t = max((i for i in app if i["kind"] == "text"), key=lambda i: i["h"])
        sound, pr = "hit", 8
        why.append(f"headline '{t['text']}'")
    elif any(i["kind"] == "img" for i in app):
        im = max((i for i in app if i["kind"] == "img"), key=lambda i: i["area"])
        sound, pr = ("thump", 7) if im["area"] > 150000 else ("pop", 6)
        why.append(f"image appears ({im['w']}x{im['h']})")
    elif any(i["kind"] == "svg" for i in app):
        sound, pr = "pop", 5
        why.append("icon / logo appears")
    elif app:
        t = max(app, key=lambda i: i["area"])
        sound, pr = ("swish", 5) if t["area"] > 120000 else ("tick", 4)
        why.append(f"'{t.get('text') or t['kind']}' appears")
    elif "land" in kinds:
        sound, pr = "thud", 5
        why.append("lands")
    elif "move" in kinds:
        sound, pr = "swish", 4
        why.append("starts moving")
    elif "count" in kinds:
        sound, pr = "blip", 3
        why.append("number counts: " + next(e[3]["text"] for e in g if e[1] == "count"))
    elif "swap" in kinds:
        sound, pr = "tick", 3
        why.append("text changes")
    else:
        continue
    cues.append(dict(frame=f, sound=sound, priority=pr, x=x, why="; ".join(why)))

# the very first frame gets a hit, so the reel opens with a punch
if not any(c["frame"] < 6 and c["sound"] in ("hit", "whoosh", "sub") for c in cues):
    cues.append(dict(frame=0, sound="hit", priority=10, x=540, why="reel opens"))

# spacing: at most one cue per 3 frames (sub/hit can stack with their partner), keep the more important
cues.sort(key=lambda c: (c["frame"], -c["priority"]))
kept = []
for c in cues:
    if kept and c["frame"] - kept[-1]["frame"] < 3 and not {c["sound"], kept[-1]["sound"]} <= {"sub", "whoosh", "hit", "shimmer"}:
        if c["priority"] > kept[-1]["priority"]:
            kept[-1] = c
        continue
    kept.append(c)
if len(kept) > a.max:
    cut = sorted(kept, key=lambda c: (c["priority"], -c["frame"]))[: len(kept) - a.max]
    kept = [c for c in kept if c not in cut]

# melody: pitched sounds climb the scale inside a scene and reset at each new scene
step = 0
for c in kept:
    if c["sound"] in ("whoosh", "sub"):
        step = 0
    if c["sound"] in ("pop", "blip", "tick", "shimmer"):
        oct_ = {"pop": 5, "blip": 6, "tick": 6, "shimmer": 5}[c["sound"]]
        c["note"] = note_name(step, oct_)
        c["hz"] = note_hz(step, oct_)
        step = (step + 1) % 8
    c["time"] = round(c["frame"] / FPS, 3)

# ---------------------------------------------------------------- the sounds (all synthesised)
rng = np.random.default_rng(11)


def t_(sec):
    return np.arange(int(sec * SR)) / SR


def env(n, a_=0.003, d=0.1):
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a_, 1e-4)) * np.exp(-t / d)


def lp(x, cut):
    """One-pole low-pass filter."""
    k = np.exp(-2 * np.pi * cut / SR)
    try:
        from scipy.signal import lfilter
        return lfilter([1 - k], [1, -k], x)
    except ImportError:
        y = np.empty_like(x)
        acc = 0.0
        for i, v in enumerate(x):
            acc = (1 - k) * v + k * acc
            y[i] = acc
        return y


def noise(sec):
    return rng.standard_normal(int(sec * SR))


def s_whoosh():
    n = noise(0.45)
    t = np.arange(len(n)) / SR
    # sweep: mix of low-passed (dark) to bright noise
    dark, bright = lp(n, 600), n - lp(n, 2500)
    mix = np.linspace(0, 1, len(n))
    body = dark * (1 - mix) + bright * mix * 0.6
    shape = np.sin(np.pi * np.clip(t / 0.45, 0, 1)) ** 1.6
    return body * shape * 0.9


def s_swish():
    n = noise(0.2)
    t = np.arange(len(n)) / SR
    body = n - lp(n, 1800)
    return body * np.sin(np.pi * t / 0.2) ** 2 * 0.7


def s_sub():
    t = t_(0.7)
    f = 55 * np.exp(-t * 2.2) + 32
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.35)


def s_thump():
    t = t_(0.3)
    f = 140 * np.exp(-t * 30) + 48
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.12)
    click = lp(noise(0.3), 3000) * np.exp(-t / 0.006) * 0.5
    return body + click


def s_hit():
    t = t_(0.5)
    body = s_thump()
    body = np.pad(body, (0, len(t) - len(body)))
    crack = (noise(0.5) - lp(noise(0.5), 1200)) * np.exp(-t / 0.03) * 0.35
    tail = lp(noise(0.5), 900) * np.exp(-t / 0.18) * 0.25
    return body + crack + tail


def s_thud():
    t = t_(0.14)
    f = 110 * np.exp(-t * 25) + 70
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.05)


def s_pop(hz):
    t = t_(0.12)
    f = hz * (1 + 0.6 * (1 - np.exp(-t * 60)))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.001, 0.035)


def s_blip(hz):
    t = t_(0.07)
    ph = 2 * np.pi * hz * t
    return (np.sin(ph) + 0.25 * np.sign(np.sin(ph))) * env(len(t), 0.001, 0.02) * 0.8


def s_tick(hz):
    t = t_(0.05)
    n = noise(0.05)
    return ((n - lp(n, 4000)) * np.exp(-t / 0.004) * 0.8 + np.sin(2 * np.pi * hz * 2 * t) * np.exp(-t / 0.012) * 0.4)


def s_shimmer(hz):
    t = t_(1.1)
    out = np.zeros_like(t)
    for i, mult in enumerate((1, 1.5, 2, 3, 4)):
        out += np.sin(2 * np.pi * hz * mult * t + i) * np.exp(-t / (0.5 / (1 + i * 0.3))) / (1 + i)
    return out * env(len(t), 0.01, 0.6) * 0.8


LEVEL = {"whoosh": 0.30, "swish": 0.18, "sub": 0.40, "thump": 0.42, "hit": 0.48, "thud": 0.30, "pop": 0.30, "blip": 0.16, "tick": 0.18, "shimmer": 0.20}
MAKE = {"whoosh": s_whoosh, "swish": s_swish, "sub": s_sub, "thump": s_thump, "hit": s_hit, "thud": s_thud,
        "pop": s_pop, "blip": s_blip, "tick": s_tick, "shimmer": s_shimmer}

total = int((N / FPS + 1.5) * SR)
mix = np.zeros((total, 2), np.float32)
for c in kept:
    fn = MAKE[c["sound"]]
    s = fn(c["hz"]) if "hz" in c else fn()
    s = s / (np.max(np.abs(s)) + 1e-9) * LEVEL[c["sound"]]
    pan = float(np.clip((c["x"] - 540) / 540, -1, 1)) * 0.5  # gentle stereo by screen position
    lg, rg = math.cos((pan + 1) * math.pi / 4), math.sin((pan + 1) * math.pi / 4)
    i0 = int(c["time"] * SR)
    i1 = min(total, i0 + len(s))
    mix[i0:i1, 0] += s[: i1 - i0] * lg * 1.414
    mix[i0:i1, 1] += s[: i1 - i0] * rg * 1.414

# duck the small sounds a little while the voice speaks, so words stay clear
vo = os.path.join(ROOT, "public", "reels", RID, "vo.wav")
if os.path.exists(vo):
    v, vsr = read_wav(vo)
    hop = int(vsr * 0.02)
    rms = np.sqrt(np.convolve(v ** 2, np.ones(hop) / hop, mode="same"))[::hop]
    voiced = np.clip(rms / (np.percentile(rms, 90) + 1e-9), 0, 1)
    g = 1 - 0.3 * np.interp(np.arange(total) / SR, np.arange(len(voiced)) * 0.02, voiced)
    mix *= g[:, None].astype(np.float32)

mix = np.tanh(mix * 1.2 * a.gain) / np.tanh(1.2)
out_wav = os.path.join(ROOT, "public", "reels", RID, "sfx.wav")
os.makedirs(os.path.dirname(out_wav), exist_ok=True)
with wave.open(out_wav, "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes())

# ---------------------------------------------------------------- cue sheet
os.makedirs(os.path.join(ROOT, "projects", RID), exist_ok=True)
sheet = [{k: c[k] for k in ("frame", "time", "sound", "note", "why") if k in c} for c in kept]
json.dump({"reel": RID, "key": key, "music_bed": bed, "fps": FPS, "cues": sheet}, open(os.path.join(ROOT, "projects", RID, "cues.json"), "w"), indent=1, ensure_ascii=False)

try:
    from PIL import Image, ImageDraw
    rows = ["whoosh", "sub", "hit", "shimmer", "thump", "pop", "swish", "thud", "tick", "blip"]
    W, H, L = 1800, 80 + 46 * len(rows), 110
    im = Image.new("RGB", (W, H), (8, 14, 28))
    d = ImageDraw.Draw(im)
    span = N / FPS
    X = lambda sec: L + (W - L - 20) * sec / span
    last, start = None, 0
    for f in range(N + 1):
        s = scenes.get(f)
        if s != last or f == N:
            if last:
                d.rectangle((X(start / FPS), 30, X(f / FPS), H - 10), fill=(12, 22, 42), outline=(30, 50, 80))
                d.text((X(start / FPS) + 4, 34), last, fill=(120, 160, 210))
            last, start = s, f
    for i, r in enumerate(rows):
        y = 70 + 46 * i
        d.text((10, y - 6), r, fill=(200, 210, 230))
        d.line((L, y, W - 20, y), fill=(30, 45, 70))
    COL = {"whoosh": (79, 195, 247), "sub": (120, 120, 255), "hit": (255, 90, 95), "shimmer": (255, 201, 74), "thump": (255, 140, 60),
           "pop": (69, 212, 111), "swish": (150, 220, 255), "thud": (200, 150, 110), "tick": (220, 220, 220), "blip": (180, 255, 180)}
    for c in kept:
        y = 70 + 46 * rows.index(c["sound"])
        x = X(c["time"])
        d.rectangle((x - 2, y - 14, x + 2, y + 14), fill=COL[c["sound"]])
    for sec in range(0, int(span) + 1, 5):
        d.text((X(sec) - 6, H - 22), f"{sec}s", fill=(110, 130, 160))
    d.text((L, 6), f"{RID}  ·  {len(kept)} sounds  ·  key {key}  ·  every sound generated in code", fill=(255, 255, 255))
    im.save(os.path.join(ROOT, "out", RID, "sound", "cuesheet.png"))
except Exception as e:  # the picture is a bonus; the track and cues.json matter
    print("cue sheet picture skipped:", e)

counts = {}
for c in kept:
    counts[c["sound"]] = counts.get(c["sound"], 0) + 1
print(f"Key: {key}" + (f" (from {bed})" if bed else ""))
print(f"Placed {len(kept)} sounds: " + ", ".join(f"{k} {v}" for k, v in sorted(counts.items(), key=lambda kv: -kv[1])))
print(f"Wrote public/reels/{RID}/sfx.wav, projects/{RID}/cues.json, out/{RID}/sound/cuesheet.png")
