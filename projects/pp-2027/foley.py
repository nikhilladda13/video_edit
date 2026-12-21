"""Coin foley for pp-2027, generated from the same landing schedule as src/reels/pp-2027/Coins.tsx.
Coins ring (inharmonic partials 2–7 kHz), every 10th tower coin rings a pitched note climbing a pentatonic scale,
the gullak knocks, December's crash and the big coin are the designed impacts.
Run: tools/.venv/bin/python projects/pp-2027/foley.py  ->  public/reels/pp-2027/foley.wav
"""
import numpy as np
import wave

SR = 48000
DUR = 59.5
out = np.zeros(int(SR * DUR))
rng = np.random.default_rng(7)


def add(sig, t, gain=1.0):
    i = int(t * SR)
    if i >= len(out):
        return
    n = min(len(sig), len(out) - i)
    out[i:i + n] += sig[:n] * gain


def coin(g=1.0, pitch=1.0, length=0.35):
    n = int(SR * length)
    tt = np.arange(n) / SR
    s = np.zeros(n)
    for f, a, d in [(2150, 0.5, 18), (3420, 0.8, 26), (5230, 0.6, 34), (6810, 0.35, 45), (4410, 0.4, 30)]:
        ff = f * pitch * (1 + rng.uniform(-0.03, 0.03))
        s += a * np.sin(2 * np.pi * ff * tt + rng.uniform(0, 6.28)) * np.exp(-d * tt)
    click = rng.normal(0, 1, n) * np.exp(-400 * tt) * 0.6
    return (s + click) * g * 0.25


def mallet(freq, g=1.0):
    n = int(SR * 0.9)
    tt = np.arange(n) / SR
    s = np.sin(2 * np.pi * freq * tt) + 0.35 * np.sin(2 * np.pi * freq * 4 * tt) * np.exp(-8 * tt)
    return s * np.exp(-4.5 * tt) * g * 0.22


def knock(freq=170, g=1.0):
    n = int(SR * 0.4)
    tt = np.arange(n) / SR
    s = np.sin(2 * np.pi * freq * tt * (1 - 0.15 * tt)) * np.exp(-14 * tt)
    s += np.convolve(rng.normal(0, 1, n), np.ones(30) / 30, mode="same") * np.exp(-40 * tt) * 0.8
    return s * g * 0.6


def impact(g=1.0):
    n = int(SR * 1.6)
    tt = np.arange(n) / SR
    boom = np.sin(2 * np.pi * (90 - 40 * tt) * tt) * np.exp(-5 * tt)
    bell = sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-d * tt) for f, a, d in [(880, 0.5, 3), (1320, 0.3, 4), (2210, 0.2, 6)])
    return (boom * 0.9 + bell * 0.5) * g * 0.6


def pop(g=1.0):
    n = int(SR * 0.12)
    tt = np.arange(n) / SR
    return np.sin(2 * np.pi * (500 + 2500 * tt) * tt) * np.exp(-35 * tt) * g * 0.35


def cascade(t0, t1, times, g=0.5):
    for t in times:
        if t0 <= t <= t1:
            add(coin(g * rng.uniform(0.5, 1.0), rng.uniform(0.92, 1.1), 0.18), t)


PENTA = [523.25, 587.33, 659.25, 783.99, 880.0]

# hook: one ₹1 coin, then the year builds (rate-limited burst)
add(coin(1.2), 0.75)
cascade(1.9, 4.95, np.sort(rng.uniform(1.95, 4.9, 140)), 0.35)
add(impact(0.7), 4.96)
# gullak
add(knock(160, 1.0), 10.39)
# day 1, 2, 3
for s, t in enumerate([13.66, 15.14, 16.25]):
    for j in range(s + 1):
        add(coin(0.9, 1.0 + 0.05 * j), t + j * 0.12)
# the day-365 tower: 365 coins, eased land times; ruler coins ring up the scale
for j in range(365):
    k = j / 364
    t = 16.75 + (19.2 - 16.75) * (1 - (1 - k) ** 1.6)
    if j % 3 == 0:
        add(coin(0.28, 1.05), t)
    if j % 10 == 9:
        n = j // 10
        add(mallet(PENTA[n % 5] * (2 ** (n // 5 % 3 - 1))), t, 0.7)
# the year as coins (total)
cascade(19.85, 22.05, np.sort(rng.uniform(19.9, 22.0, 120)), 0.3)
add(impact(0.8), 22.08)
add(pop(1.0), 24.68)
add(knock(120, 0.6), 30.56)
# December breaks: suck-out is in the mix (music ducked in Reel), crash of many coins
for t in np.sort(rng.uniform(34.04, 35.1, 90)):
    add(coin(rng.uniform(0.3, 0.9), rng.uniform(0.85, 1.15), 0.3), t)
add(impact(1.0), 34.04)
# the jugaad: coins migrate to even stacks
cascade(37.4, 42.3, np.sort(rng.uniform(37.5, 42.2, 110)), 0.22)
add(pop(0.6), 39.8)
add(pop(0.6), 41.29)
# the big brass coin
add(impact(1.2), 43.45)
add(coin(1.0, 0.7, 0.8), 43.45)
add(coin(0.5, 0.72, 0.5), 43.62)
for t in [45.94, 48.33, 49.67, 50.35, 52.42, 53.38]:
    add(pop(0.8), t)

# master: keep peaks under -1 dBFS
peak = np.max(np.abs(out)) or 1
out = out / peak * 0.8
pcm = (np.clip(out, -1, 1) * 32767).astype(np.int16)
st = np.stack([pcm, pcm], axis=1).reshape(-1)
with wave.open("public/reels/pp-2027/foley.wav", "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(st.tobytes())
print("wrote foley.wav", DUR, "s")
