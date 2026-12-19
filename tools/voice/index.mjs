// Voice step. 100% free providers, no API keys. Usage:
//   npm run voice -- <reel-id>                          (same as --provider edge)
//   npm run voice -- <reel-id> --provider edge          [--voice hi-IN-SwaraNeural] [--rate +10%] [--pitch +0Hz] [--max-pause 0.35] (0 = keep pauses)
//   npm run voice -- <reel-id> --provider kokoro        [--voice am_michael] [--speed 1.05] [--lang en-us|en-gb|hi]
//   npm run voice -- <reel-id> --provider own           [--file ~/Downloads/my-recording.m4a]
//   npm run voice -- --list edge [--filter hi-IN]       (or: --list kokoro)
// Reads  projects/<id>/voice.txt  (exactly what should be spoken)
// Writes public/reels/<id>/vo.wav  (+ voice.words.json with exact word times when the provider is edge)
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { root } from "../env.mjs";

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };
const valueFlags = new Set(["--max-pause", "--provider", "--voice", "--rate", "--pitch", "--speed", "--lang", "--file", "--list", "--filter"]);
const id = args.find((a, i) => !a.startsWith("--") && !valueFlags.has(args[i - 1]));
const provider = opt("provider", process.env.VOICE_PROVIDER || "edge");

const py = path.join(root, "tools/.venv/bin/python");
const tts = path.join(root, "tools/voice/free_tts.py");
const needPy = () => {
  if (!fs.existsSync(py)) { console.error("Python tools are not installed yet. Run once: npm run setup"); process.exit(1); }
};

if (args.includes("--list")) {
  needPy();
  const engine = opt("list", "edge");
  const r = spawnSync(py, [tts, engine, "--list", ...(opt("filter") ? ["--filter", opt("filter")] : [])], { stdio: "inherit" });
  process.exit(r.status ?? 1);
}

if (!id || !["edge", "kokoro", "own"].includes(provider)) {
  console.error("Usage: npm run voice -- <reel-id> [--provider edge|kokoro|own]  (see README)");
  process.exit(1);
}
const outDir = path.join(root, "public/reels", id);
fs.mkdirSync(outDir, { recursive: true });
const out = path.join(outDir, "vo.wav");
const wordsOut = path.join(outDir, "voice.words.json");
const textFile = path.join(root, "projects", id, "voice.txt");
const text = fs.existsSync(textFile) ? fs.readFileSync(textFile, "utf8").trim() : "";

const toWav = (input, output, extra = []) => {
  const r = spawnSync("ffmpeg", ["-y", "-v", "error", "-i", input, "-ac", "1", "-ar", "44100", ...extra, output], { encoding: "utf8" });
  if (r.status !== 0) { console.error("ffmpeg failed (is it installed?):", r.stderr); process.exit(1); }
};
const loudnorm = ["-af", "loudnorm=I=-16:TP=-1.5:LRA=11"];
const done = () => {
  const p = spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out], { encoding: "utf8" });
  const secs = parseFloat(p.stdout);
  console.log(`Wrote ${out}${secs ? ` (${secs.toFixed(1)} s)` : ""}`);
  if (secs > 60) console.log("Warning: longer than 60 s. Tighten the script.");
  console.log(`Next: npm run sync -- ${id}`);
};

// A new voice makes old word times wrong.
if (fs.existsSync(wordsOut)) fs.rmSync(wordsOut);

if (provider === "own") {
  const file = opt("file", "");
  if (file) toWav(path.resolve(file.replace(/^~/, process.env.HOME || "~")), out, loudnorm);
  else if (!fs.existsSync(out)) { console.error(`Put your recording at ${out} (or pass --file <path>). Any format ffmpeg reads is fine.`); process.exit(1); }
  done();
  process.exit(0);
}

if (!text) { console.error(`${textFile} is empty or missing. Write the spoken text there first.`); process.exit(1); }
needPy();

const pass = (names) => names.flatMap((n) => (opt(n) ? [`--${n}`, opt(n)] : []));
const raw = path.join(outDir, provider === "edge" ? "_raw.mp3" : "_raw.wav");
const a = [tts, provider, "--text-file", textFile, "--out", raw];
if (provider === "edge") {
  a.push("--words-out", wordsOut, "--rate", opt("rate", process.env.EDGE_RATE || "+10%"), "--max-pause", opt("max-pause", process.env.EDGE_MAX_PAUSE || "0.35"), ...pass(["pitch"]));
  const v = opt("voice", process.env.EDGE_VOICE);
  if (v) a.push("--voice", v);
} else {
  a.push(...pass(["speed", "lang"]));
  const v = opt("voice", process.env.KOKORO_VOICE);
  if (v) a.push("--voice", v);
}
const r = spawnSync(py, a, { stdio: "inherit" });
if (r.status !== 0) {
  if (provider === "edge") console.error("Edge TTS failed (it needs internet). Offline option: --provider kokoro");
  process.exit(1);
}
// Same loudness for every provider (loudnorm does not change timing).
toWav(raw, out, loudnorm);
fs.rmSync(raw);
done();
