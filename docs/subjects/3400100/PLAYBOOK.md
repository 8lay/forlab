# National Culture / الثقافة الوطنية (3400100): how to add a unit

The standing order for adding a unit to National Culture. The owner sends a unit (usually a PDF of the book's unit)
and says "add unit 5", or just sends the file. **Do all of this without being asked and without asking first.**
Every rule here was set by the owner; none of them needs to be repeated.

The general guide is `docs/ADDING-A-LECTURE.md` (block types and fields). The engine's Arabic rules are in
"Arabic subjects" in forlab-interactive's `docs/ENGINE.md`. The numbers below are in `rules.json` beside this file,
and `node tools/check-content.mjs --subject 3400100` refuses a unit that breaks them.

This subject never borrows English for Computing's designs, and English for Computing's rules (weeks, the
playground look, AR Hints, the voice) do not apply here.

## 0. Before you start

- Work in both repositories (`forlab`, `forlab-interactive`), each on a fresh branch from `origin/main`.
- The subject is grouped by **units** (`"period": "unit"`). Unit N is code `N.1` (Unit 4 is `4.1`, `week: 4`).
  Everything a student reads says "الوحدة N", never "Lecture".
- Read the **whole** unit. The book's PDFs have a damaged text layer: **always read the pages as images**, every
  page.

## 1. The unit's own text, every word of it

- Everything a student reads comes from the unit, in its own Arabic wording. **Nothing is summarised away**: the
  layout changes (points, cards, folding lists, timelines), the words do not. After laying it out, compare the text
  word for word with the unit (every number, year, name and law kept). **Not a single word dropped** (the owner,
  2026-12-09): read the page images, not only the PDF's text layer, which often reorders Arabic letters; a typo in the
  book is corrected against the image.
- **Memory hooks** (`hook` blocks, drawn as a yellow sticky note "ملقط ذاكرة") are the owner's own extra: they only
  count, group or line up the unit's own facts (a sequence of years, how many of each, a contrast between two
  numbers), never add one.
- No new facts, examples, dates or explanations. The only exception is an **extra explanation the owner asks for**:
  it goes in an `explain` block (or `{{words}}` inside a sentence), drawn in teal with "توضيح إضافي", never into the
  unit's text.
- **No lines that only say where a number comes from:** no `src` under a number ("الوحدة الرابعة") and no hint
  such as "من أرقام الوحدة": the whole unit is the source, so they repeat it and clutter the card. The check refuses a
  `src` (`noSourceLine`).
- **No word left on its own in brackets after a sentence**, such as "(حوالي)" or "(تقريبًا)": work it into the
  sentence ("معدل البطالة التقريبي في الأردن …", "العدد التقريبي للاجئين …"). The check refuses them (`textNever`).
- **Dates read one way:** "9 تشرين الثاني 2004", "أيار 1946", "عام 1988": the month by its Levantine name, كانون
  الثاني، شباط، آذار، نيسان، أيار، حزيران، تموز، آب، أيلول، تشرين الأول، تشرين الثاني، كانون الأول (never يناير،
  مايو، سبتمبر …; the owner, 2026-12-18, replacing the 2026-12-03 rule that asked for يناير … ديسمبر), never
  "9/11/2004", and no "م" after a year (the owner, 2026-12-03). This holds in the content and in the unit's own pages
  in forlab-interactive (reader, study sheet, captions). A day and month go inside the year's pill with it
  (`<span class='lx-yr'>9 نيسان 1990</span>`). No brackets around a year or a law number: "رقم 55 لسنة 2006", not "رقم (55) لسنة (2006)". The check refuses the rest (`dateStyle`).
- **Kings always carry their title:** "الملك عبد الله الثاني بن الحسين", "الملك الحسين بن طلال" … in text, quiz
  options and quote credits; quote credits read "جلالة الملك …". The check refuses a king's name without it.

## 2. The house shape

| Part | Rule |
|---|---|
| `words` | exactly **8** of the unit's own words (the opening scene's paper scraps) |
| `outcomes` | the unit's aims, each starting with a `<b>verb</b>` |
| Sections | one per part of the unit, in its order, each with `icon` (one of the engine's **line icons**, never an emoji), `art: "sNN.webp"` and `artFront: "sNN-front.webp"`; the last is `"ملخص"` (`extra: true`) |
| Each section | ends with a `drill` block (the owner, 2026-12-09): عدّد cards (`{ k: "count", q, list }`, the whole list in the unit's order, its count shown) and علّل cards (`{ k: "why", q, a }`, the answer in the unit's words); the summary does not |
| `quizSize` | **12** per attempt, from a bank of at least **40**, at least 8 `topic`s |
| Extra quiz | four rounds: إحماء (`choice`, سهل), اكتشف الخطأ (`spot`, متوسط), a sort (`sort`, صعب, named for what is sorted), الجولة الدقيقة (`choice`, صعب جدًا) |
| Summary | the `"ملخص"` section opens with `keynums` (the unit's key numbers and dates in its words), then `points`. No summary page (it needs this subject's own scenes first) |

## 3. Laying out the text for study

- Long paragraphs become `points` (each opening with a few of its own words in bold); dense paragraphs are split
  into short ones.
- Lists of parallel items are numbered (`numbered: true`) and open with their `count` when the unit names how many
  (7 ways, 10 challenges). A lead-in sentence ("ويهدف أيضًا إلى … من خلال:") becomes a heading (`sub`), not a count.
- Lists are shown open, never folded (the owner, 2026-12-09): `points` with `cols: 2` and `numbered: true`, each
  item a short card; a list inside an item is `<ol class='sl-sub'>`. Groups of lists get a `sub` heading each.
  Challenges and corruption use `tone: "warn"`.
- Counts are prominent: a group's number goes in `count` and in the section's `statgrid`; years, percentages and
  amounts are date badges. A number in the text that is not a year (1881 border crossings) is written `{{1881}}`
  in the build so it is not drawn as a year, and a range of years is one badge ("2004-2006"), so it reads in order.
- Exam anchors (`anchor`): key definitions as `concept`, facts to fix as `fact`, traps as `warn`.
- Key numbers open a section as a `statgrid`; quotes are `quote` cards; stories over time are `paperstory`;
  dated measures a `timeline`; levels inside levels `rings`.
- **No words the booklet doesn't have** (the owner, 2026-12-03): no labels, headers, tags, hint lines or "how to use
  this" lines that aren't in the original booklet. Designs speak through layout, numbers, photos and motion. In
  particular, never tell students to scroll or to open the stages: the paper story and the stages do that by themselves.
- Ordering activities by date use `order` with `seq: true, time: true`, and every item needs its **own exact year**
  from the unit (never "after 2012"). Slideshows of issues or challenges use `steps` with `list: true`.
- Years in running text are date badges: `<span class='lx-yr'>1989</span>`; percentages and law numbers the same.
- Tables become cards on a phone automatically; prefer `cards`, `points` or `timeline` to a wide table.
- No voice, and no "Show lecture instructions" switch: the subject shows everything.

## 4. Questions (in Arabic)

- Four options, one right answer; wrong options are real confusions from the unit (a neighbouring year, a
  different law, another dimension), about as long as the right one. Never "جميع ما ذكر" / "لا شيء مما ذكر".
- No repeats between the quiz bank, the extra quiz and the section's `pick`/`sort` blocks.
- `why` explains the answer in the unit's words.

## 5. Each unit gets its own design (never borrowed from another unit or subject)

**The study surface is a sketchbook** (the owner chose it on 2026-12-09; `lecture.css`, the section headed
"sketchbook"): ruled paper with a red margin line, every card a thin hand-drawn pen frame, headings with a red pen
stroke, key words under a yellow highlighter, numbered rings drawn in red ink, dates in blue pen, memory hooks on a
yellow sticky note with a paper clip, عدّد/علّل cards with a green tab. From 1100 px wide the page uses the landscape
screen: lists, drills and groups in two columns. The archive stage below stays as it is (dark in every theme). It
replaces the parchment and "record sheet" lists of the study surface.

**The subject's stage look is "the national archive"** (`lecture.css`, the section headed `"the national archive"`), and every
unit uses it without any work:

- **Two surfaces.** The study surface is parchment (the theme tokens; a site theme the reader picks replaces it), where
  all the unit's text is read. The archive stage is obsidian with a warm spotlight and a fine film grain: the unit's
  opening panel, the section covers, the key numbers (`statgrid`), the levels (`rings`), the paper story's board, the
  recall card, the quiz and the extra quiz's opening. It stays dark in every theme, like the pictures.
- **Colours after the flag**, each naming a kind of text: gold for dates, numbers and facts; olive for definitions
  (`anchor` concept); crimson for warnings and challenges. No other colours.
- **Paper documents** lie on the page like files: the unit's aims, quotes (tape and a gold edge) and exam anchors
  (an index card with a rubber stamp naming its kind).
- **Annotations in braces**: section labels and small headings read `{ … }` in gold.
- The site's fonts stay; buttons are pills (gold on the archive stage, ink on parchment).

**Every unit is a film** (`"cinema": true` in its content, after `"week"`; the engine's `09-case-board.js`):

- It opens on a fullscreen **case board**: every section is a photograph pinned to a dark evidence board (its
  picture, number and short name), the unit's `keynums` are clippings behind them and a red string joins the sections
  in order. A 3D camera flies to a photograph and types its title; there are a timeline, an auto tour, arrow keys, a
  swipe and a full-screen button. Sections already read carry a "مقروء" stamp. Everything on it is the unit's own text.
- Every section opens on a **fullscreen shot** of its picture, held while the page scrolls, with one of six camera
  moves in turn (dolly, pan, crane, iris, pan, rack focus), so two sections in a row never move the same way.
- The page has the whole screen: the contents are a drawer and the text a centred reading column.

So a new unit needs its section pictures (both layers) and its `keynums`; without pictures its shots fall back to
plain titles.

A new unit only adds its own opening scene, its opening colours and its section pictures:

1. **Section pictures:** one editorial paper-cut illustration per section, with no text in it, lit like the archive
   (a warm lamp, deep shadows, parchment, olive, crimson and gold accents), in two layers: the
   whole scene `sNN.webp` and its foreground cut out on a transparent ground `sNN-front.webp`, 1600 × 900, in
   `subjects/3400100/art/` (WebP, small). A new unit needs its own file names (for example `u5-s01.webp`) so it does
   not overwrite unit 4's. The owner usually makes the pictures; if they are not given, ask for them once, and ship
   the unit without `art` until they come.
2. **Opening scene:** `OPENINGS["3400100/N.1"]` in `engine/lecture/09-opening.js`, a scene of its own (unit 4 is
   `papers`, an archive desk with a seal).
3. **Opening colours:** `.op[data-subject="3400100"][data-week="N"]` in `engine/lecture.css`.
4. New interface words in the engine need their Arabic in `engine/i18n-ar.js`, and new CSS uses logical
   properties (right to left).

## 6. The bookkeeping

In **forlab**:

1. `node tools/new-lecture.mjs --subject 3400100 N.1 "<short>" "الوحدة N: <title>"`.
2. Write `content/3400100/lecture-N-1.js` and `extra-N-1.js` to the house shape (the summary section's `nav` is
   `"ملخص"`).
3. `node tools/check-content.mjs --subject 3400100 N.1` until "All good". Then rebuild the screenshot trace index,
   `python3 tools/build-trace-index.py 3400100` (needs `pip install playwright`), add the unit to National Culture's
   entry in `TRACE_SUBJECTS` in `admin/index.html`, and run `npm test` (it checks the index covers every unit).
4. The unit is paid like unit 4 (its own CliQ unlock); nothing to change in `api/payments.js` for a new unit.

In **forlab-interactive**:

5. `subjects/3400100/course.json`: the unit's `blurb` in Arabic (from the unit), and the three numbers the check
   printed. No `summary` entry.
6. The pictures, the opening and its colours (section 5), then `node tools/build-course.mjs`.
7. The subjects page card (`subjects/index.html`) and forlab.me's `subjects/index.html` name the units it has.

## 7. Review, then ship

1. Run the `curriculum-checker` agent with the unit's page images: everything from the unit, the kings' titles,
   every answer right.
2. Run the `check-lecture` skill with `SUBJECT=3400100`: five widths, light and dark themes, reduced motion, and
   tap every button once (Arabic appears for every word shown after a tap; no English left except ForLab and CliQ).
3. Ship both with the `ship` skill (forlab first), merge them yourself and confirm both deploys.
4. Tell the owner, in a few lines, what the unit has and whether its pictures are still to come.
