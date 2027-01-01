// Usage: npm run render -- <CompositionId> [out.mp4]
//   npm run render -- Demo                -> out/Demo.mp4
//   npm run render -- my-reel out/my.mp4
// Retries with your installed Google Chrome if Remotion's own browser cannot start.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { browserFlag, fallbackBrowser } from "./browser.mjs";
import { gateError } from "./gate/needgate.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [id, outArg] = process.argv.slice(2);
if (!id) { console.error("Usage: npm run render -- <CompositionId> [out.mp4]"); process.exit(1); }
{ const e = gateError(root, id); if (e) { console.error("BLOCKED: " + e); process.exit(1); } }
const out = outArg || `out/${id}.mp4`;
fs.mkdirSync(path.dirname(path.join(root, out)), { recursive: true });

const run = (browser) =>
  spawnSync("npx", ["remotion", "render", id, out, "--crf=18", "--concurrency=1", "--gl=angle", ...(browser ? [`--browser-executable=${browser}`] : [])], { cwd: root, stdio: "inherit" });

let r = run(browserFlag());
if (r.status !== 0 && !browserFlag() && fallbackBrowser()) {
  console.log("\nRetrying with your installed Chrome...\n");
  r = run(fallbackBrowser());
}
// One worker avoids one-frame tile glitches seen with parallel rendering; then scan every frame for them.
if (r.status === 0) spawnSync("python3", [path.join(root, "tools/glitchscan.py"), path.join(root, out)], { cwd: root, stdio: "inherit" });
process.exit(r.status ?? 1);
