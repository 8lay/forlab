/* Checks the lecture content in content/<subject>/ before it goes live, and gives the numbers the lecture list
   needs.

     node tools/check-content.mjs                 check every lecture of 1904102
     node tools/check-content.mjs 4.2             check one lecture (and its extra quiz)
     node tools/check-content.mjs --subject 1904102
     node tools/check-content.mjs --all           check every subject in content/ (npm test does this)

   It looks for mistakes the pages would only show to a student: an unknown block type, a quiz answer out of range,
   a duplicated option, a spot-the-error phrase that is not in its sentence (or is in it twice), a crossword word with
   spaces, a sort item without a group, a prev / next link to the wrong lecture, a missing extra quiz.

   The block types are read from the lecture engine, so a new animation block is known as soon as it is added
   there. Keep the forlab-interactive repository next to this one (../forlab-interactive, or set FORLAB_SITE to
   its folder); without it the checker uses the list below and only notes unknown types.

   With ../forlab-interactive present it also compares subjects/<subject>/course.json there (the lecture list)
   with the content, and the lecture list in admin/index.html.

   A subject with a playbook (docs/subjects/<subject>/rules.json) also has its house shape checked: how many opening
   words, outcomes and quiz questions, the order of the extra-quiz rounds, the summary deck, headings and options it
   never uses. Exit code 1 if anything is wrong. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
if (args.includes("--all")) {
  /* every subject folder in content/, one after another; a new subject is checked as soon as its folder exists */
  const { spawnSync } = await import("node:child_process");
  let code = 0;
  for (const id of fs.readdirSync(path.join(root, "content")).filter((d) => /^\d+$/.test(d)).sort()) {
    console.log(`\n=== subject ${id}`);
    const r = spawnSync(process.execPath, [fileURLToPath(import.meta.url), "--subject", id], { stdio: "inherit" });
    code = Math.max(code, r.status ?? 1);
  }
  process.exit(code);
}
const subject = args.includes("--subject") ? args[args.indexOf("--subject") + 1] : "1904102";
const only = args.filter((a, i) => /^\d+\.\d+$/.test(a) && args[i - 1] !== "--subject");
const dir = path.join(root, "content", subject);
const site = path.resolve(root, process.env.FORLAB_SITE || "../forlab-interactive");

const FALLBACK_BLOCKS = "p sub list chips cards stats table callout toasts code reveal pick type flow pipe builder chat reading layers unit gui bits clock gib ramsim bars convert morph glossary surgery explode sort steps roles describe licence desktop installer".split(" ");
const ROUNDS = ["choice", "spot", "crossword", "sort"];

let blockTypes = FALLBACK_BLOCKS, blockSource = "the built-in list (../forlab-interactive not found)";
/* the shared lecture engine's parts (engine/lecture/ since 26 November 2026; subjects/<id>/assets/lecture/ before) */
const parts = [path.join(site, "engine", "lecture"), path.join(site, "subjects", subject, "assets", "lecture")].find((d) => fs.existsSync(d)) || "";
if (parts) {
  const found = new Set();
  for (const f of fs.readdirSync(parts)) for (const m of fs.readFileSync(path.join(parts, f), "utf8").matchAll(/^\s*B\.(\w+)\s*=\s*function/gm)) found.add(m[1]);
  if (found.size) { blockTypes = [...found]; blockSource = "the lecture engine"; }
}

const problems = [], notes = [];
const bad = (where, msg) => problems.push(`${where}: ${msg}`);
const strip = (s) => String(s).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const load = (file, name) => { const w = {}; new Function("window", fs.readFileSync(file, "utf8"))(w); return w[name]; };
const codeOf = (f) => f.match(/-(\d+)-(\d+)\.js$/).slice(1).join(".");
const cmp = (a, b) => { const [a1, a2] = a.split(".").map(Number), [b1, b2] = b.split(".").map(Number); return a1 - b1 || a2 - b2; };

if (!fs.existsSync(dir)) { console.error(`No content folder: content/${subject}`); process.exit(1); }
const files = fs.readdirSync(dir);
const lectures = files.filter((f) => /^lecture-\d+-\d+\.js$/.test(f)).map(codeOf).sort(cmp);
const extras = files.filter((f) => /^extra-\d+-\d+\.js$/.test(f)).map(codeOf).sort(cmp);
const file = (kind, code) => path.join(dir, `${kind}-${code.replace(".", "-")}.js`);

/* ---------------------------------------------------------------- one multiple-choice question */
function question(where, it, needTopic) {
  if (!it || typeof it.q !== "string" || !strip(it.q)) return bad(where, "the question text (q) is missing");
  if (!Array.isArray(it.options) || it.options.length < 2 || it.options.length > 4) return bad(where, "needs 2 to 4 options");
  if (!Number.isInteger(it.answer) || it.answer < 0 || it.answer >= it.options.length) bad(where, `answer ${it.answer} is not one of the options (0–${it.options.length - 1})`);
  if (new Set(it.options.map(strip)).size !== it.options.length) bad(where, "two options are the same");
  if (typeof it.why !== "string" || strip(it.why).length < 8) bad(where, "needs an explanation (why)");
  if (needTopic && !it.topic) bad(where, "needs a topic, so each attempt can spread its questions over the topics");
  if (it.options.some((o) => /^(all|none) of the above$/i.test(strip(o)))) bad(where, "“all / none of the above” does not work: the options are shuffled");
}

/* ---------------------------------------------------------------- inside the blocks that are easy to get wrong */
const list = (where, v, name) => { if (!Array.isArray(v) || !v.length) { bad(where, `needs ${name}: [ … ]`); return false; } return true; };
const inside = {
  pick: (b, w) => { if (list(w, b.items, "items")) b.items.forEach((it, i) => question(`${w}, item ${i + 1}`, it, false)); },
  surgery: (b, w) => { if (list(w, b.items, "items")) b.items.forEach((it, i) => {
    const at = `${w}, item ${i + 1}`;
    if (!it.text || !it.wrong) return bad(at, "needs text and wrong");
    const n = it.text.split(it.wrong).length - 1;
    if (n !== 1) bad(at, `“${it.wrong}” must appear exactly once in “${it.text}” (found ${n})`);
    if (!it.why) bad(at, "needs why");
  }); },
  sort: (b, w) => {
    if (!list(w, b.groups, "groups")) return;
    if (list(w, b.items, "items")) b.items.forEach((it, i) => { if (!it.t) bad(`${w}, item ${i + 1}`, "needs its text (t)"); if (!(Number.isInteger(it.g) && it.g >= 0 && it.g < b.groups.length)) bad(`${w}, item ${i + 1}`, `group ${it.g} does not exist (0–${b.groups.length - 1})`); });
    b.groups.forEach((g, gi) => { if (!b.items.some((it) => it.g === gi)) notes.push(`${w}: no item goes into “${g}”`); });
  },
  explode: (b, w) => { if (list(w, b.items, "items")) b.items.forEach((it, i) => {
    const at = `${w}, item ${i + 1}`;
    if (!list(at, it.parts, "parts")) return;
    const joined = it.parts.map((p) => p[0]).join("");
    if (it.word && joined !== it.word) bad(at, `the parts make “${joined}”, not “${it.word}”`);
    it.parts.forEach((p) => { if (!["prefix", "root", "suffix"].includes(p[1])) bad(at, `“${p[0]}”: the kind must be prefix, root or suffix`); });
    if (!it.meaning) bad(at, "needs the meaning");
  }); },
  steps: (b, w) => { if (list(w, b.steps, "steps")) b.steps.forEach((st, i) => { if (!st.title) bad(`${w}, step ${i + 1}`, "needs a title"); }); },
  installer: (b, w) => { if (list(w, b.steps, "steps")) b.steps.forEach((st, i) => {
    if (!["check", "download", "run", "licence", "options", "copy", "launch", "activate"].includes(st.ui)) bad(`${w}, step ${i + 1}`, `ui “${st.ui}” is not a screen the installer has`);
    if (!st.title || !st.say) bad(`${w}, step ${i + 1}`, "needs a title and say");
  }); },
  roles: (b, w) => { if (list(w, b.items, "items")) b.items.forEach((it, i) => { if (!it.role || !it.does) bad(`${w}, item ${i + 1}`, "needs role and does"); }); },
  describe: (b, w) => { if (list(w, b.items, "items")) b.items.forEach((it, i) => {
    if (!it.name || !it.say) return bad(`${w}, item ${i + 1}`, "needs name and say");
    if (!/\[[^\]:]+:v\]/.test(it.say)) bad(`${w}, item ${i + 1}`, "mark the verb in say like [converts:v]");
  }); },
  licence: (b, w) => { if (list(w, b.stops, "stops")) b.stops.forEach((st, i) => { if (!st.name) bad(`${w}, stop ${i + 1}`, "needs a name"); }); },
  desktop: (b, w) => {
    if (!list(w, b.menu, "menu") || !b.panes) return bad(w, "needs menu and panes");
    const keys = new Set();
    b.menu.forEach((m) => { if (!Array.isArray(b.panes[m])) bad(w, `menu “${m}” has no pane`); else b.panes[m].forEach((c) => keys.add(c.k)); });
    if (list(w, b.tasks, "tasks")) b.tasks.forEach((t, i) => (t.steps || []).forEach((st) => {
      const ok = /^menu:/.test(st.to) ? b.menu.includes(st.to.slice(5)) : keys.has(st.to);
      if (!ok) bad(`${w}, task ${i + 1}`, `“${st.to}” is not in the window`);
    }));
  }
};

/* ---------------------------------------------------------------- a lecture */
const numbers = {};
function lecture(code, i) {
  const at = `lecture ${code}`;
  let L;
  try { L = load(file("lecture", code), "LECTURE"); } catch (err) { return bad(at, "the file does not run: " + err.message); }
  if (!L) return bad(at, "the file must set window.LECTURE = { … }");
  if (L.code !== code) bad(at, `code is "${L.code}"; the file name says ${code}`);
  if (L.week !== +code.split(".")[0]) bad(at, `week is ${L.week}; the code says ${code.split(".")[0]}`);
  for (const k of ["short", "title", "intro"]) if (typeof L[k] !== "string" || !L[k].trim()) bad(at, `"${k}" is missing`);
  if (!Array.isArray(L.outcomes) || !L.outcomes.length) bad(at, "add the learning outcomes (outcomes: [ … ])");

  const before = lectures[i - 1], after = lectures[i + 1];
  const link = (c) => ({ href: `../lecture-${c.replace(".", "-")}/`, label: `Lecture ${c}` });
  for (const [k, c] of [["prev", before], ["next", after]]) {
    const want = c ? link(c) : null, have = L[k] || null;
    if (JSON.stringify(have) !== JSON.stringify(want)) bad(at, `${k} should be ${want ? `{ href: "${want.href}", label: "${want.label}" }` : "null"}`);
  }

  if (!Array.isArray(L.scenes) || !L.scenes.length) return bad(at, "has no sections (scenes)");
  L.scenes.forEach((s, si) => {
    const sw = `${at}, section ${si + 1}${s && s.nav ? ` (${s.nav})` : ""}`;
    if (!s.title) bad(sw, "needs a title");
    if (!s.nav) bad(sw, "needs a short name for the contents (nav)");
    if (!Array.isArray(s.blocks) || !s.blocks.length) return bad(sw, "has no blocks");
    s.blocks.forEach((b, bi) => {
      if (b && b.t && inside[b.t]) inside[b.t](b, `${sw}, block ${bi + 1} (${b.t})`);
      if (!b || !b.t) bad(`${sw}, block ${bi + 1}`, "has no type (t)");
      else if (!blockTypes.includes(b.t)) {
        const msg = `unknown block type "${b.t}" (known: ${blockTypes.join(", ")})`;
        /* the built-in list can be older than the engine: then it is only a note */
        if (blockSource === "the lecture engine") bad(`${sw}, block ${bi + 1}`, msg); else notes.push(`${sw}, block ${bi + 1}: ${msg}`);
      }
    });
  });
  /* "Summary", or "ملخص" in an Arabic subject */
  const summary = L.scenes.findIndex((s) => /^(summary|ملخص)$/i.test(s.nav || ""));
  if (summary === -1) bad(at, 'needs a last section with nav: "Summary" (or "ملخص" in an Arabic subject)');
  else if (!L.scenes[summary].extra) bad(at, "the Summary section should be marked extra: true (it is optional)");

  if (!Array.isArray(L.quiz) || !L.quiz.length) bad(at, "has no final quiz");
  else {
    L.quiz.forEach((q, qi) => question(`${at}, quiz question ${qi + 1}`, q, true));
    if (!Number.isInteger(L.quizSize) || L.quizSize < 1) bad(at, "set quizSize: the number of questions per attempt");
    else if (L.quizSize > L.quiz.length) bad(at, `quizSize ${L.quizSize} is more than the ${L.quiz.length} questions in the bank`);
    else if (L.quiz.length < L.quizSize + 4) notes.push(`${at}: a bank of ${L.quiz.length} for ${L.quizSize} per attempt leaves little to vary; aim for quizSize + 6`);
    const seen = new Set();
    L.quiz.forEach((q, qi) => { const k = strip(q.q) + "|" + q.options.map(strip).sort().join("|"); if (seen.has(k)) bad(`${at}, quiz question ${qi + 1}`, "is a copy of an earlier question"); seen.add(k); });
  }
  if (L.mock !== undefined) bad(at, "do not separate mock questions into L.mock; blend all questions into L.quiz");
  numbers[code] = {
    requiredSections: L.scenes.filter((s) => !s.extra).length,
    summarySection: summary,
    quizQuestions: Number.isInteger(L.quizSize) ? Math.min(L.quizSize, (L.quiz || []).length) : (L.quiz || []).length,
    short: L.short, title: L.title, week: L.week
  };
  return L;
}

/* ---------------------------------------------------------------- an extra quiz */
function extra(code, L) {
  const at = `extra quiz ${code}`;
  let X;
  try { X = load(file("extra", code), "EXTRA"); } catch (err) { return bad(at, "the file does not run: " + err.message); }
  if (!X) return bad(at, "the file must set window.EXTRA = { … }");
  if (X.code !== code) bad(at, `code is "${X.code}"; the file name says ${code}`);
  if (!Array.isArray(X.rounds) || !X.rounds.length) return bad(at, "has no rounds");
  const quizAnswers = new Set((L && L.quiz || []).map((q) => strip(q.options[q.answer]).toLowerCase()));
  X.rounds.forEach((r, ri) => {
    const rw = `${at}, round ${ri + 1}${r.name ? ` (${r.name})` : ""}`;
    if (!ROUNDS.includes(r.type)) return bad(rw, `unknown round type "${r.type}" (known: ${ROUNDS.join(", ")})`);
    if (!r.name || !r.intro) bad(rw, "needs a name and an intro");
    const items = r.type === "crossword" ? r.words : r.items;
    if (!Array.isArray(items) || !items.length) return bad(rw, r.type === "crossword" ? "has no words" : "has no items");
    if (r.draw !== undefined && !(Number.isInteger(r.draw) && r.draw > 0 && r.draw <= items.length)) bad(rw, `draw ${r.draw} must be between 1 and ${items.length}`);
    items.forEach((it, n) => {
      const w = `${rw}, item ${n + 1}`;
      if (r.type === "choice") {
        question(w, it, false);
        if (it.options && !/TODO/.test(it.options[it.answer] || "") && quizAnswers.has(strip(it.options[it.answer] || "").toLowerCase()) && strip(it.options[it.answer]).length > 3) notes.push(`${w}: the right answer is also a right answer in the lecture quiz`);
      }
      if (r.type === "spot") {
        if (!it.text || !it.wrong) return bad(w, "needs text and wrong");
        /* the same as extra.js: punctuation off the ends of each word (letters of any script stay) */
        const toks = it.text.split(/\s+/).map((x) => x.replace(/^[^\p{L}\p{N}_']+|[^\p{L}\p{N}_']+$/gu, ""));
        [it.wrong].concat(it.accept || []).forEach((ph) => {
          const want = ph.split(/\s+/); let found = 0;
          for (let k = 0; k + want.length <= toks.length; k++) if (want.every((x, j) => toks[k + j] === x)) found++;
          if (found !== 1) bad(w, `“${ph}” must appear exactly once in the sentence (found ${found})`);
          if (want.length > 5) bad(w, `“${ph}” is more than five words`);
        });
        if (!it.fix || !it.why) bad(w, "needs the correction (fix) and why");
      }
      if (r.type === "crossword") {
        if (!/^[a-z]+$/i.test(it.word || "")) bad(w, `“${it.word}”: one word, letters only`);
        if (!it.clue) bad(w, "needs a clue");
      }
      if (r.type === "sort") {
        if (!Array.isArray(r.groups) || r.groups.length < 2) return bad(rw, "needs at least two groups");
        if (!(Number.isInteger(it.g) && it.g >= 0 && it.g < r.groups.length)) bad(w, `group ${it.g} does not exist (0–${r.groups.length - 1})`);
        if (!it.t) bad(w, "needs its text (t)");
      }
    });
  });
}

/* ---------------------------------------------------------------- the subject's house shape (its playbook) */
const rulesPath = path.join(root, "docs", "subjects", subject, "rules.json");
const rules = fs.existsSync(rulesPath) ? JSON.parse(fs.readFileSync(rulesPath, "utf8")) : null;
let iconNames;
function lineIcons() {
  if (iconNames !== undefined) return iconNames;
  const f = parts && path.join(parts, "04-icons.js");
  iconNames = f && fs.existsSync(f) ? new Set([...fs.readFileSync(f, "utf8").matchAll(/^\s{4}([\w$]+):\s*'/gm)].map((m) => m[1])) : null;
  return iconNames;
}
function house(code, L, X) {
  if (!rules || !L) return;
  const R = Object.assign({}, rules, (rules.exceptions || {})[code]);
  const at = `lecture ${code} (house shape, docs/subjects/${subject}/PLAYBOOK.md)`;
  const count = (arr) => (Array.isArray(arr) ? arr.length : 0);
  if (R.words && count(L.words) !== R.words) bad(at, `needs exactly ${R.words} opening words; it has ${count(L.words)}`);
  if (R.outcomes && count(L.outcomes) !== R.outcomes) bad(at, `needs exactly ${R.outcomes} outcomes; it has ${count(L.outcomes)}`);
  if (R.quizSize && L.quizSize !== R.quizSize) bad(at, `quizSize should be ${R.quizSize}; it is ${L.quizSize}`);
  if (R.quizBank && count(L.quiz) < R.quizBank) bad(at, `the quiz bank needs ${R.quizBank} questions; it has ${count(L.quiz)}`);
  if (R.minTopics && new Set((L.quiz || []).map((q) => q.topic)).size < R.minTopics) bad(at, `the quiz bank needs at least ${R.minTopics} topics`);
  const deck = L.summaryDeck, D = R.summaryDeck;
  if (D) {
    if (L.summaryPage !== "summary/") bad(at, 'needs summaryPage: "summary/"');
    if (!Array.isArray(deck) || deck.length < D.min || deck.length > D.max) bad(at, `the summaryDeck needs ${D.min} to ${D.max} stops; it has ${count(deck)}`);
    else if (D.last && deck[deck.length - 1].t !== D.last) bad(at, `the summaryDeck must end with a "${D.last}" stop`);
  }
  for (const start of R.headingsNeverStartWith || []) {
    const re = new RegExp("^\\s*" + start, "i");
    (L.scenes || []).forEach((s, si) => {
      const heads = [s.title].concat((s.blocks || []).filter((b) => b && b.t === "sub").map((b) => b.html));
      for (const h of heads) if (h && re.test(strip(h))) bad(at, `section ${si + 1}: a heading starts with "${start}" ("${strip(h)}"); say what the block is instead`);
    });
  }
  const choices = (L.quiz || []).map((q, i) => [`quiz question ${i + 1}`, q]);
  if (X && Array.isArray(X.rounds)) X.rounds.forEach((r, ri) => { if (r.type === "choice") (r.items || []).forEach((q, i) => choices.push([`extra round ${ri + 1}, item ${i + 1}`, q])); });
  for (const ban of R.optionsNever || []) for (const [w, q] of choices) if ((q.options || []).some((o) => strip(o).toLowerCase().includes(ban))) bad(at, `${w}: never use "${ban}" as an option`);
  const summaryAt = (L.scenes || []).findIndex((s) => /^(summary|ملخص)$/i.test(s.nav || ""));
  if (R.summaryNav && summaryAt !== -1 && L.scenes[summaryAt].nav !== R.summaryNav) bad(at, `the summary section's nav should be "${R.summaryNav}"`);
  if (R.summaryStartsWith && summaryAt !== -1 && ((L.scenes[summaryAt].blocks || [])[0] || {}).t !== R.summaryStartsWith) bad(at, `the summary section should open with a "${R.summaryStartsWith}" block`);
  (L.scenes || []).forEach((s, si) => {
    if (si === summaryAt) return;
    const last = (s.blocks || [])[(s.blocks || []).length - 1];
    if (R.sectionsEndWith && (!last || last.t !== R.sectionsEndWith)) bad(at, `section ${si + 1} (${s.nav}) should end with a "${R.sectionsEndWith}" block`);
  });
  if (R.lineIcons) {
    const known = lineIcons();
    (L.scenes || []).forEach((s, si) => {
      if (!s.icon) bad(at, `section ${si + 1} (${s.nav}) needs an icon (one of the engine's line icons)`);
      else if (known && !known.has(s.icon)) bad(at, `section ${si + 1} (${s.nav}): icon "${s.icon}" is not one of the engine's line icons (engine/lecture/04-icons.js), never an emoji`);
    });
  }
  if (R.titleBefore) {
    const text = fs.readFileSync(file("lecture", code), "utf8") + (X ? fs.readFileSync(file("extra", code), "utf8") : "");
    for (const name of R.titleBefore.names) {
      let i = -1;
      while ((i = text.indexOf(name, i + 1)) !== -1) {
        const before = text.slice(Math.max(0, i - R.titleBefore.title.length - 1), i);
        if (before !== R.titleBefore.title + " ") bad(at, `"${name}" must always follow "${R.titleBefore.title}" (…${text.slice(Math.max(0, i - 15), i + name.length + 10).replace(/\s+/g, " ")}…)`);
      }
    }
  }
  /* noSourceLine: every word is the unit's own, so a "src" line under a number ("الوحدة الرابعة") only repeats it */
  if (R.noSourceLine) {
    const walk = (v, where) => {
      if (Array.isArray(v)) v.forEach((x, i) => walk(x, where));
      else if (v && typeof v === "object") for (const k of Object.keys(v)) { if (k === "src" && typeof v[k] === "string" && v.t !== "video") bad(at, `${where}: no source line ("src": "${v[k]}"); the whole unit is the source`); else walk(v[k], where); }
    };
    (L.scenes || []).forEach((s, si) => walk(s.blocks, `section ${si + 1} (${s.nav})`));
  }
  /* textNever: words that never stand alone in brackets, such as "(حوالي)": they belong inside the sentence */
  if (R.textNever) {
    const text = fs.readFileSync(file("lecture", code), "utf8") + (X ? fs.readFileSync(file("extra", code), "utf8") : "");
    for (const w of R.textNever) if (text.includes(w)) bad(at, `never write "${w}" on its own; work it into the sentence (…${text.slice(Math.max(0, text.indexOf(w) - 30), text.indexOf(w) + w.length).replace(/\s+/g, " ")})`);
  }
  /* dateStyle: every date reads the same way, "9 تشرين الثاني 2004": a day, the month's Levantine name (كانون الثاني …
     كانون الأول, not يناير or نوفمبر), the year, and no "م" after the year; never "9/11/2004" */
  if (R.dateStyle) {
    const text = fs.readFileSync(file("lecture", code), "utf8") + (X ? fs.readFileSync(file("extra", code), "utf8") : "");
    const A = "\\u0600-\\u06FF";
    const near = (i, len) => text.slice(Math.max(0, i - 30), i + len + 10).replace(/\s+/g, " ");
    const checks = [
      [new RegExp(`(?<![${A}])[وبلف]?(يناير|فبراير|مارس|أبريل|ابريل|إبريل|مايو|يونيو|يونيه|يوليو|يوليه|أغسطس|اغسطس|سبتمبر|أكتوبر|اكتوبر|نوفمبر|ديسمبر)(?![${A}])`, "g"), (m) => `write the month by its Levantine name (كانون الثاني، شباط، آذار، نيسان، أيار، حزيران، تموز، آب، أيلول، تشرين الأول، تشرين الثاني، كانون الأول), not "${m}"`],
      [/\b\d{1,2}\/\d{1,2}\/\d{2,4}\b/g, (m) => `write "${m}" as day, month name, year ("9 تشرين الثاني 2004")`],
      [new RegExp(`\\d{4}\\s?م(?![${A}])`, "g"), (m) => `no "م" after a year ("${m}")`],
    ];
    for (const [re, msg] of checks) for (const m of text.matchAll(re)) bad(at, `${msg(m[0])} (…${near(m.index, m[0].length)}…)`);
  }
  if (X && Array.isArray(X.rounds) && R.extraRounds) {
    const have = X.rounds.map((r) => r.type).join(", "), want = R.extraRounds.join(", ");
    if (have !== want) bad(at, `the extra quiz rounds should be ${want}; they are ${have}`);
    else if (R.extraLevels) X.rounds.forEach((r, ri) => { if (r.level !== R.extraLevels[ri]) bad(at, `extra round ${ri + 1} (${r.name}) should be level "${R.extraLevels[ri]}"; it is "${r.level}"`); });
  }
}

/* the starter files from new-lecture.mjs mark every place to fill in with TODO */
function todos(kind, code) {
  const n = (fs.readFileSync(file(kind, code), "utf8").match(/TODO/g) || []).length;
  if (n) bad(`${kind === "lecture" ? "lecture" : "extra quiz"} ${code}`, `${n} TODO${n === 1 ? "" : "s"} still to fill in`);
}

/* ---------------------------------------------------------------- run */
const todo = only.length ? only : lectures;
for (const c of only) if (!lectures.includes(c)) bad(`lecture ${c}`, `content/${subject}/lecture-${c.replace(".", "-")}.js does not exist`);
for (const c of todo) {
  if (!lectures.includes(c)) continue;
  const L = lecture(c, lectures.indexOf(c));
  todos("lecture", c);
  if (extras.includes(c)) todos("extra", c);
  if (!extras.includes(c)) bad(`lecture ${c}`, `has no extra quiz (content/${subject}/extra-${c.replace(".", "-")}.js)`);
  else extra(c, L);
  let X = null;
  try { if (extras.includes(c)) X = load(file("extra", c), "EXTRA"); } catch (e) { /* reported by extra() */ }
  house(c, L, X);
}
for (const c of extras) if (!lectures.includes(c)) bad(`extra quiz ${c}`, "has no lecture");

/* the lecture list on the site, and the admin board */
const coursePath = path.join(site, "subjects", subject, "course.json");
if (fs.existsSync(coursePath)) {
  const course = JSON.parse(fs.readFileSync(coursePath, "utf8"));
  const listed = course.lectures.map((x) => x.code);
  for (const c of lectures) {
    const x = course.lectures.find((y) => y.code === c), n = numbers[c];
    if (!n) continue;
    if (!x) { bad("course.json", `lecture ${c} is not in the list. Add:\n${JSON.stringify({ code: c, week: n.week, short: n.short, title: n.title, blurb: "One or two sentences for the lecture list.", requiredSections: n.requiredSections, summarySection: n.summarySection, quizQuestions: n.quizQuestions }, null, 2)}`); continue; }
    for (const k of ["week", "short", "title", "requiredSections", "summarySection", "quizQuestions"]) if (x[k] !== n[k]) bad("course.json", `lecture ${c}: ${k} is ${JSON.stringify(x[k])}, the content says ${JSON.stringify(n[k])}`);
  }
  if (!only.length) for (const c of listed) if (!lectures.includes(c)) bad("course.json", `lists lecture ${c}, which has no content`);
} else notes.push("../forlab-interactive not found: the lecture list (course.json) was not compared");

const admin = path.join(root, "admin", "index.html");
/* the admin board lists English for Computing's lectures */
if (subject === "1904102" && fs.existsSync(admin) && !only.length) {
  /* only the 1904102 entry: the trace tools list other subjects' lectures after it */
  const html = fs.readFileSync(admin, "utf8"), at = html.indexOf('id: "1904102"');
  const entry = at === -1 ? "" : html.slice(at, html.indexOf("] }", at) + 3);
  const pairs = [...entry.matchAll(/\["(\d+\.\d+)","([^"]+)"\]/g)].map((m) => [m[1], m[2]]);
  const want = lectures.filter((c) => numbers[c]).map((c) => [c, numbers[c].short]);
  if (pairs.length && JSON.stringify(pairs) !== JSON.stringify(want)) bad("admin/index.html", `the lecture list should be: ${want.map((p) => JSON.stringify(p)).join(", ")}`);
}

console.log(`Checked ${todo.length} lecture${todo.length === 1 ? "" : "s"} of ${subject} (block types from ${blockSource}${rules ? `; house shape from docs/subjects/${subject}/rules.json` : ""}).`);
console.log("\n  lecture  sections to read  summary section  quiz questions");
for (const c of todo) if (numbers[c]) console.log(`  ${c.padEnd(8)} ${String(numbers[c].requiredSections).padEnd(16)} ${String(numbers[c].summarySection).padEnd(16)} ${numbers[c].quizQuestions}`);
if (notes.length) console.log("\nNotes:\n  " + notes.join("\n  "));
if (problems.length) { console.log(`\n${problems.length} problem${problems.length === 1 ? "" : "s"}:\n  ` + problems.join("\n  ")); process.exit(1); }
console.log("\nAll good.");
