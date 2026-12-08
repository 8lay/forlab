/* Every file in api/ must be used by server.js (directly or through another api/ file). An unused copy of a route
   (api/messages.js was one) keeps old, weaker rules that nobody checks, and is easy to wire up again by mistake. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const used = new Set();
function walk(file) {
  const full = path.resolve(file);
  if (used.has(full)) return;
  used.add(full);
  const text = fs.readFileSync(full, "utf8");
  for (const m of text.matchAll(/(?:from|import)\s*\(?\s*["'](\.{1,2}\/[^"']+)["']/g)) {
    const next = path.resolve(path.dirname(full), m[1]);
    if (next.endsWith(".js") && fs.existsSync(next)) walk(next);
  }
}
walk(path.join(root, "server.js"));
const unused = fs.readdirSync(path.join(root, "api")).filter((f) => f.endsWith(".js") && !used.has(path.join(root, "api", f)));
assert.deepEqual(unused, [], "files in api/ that server.js never uses: " + unused.join(", "));
console.log(`API files test passed: all ${used.size - 1} files server.js loads are in use, and api/ has no unused files.`);
