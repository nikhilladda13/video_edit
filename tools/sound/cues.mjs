// Automatic sound design. Usage: npm run sound -- <reel-id> [--key E-minor] [--max 90]
//  1. Renders the reel once, small and silent, with the cue probe on: every frame logs where every
//     image, SVG and text box is (src/components/cueProbe.tsx).
//  2. tools/sound/score.py finds the exact frame of every appear / move / land / count, picks a sound
//     for each, synthesises the sounds in code (no samples), and mixes them into one track.
// Writes: public/reels/<id>/sfx.wav, projects/<id>/cues.json, out/<id>/sound/cuesheet.png
// Then play it in the reel with <SoundTrack id="<id>" /> (from src/motion).
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { ensureBrowser, openBrowser, renderMedia, selectComposition } from "@remotion/renderer";
import { browserFlag, fallbackBrowser } from "../browser.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const args = process.argv.slice(2);
const id = args.find((a) => !a.startsWith("--"));
if (!id) { console.error("Usage: npm run sound -- <reel-id> [--key E-minor] [--max 90]"); process.exit(1); }
const dir = path.join(root, "out", id, "sound");
fs.mkdirSync(dir, { recursive: true });
const logPath = path.join(dir, "probe.jsonl");

let browserExecutable = browserFlag() || undefined;
const open = async () => { await ensureBrowser({ browserExecutable }); return openBrowser("chrome", { browserExecutable }); };
let browser;
try { browser = await open(); } catch (e) {
  const fb = fallbackBrowser(); if (!fb) throw e;
  browserExecutable = fb; browser = await open();
}

console.log("Bundling...");
const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts"), publicDir: path.join(root, "public") });
const inputProps = { cueProbe: true };
const composition = await selectComposition({ serveUrl, id, inputProps, puppeteerInstance: browser });
const lines = new Map();
console.log(`Reading every frame of ${id} (${composition.durationInFrames} frames)...`);
await renderMedia({
  composition, serveUrl, inputProps, puppeteerInstance: browser, codec: "h264", muted: true, scale: 0.25,
  concurrency: 2, outputLocation: path.join(dir, "probe.mp4"),
  onBrowserLog: (l) => { if (l.text.startsWith("REEL_CUE ")) { const j = JSON.parse(l.text.slice(9)); lines.set(j.frame, l.text.slice(9)); } },
  onProgress: ({ progress }) => process.stdout.write(`\r  ${Math.round(progress * 100)}%`),
});
await browser.close({ silent: true });
console.log(`\n  ${lines.size} frames read.`);
fs.writeFileSync(logPath, [...lines.keys()].sort((a, b) => a - b).map((k) => lines.get(k)).join("\n") + "\n");
fs.rmSync(path.join(dir, "probe.mp4"), { force: true });

const py = fs.existsSync(path.join(root, "tools/.venv/bin/python")) ? path.join(root, "tools/.venv/bin/python") : "python3";
const r = spawnSync(py, [path.join(root, "tools/sound/score.py"), id, "--fps", String(composition.fps), "--frames", String(composition.durationInFrames), ...args.filter((a) => a !== id)], { cwd: root, stdio: "inherit" });
process.exit(r.status ?? 1);
