"""Directed voice: speak a script line by line, each line with its own delivery.

The free Edge voice reads flat when it gets one long text. Here every line gets its own
speed, pitch, volume and the pause after it, so hooks lift, punchlines land after a
silent beat, and soft lines slow down. Output matches the normal voice step:
vo.wav + voice.words.json (exact word times), and voice.txt / captions.txt.

Script format (projects/<id>/direction.txt), one spoken line per row:
    hook   | Pehli salary. Battees hazaar rupaye.
    beat 0.6
    punch  | Khatam.
    soft rate=-10% | Sach batao...
A row is "<style> [rate=..] [pitch=..] [vol=..] [after=..] | text".  "beat <sec>" adds silence.
Styles: hook, normal, fast, punch, soft, cliff (see STYLES). Lines starting with # are notes.

Providers: --provider edge (free, default) or --provider elevenlabs (paid Starter plan;
--voice is the ElevenLabs voice ID, delivery per style comes from elevenlabs_tts.STYLE_SETTINGS;
rate=/pitch=/vol= only apply to Edge, speed=0.7-1.2 overrides ElevenLabs speed for a line).
"""
import argparse, re, asyncio, json, os, subprocess, sys, tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from free_tts import use_env_ca_bundle  # noqa: E402
from elevenlabs_tts import STYLE_SETTINGS as STYLE_11, is_cached, load_env, speak as speak_11  # noqa: E402

SR = 24000
STYLES = {
    #          rate     pitch    vol     pause after (s)
    "hook":   ("+28%", "+6Hz",  "+10%", 0.30),
    "normal": ("+24%", "+0Hz",  "+0%",  0.20),
    "fast":   ("+34%", "+2Hz",  "+0%",  0.12),
    "punch":  ("+8%",  "-4Hz",  "+12%", 0.45),
    "soft":   ("+6%",  "-3Hz",  "-12%", 0.35),
    "cliff":  ("+2%",  "-5Hz",  "-8%",  0.20),
}


def parse(path):
    rows = []
    for raw in Path(path).read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        if line.startswith("beat"):
            rows.append(("beat", float(line.split()[1])))
            continue
        head, text = [p.strip() for p in line.split("|", 1)]
        cap = text
        if "||" in text:
            text, cap = [p.strip() for p in text.split("||", 1)]
        parts = head.split()
        style = parts[0]
        rate, pitch, vol, after = STYLES[style]
        extra_speed = None
        for kv in parts[1:]:
            k, v = kv.split("=")
            if k == "rate": rate = v
            elif k == "pitch": pitch = v
            elif k == "vol": vol = v
            elif k == "after": after = float(v)
            elif k == "speed": extra_speed = float(v)
        rows.append(("say", dict(text=text, cap=cap, rate=rate, pitch=pitch, vol=vol, after=after, style=style, speed=extra_speed)))
    return rows


def squeeze(clip, words, max_gap, floor_db=-34.0):
    """Shorten every silent stretch inside a clip (by audio level) to max_gap seconds; shift word times to match."""
    import array
    smp = array.array("h"); smp.frombytes(clip)
    hop = int(SR * 0.01)
    n = len(smp) // hop
    if n == 0:
        return clip, words
    lv = []
    for k in range(n):
        seg = smp[k * hop:(k + 1) * hop]
        lv.append(max(abs(v) for v in seg))
    peak = max(lv) or 1
    import math
    quiet = [20 * math.log10((v or 1) / peak) < floor_db for v in lv]
    cuts = []  # (start_s, end_s) removed
    k = 0
    while k < n:
        if quiet[k]:
            j = k
            while j < n and quiet[j]:
                j += 1
            dur = (j - k) * 0.01
            if k == 0 and dur > 0.04:
                cuts.append((0.0, max(0.0, j * 0.01 - 0.10)))  # leading silence (keep the attack)
            elif j == n and dur > 0.06:
                cuts.append((k * 0.01 + 0.05, n * 0.01))     # trailing silence
            elif dur > max_gap and k > 0:
                keep = max_gap / 2
                cuts.append((k * 0.01 + keep, j * 0.01 - keep))
            k = j
        else:
            k += 1
    if not cuts:
        return clip, words
    out = bytearray(); cur = 0
    for a0, a1 in cuts:
        out += clip[int(cur * SR) * 2:int(a0 * SR) * 2]; cur = a1
    if cur < len(clip) / 2 / SR:
        out += clip[int(cur * SR) * 2:]
    def mv(t):
        sh = 0.0
        for a0, a1 in cuts:
            if t >= a1: sh += a1 - a0
            elif t > a0: sh += t - a0
        return t - sh
    return bytes(out), [{"word": w["word"], "start": mv(w["start"]), "end": mv(w["end"])} for w in words]


async def speak(text, voice, rate, pitch, vol, mp3):
    import edge_tts
    for attempt in range(4):
        try:
            com = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch, volume=vol, boundary="WordBoundary",
                                       proxy=os.environ.get("HTTPS_PROXY") or None)
            words = []
            with open(mp3, "wb") as f:
                async for ch in com.stream():
                    if ch["type"] == "audio":
                        f.write(ch["data"])
                    elif ch["type"] == "WordBoundary":
                        s = ch["offset"] / 1e7
                        words.append({"word": ch["text"], "start": s, "end": s + ch["duration"] / 1e7})
            if words:
                return words
        except Exception as e:  # transient service drops
            print(f"  retry {attempt + 1}: {e}")
        await asyncio.sleep(3 * (attempt + 1))
    raise SystemExit(f"Edge TTS failed for: {text}")


def to_pcm(mp3):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", mp3, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True)
    return r.stdout


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--script", required=True)
    ap.add_argument("--out-dir", required=True)
    ap.add_argument("--project-dir", required=True, help="writes voice.txt and captions.txt here")
    ap.add_argument("--provider", choices=["edge", "elevenlabs"], default=os.environ.get("VOICE_PROVIDER_DIRECTED", "edge"))
    ap.add_argument("--voice", default=None, help="Edge voice name, or ElevenLabs voice ID (default from ELEVENLABS_VOICE_ID)")
    ap.add_argument("--model", default=None, help="ElevenLabs model (default eleven_multilingual_v2)")
    ap.add_argument("--boost", type=int, default=0, help="add this many percent to every line's rate")
    ap.add_argument("--dry-run", action="store_true", help="ElevenLabs: only print which lines are new and the credits they cost")
    ap.add_argument("--max-gap", type=float, default=0.32, help="longest pause the voice may keep inside one line")
    a = ap.parse_args()
    use_env_ca_bundle()
    load_env(Path(__file__).resolve().parents[2])
    if a.provider == "elevenlabs":
        a.voice = a.voice or os.environ.get("ELEVENLABS_VOICE_ID")
        if not a.voice:
            raise SystemExit("Give --voice <ElevenLabs voice ID> or set ELEVENLABS_VOICE_ID.")
    else:
        a.voice = a.voice or "hi-IN-SwaraNeural"
    rows = parse(a.script)
    if a.provider == "elevenlabs":
        says = [v for k, v in rows if k == "say"]
        new = []
        for j, v in enumerate(says):
            sp = v["speed"] if v["speed"] is not None else (STYLE_11[v["style"]]["speed"] * (1 + a.boost / 100) if v["style"] in STYLE_11 else None)
            if not is_cached(a.voice, text=v["text"], style=v["style"], model=a.model, speed=sp,
                             previous_text=says[j - 1]["text"] if j else None, next_text=says[j + 1]["text"] if j + 1 < len(says) else None):
                new.append(v["text"])
        print(f"ElevenLabs: {len(new)} of {len(says)} lines are new, about {sum(len(t) for t in new)} credits; the rest come from the cache.")
        for t in new:
            print("  new:", t[:70])
        if a.dry_run:
            return
        # Credit lock (user, 1 Jan 2027: credits wasted on reels that flopped). Any paid line needs the
        # user's explicit OK, written as projects/<id>/voice-approved.txt AFTER the last change to the script.
        ok = Path(a.project_dir) / "voice-approved.txt"
        if new and (not ok.exists() or ok.stat().st_mtime < Path(a.script).stat().st_mtime):
            raise SystemExit(f"BLOCKED: {len(new)} new ElevenLabs lines (~{sum(len(t) for t in new)} credits) but no user approval. "
                             f"Show the user the silent cut + credit cost, and only after they say yes write {ok} "
                             "(quote their words and the date in it). It must be newer than the direction script.")
    out = Path(a.out_dir); out.mkdir(parents=True, exist_ok=True)
    pcm = bytearray(int(0.15 * SR) * 2)  # small lead-in
    words, texts, caps = [], [], []
    tmp = tempfile.mkdtemp()
    for i, (kind, val) in enumerate(rows):
        if kind == "beat":
            pcm += bytes(int(val * SR) * 2)
            continue
        mp3 = f"{tmp}/l{i}.mp3"
        rate = f"{int(val['rate'].rstrip('%')) + a.boost:+d}%"
        val["rate"] = rate
        if a.provider == "elevenlabs":
            says = [v for k, v in rows if k == "say"]
            j = next(n for n, v in enumerate(says) if v is val)
            sp = val["speed"] if val["speed"] is not None else (STYLE_11[val["style"]]["speed"] * (1 + a.boost / 100) if val["style"] in STYLE_11 else None)
            audio_mp3, ws = speak_11(val["text"], a.voice, style=val["style"], model=a.model, speed=sp,
                                     previous_text=says[j - 1]["text"] if j else None,
                                     next_text=says[j + 1]["text"] if j + 1 < len(says) else None)
            Path(mp3).write_bytes(audio_mp3)
            val["rate"] = f"x{sp:.2f}" if sp else "-"
        else:
            ws = asyncio.run(speak(val["text"], a.voice, rate, val["pitch"], val["vol"], mp3))
        audio = to_pcm(mp3)
        # trim the clip to its spoken part (small margins) so pauses are only the ones we direct
        a0 = max(0.0, ws[0]["start"] - 0.16); a1 = min(len(audio) / 2 / SR, ws[-1]["end"] + 0.12)
        # cap the voice's own sentence breaks inside a line (Edge adds ~0.8 s after each "."),
        # so the only long silences are the ones written in the script
        segs, shift, cur = [], 0.0, a0
        local = []
        for j, w in enumerate(ws):
            if j > 0:
                gap = w["start"] - ws[j - 1]["end"]
                if gap > a.max_gap:
                    cut_from = ws[j - 1]["end"] + a.max_gap / 2
                    cut_to = w["start"] - a.max_gap / 2
                    segs.append((cur, cut_from)); cur = cut_to; shift += cut_to - cut_from
            local.append({"word": w["word"], "start": w["start"] - a0 - shift, "end": w["end"] - a0 - shift})
        segs.append((cur, a1))
        clip = b"".join(audio[int(x * SR) * 2: int(y * SR) * 2] for x, y in segs)
        clip, local = squeeze(clip, local, a.max_gap)
        base = len(pcm) / 2 / SR
        for w in local:
            words.append({"word": w["word"], "start": round(base + w["start"], 3), "end": round(base + w["end"], 3)})
        pcm += clip
        pcm += bytes(int(val["after"] * SR) * 2)
        texts.append(re.sub(r"\[[^\]]*\]\s*", "", val["text"]))
        caps.append(val["cap"])
        print(f"  {val['style']:6} {val['rate']:>5} {val['pitch']:>5} | {val['text']}")
    pcm += bytes(int(0.5 * SR) * 2)
    raw = f"{tmp}/all.pcm"; Path(raw).write_bytes(bytes(pcm))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", raw,
                    "-af", "loudnorm=I=-15:TP=-1.5:LRA=9", "-ar", "48000", str(out / "vo.wav")], check=True)
    (out / "voice.words.json").write_text(json.dumps(words, ensure_ascii=False, indent=2), encoding="utf-8")
    pd = Path(a.project_dir); pd.mkdir(parents=True, exist_ok=True)
    text = " ".join(texts)
    (pd / "voice.txt").write_text(text + "\n", encoding="utf-8")
    (pd / "captions.txt").write_text(" ".join(caps) + "\n", encoding="utf-8")
    print(f"Wrote {out/'vo.wav'} ({len(pcm)/2/SR:.1f} s), {len(words)} words")


if __name__ == "__main__":
    main()
