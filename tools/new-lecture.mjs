/* Starts a new lecture: the content files, the links from the lectures before and after it, and its entry in the
   lecture list.

     node tools/new-lecture.mjs 4.2 "Short title" "The full title of the lecture"
     node tools/new-lecture.mjs --subject 3400100 5.1 "Short title" "The full title"      another subject

   It creates content/1904102/lecture-4-2.js and extra-4-2.js from a starter that already has every part a lecture
   needs (warm-up, teaching sections, practice, glossary, summary, a 16-question quiz bank, five extra-quiz rounds).
   Every place to fill in says TODO, and check-content.mjs refuses the lecture (and the deploy stops) until none
   is left. It also fixes prev / next in the neighbouring lectures and, when ../forlab-interactive is next to this
   repository, adds the lecture to subjects/1904102/course.json there. Then:

     1. write the lecture and the extra quiz (docs/ADDING-A-LECTURE.md lists every block type)
     2. node tools/check-content.mjs 4.2                       until it says All good; copy its numbers into course.json
     3. in forlab-interactive: node tools/build-course.mjs     makes the pages and the list entry */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const argv = process.argv.slice(2);
const si = argv.indexOf("--subject");
const subject = si === -1 ? "1904102" : argv[si + 1];
if (si !== -1) argv.splice(si, 2);
const [code, short, title] = argv;
if (!/^\d+$/.test(subject || "")) { console.error("--subject needs the subject's course code, for example 3400100"); process.exit(1); }
if (!fs.existsSync(path.join(root, "docs", "subjects", subject, "PLAYBOOK.md"))) {
  console.error(`Subject ${subject} has no playbook yet. Write docs/subjects/${subject}/PLAYBOOK.md and rules.json first (start from docs/subjects/_template/; the add-subject skill).`);
  process.exit(1);
}
if (!/^\d+\.\d+$/.test(code || "") || !short || !title) {
  console.error('Usage: node tools/new-lecture.mjs [--subject <id>] 4.2 "Short title" "The full title of the lecture"');
  process.exit(1);
}
const dir = path.join(root, "content", subject);
fs.mkdirSync(dir, { recursive: true });
const slug = (c) => c.replace(".", "-");
const lectureFile = path.join(dir, `lecture-${slug(code)}.js`), extraFile = path.join(dir, `extra-${slug(code)}.js`);
for (const f of [lectureFile, extraFile]) if (fs.existsSync(f)) { console.error(`${path.relative(root, f)} already exists.`); process.exit(1); }

const cmp = (a, b) => { const [a1, a2] = a.split(".").map(Number), [b1, b2] = b.split(".").map(Number); return a1 - b1 || a2 - b2; };
const codes = fs.readdirSync(dir).filter((f) => /^lecture-\d+-\d+\.js$/.test(f)).map((f) => f.match(/(\d+)-(\d+)/).slice(1).join(".")).concat(code).sort(cmp);
const at = codes.indexOf(code), before = codes[at - 1] || null, after = codes[at + 1] || null;
const week = +code.split(".")[0];
const link = (c) => (c ? `{ href: "../lecture-${slug(c)}/", label: "Lecture ${c}" }` : "null");
const q = JSON.stringify;

/* ---------------------------------------------------------------- the lecture */
const quizBank = Array.from({ length: 16 }, (_, i) => `    { topic: "TODO topic ${(i % 6) + 1}", q: "TODO question ${i + 1}", options: ["TODO right answer", "TODO wrong 1", "TODO wrong 2", "TODO wrong 3"], answer: 0,
      why: "TODO: why the answer is right (one sentence, from the lecture)." }`).join(",\n");

const lecture = `window.LECTURE = {
  code: ${q(code)}, week: ${week},
  short: ${q(short)},
  title: ${q(title)},
  intro: "TODO: one or two sentences: what students will be able to do after this lecture.",
  words: ["TODO", "key", "words", "shown", "in", "the", "hero"],
  outcomes: [
    "<b>TODO</b> outcome: start with a verb (Define, Compare, Explain, Use…).",
    "<b>TODO</b> outcome."
  ],
  prev: ${link(before)},
  next: ${link(after)},

  /* Sections. extra: true = optional (not needed to complete the lecture). nav = the name in the contents.
     Blocks: see docs/ADDING-A-LECTURE.md in this repository for every type and its fields. */
  scenes: [
    {
      extra: true, nav: "Warm-up", kicker: "Warm-up · Pairs · 3 min", title: "TODO warm-up title",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: ["TODO step 1", "TODO step 2"],
          foot: "<b>Expected output:</b> TODO." },
        { t: "reveal", style: "msg", cta: "Check answer", items: [
          { q: "TODO prompt", a: "TODO answer shown on tap" }
        ] }
      ]
    },
    {
      nav: "TODO section name", kicker: "Vocabulary", title: "TODO section title",
      blocks: [
        { t: "p", html: "TODO: a short lead paragraph." },
        { t: "table", head: ["Term", "Meaning", "Example"], rows: [
          ["TODO term", "TODO meaning", "TODO example"]
        ] },
        { t: "callout", tone: "tip", html: "TODO: a tip. Inline study note: [[visible words::the note shown on tap]]." }
      ]
    },
    {
      nav: "TODO practice", kicker: "Practice", title: "TODO practice title",
      blocks: [
        { t: "pick", items: [
          { n: "1", q: "TODO question", options: ["TODO right", "TODO wrong", "TODO wrong"], answer: 0, why: "TODO why" }
        ] },
        { t: "type", placeholder: "One word", items: [
          { q: "TODO prompt", answers: ["TODO", "accepted answers"], why: "TODO why" }
        ] }
      ]
    },
    {
      nav: "Glossary", kicker: "Vocabulary", title: "Glossary",
      blocks: [
        { t: "glossary", note: "TODO: where the list comes from.", items: [
          { term: "TODO term", cls: "noun · /TODO/", def: "TODO definition", ex: "TODO example sentence.", ar: "TODO" }
        ] }
      ]
    },
    {
      extra: true, nav: "Summary", kicker: "Wrap-up", title: "Summary",
      blocks: [
        { t: "list", items: ["TODO: the main point of each section, one line each."] }
      ]
    }
  ],

  /* The final quiz: quizSize questions per attempt, drawn from this bank and spread over its topics.
     Keep about 6 more questions than quizSize, at most 4 per topic, and make the wrong options real mistakes from
     the lecture, about as long as the right one. */
  quizSize: 10,
  quiz: [
${quizBank}
  ],

  refs: ["TODO: the source of this lecture's material."],
  refsNote: "TODO: what was adapted and what is original."
};
`;

/* ---------------------------------------------------------------- the extra quiz */
const choice = (n, name) => Array.from({ length: n }, (_, i) => ({ q: `TODO ${name} question ${i + 1}`, options: ["TODO right answer", "TODO wrong 1", "TODO wrong 2", "TODO wrong 3"], answer: 0, why: "TODO why", topic: "TODO topic" }));
const extra = {
  code,
  rounds: [
    { type: "choice", name: "Warm-up", level: "Easy", intro: "Choose the best answer.", draw: 5, items: choice(7, "warm-up") },
    { type: "spot", name: "Spot the error", level: "Medium", intro: "Each sentence has <b>one</b> error. Tap the wrong word. If the error is a group of words, tap each word in it.",
      items: Array.from({ length: 5 }, (_, i) => ({ text: `TODO sentence ${i + 1} with a mistaek in it.`, wrong: "mistaek", fix: "mistake", why: "TODO why" })) },
    { type: "crossword", name: "Crossword", level: "Hard", intro: "Terms from this lecture.",
      words: ["todoone", "todotwo", "todothree", "todofour", "todofive", "todosix", "todoseven", "todoeight"].map((w, i) => ({ word: w, clue: `TODO clue ${i + 1}` })) },
    { type: "sort", name: "TODO sort title", level: "Hard", intro: "Sort each item into its group.", groups: ["TODO group 1", "TODO group 2"],
      items: Array.from({ length: 8 }, (_, i) => ({ t: `TODO item ${i + 1}`, g: i % 2, why: "TODO why" })) },
    { type: "choice", name: "Final round", level: "Extreme", intro: "Precise questions. Read every option before you choose.", draw: 6, items: choice(8, "final") }
  ]
};

fs.writeFileSync(lectureFile, lecture);
fs.writeFileSync(extraFile, "window.EXTRA = " + JSON.stringify(extra, null, 2) + ";\n");
console.log(`Created ${path.relative(root, lectureFile)} and ${path.relative(root, extraFile)}.`);

/* ---------------------------------------------------------------- the neighbours' links */
function relink(c, key, to) {
  if (!c) return;
  const f = path.join(dir, `lecture-${slug(c)}.js`), s = fs.readFileSync(f, "utf8");
  const re = new RegExp(`^(\\s*)${key}: (null|\\{[^}]*\\}),`, "m");
  if (!re.test(s)) { console.warn(`Could not find ${key} in ${path.relative(root, f)}: set it to ${link(to)} by hand.`); return; }
  fs.writeFileSync(f, s.replace(re, `$1${key}: ${link(to)},`));
  console.log(`Lecture ${c}: ${key} now points to Lecture ${to}.`);
}
relink(before, "next", code);
relink(after, "prev", code);

/* ---------------------------------------------------------------- the lecture list on the site */
const coursePath = path.resolve(root, process.env.FORLAB_SITE || "../forlab-interactive", "subjects", subject, "course.json");
if (fs.existsSync(coursePath)) {
  const course = JSON.parse(fs.readFileSync(coursePath, "utf8"));
  if (!course.lectures.some((x) => x.code === code)) {
    course.lectures.push({ code, week, short, title, blurb: "TODO: one or two sentences for the lecture list.", requiredSections: 3, summarySection: 4, quizQuestions: 10 });
    course.lectures.sort((a, b) => cmp(a.code, b.code));
    fs.writeFileSync(coursePath, JSON.stringify(course, null, 2) + "\n");
    console.log(`Added Lecture ${code} to ${coursePath}. Write its blurb there.`);
  }
} else console.log(`Add Lecture ${code} to subjects/${subject}/course.json in forlab-interactive (check-content.mjs prints the entry).`);

console.log(`
Follow docs/subjects/${subject}/PLAYBOOK.md for the whole job (the house shape, design, bookkeeping, review, shipping).
Next:
  1. Fill in every TODO in both files (docs/ADDING-A-LECTURE.md lists the block types).
  2. node tools/check-content.mjs --subject ${subject} ${code}   until it says All good; put its three numbers in course.json.${subject === "1904102" ? `
  3. Add ["${code}","${short}"] to the lecture list in admin/index.html.` : ""}
  4. In forlab-interactive: node tools/build-course.mjs   (makes the pages and the list entry), then commit both repositories.`);
