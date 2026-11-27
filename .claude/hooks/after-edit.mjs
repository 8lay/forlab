#!/usr/bin/env node
/* Claude Code hook (PostToolUse on Edit / MultiEdit / Write): catches mistakes right after an edit.
     content/<subject>/lecture-x-y.js, extra-x-y.js  → node tools/check-content.mjs --subject <subject> x.y  (what the deploy checks)
     docs/subjects/<id>/rules.json                   → node tools/test-playbooks.mjs  (only known rules)
     server.js, api/*.js, tools/*.mjs                → node --check  (the file still parses)
     theme.js                                        → compared with ../forlab-interactive/theme.js (byte-identical)
   A failure exits with code 2, so Claude sees the message and fixes it. */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
let input = {};
try { input = JSON.parse(fs.readFileSync(0, "utf8") || "{}"); } catch { process.exit(0); }
const target = input.tool_input && (input.tool_input.file_path || input.tool_input.path);
if (!target) process.exit(0);
const file = path.resolve(root, target);
const rel = path.relative(root, file).split(path.sep).join("/");

function run(args, label) {
  try {
    execFileSync(process.execPath, args, { cwd: root, stdio: ["ignore", "pipe", "pipe"] });
    return null;
  } catch (error) {
    return `${label} failed after editing ${rel}:\n${String(error.stdout || "")}${String(error.stderr || "")}`.trim();
  }
}

let problem = null;
const lecture = rel.match(/^content\/([^/]+)\/(?:lecture|extra)-(\d+)-(\d+)\.js$/);
if (lecture) problem = run([path.join(root, "tools/check-content.mjs"), "--subject", lecture[1], `${lecture[2]}.${lecture[3]}`], `check-content ${lecture[1]} ${lecture[2]}.${lecture[3]}`);
else if (/^docs\/subjects\/[^/]+\/rules\.json$/.test(rel)) problem = run([path.join(root, "tools/test-playbooks.mjs")], "test-playbooks");
else if (/^(server\.js|api\/[\w.-]+\.js|tools\/[\w.-]+\.mjs)$/.test(rel)) problem = run(["--check", file], "node --check");
else if (rel === "theme.js") {
  const other = path.resolve(root, "../forlab-interactive/theme.js");
  if (fs.existsSync(other) && !fs.readFileSync(other).equals(fs.readFileSync(file))) {
    problem = "theme.js now differs from ../forlab-interactive/theme.js. The two copies must be byte-identical: " +
      "make the same change there (or copy this file over) and ship both repositories.";
  }
}
if (problem) { process.stderr.write(problem + "\n"); process.exit(2); }
process.exit(0);
