/* Every subject has a playbook: the owner's standing rules for adding a lecture, chapter or unit to it.

   For each subject (a folder in content/, or a subjects/<id>/course.json in ../forlab-interactive) it checks that
   docs/subjects/<id>/PLAYBOOK.md and rules.json exist, that rules.json only uses rules check-content.mjs knows
   (a misspelt rule would be ignored silently), and that docs/subjects/README.md lists the subject. So a new subject
   cannot ship without its playbook. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const site = path.resolve(root, process.env.FORLAB_SITE || "../forlab-interactive");
const KNOWN = new Set(["about", "words", "outcomes", "quizSize", "quizBank", "minTopics", "extraRounds", "extraLevels", "summaryDeck",
  "headingsNeverStartWith", "optionsNever", "summaryNav", "summaryStartsWith", "sectionsEndWith", "lineIcons", "titleBefore", "noSourceLine", "textNever", "dateStyle", "exceptions"]);

const ids = new Set(fs.readdirSync(path.join(root, "content")).filter((d) => /^\d+$/.test(d)));
const siteSubjects = path.join(site, "subjects");
if (fs.existsSync(siteSubjects)) for (const d of fs.readdirSync(siteSubjects)) if (/^\d+$/.test(d) && fs.existsSync(path.join(siteSubjects, d, "course.json"))) ids.add(d);

const readme = fs.readFileSync(path.join(root, "docs", "subjects", "README.md"), "utf8");
for (const id of [...ids].sort()) {
  const dir = path.join(root, "docs", "subjects", id);
  assert.ok(fs.existsSync(path.join(dir, "PLAYBOOK.md")), `Subject ${id} has no playbook: write docs/subjects/${id}/PLAYBOOK.md (start from docs/subjects/_template/)`);
  const rulesFile = path.join(dir, "rules.json");
  assert.ok(fs.existsSync(rulesFile), `Subject ${id} has no docs/subjects/${id}/rules.json`);
  const rules = JSON.parse(fs.readFileSync(rulesFile, "utf8"));
  for (const k of Object.keys(rules)) assert.ok(KNOWN.has(k), `docs/subjects/${id}/rules.json: unknown rule "${k}" (check-content.mjs knows: ${[...KNOWN].join(", ")})`);
  for (const [code, ex] of Object.entries(rules.exceptions || {})) for (const k of Object.keys(ex)) assert.ok(KNOWN.has(k), `docs/subjects/${id}/rules.json: exception ${code} has unknown rule "${k}"`);
  assert.ok(readme.includes(`${id}/PLAYBOOK.md`), `docs/subjects/README.md must list subject ${id}`);
}
console.log(`test-playbooks.mjs: all ${ids.size} subjects have a playbook and known rules (${[...ids].sort().join(", ")}).`);
