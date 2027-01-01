// Claude Code PreToolUse hook: blocks `remotion render` of a pp-/od- reel without a passing script gate.
import { gateError } from "./needgate.mjs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
let buf = ""; process.stdin.on("data", (d) => (buf += d)); process.stdin.on("end", () => {
  let cmd = ""; try { cmd = JSON.parse(buf).tool_input?.command || ""; } catch {}
  const m = cmd.match(/remotion\s+render\s+(?:\S+\.tsx?\s+)?((?:pp|od)-[\w-]+)/) || cmd.match(/npm run\s+(?:-s\s+)?render\s+--\s+((?:pp|od)-[\w-]+)/);
  if (!m) process.exit(0);
  const err = gateError(root, m[1]);
  if (err) { process.stderr.write(`BLOCKED: ${err}\n(Every reel runs ig-reel hookscore + beats, hookgate, ig-human and the loop map before render.)\n`); process.exit(2); }
});
