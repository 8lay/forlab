#!/usr/bin/env node
/* Claude Code hook (PreToolUse on Edit / MultiEdit / Write): refuses edits to files that must not be changed by hand.
     .env, .env.*       secrets live only in Azure app settings (.env.example is allowed)
     package-lock.json  changed by npm install, never by hand
     node_modules/      installed packages
   Exit code 2 blocks the edit and shows the message to Claude. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
let input = {};
try { input = JSON.parse(fs.readFileSync(0, "utf8") || "{}"); } catch { process.exit(0); }
const target = input.tool_input && (input.tool_input.file_path || input.tool_input.path);
if (!target) process.exit(0);
const rel = path.relative(root, path.resolve(root, target)).split(path.sep).join("/");
const name = path.basename(rel);

let why = null;
if (/^\.env(\..+)?$/.test(name) && name !== ".env.example") why = "Secrets live only in Azure app settings (App Service → Settings → Environment variables). Never write keys into files in this repository.";
else if (name === "package-lock.json") why = "package-lock.json is written by npm. Change package.json and run npm install instead.";
else if (/(^|\/)node_modules\//.test(rel)) why = "node_modules holds installed packages. Do not edit them.";
if (why) { process.stderr.write(`Refused: ${rel}. ${why}\n`); process.exit(2); }
process.exit(0);
