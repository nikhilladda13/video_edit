"""Generate an original, royalty-free story beat (dark minor trap/lo-fi) with numpy.
Usage: tools/.venv/bin/python tools/make-beat.py <out.wav> [seconds] [bpm]"""
import sys, wave
import numpy as np

out = sys.argv[1]; secs = float(sys.argv[2]) if len(sys.argv) > 2 else 48; bpm = float(sys.argv[3]) if len(sys.argv) > 3 else 92
SR = 44100
N = int(secs * SR)
mix = np.zeros(N)
beat = 60 / bpm
rng = np.random.default_rng(7)

def put(sig, t, gain=1.0):
    i = int(t * SR)
    if i >= N: return
    j = min(N, i + len(sig)); mix[i:j] += sig[: j - i] * gain

def kick():
    t = np.arange(int(0.45 * SR)) / SR
    f = 45 + 95 * np.exp(-t * 28)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 7.5) + 0.25 * np.sin(ph * 2) * np.exp(-t * 30)

def snare():
    t = np.arange(int(0.25 * SR)) / SR
    n = rng.standard_normal(len(t))
    n = n - np.convolve(n, np.ones(6) / 6, "same")  # brighten
    return 0.6 * n * np.exp(-t * 22) + 0.4 * np.sin(2 * np.pi * 185 * t) * np.exp(-t * 30)

def hat(open_=False):
    t = np.arange(int((0.18 if open_ else 0.05) * SR)) / SR
    n = rng.standard_normal(len(t)); n = n - np.convolve(n, np.ones(3) / 3, "same")
    return n * np.exp(-t * (14 if open_ else 90))

def bass(freq, dur):
    t = np.arange(int(dur * SR)) / SR
    s = np.sin(2 * np.pi * freq * t) + 0.3 * np.sin(2 * np.pi * freq * 2 * t)
    env = np.minimum(1, t * 60) * np.exp(-t * 1.2)
    return np.tanh(1.6 * s) * env

def pad(freqs, dur):
    t = np.arange(int(dur * SR)) / SR
    s = sum(np.sin(2 * np.pi * f * t + np.sin(2 * np.pi * 0.3 * t) * 0.4) for f in freqs) / len(freqs)
    env = np.minimum(1, t / 0.6) * np.minimum(1, (dur - t) / 0.6)
    return s * env

def pluck(freq):
    t = np.arange(int(0.35 * SR)) / SR
    return (np.sin(2 * np.pi * freq * t) + 0.5 * np.sin(2 * np.pi * freq * 3 * t) * np.exp(-t * 20)) * np.exp(-t * 9)

# A minor progression: Am - F - C - G (one chord per bar)
roots = [55.0, 43.65, 65.41, 49.0]
chords = [[220, 261.6, 329.6], [174.6, 220, 261.6], [261.6, 329.6, 392], [196, 246.9, 293.7]]
arp = [[440, 523.3, 659.3, 523.3], [349.2, 440, 523.3, 440], [523.3, 659.3, 784, 659.3], [392, 493.9, 587.3, 493.9]]
bar = 4 * beat
nb = int(secs / bar) + 1
for b in range(nb):
    t0 = b * bar; c = b % 4
    put(pad(chords[c], bar), t0, 0.10)
    put(bass(roots[c], bar * 0.95), t0, 0.32)
    for k, st in enumerate([0, 1.5, 2.5]):  # kick pattern
        put(kick(), t0 + st * beat, 0.9 if k == 0 else 0.7)
    for st in [1, 3]:
        put(snare(), t0 + st * beat, 0.45)
    for e in range(8):
        put(hat(open_=(e == 7)), t0 + e * beat / 2, 0.12 if e % 2 else 0.18)
    if b % 2 == 1:  # little rolls
        for r in range(4): put(hat(), t0 + 3.5 * beat + r * beat / 8, 0.1)
    for e in range(8):
        put(pluck(arp[c][e % 4]), t0 + e * beat / 2, 0.06)

mix = mix / (np.abs(mix).max() + 1e-9) * 0.9
fade = int(1.5 * SR); mix[-fade:] *= np.linspace(1, 0, fade)
with wave.open(out, "w") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
print("wrote", out, f"{secs}s {bpm}bpm")
