/* Checks the GitHub workflows: every action is pinned to a full commit (a tag can be moved to other code, which would
   then run next to the deploy secret or inside the exam app students install), the API deploy installs exactly
   package-lock.json (npm ci), and yt-dlp's checksums must carry the yt-dlp signing key's signature. */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, ".github", "workflows");
const files = fs.readdirSync(dir).filter((f) => /\.ya?ml$/.test(f));
assert.ok(files.length >= 2);
let actions = 0;
for (const f of files) {
  const text = fs.readFileSync(path.join(dir, f), "utf8");
  for (const m of text.matchAll(/^\s*(?:-\s*)?uses:\s*([^\s#]+)/gm)) {
    actions++;
    assert.match(m[1], /^[\w.-]+\/[\w.\/-]+@[0-9a-f]{40}$/, `${f}: ${m[1]} must be pinned to a full commit`);
  }
}

const deploy = fs.readFileSync(path.join(dir, "main_forlab-api-8lay.yml"), "utf8");
assert.match(deploy, /^\s+npm ci$/m, "the deploy installs with npm ci");
assert.doesNotMatch(deploy, /^\s+npm install\b/m);
const yt = deploy.indexOf("yt-dlp_linux"), sig = deploy.indexOf("gpgv --keyring"), sum = deploy.indexOf("sha256sum -c");
assert.ok(yt > 0 && sig > yt && sum > sig, "the signature is checked before yt-dlp's checksum is trusted");

/* the key in the repository is yt-dlp's signing key, by its fingerprint */
const key = path.join(root, "tools", "yt-dlp-signing-key.asc");
assert.ok(fs.existsSync(key));
try {
  const out = execFileSync("gpg", ["--batch", "--with-colons", "--import-options", "show-only", "--import", key], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  assert.match(out, /^fpr:+AC0CBBE6848D6A873464AF4E57CF65933B5A7581:/m, "the yt-dlp signing key's fingerprint");
} catch (error) {
  if (error.code !== "ENOENT") throw error; /* no gpg on this computer: the file is still checked by the deploy */
}

console.log(`Workflow tests passed: ${actions} actions pinned to commits, npm ci, and yt-dlp's signature checked.`);
