# English for Computing (1904102): how to add a lecture

This is the standing order for adding a lecture to English for Computing. The owner gives a lecture (slides, a PDF,
lecturer's notes) and says "add Lecture 7.1", or just sends the file. **Do all of this without being asked and
without asking first.** Every rule here was set by the owner at some point; none of them needs to be repeated.

The general guide is `docs/ADDING-A-LECTURE.md` (block types and fields). This file says how *this subject* does it.
The numbers in "The house shape" are also in `rules.json` beside this file, and `node tools/check-content.mjs`
refuses a lecture that breaks them.

## 0. Before you start

- Work in both repositories side by side (`forlab` and `forlab-interactive`), each on a fresh branch from
  `origin/main` (main moves fast).
- Find the lecture's code from the source: week N, lecture M is `N.M`. If the code is not clear from the file, use
  the next free code in the week the slides name.
- Read the **whole** source first: every slide, every lecturer's note, every study-guide note. If the PDF's text
  layer is damaged, read the pages as images.

## 1. Curriculum only (the firmest rule)

- Everything a student reads comes from this lecture: sections, cards, glossary, summary, quiz bank, extra quiz,
  opening words, blurb. No new facts, examples, numbers, mnemonics, grammar terms or analogies.
- Use the lecture's own wording for definitions and in the summary.
- Worked problems built from the lecture's own method (a conversion, a calculation, a sentence transformed by the
  lecture's rule) are allowed; work out every answer yourself.
- Anything the owner explicitly asks to add beyond the slides is marked `plus: true` ("Extra · not in the slides").

## 2. The house shape (every lecture has it)

| Part | Rule |
|---|---|
| `words` | exactly **8** of the lecture's own terms, phrases or numbers (the opening scene is built from them) |
| `outcomes` | exactly **5**, each starting with a `<b>verb</b>` |
| Sections | a warm-up, the teaching sections in the lecture's order, practice, then `"Summary"` last (`extra: true`). Recent lectures also have a Reading and a Check before the Summary when the slides have them |
| `quizSize` | **12** per attempt |
| `quiz` bank | **30** questions: 24 lecture questions, then **6 exam-style questions last** (see 4). At least 6 `topic`s |
| Extra quiz | five rounds in this order: Warm-up (`choice`, Easy, `draw: 5`), Spot the error (`spot`, Medium, 6 items), Crossword (`crossword`, Hard, 7-8 words), a sort (`sort`, Hard, 7-9 items, named for what is sorted: "Which goal?"), Final round (`choice`, Extreme, `draw: 5`) |
| Summary page | `summaryPage: "summary/"` and a `summaryDeck` of 4-6 stops ending with an `exit` question |

## 3. Sections and blocks

- **Optional (`extra: true`) only for:** the Summary, a course overview, and class activities about the student
  (talk with a partner, speaking tasks, group tasks). A warm-up or task that teaches or checks lecture content is
  required. Class instructions ("What to do" steps) go in a callout so they hide with "Show lecture instructions".
- **Every section teaches with its own mechanic.** Do not repeat the same block type section after section; pick
  the block that fits each idea (an order, a sort, a lab, a stepper, a surgery). Prefer a live, hands-on block to a
  table or a list of reveals. If no block fits, build a new one in the engine (`docs/ENGINE.md` in
  forlab-interactive) and add it to `docs/ADDING-A-LECTURE.md`.
- **Headings** should be clear, plain descriptions of the topic or task; avoid gimmicky AI-style labels ("studio", "forge", "sandbox", "exposer") and never start one with "Interactive".
- **Reading texts:** paragraph numbers are badges, `<span class='pn'>1</span>`, never `[1]`.
- **A box with only one question** uses `single: true`.
- **Speaking or explain-it question lists** (`reveal`) use `cta: "Key points"`, not "Ideas from this lecture".
- **Order activities** by date use `time: true` (every item an exact year); step lists that are not steps of a
  process use `list: true`.
- **Videos** the owner sends go in a `video` block where the lecture discusses the topic, with a `cover` drawn in
  the theme's colours from the lecture's own words (as in 4.1 and 4.2).
- Use theme tokens only (`--surface`, `--ink`, `--accent` …), the site's fonts (serif headings, IBM Plex Sans,
  JetBrains Mono), and the lectures' "playground" look (`html[data-subject="1904102"]` in `lecture.css`) which
  every lecture page already gets.

## 4. Questions

- Every question makes the student work something out, not match a line. Four options, one clear right answer.
- Wrong options are real mistakes from the lecture (common errors, near-miss numbers, neighbouring terms), about as
  long as the right one: **the right answer is never the only long option**. No giveaway words in brackets, never
  "all / none of the above".
- **No repeats** between the quiz bank, the extra quiz and the lecture's practice blocks.
- The 6 exam-style questions are the **last 6** of the bank: one clear stem, four options, the longest option no
  more than 1.35 times the shortest (`npm test` checks this).
- `why` explains the actual answer in the lecture's words.

## 5. A new week gets its own design (never reuse or recolour an earlier week's)

When the lecture is the first of a new week, also, in forlab-interactive:

1. A new summary scene in `tools/summary-scenes.mjs` (left, center with `#led`, right, decor) on a theme from the
   week's topic (week 4 the cobalt room, 5 the crimson atelier, 6 the vault …).
2. Its colours and motion in `engine/summary.css` under `html[data-week="N"]`.
3. Its opening colours in `engine/lecture.css`: `.op[data-week="N"] { --op-wall … }`, then raise `WEEK_COLOURS`
   in `engine/lecture/09-opening.js`.

And for **every** lecture, new week or not: its own opening scene in `OPENINGS` (`09-opening.js`, "The opening"
in `docs/ENGINE.md`), never an earlier lecture's. Check it in the browser next to the earlier weeks.

## 6. The bookkeeping (all of it, every time)

In **forlab**:

1. `node tools/new-lecture.mjs N.M "Short" "Full title"`: the two files, prev / next, the `course.json` row.
2. Write `lecture-N-M.js` and `extra-N-M.js` to the house shape above.
3. `node tools/check-content.mjs N.M` until "All good" (it also checks `rules.json`).
4. Add `["N.M","Short"]` to the lecture list in `admin/index.html`, and the lecture's card and index link to the public
   study guide, `subjects/english-for-computing/index.html` (copy the last card's shape; raise the number of lectures
   in its description).
5. New computing terms the lecture teaches go into `dictionary.js` with their Arabic (AR Hints). Then copy
   `dictionary.js` to forlab-interactive (byte-identical) and raise the `?v=` where `theme.js` loads `/ar-hints.js`
   (also byte-identical in both).
6. Rebuild `content/1904102/trace-index.json`: `python3 tools/build-trace-index.py 1904102` (needs `pip install playwright`;
   point it at the pre-installed browser if asked). `npm test` checks it covers every lecture.
7. `npm test`.

In **forlab-interactive**:

8. `course.json`: the lecture's `blurb` (one or two sentences, from the lecture), the three numbers the check
   printed, and `"summary": { "word": "…", "screen": ["…","…","…"] }` (4-9 capitals; three lines of up to 9
   characters, all from the lecture).
9. The opening scene, and the new week's design if it is a new week (section 5).
10. `node tools/build-course.mjs`.

## 7. Review, then ship

1. Run the `curriculum-checker` agent on the new files with the source. Fix every must-fix item.
2. Run the `check-lecture` skill in forlab-interactive: the lecture at five widths, several themes, reduced
   motion, the extra quiz and the summary page. Look at the opening next to the earlier weeks.
3. Ship both with the `ship` skill. If the lecture uses a **new block type**, merge forlab-interactive (pages and
   engine) first: the API's deploy runs the content check against forlab-interactive's `main` and fails on a block it
   does not know. With no new block type, merge forlab (content) first. Merge them yourself and confirm both deploys.
4. Tell the owner, in a few lines: what the lecture has, any new block or week design, and anything in the slides
   that was left out and why.
