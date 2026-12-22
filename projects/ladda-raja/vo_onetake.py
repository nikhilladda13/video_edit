# One continuous ElevenLabs take (natural flow, audio tags acted, not read). Key comes from the environment.
import base64, json, os, subprocess, sys, urllib.request, urllib.error
TEXT = """[excited] रुकिए! [curious] ये सिर्फ़ आम नहीं है... [pause] [dramatic] ये... राजा है!
[warm] रत्नागिरी और देवगढ़ का असली अल्फ़ॉन्सो। [soft] वो ख़ुशबू... जो डिब्बा खुलते ही पूरे घर में फैल जाए।
[excited] और एक कट... अंदर पूरा सोना! [pause] [confident] हर किसी के लिए नहीं... [warm] उनके लिए, जिन्हें सबसे अच्छा चाहिए।
[confident] लड्ढाज़ अल्फ़ॉन्सो मैंगोज़, सीधा आपके घर तक। [warm] सीज़न जल्द शुरू होने वाला है... [excited] फ़ॉलो कीजिए!"""
for model in ("eleven_v4", "eleven_v3"):
    req = urllib.request.Request("https://api.elevenlabs.io/v1/text-to-speech/Ms9OTvWb99V6DwRHZn6q/with-timestamps?output_format=mp3_44100_128",
        data=json.dumps({"text": TEXT, "model_id": model}).encode(), headers={"xi-api-key": "proxy-injected", "Content-Type": "application/json"}, method="POST")
    try:
        d = json.load(urllib.request.urlopen(req, timeout=240)); print("model", model); break
    except urllib.error.HTTPError as e:
        print(model, e.code, e.read()[:250])
else: sys.exit(1)
open("/tmp/claude-0/s/501495830550/scratchpad/t/one.mp3", "wb").write(base64.b64decode(d["audio_base64"]))
al = d.get("alignment") or d["normalized_alignment"]
words, cur, s, e, depth = [], "", None, None, 0
for c, a, b in zip(al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]):
    if c == "[": depth += 1
    if depth:
        if c == "]": depth -= 1
        continue
    if c.isspace():
        if cur: words.append({"word": cur.strip(".!?,।"), "start": s, "end": e})
        cur = ""
        continue
    if not cur: s = a
    cur += c; e = b
if cur: words.append({"word": cur.strip(".!?,।"), "start": s, "end": e})
words = [w for w in words if w["word"]]
json.dump(words, open("public/reels/ladda-raja/voice.words.json", "w"), ensure_ascii=False, indent=1)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "/tmp/claude-0/s/501495830550/scratchpad/t/one.mp3", "-af", "loudnorm=I=-16:TP=-1.5", "-ar", "48000", "public/reels/ladda-raja/vo.wav"], check=True)
print(len(words), "words,", words[-1]["end"], "s")
