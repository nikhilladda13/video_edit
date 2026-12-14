// Render a page kit (profile picture, highlight covers, launch post) as PNGs.
// Usage: npm run page -- <prefix> [outDir]    e.g. npm run page -- pp out/paisa-plot
import { spawnSync } from "node:child_process";
const [prefix = "pp", outDir = "out/paisa-plot"] = process.argv.slice(2);
const browser = process.env.BROWSER_EXECUTABLE;
const list = spawnSync("npx", ["remotion", "compositions", "--quiet", ...(browser ? [`--browser-executable=${browser}`] : [])], { encoding: "utf8" });
const ids = (list.stdout || "").split(/\s+/).filter((s) => s.startsWith(`${prefix}-`));
if (!ids.length) { console.error(`No compositions starting with "${prefix}-"`); process.exit(1); }
for (const id of ids) {
  const out = `${outDir}/${id.replace(`${prefix}-`, "")}.png`;
  const r = spawnSync("npx", ["remotion", "still", id, out, ...(browser ? [`--browser-executable=${browser}`] : [])], { stdio: ["ignore", "ignore", "inherit"] });
  console.log(r.status === 0 ? `ok  ${out}` : `FAIL ${id}`);
}
