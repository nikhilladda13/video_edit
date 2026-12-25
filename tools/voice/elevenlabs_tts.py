"""ElevenLabs text-to-speech for the reel voice step (paid Starter plan, chosen by the user).

The key is read from ELEVENLABS_API_KEY (environment, or the project's .env, loaded here).
It is never written to files or printed. Word timings come from the /with-timestamps endpoint.
"""
import base64, hashlib, json, os, re, time, urllib.error, urllib.request
from pathlib import Path

API = "https://api.elevenlabs.io/v1"
DEFAULT_MODEL = "eleven_multilingual_v2"

# Delivery per script style. stability: lower = more expressive; style: exaggeration; speed: 0.7-1.2.
STYLE_SETTINGS = {
    "hook":   {"stability": 0.32, "similarity_boost": 0.8, "style": 0.55, "speed": 1.08},
    "normal": {"stability": 0.45, "similarity_boost": 0.8, "style": 0.35, "speed": 1.06},
    "fast":   {"stability": 0.45, "similarity_boost": 0.8, "style": 0.35, "speed": 1.15},
    "punch":  {"stability": 0.40, "similarity_boost": 0.8, "style": 0.60, "speed": 0.98},
    "soft":   {"stability": 0.60, "similarity_boost": 0.8, "style": 0.25, "speed": 0.95},
    "cliff":  {"stability": 0.55, "similarity_boost": 0.8, "style": 0.40, "speed": 0.93},
}


# eleven_v3 (most expressive) takes emotion tags in the text, e.g. "[excited]", "[whispers]", "[sighs]".
# Its stability must be 0.0 (creative), 0.5 (natural) or 1.0 (robust).
V3_STABILITY = {"hook": 0.0, "punch": 0.0, "cliff": 0.0, "fast": 0.5, "normal": 0.5, "soft": 0.5}
TAG = re.compile(r"^\[[^\]]*\]$")


def load_env(root: Path):
    """Load KEY=VALUE pairs from <root>/.env into os.environ (only keys not already set)."""
    env = root / ".env"
    if not env.exists():
        return
    for line in env.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


def api_key():
    key = os.environ.get("ELEVENLABS_API_KEY")
    if not key:
        raise SystemExit("ELEVENLABS_API_KEY is not set (environment or .env).")
    return key


# Every line ElevenLabs makes is kept in tools/voice/cache (committed), keyed by text + voice + model + settings.
# Re-running a script only pays for lines that changed. ELEVENLABS_FRESH=1 forces new takes.
CACHE = Path(__file__).parent / "cache"


def build_body(text, style="normal", model=None, speed=None, previous_text=None, next_text=None):
    settings = dict(STYLE_SETTINGS.get(style, STYLE_SETTINGS["normal"]))
    if speed is not None:
        settings["speed"] = max(0.7, min(1.2, speed))
    model = model or os.environ.get("ELEVENLABS_MODEL", DEFAULT_MODEL)
    v3 = model.startswith("eleven_v3")
    if v3:
        settings = {"stability": V3_STABILITY.get(style, 0.5), "similarity_boost": 0.8, "speed": settings["speed"]}
    body = {"text": text, "model_id": model, "voice_settings": settings}
    if previous_text and not v3:
        body["previous_text"] = previous_text
    if next_text and not v3:
        body["next_text"] = next_text
    return body


def cache_path(body, voice_id):
    k = hashlib.sha256(json.dumps([voice_id, body], sort_keys=True, ensure_ascii=False).encode()).hexdigest()[:24]
    return CACHE / f"{k}.json"


def is_cached(voice_id, **kw):
    return cache_path(build_body(**kw), voice_id).exists() and not os.environ.get("ELEVENLABS_FRESH")


def speak(text, voice_id, style="normal", model=None, speed=None, previous_text=None, next_text=None):
    """Return (mp3_bytes, words) where words = [{word, start, end}] in seconds."""
    body = build_body(text, style, model, speed, previous_text, next_text)
    cp = cache_path(body, voice_id)
    if cp.exists() and not os.environ.get("ELEVENLABS_FRESH"):
        d = json.loads(cp.read_text())
    else:
        d = _request(body, voice_id)
        CACHE.mkdir(exist_ok=True)
        cp.write_text(json.dumps({"audio_base64": d["audio_base64"], "alignment": d.get("alignment") or d.get("normalized_alignment")}))
    return _parse(d)


def _request(body, voice_id):
    req = urllib.request.Request(
        f"{API}/text-to-speech/{voice_id}/with-timestamps?output_format=mp3_44100_128",
        data=json.dumps(body).encode("utf-8"),
        headers={"xi-api-key": api_key(), "Content-Type": "application/json", "Accept": "application/json"},
        method="POST",
    )
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                d = json.loads(r.read())
            break
        except urllib.error.HTTPError as e:
            msg = e.read().decode("utf-8", "replace")[:300]
            if e.code in (429, 500, 502, 503) and attempt < 3:
                print(f"  retry {attempt + 1}: HTTP {e.code}")
                time.sleep(3 * (attempt + 1))
                continue
            raise SystemExit(f"ElevenLabs error {e.code}: {msg}")
    return d


def _parse(d):
    audio = base64.b64decode(d["audio_base64"])
    al = d.get("alignment") or d.get("normalized_alignment") or {}
    chars, st, en = al.get("characters", []), al.get("character_start_times_seconds", []), al.get("character_end_times_seconds", [])
    words, cur, s0, e0, depth = [], "", None, None, 0
    for c, a, b in zip(chars, st, en):
        if c == "[":
            depth += 1
        if depth:  # inside an emotion tag such as "[dramatic pause]": not spoken
            if c == "]":
                depth -= 1
            continue
        if c.isspace():
            if cur:
                words.append({"word": cur, "start": s0, "end": e0})
            cur, s0 = "", None
            continue
        if s0 is None:
            s0 = a
        cur += c
        e0 = b
    if cur:
        words.append({"word": cur, "start": s0, "end": e0})
    words = [x for x in words if not TAG.match(x["word"])]  # emotion tags are not spoken
    return audio, words
