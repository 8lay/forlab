# Adding a lecture

A lecture lives in two repositories:

| Repository | What is there | Who sees it |
|---|---|---|
| **forlab** (this one) | the lecture content and its extra quiz: `content/1904102/lecture-x-y.js`, `extra-x-y.js` | only signed-in students, through the API |
| **forlab-interactive** | the engine that draws them, the pages, the lecture list (`subjects/1904102/course.json`) | everyone |

Keep both repositories side by side (`…/forlab` and `…/forlab-interactive`), so the tools in each can read the other.

## The five steps

1. **Start the lecture** (in forlab):

   ```bash
   node tools/new-lecture.mjs 4.2 "Short title" "The full title of the lecture"
   ```

   - **Files:** this creates `lecture-4-2.js` and `extra-4-2.js` from a starter. The starter already has a warm-up, two teaching sections, practice, a glossary, a summary, a 16-question quiz bank and the five extra-quiz rounds.
   - **Links:** it fixes the *prev / next* links of the lectures before and after it.
   - **Lecture list:** it adds the lecture to `course.json` in forlab-interactive.

2. **Write the content.** Replace every `TODO`. The block types are listed below.

3. **Check it** until it says *All good*:

   ```bash
   node tools/check-content.mjs 4.2
   ```

   - **What it catches:** unknown block types, quiz answers out of range, duplicated options, spot-the-error phrases that are not in their sentence, crossword words with spaces, wrong *prev / next* links, and any `TODO` left.
   - **Numbers:** it prints the three numbers the lecture list needs (sections to read, summary section, quiz questions) and says if `course.json` disagrees.
   - **At deploy:** the API deploy runs the same check, so a lecture with a mistake never goes live.

4. **Lists:**
   - Write the lecture's one-line `blurb` in `course.json` (forlab-interactive).
   - Add `["4.2","Short title"]` to the lecture list in `admin/index.html` (forlab). The checker tells you if it is missing.

5. **Build the pages** (in forlab-interactive), then commit both repositories:

   ```bash
   node tools/build-course.mjs
   ```

   This writes `lecture-4-2/index.html`, `lecture-4-2/extra-quiz/index.html`, the row in the week list, and the lecture codes that Find and the subjects page use.

## How a lecture file is built

```js
window.LECTURE = {
  code: "4.2", week: 4, short: "…", title: "…", intro: "…",
  words: [ … ],            // the floating words in the hero
  outcomes: [ … ],         // learning outcomes, each starting with a <b>verb</b>
  prev: { href: "../lecture-4-1/", label: "Lecture 4.1" }, next: null,
  scenes: [ … ],           // the sections, in order
  quizSize: 10, quiz: [ … ],
  refs: [ … ], refsNote: "…"
};
```

**Sections (`scenes`):** each section is `{ nav, kicker, title, blocks: [ … ] }`.
- `nav` is its name in the contents; the last one must be `"Summary"`.
- Add `extra: true` to an optional section (the warm-up, the summary, challenges). Students do not need it to complete the lecture.

**Study notes:** in any text, `[[visible words::the note]]` underlines the words and shows the note on tap.

**Marking:** `plus: true` on a block marks it *Extra · not in the slides*.

## The final quiz

- **Format:** each question is `{ topic, q, options: [4], answer, why }`. `answer` is the index of the right option. The options are shuffled on screen.
- **How attempts are drawn:** each attempt asks `quizSize` questions from the bank. Questions not asked last time come first, and picks are spread evenly over the `topic`s.
- **Bank size:** about 6 more than `quizSize`, at most 4 per topic, at least 6 topics.
- **Writing good questions:**
  - Make the wrong options real mistakes from the lecture, about as long as the right one, so the right answer is never "the longest".
  - Do not reuse a question or a right answer in the extra quiz.
  - Never write *all / none of the above*.

## The extra quiz

```js
window.EXTRA = { code: "4.2", rounds: [ … ] };
```

| Round `type` | Fields | Each item |
|---|---|---|
| `choice` | `name, level, intro, draw, items` | `{ q, options, answer, why, topic }`; `draw: 5` asks 5 per game |
| `spot` | `name, level, intro, items` | `{ text, wrong, fix, why, accept? }`; `wrong` appears once in `text`, up to 5 words |
| `crossword` | `name, level, intro, words` | `{ word, clue }`; one word, letters only |
| `sort` | `name, level, intro, groups, items` | `{ t, g, why }`; `g` is the index of its group |

The usual order is: Warm-up (choice, Easy), Spot the error (Medium), Crossword (Hard), a sort (Hard), Final round (choice, Extreme).

## Block types

Each block is `{ t: "<type>", … }`. Copy a real one from the lecture named in the last column.

### Text and layout

| `t` | Fields | Example in |
|---|---|---|
| `p` | `html` | 1.1 |
| `sub` | `html`, `hint?`: a small heading | 1.1 |
| `list` | `items: ["…"]` | 1.1 |
| `chips` | `items: ["…"]`: words as tags | 1.1 |
| `cards` | `cols` (2–3), `items: [{ icon, title, tone?, html? \| list?, foot? }]`; tone: `mint sun blue dark rose` | 1.1 |
| `stats` | `cols?`, `items: [{ big, count: { to, dec, suffix? }, html, src }]`: numbers that count up | 1.1 |
| `table` | `head: [..]`, `rows: [[..]]`, `plain?` | 1.1 |
| `callout` | `tone` (`tip warn info teacher todo guide plus`), `title?`, `html?` \| `steps?` \| `list?`, `foot?`, `icon?` | 1.1 |
| `reading` | `label`, `paras: ["…"]`: a reading text | 1.1 |
| `glossary` | `note`, `items: [{ term, cls, def, ex, ar }]`: with *Test yourself* | 1.1 |

### Practice

`pick`, `type` and `reveal` count toward the practice score on the lecture page; `builder` is for exploring.

| `t` | Fields | Example in |
|---|---|---|
| `pick` | `items: [{ n, q, options, answer, why }]`: choose one | 1.1 |
| `type` | `placeholder`, `items: [{ q, answers: [..], why }]`: type the answer | 1.1 |
| `reveal` | `cta`, `style?: "msg"`, `items: [{ q, a }]`: think, then tap to see | 1.1 |
| `builder` | `items: [{ parts: [["un","prefix"],["install","root"]], result, meaning }]`: build a word | 1.2 |

### Animations and graphics

| `t` | What it shows | Fields | Example in |
|---|---|---|---|
| `toasts` | on-screen messages popping up | `items: [{ icon, text }]` | 1.1 |
| `code` | code with coloured parts and a legend | `lines: [[["text","kw"], …]]`, `legend: [{ k, color, title, html }]` | 1.1 |
| `morph` | one text turning into another, the changed words lit | `labels: [a, b]`, `pairs: [{ texts: [a, b], notes: [a, b] }]` | 1.1 |
| `flow` | a process in steps, with arrows | `nodes: [{ icon, title, html }]`, `under?: { icon, title, html }` | 1.2 |
| `pipe` | a data pipeline in rows | `title, lead, rows: [{ steps: [{ n }, { a }] }], cap` | 1.2 |
| `chat` | a conversation, played line by line | `right` (who is on the right), `lines: [["Name","text"], …]` | 1.3 |
| `unit` | the system unit, parts to explore | `items: [{ k, title, html }]`; k is one of `cpu fan gpu mb ports psu ram ssd` | 2.1 |
| `ramsim` | RAM filling up as apps open | `ram, upgrade, os, hint, apps: [{ name, gb }]` | 2.1 |
| `clock` | clock speed in cycles | `ghz, bits` | 2.3 |
| `gib` | GB against GiB | `gb` | 2.3 |
| `bars` | bars that rearrange for each spec | `items: [names]`, `metrics: [{ name, unit?, values, better, say }]` | 2.3 |
| `layers` | the layers of software | `items: [{ icon, title, html, tone }]` | 3.1 |
| `gui` | a window with its parts labelled | `items: [{ k, title, html }]`; k is one of `title menu tool text drop check radio btn scroll status dialog` | 3.2 |
| `bits` | binary place values to switch on and off | `start: "00001011"` | 4.1 |
| `convert` | decimal → binary → hex, step by step | `start: 200` | 4.1 |

## A new kind of animation

If no block above fits, add a new type to the engine in forlab-interactive. See `docs/ENGINE.md` there. The checker here reads the engine's block types, so it knows the new type as soon as it is added.
