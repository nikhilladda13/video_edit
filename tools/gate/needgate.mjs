// Returns an error string if reel <id> (pp-/od-) has no passing script gate, else "".
import fs from "node:fs"; import path from "node:path";
export function gateError(root, id) {
  if (!/^(pp|od)-/.test(id)) return "";
  const s = path.join(root, "projects", id, "s.txt"), g = path.join(root, "projects", id, "gate.md");
  if (!fs.existsSync(g)) return `No script gate for ${id}. Run: tools/gate/scriptgate.sh ${id}`;
  if (fs.existsSync(s) && fs.statSync(s).mtimeMs > fs.statSync(g).mtimeMs) return `Script changed after the gate. Re-run: tools/gate/scriptgate.sh ${id}`;
  return "";
}
