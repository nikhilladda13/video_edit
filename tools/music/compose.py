"""Original, royalty-free background music for the travel reels, synthesised from scratch (numpy + scipy).
No samples, no third-party audio: everything here is generated, so it is free to use on Instagram.
Usage: python compose.py mood OUT.wav [SEC] | net OUT.wav SEC T4G,T3G,T2G,TE TDROP
"""
import sys
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile

SR = 48000
rng = np.random.default_rng(7)
N = lambda name: 440.0 * 2 ** ((NOTES[name[:-1]] + 12 * (int(name[-1]) - 4) - 9) / 12)
NOTES = {"C": 0, "C#": 1, "Db": 1, "D": 2, "D#": 3, "Eb": 3, "E": 4, "F": 5, "F#": 6, "Gb": 6, "G": 7, "G#": 8, "Ab": 8, "A": 9, "A#": 10, "Bb": 10, "B": 11}


def lp(x, hz, order=2):
    return sosfilt(butter(order, hz, "low", fs=SR, output="sos"), x)


def hp(x, hz, order=2):
    return sosfilt(butter(order, hz, "high", fs=SR, output="sos"), x)


class Track:
    def __init__(self, sec):
        self.L = np.zeros(int(sec * SR) + SR * 4)
        self.R = np.zeros_like(self.L)

    def add(self, sig, at, gain=1.0, pan=0.0):
        i = int(at * SR)
        n = min(len(sig), len(self.L) - i)
        if n <= 0:
            return
        self.L[i:i + n] += sig[:n] * gain * np.sqrt(0.5 * (1 - pan))
        self.R[i:i + n] += sig[:n] * gain * np.sqrt(0.5 * (1 + pan))


def piano(f, dur=3.5, vel=1.0, bright=1.0):
    t = np.arange(int(dur * SR)) / SR
    s = np.zeros_like(t)
    for k in range(1, 9):
        fk = f * k * np.sqrt(1 + 0.00012 * k * k)
        if fk > 12000:
            break
        a = (1 / k ** 1.6) * (bright if k > 2 else 1)
        s += a * np.sin(2 * np.pi * fk * t + rng.random() * 6) * np.exp(-t * (1.1 + 0.55 * k))
    s *= np.minimum(1, t / 0.004)
    ham = lp(rng.standard_normal(len(t)) * np.exp(-t * 90), 2500) * 0.05
    return (s + ham) * vel * 0.32


def pad(freqs, dur, attack=1.6, release=1.8, cutoff=1800):
    t = np.arange(int((dur + release) * SR)) / SR
    s = np.zeros_like(t)
    for f in freqs:
        for d in (-0.07, 0.0, 0.06):
            ff = f * 2 ** (d / 12)
            s += np.sin(2 * np.pi * ff * t + rng.random() * 6) + 0.25 * np.sin(4 * np.pi * ff * t)
    env = np.minimum(1, t / attack) * np.clip((dur + release - t) / release, 0, 1)
    env *= 1 + 0.08 * np.sin(2 * np.pi * 0.23 * t)
    return lp(s * env, cutoff) / (len(freqs) * 3) * 0.55


def bass(f, dur):
    t = np.arange(int(dur * SR)) / SR
    s = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t)
    return s * np.minimum(1, t / 0.02) * np.exp(-t * 0.6) * np.clip((dur - t) / 0.3, 0, 1) * 0.35


def kick():
    t = np.arange(int(0.35 * SR)) / SR
    f = 48 + 90 * np.exp(-t * 28)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 11) * 0.8


def hat(open_=False):
    t = np.arange(int(0.12 * SR)) / SR
    return lp(hp(rng.standard_normal(len(t)), 7000), 11000) * np.exp(-t * (25 if open_ else 70)) * 0.07


def snap():
    t = np.arange(int(0.25 * SR)) / SR
    n = sosfilt(butter(2, [900, 5000], "band", fs=SR, output="sos"), rng.standard_normal(len(t)))
    return n * np.exp(-t * 22) * 0.25


def wind(sec, level=0.05):
    n = rng.standard_normal(int(sec * SR))
    b = np.cumsum(n); b -= np.convolve(b, np.ones(4000) / 4000, "same")  # brownish
    b = sosfilt(butter(2, [180, 1400], "band", fs=SR, output="sos"), b)
    t = np.arange(len(b)) / SR
    b *= 0.6 + 0.4 * np.sin(2 * np.pi * 0.11 * t + 1) * np.sin(2 * np.pi * 0.07 * t)
    return b / (np.abs(b).max() + 1e-9) * level


def bird(f0=3800):
    t = np.arange(int(0.18 * SR)) / SR
    f = f0 + 900 * np.sin(np.pi * t / 0.18) + 300 * np.sin(2 * np.pi * 38 * t)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / 0.18) ** 2 * 0.05


def static(sec):
    n = rng.standard_normal(int(sec * SR))
    t = np.arange(len(n)) / SR
    gate = (np.sin(2 * np.pi * 23 * t) > 0.2) * 0.7 + 0.3
    return sosfilt(butter(2, [1200, 6000], "band", fs=SR, output="sos"), n) * gate * np.minimum(1, t / 0.05) * np.clip((sec - t) / 0.25, 0, 1) * 0.10


def reverb(L, R, wet=0.32, decay=2.2):
    n = int(decay * SR)
    t = np.arange(n) / SR
    out = []
    for x, seed in ((L, 1), (R, 2)):
        ir = np.random.default_rng(seed).standard_normal(n) * np.exp(-t * 6.9 / decay)
        ir = lp(ir, 5000); ir /= np.sqrt((ir ** 2).sum())
        out.append(x * (1 - wet) + fftconvolve(x, ir)[: len(x)] * wet * 1.6)
    return out


def chord(*names):
    return [N(n) for n in names]


def master(tr, sec, path, fade_in=0.4, fade_out=2.0):
    L, R = reverb(tr.L, tr.R)
    n = int(sec * SR)
    L, R = L[:n], R[:n]
    t = np.arange(n) / SR
    env = np.minimum(1, t / fade_in) * np.clip((sec - t) / fade_out, 0, 1)
    st = np.stack([L * env, R * env], 1)
    st = np.tanh(st / (np.abs(st).max() + 1e-9) * 1.3) * 0.82
    wavfile.write(path, SR, (st * 32767).astype(np.int16))


# ---------------------------------------------------------------- mood reel: dreamy, slow build to the sunrise
def mood(path, sec=21.3):
    bar = 3.667  # one bar per shot, so the swell lands on the sunrise at 14.67 s
    beat = bar / 4
    tr = Track(sec)
    prog = [("F3", "A3", "C4", "E4"), ("A2", "E3", "G3", "C4"), ("D3", "F3", "A3", "C4"), ("C3", "E3", "G3", "B3"),
            ("F3", "A3", "C4", "E4", "G4"), ("C3", "G3", "C4", "E4")]
    roots = ["F2", "A1", "D2", "C2", "F2", "C2"]
    arps = [["C5", "E5", "A4", "E5"], ["C5", "E5", "G4", "E5"], ["A4", "D5", "F5", "D5"], ["G4", "B4", "E5", "B4"],
            ["C5", "E5", "G5", "A5"], ["G4", "C5", "E5", "G5"]]
    melody = {4: [(0, "A5", 1.4), (1.5, "G5", 0.8), (2.5, "E5", 1.2), (3.5, "C5", 1.0)], 5: [(0, "E5", 1.2), (1, "D5", 0.8), (2, "C5", 2.0)]}
    tr.add(wind(sec, 0.06), 0, 1.0)
    for i, (ch, rt) in enumerate(zip(prog, roots)):
        at = i * bar
        if at >= sec:
            break
        tr.add(pad(chord(*ch), bar * 1.02, attack=1.2 if i else 2.5, cutoff=1400 + 300 * i), at, 0.9 + 0.12 * (i >= 4))
        if i >= 2:
            tr.add(bass(N(rt), bar), at, 0.9)
        # arpeggio: sparse in bars 0-1, full 8ths from bar 2
        steps = [0, 2] if i < 2 else list(range(8))
        for s in steps:
            nn = arps[i][s % 4]
            tr.add(piano(N(nn), 2.5, vel=0.55 + 0.1 * (s % 2 == 0), bright=0.8), at + s * beat / 2, 0.8, pan=0.3 * np.sin(s))
        for off, nn, d in melody.get(i, []):
            tr.add(piano(N(nn), 4.0, vel=0.95, bright=1.1), at + off * beat, 1.0, pan=-0.15)
    for b in (1.2, 1.5, 5.1, 9.4, 12.2):
        tr.add(bird(3600 + 400 * rng.random()), b, 1.0, pan=0.6 * (rng.random() - 0.5))
    tr.add(piano(N("C4"), 6, 0.7), 20.2 - 1.8, 0.8)
    master(tr, sec, path, fade_out=1.6)


# ---------------------------------------------------------------- net reel: lofi beat -> muffled -> static -> sunrise
def net(path, sec, stages, tdrop):
    bpm = 84
    beat = 60 / bpm
    city = Track(sec)
    prog = [("A2", "E3", "G3", "C4"), ("F2", "C3", "E3", "A3"), ("C3", "G3", "B3", "E4"), ("G2", "D3", "F3", "B3")]
    t = 0.0
    k = 0
    while t < tdrop:
        ch = prog[(k // 4) % 4]
        if k % 4 == 0:
            city.add(pad(chord(*ch), beat * 4, attack=0.2, release=0.6, cutoff=2400), t, 0.8)
            city.add(bass(N(ch[0][:-1] + "1") * 2, beat * 3.5), t, 1.0)
        if k % 4 == 0:
            city.add(kick(), t, 0.9)
        if k % 4 == 2:
            city.add(kick(), t + beat / 2, 0.6)
        if k % 2 == 1:
            city.add(snap(), t, 1.0)
        city.add(hat(), t, 1.0); city.add(hat(), t + beat / 2, 0.6)
        city.add(piano(N(["E5", "G5", "C5", "D5"][k % 4]), 1.6, 0.5), t + beat / 2, 0.6, pan=0.3)
        t += beat; k += 1
    # signal dying: each network step (5G > 4G > 3G > 2G > E) sounds more muffled; E also stutters
    L, R = city.L.copy(), city.R.copy()
    cut = [None, 4200, 1900, 900, 480]
    n = len(L)
    tt = np.arange(n) / SR
    outL, outR = np.zeros(n), np.zeros(n)
    edges = [0.0] + list(stages) + [tdrop + 1]
    for j, c in enumerate(cut):
        fl = L if c is None else lp(L, c) * (1 + 0.15 * j)
        fr = R if c is None else lp(R, c) * (1 + 0.15 * j)
        a, b = edges[j], edges[j + 1]
        w = np.clip((tt - a) / 0.06 + 1, 0, 1) * np.clip((b - tt) / 0.06, 0, 1)
        outL += fl * w; outR += fr * w
    e0 = stages[-1]
    stut = np.where(tt > e0, 0.35 + 0.65 * (np.sin(2 * np.pi * 7 * tt) > -0.2), 1.0)
    L, R = outL * stut, outR * stut
    idrop = int(tdrop * SR)
    gate = np.clip((idrop - np.arange(len(L))) / (0.12 * SR), 0, 1)
    tr = Track(sec)
    tr.L += L * gate; tr.R += R * gate
    tr.add(static(0.55), tdrop - 0.35, 1.0)
    # sunrise: open, warm, slow
    s0 = tdrop + 0.35
    sun = [("F3", "A3", "C4", "E4", "G4"), ("C3", "G3", "C4", "E4"), ("A2", "E3", "G3", "C4")]
    bar = 2.9
    tr.add(wind(sec - tdrop, 0.05), tdrop, 1.0)
    sun.append(("G2", "D3", "G3", "B3"))
    nbars = int(np.ceil((sec - s0) / bar))
    for i in range(nbars):
        ch = sun[i % 4]
        tr.add(pad(chord(*ch), bar, attack=1.4 if i == 0 else 0.8, cutoff=1600), s0 + i * bar, 1.0)
        tr.add(bass(N(["F2", "C2", "A1", "G1"][i % 4]), bar), s0 + i * bar, 0.8)
    mel = [(0.4, "C5"), (1.2, "E5"), (2.0, "G5"), (2.9, "A5"), (4.1, "G5"), (5.2, "E5"), (6.4, "C5"), (7.4, "E5"),
           (8.9, "D5"), (9.8, "G5"), (11.6, "E5"), (12.4, "C5")]
    for j, (off, nn) in enumerate(mel):
        if s0 + off < sec - 1.5:
            tr.add(piano(N(nn), 3.5, 0.85, 1.1), s0 + off, 1.0, pan=0.2 * np.sin(j))
    tr.add(bird(3900), s0 + 1.8, 1.0, pan=0.4); tr.add(bird(3500), s0 + 4.6, 1.0, pan=-0.4)
    master(tr, sec, path, fade_out=1.8)


# ---------------------------------------------------------------- "bruh why" reel: sleepy drone, then a bright drop at the sunrise
def why(path, sec, tswitch):
    tr = Track(sec)
    # setup: low cold drone, a ticking clock and a sleepy two-note piano
    tr.add(pad(chord("D2", "A2", "D3", "F3"), tswitch, attack=0.6, release=0.4, cutoff=700), 0, 1.1)
    tr.add(wind(tswitch, 0.05), 0, 1.0)
    t = 0.3
    while t < tswitch - 0.2:
        tr.add(hat() * 0.8, t, 0.9); t += 0.5
    for off, nn in [(0.4, "F4"), (1.8, "D4"), (3.2, "F4"), (4.4, "E4")]:
        tr.add(lp(piano(N(nn), 2.0, 0.6, 0.6), 1500), off, 0.8)
    # riser into the cut
    rl = 0.9
    tt = np.arange(int(rl * SR)) / SR
    rise = hp(rng.standard_normal(len(tt)), 1500) * (tt / rl) ** 2 * 0.12
    tr.add(rise, tswitch - rl, 1.0)
    # reward: warm major progression with a soft beat, 96 bpm
    bpm = 96; beat = 60 / bpm; bar = beat * 4
    prog = [("C3", "G3", "C4", "E4", "G4"), ("G2", "D3", "G3", "B3", "D4"), ("A2", "E3", "A3", "C4", "E4"), ("F2", "C3", "F3", "A3", "C4")]
    roots = ["C2", "G1", "A1", "F1"]
    arp = [["E5", "G5", "C6", "G5"], ["D5", "G5", "B5", "G5"], ["C5", "E5", "A5", "E5"], ["C5", "F5", "A5", "F5"]]
    tr.add(kick(), tswitch, 1.0)
    tr.add(static(0.08) * 0, tswitch, 0)
    i = 0
    while tswitch + i * bar < sec:
        at = tswitch + i * bar
        k = i % 4
        tr.add(pad(chord(*prog[k]), bar, attack=0.05 if i == 0 else 0.3, release=0.8, cutoff=3200), at, 1.0)
        tr.add(bass(N(roots[k]) * 2, bar * 0.95), at, 1.0)
        for b in range(4):
            if b in (0, 2):
                tr.add(kick(), at + b * beat, 0.75)
            if b in (1, 3):
                tr.add(snap(), at + b * beat, 0.8)
            tr.add(hat(), at + b * beat + beat / 2, 0.8)
        for s in range(8):
            tr.add(piano(N(arp[k][s % 4]), 1.8, 0.6, 1.1), at + s * beat / 2, 0.7, pan=0.35 * np.sin(s))
        i += 1
    tr.add(bird(3900), tswitch + 0.6, 1.0, pan=0.5)
    master(tr, sec, path, fade_in=0.2, fade_out=1.2)


def sport(path, sec, drops):
    """Energetic cricket-show bed, 124 bpm, A minor. Filtered build until the first drop, full groove after.
    drops: times (s) of scene cuts; each gets a crash-like noise hit and a short riser before it."""
    tr = Track(sec)
    rng = np.random.default_rng(7)
    bpm = 124; beat = 60 / bpm; bar = beat * 4
    prog = [("A2", "E3", "A3", "C4", "E4"), ("F2", "C3", "F3", "A3", "C4"), ("C3", "G3", "C4", "E4", "G4"), ("G2", "D3", "G3", "B3", "D4")]
    roots = ["A1", "F1", "C2", "G1"]
    stab = [["A4", "C5", "E5", "A5"], ["F4", "A4", "C5", "F5"], ["G4", "C5", "E5", "G5"], ["G4", "B4", "D5", "G5"]]
    first = drops[0] if drops else 0.0
    i = 0
    while i * bar < sec:
        at = i * bar; k = i % 4
        full = at >= first - 1e-3
        g = 1.0 if full else 0.55
        tr.add(lp(pad(chord(*prog[k]), bar, attack=0.05, release=0.5, cutoff=2600 if full else 900), 3000), at, 0.55 * g)
        for e in range(8):
            tr.add(bass(N(roots[k]) * 2, beat / 2 * 0.9), at + e * beat / 2, (0.9 if full else 0.5))
        for b in range(4):
            tr.add(kick(), at + b * beat, 0.9 if full else 0.6)
            if full and b in (1, 3):
                tr.add(snap(), at + b * beat, 0.9)
            for h in range(2 if not full else 4):
                tr.add(hat(open_=(h == 2)), at + b * beat + h * beat / (2 if not full else 4), 0.55)
        if full:
            for s_ in range(8):
                if s_ in (0, 3, 6):
                    tr.add(piano(N(stab[k][s_ % 4]), 0.5, 0.7, 1.4), at + s_ * beat / 2, 0.5, pan=0.3 * np.sin(s_))
        i += 1
    for d in drops:
        rl = 0.7
        tt = np.arange(int(rl * SR)) / SR
        tr.add(hp(rng.standard_normal(len(tt)), 2000) * (tt / rl) ** 2 * 0.10, max(0.0, d - rl), 1.0)
        cl = 1.2
        tc = np.arange(int(cl * SR)) / SR
        tr.add(hp(rng.standard_normal(len(tc)), 4000) * np.exp(-tc * 4) * 0.12, d, 1.0)
    master(tr, sec, path, fade_in=0.05, fade_out=1.2)


def tom(f0=110, dur=0.9):
    """Big cinematic drum hit (taiko-like): pitched body + a little skin noise."""
    t = np.arange(int(dur * SR)) / SR
    f = f0 * (0.55 + 0.45 * np.exp(-t * 9))
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 5.5)
    skin = lp(rng.standard_normal(len(t)), 1800) * np.exp(-t * 30) * 0.35
    return (body + skin) * 0.7


def strings(freqs, dur, attack=0.25):
    """Bowed-string ensemble: detuned saw-ish stack, slow vibrato, low-passed."""
    t = np.arange(int((dur + 0.8) * SR)) / SR
    s = np.zeros_like(t)
    for f in freqs:
        for d in (-0.09, 0.0, 0.08):
            ff = f * 2 ** (d / 12) * (1 + 0.003 * np.sin(2 * np.pi * 5.2 * t))
            ph = 2 * np.pi * np.cumsum(ff) / SR
            s += sum(np.sin(k * ph) / k for k in range(1, 7))
    env = np.minimum(1, t / attack) * np.clip((dur + 0.8 - t) / 0.8, 0, 1)
    return lp(s * env, 3200) / (len(freqs) * 3) * 0.32


def anthem(path, sec, marks):
    """Emotional cricket anthem.  marks = [sad, rise, xi, tension, hit, cta] (s):
    heartbeat suspense -> sad piano (sad..rise) -> heroic drums + strings (rise..tension, bigger from xi)
    -> ticking-clock tension with a riser and a short gap -> huge hit + triumphant full mix (hit..) -> outro."""
    sad, rise, xi, tension, hit, cta = marks[:6]
    count = marks[6] if len(marks) > 6 else None
    tr = Track(sec)
    bpm = 128; beat = 60 / bpm; bar = beat * 4
    hero = [("C3", "G3", "C4", "E4"), ("G2", "D3", "G3", "B3"), ("A2", "E3", "A3", "C4"), ("F2", "C3", "F3", "A3")]
    roots = ["C2", "G1", "A1", "F1"]
    mel = [["E5", "G5", "C6", "G5"], ["D5", "G5", "B5", "G5"], ["C5", "E5", "A5", "E5"], ["C5", "F5", "A5", "F5"]]
    # 1) hook: heartbeat + dark drone + riser
    t0 = 0.0
    while t0 < sad - 0.3:
        tr.add(kick(), t0, 0.75); tr.add(kick(), t0 + 0.22, 0.5); t0 += 0.86
    tr.add(pad(chord("A2", "E3", "A3"), sad, attack=0.6, release=1.0, cutoff=700), 0, 0.9)
    tt = np.arange(int(1.6 * SR)) / SR
    tr.add(hp(rng.standard_normal(len(tt)), 2500) * (tt / 1.6) ** 2 * 0.12, sad - 1.6, 1.0)
    # 2) sad piano for the lost finals
    for j, (n1, n2) in enumerate([("A4", "C5"), ("F4", "A4")]):
        tr.add(piano(N(n1), 2.5, 0.8, 0.9), sad + j * 0.75, 0.9); tr.add(piano(N(n2), 2.5, 0.6, 0.9), sad + j * 0.75 + 0.02, 0.8)
    tr.add(pad(chord("A2", "E3", "C4"), rise - sad, attack=0.3, release=0.6, cutoff=900), sad, 0.7)
    # 3) heroic groove, rise..tension, plus 5) triumphant reprise hit..end
    def groove(a, b, big):
        i = 0
        while a + i * bar < b - 0.05:
            at = a + i * bar; k = i % 4
            L = min(bar, b - at)
            tr.add(strings(chord(*hero[k]), L, 0.15), at, 0.9 if big else 0.7)
            for e in range(8):
                if at + e * beat / 2 < b: tr.add(bass(N(roots[k]) * 2, beat / 2 * 0.9), at + e * beat / 2, 0.85)
            for bt in range(4):
                tt_ = at + bt * beat
                if tt_ >= b: break
                tr.add(kick(), tt_, 0.9)
                if bt in (1, 3): tr.add(snap(), tt_, 0.95)
                if bt == 0: tr.add(tom(90), tt_, 0.55)
                if big and bt == 2: tr.add(tom(130, 0.5), tt_ + beat / 2, 0.4)
                for h in range(4 if big else 2):
                    tr.add(hat(open_=(h == 2)), tt_ + h * beat / (4 if big else 2), 0.5)
            for e in range(8):
                ta = at + e * beat / 2
                if ta < b: tr.add(piano(N(mel[k][e % 4]), 0.6, 0.65, 1.3), ta, 0.45, pan=0.35 * np.sin(e))
            i += 1
    tr.add(tom(70, 1.4), rise, 1.0)
    groove(rise, xi, False)
    tr.add(tom(70, 1.4), xi, 0.9)
    groove(xi, tension, True)
    # 4) tension: drone + ticking clock + riser, short silence before the hit
    tr.add(pad(chord("A1", "E2", "A2", "D#3"), hit - tension - 0.3, attack=0.4, release=0.2, cutoff=600), tension, 1.0)
    ck = tension
    while ck < (count or hit) - 0.35:
        tr.add(hat(), ck, 1.6); ck += beat / 2
    if count:
        # countdown build: toms that speed up (quarter -> eighth -> sixteenth) into the hit
        tb = count
        while tb < hit - 0.3:
            frac = (tb - count) / max(0.1, hit - count)
            step = beat if frac < 0.4 else (beat / 2 if frac < 0.8 else beat / 4)
            tr.add(tom(100 + 60 * frac, 0.4), tb, 0.45 + 0.5 * frac)
            tr.add(kick(), tb, 0.5 + 0.4 * frac)
            tb += step
    rl = hit - (count or tension) - 0.3
    tension = count or tension
    tt = np.arange(int(rl * SR)) / SR
    tr.add(hp(rng.standard_normal(len(tt)), 1500) * (tt / rl) ** 3 * 0.16, tension, 1.0)
    tr.add(tom(55, 2.5), hit, 1.4); tr.add(kick(), hit, 1.0)
    cl = 2.0; tc = np.arange(int(cl * SR)) / SR
    tr.add(hp(rng.standard_normal(len(tc)), 3500) * np.exp(-tc * 2.5) * 0.16, hit, 1.0)
    tr.add(pad(chord("C4", "E4", "G4", "C5"), sec - hit, attack=0.3, release=1.0, cutoff=3500), hit, 0.7)
    groove(hit + 0.02, sec, True)
    master(tr, sec, path, fade_in=0.05, fade_out=1.6)


if __name__ == "__main__":
    kind, out = sys.argv[1], sys.argv[2]
    if kind == "why":
        why(out, float(sys.argv[3]), float(sys.argv[4]))
    elif kind == "sport":
        sport(out, float(sys.argv[3]), [float(x) for x in sys.argv[4].split(",")] if len(sys.argv) > 4 else [])
    elif kind == "anthem":
        anthem(out, float(sys.argv[3]), [float(x) for x in sys.argv[4].split(",")])
    elif kind == "mood":
        mood(out, float(sys.argv[3]) if len(sys.argv) > 3 else 21.3)
    else:
        net(out, float(sys.argv[3]), [float(x) for x in sys.argv[4].split(",")], float(sys.argv[5]))
