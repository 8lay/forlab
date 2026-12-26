# Adding a lecture

A lecture lives in two repositories:

| Repository | What is there | Who sees it |
|---|---|---|
| **forlab** (this one) | the lecture content and its extra quiz: `content/1904102/lecture-x-y.js`, `extra-x-y.js` | only signed-in students, through the API |
| **forlab-interactive** | the engine that draws them, the pages, the lecture list (`subjects/1904102/course.json`; one `subjects/<id>/` per subject, all drawn by the shared `engine/`) | everyone |

Keep both repositories side by side (`…/forlab` and `…/forlab-interactive`), so the tools in each can read the other.

**Each subject has a playbook** with the owner's standing rules for it: `docs/subjects/<id>/PLAYBOOK.md` (English
for Computing: [`docs/subjects/1904102/PLAYBOOK.md`](subjects/1904102/PLAYBOOK.md)). Follow it first; this guide is the reference for the
steps and the block types.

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
  words: [ … ],            // up to 8 of the lecture's own words: its opening scene is built from them
  outcomes: [ … ],         // learning outcomes, each starting with a <b>verb</b>
  prev: { href: "../lecture-4-1/", label: "Lecture 4.1" }, next: null,
  scenes: [ … ],           // the sections, in order
  quizSize: 10, quiz: [ … ],
  refs: [ … ], refsNote: "…"
};
```

**Opening:** every lecture opens with an animated title sequence built from its `words` (about three seconds, on a
stage above the title). Choose words that are in the lecture: terms, phrases and numbers from the slides.
- A lecture without a scene of its own gets its week's scene (week 1 `screen`, 2 `flaps`, 3 `install`, 4 `binary`).
  A word that fits one of that scene's patterns gets a special look: in `binary`, for example, `1011₂` becomes bits
  and `#FF0000` a colour swatch. The other words get the scene's plain look.
- To give it a scene of its own, see "The opening" in forlab-interactive's `docs/ENGINE.md`.

**Sections (`scenes`):** each section is `{ nav, kicker, title, blocks: [ … ] }`. A section may also have `icon` (a line icon before its number) and `art` (a picture in forlab-interactive's `subjects/<id>/art/`): with a picture the section opens on a cover, its title on the picture and three layers moving at different speeds as the page scrolls. `artFront` (the same scene's foreground, cut out on a transparent ground, the same size) lies over the picture with the big number between them, lifted by a shadow; keep the foreground in the picture too, since the two move only a few pixels apart; under the cover, a section with three or more `sub` headings gets a numbered map that jumps to each.
- `nav` is its name in the contents; the last one must be `"Summary"`.
- Add `extra: true` to an optional section. Students do not need it to complete the lecture. Optional is only for the
  summary, the course overview, and class activities about the student (talk with a partner, speaking tasks, group
  tasks). A warm-up or task that teaches or checks lecture content (a rule, an order, a worked example, a quiz-like
  pick or sort) is **required**: leave out `extra`.
- If a section stops being optional later, raise `requiredSections` and add its number to `"wasOptional"` in
  forlab-interactive's `course.json`, so a read recorded while it was optional (`o:<n>`) still counts.
- Whenever `requiredSections` goes up on a live lecture (a section becomes required, or a required section is added),
  also add `{ "sections": <the old number>, "until": "<UTC time of the deploy plus 15 minutes>" }` to that lecture's
  `"requiredBefore"` list in `course.json` (oldest first). A student who completed the lecture under the old rules
  then stays completed. The lecture page also saves a `done` item once a lecture is completed, which keeps it
  completed for anyone who opened it after that.

**Summary page:** every lecture has an animated summary page (`lecture-x-y/summary/` on the site).
- In this file: `summaryPage: "summary/"` (links it last in the contents and as a card after the extra quiz) and
  `summaryDeck: [ … ]`, its stops in order. Keep it short: three stops and an exit question.
  - `{ t: "pairs", kicker, title, lead?, items: [[term, meaning], …], note? }`: each term draws a line to its meaning
  - `{ t: "flip", …, items: [[front, back, small note], …] }`: cards to think about, then turn
  - `{ t: "steps", …, items: ["first", "second", …] }`: an order that lights up step by step; add `up: true` for a
    stack drawn from the bottom up (the first item at the bottom, as in 3.1's layers of software)
  - `{ t: "parts", …, items: [{ part, value, words }] }`: word parts and what they mean
  - `{ t: "exit", kicker, title, q, options: [{ text, right?, why }], answer }`: one right answer; every option says
    why; the order is mixed on the page
  - 4.1 also uses `systems`, `place`, `groups`, `switches` and `say` (see its file).
  The page adds the lecture's own Summary list and its after-class card at the end.
- In the site repo's `course.json`: `"summary": { "word": "SOFTWARE", "screen": ["OS", "driver", "app.exe"] }`, the
  title word (4–9 capitals) and three short lines (up to 9 characters each) shown in the opening scene; then run
  `node tools/build-course.mjs`. Each week has its own scene and colours (week 1 a study, 2 a hardware lab, 3 a
  desktop, 4 the cobalt room, 5 the crimson atelier, 6 the vault): `tools/summary-scenes.mjs` in the site repo.
- **A new week gets a design of its own, always, without being asked:** a new summary scene in
  `tools/summary-scenes.mjs` (left, center with `#led`, right, decor), its colours and motion in `engine/summary.css`
  (`html[data-week="N"]`), its opening colours in `lecture.css` (`.op[data-week="N"]`, then raise `WEEK_COLOURS` in
  `09-opening.js`) and a new opening scene for each of its lectures. Never reuse or recolour an earlier week's.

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
| `video` | `src` (an .mp4 address), `title?`, `caption?`, `poster?`, `cover?` (a thumbnail drawn in the site's theme colours, so it changes with the reader's theme: `{ title, tag, chip: [on, 1, off, 0], vs: [{ name, big, small }, …] }`, as in 4.1): a 16:9 video with its own controls, protected (no download or picture-in-picture, no right-click, paused and covered when the reader leaves the tab) and watermarked with the reader's name | 4.1 |
| `glossary` | `note`, `items: [{ term, cls, def, ex, ar }]`: with *Test yourself* | 1.1 |

A scene may carry `icon` (an emoji badge before its number), and a year in running text may be marked
`<span class='lx-yr'>1989</span>` (a date badge; National Culture colours it amber).

### Practice

`pick`, `type`, `reveal`, `surgery` and `sort` count toward the practice score on the lecture page; `builder` is for exploring.

| `t` | Fields | Example in |
|---|---|---|
| `pick` | `items: [{ n, q, options, answer, why }]`: choose one | 1.1 |
| `type` | `placeholder`, `items: [{ q, answers: [..], why }]`: type the answer | 1.1 |
| `reveal` | `cta`, `style?: "msg"`, `items: [{ q, a }]`: think, then tap to see | 1.1 |
| `builder` | `items: [{ parts: [["un","prefix"],["install","root"]], result, meaning }]`: build a word | 1.2 |
| `surgery` | `hint?`, `items: [{ text, wrong, fix, why }]`: tap the mistake, then watch it cut out and the correction slide in. `wrong` must appear once in `text`; it can be several words | 1.2, 2.2, 3.3 |
| `sort` | `hint?`, `groups: [..]`, `items: [{ t, g, why }]`: drag (mouse) or tap and tap (touch) into groups; `g` is the group's index | 2.3, 3.1, 3.3 |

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
| `bits` | binary place values to switch on and off | `start: "00001011"`, `show?: ["bin","dec","hex","oct"]`, `tags?` (MSB/LSB, default on), `group?` (label under each four bits) | 4.1 |
| `bytelens` | one byte, four meanings: a number, an ASCII character, a colour value, part of an IPv4 address | `start`, `presets: [{ label, bits }]`, `ip?: [192,168,1]`, `channel?: "r"`, `group?: "nibble"` | 4.2 |
| `units` | units as a staircase of drawings; tap a step for its size and example | `items: [{ name, sym, size, ex, icon }]` (icon: `bit nibble byte doc photo film drive`), `by: ["× 4", …]` (one fewer than items) | 4.2 |
| `convert` | decimal → binary → hex, step by step | `start: 200` | 4.1 |
| `convlab` | a conversion lab: each step animated and said in full sentences; the reader can type their own number | `modes: ["b2d","d2b","b2h","h2b"]` (one or more tabs), `examples: { b2d: ["10110"], d2b: [45], b2h: ["101101"], h2b: ["3A"] }` (the first is shown first); limits: binary 8 bits (12 for hex), decimal 1–255, hex 1–3 digits | 4.2 |
| `explode` | a word splits into labelled parts, then its meaning appears | `items: [{ word, parts: [["re","prefix","again"],["install","root","…"]], meaning }]`; the parts must spell the word; kinds: `prefix root suffix` | 1.2, 4.1 |
| `steps` | a process, one step at a time, with Back / Play / Next | `title?`, `list?` (true when the items are not steps of a process, such as issues or challenges: the card says "2 of 6", never "Step 2 of 6"), `steps: [{ icon?, title, html }]`, `ms?` (time per step when playing) | 3.3 |
| `roles` | job cards that flip over, in a swipeable row | `items: [{ icon, role, does, skills: [..], says }]` | 1.3 |
| `describe` | choose a part and its sentence builds itself | `key?`, `items: [{ icon, name, say }]`; mark the verb `[converts:v]` and prepositions `[into:p]` in `say` | 2.2 |
| `licence` | a slider from closed and paid to free and open | `from?, to?`, `stops: [{ name, cost, source, means, examples, free? }]` (or set your own `rows: [[key, label], …]`) | 3.1 |
| `desktop` | a small Settings window that carries out the instructions, with a moving cursor; the reader can use it too | `app, start, menu: [..], panes: { Menu: [{ k, type: toggle \| check \| text \| button, label, on? }] }, tasks: [{ say, steps: [{ to: "menu:Privacy" \| key, set?, type? }] }], darkKey?` | 3.2 |
| `installer` | an installer window, step by step, with the passive sentence for each step | `app`, `steps: [{ ui, title, say }]`; ui: `check download run licence options copy launch activate` (`check` takes `checks: [..]`) | 3.3 |
| `morph` with `skin: "screens"` | the same message on the screen each audience sees | add `skin: "screens", frames: [title A, title B]` to a `morph` | 1.1 |
| `paperstory` | a story on paper: the sheets hang on a line that runs sideways as the reader scrolls; each sheet rests in the middle long enough to read and swings on its peg as the line moves; scraps and the big date drift (parallax); flat pages with less motion | `label?`, `items: [{ tag?, title, html }]` (tag: a date or short mark) | NC 4.1 |
| `points` | a paragraph's sentences (or a list's items) as tiles; a point may open with a few of its own words in bold. Nothing is added: the points read as the paragraph did. `numbered: true` numbers them; `count` (the lecture's words for what is listed) opens the list with how many there are, large | `cols?: 2`, `tone?: "warn"` (challenges, red), `numbered?`, `count?`, `items: [{ b?, html, tag? }]` (tag: a year pill above the item; numbered badges are drawn ١ ٢ ٣ on an Arabic page) (b + " " + html is the sentence) | NC 4.1 |
| `recall` | flip cards at the end of a section: a question on the front, the lecture's answer on the back; the reader says whether they knew it, and a card not known goes to the back of the pile. A bar and dots show how many are known (kept on the device). Not counted as practice. Answers use the lecture's own words | `label?`, `items: [{ q, a }]` (a may hold an `<ol>`) | NC 4.1 |
| `explain` | **the owner's extra explanation**, added only where the owner asks for one: a teal box with a dashed edge and the label "توضيح إضافي" (Extra explanation), so students never take it for the lecture's text. For a few words inside any other text, write `{{words}}`: they are drawn in the same teal | `title?` (a label of its own), `html` | NC 4.1 |
| `anchor` | an exam anchor in the lecture's words: a tinted card with a 4px edge and a pill. `kind`: `concept` (مفهوم مفتاحي, teal), `fact` (ثبّت المعلومة, gold) or `warn` (انتبه, crimson) | `kind`, `title?`, `html?` (may hold `<p>`s), `list?: [html]`, `numbered?` | NC 4.1 |
| `statgrid` | key numbers in a grid, four across (two on a phone), each counting up as it comes into view | `label?`, `items: [{ n, count?: { to, dec?, prefix?, suffix? }, html }]` (`n` as the lecture writes it; leave `count` out for a year) | NC 4.1 |
| `fold` | rows that open and close. `kind: "list"`: numbered rows with round badges, all closed; `kind: "stages"`: a vertical timeline, years in a pill, the first open (in a cinema unit the stages rise out of the dark and open one by one as the reader scrolls to them, so don't tell students to open them). "Show all" opens every row; Find opens the row its match is in. A row with no `html` is a plain numbered row | `kind?`, `count?` (as in `points`), `open?: [indexes]`, `items: [{ title, tag?, html? }]` (title + html is the lecture's sentence) | NC 4.1 |
| `quote` | a pull quote, with a large quotation mark | `title?`, `html`, `by?` | NC 4.1 |
| `timeline` | dated steps down a line that fills as the reader scrolls; tap a step to keep it lit | `label?`, `items: [{ when?, html }]` (`when: "—"` for a step without a date) | NC 4.1 |
| `keynums` | a strip of the lecture's own numbers and dates, each with the lecture's words; scrolls sideways inside itself | `label?`, `items: [{ n, html }]` | NC 4.1 |
| `rings` | levels inside levels: tap a ring for its text | `label?`, `items: [{ name, html }]`, innermost first, 2–4 | NC 4.1 |
| `order` | tap items in order | `items: [{ k, size? }]`, `label`, `tray?` (start order), `early: true` on a step that may also come one place sooner, `seq: true` for a sequence (add `time: true` when the order is by date: no "Step" labels, the first stop says earliest and the last latest; every item needs its own exact year, never a vague one such as "after 2012") (steps, report sections) instead of smallest-to-largest | 4.2, 6.3 |
| `riskscene` | a house or a network: the threat keeps trying until the control closes the vulnerability; a risk meter | `scenes: [{ art: "house" \| "network", name, asset, threat, vuln, risk, control, closed }]`, `note` | 6.1 |
| `ciatriad` | the CIA triangle: tap a goal, tap a control to light the goals it protects, or decide which goal a situation harms | `goals: [{ k: c \| i \| a, name, means, ex, controls }]`, `controls: [{ name, does, protects }]`, `cases: [{ t, g }]`, `modes?: ["goals", "controls", "harmed"]` | 6.1 |
| `inbox` | subject lines to mark real or suspicious | `items: [{ subject, verdict: "real" \| "suspicious", why }]` | 6.2 |
| `malwarelab` | each type of malware animated (the keylogger records what the reader types) | `items: [{ k: virus \| worm \| trojan \| ransomware \| spyware \| keylogger \| botnet, name, how, effect }]`, `ransomNote?`, `spyItems?` | 6.2 |
| `phishmail` | a phishing email: tap its red flags; the link shows where it really goes | `label, from, subject, greeting, body: [{ text, flag? }], button, link, sign: [..], flags: [{ k, text }]` (k: `from subject greet link sign` or a body flag) | 6.2 |
| `authlab` | choose login factors: MFA or not; a password length check | `factors: [{ k: know \| have \| are, name, ex }]`, `methods: [{ label, f, pw? }]`, `alone`, `withMfa`, `rules`, `rulesTitle?` | 6.2 |
| `cryptolab` | a message encrypted, sent past a listener and decrypted; symmetric or public-key; the wrong key | `plain`, `steps: [{ name, html }]` (5), `modes: [{ name, note }]` (2), `https?` | 6.2 |
| `attacklab` | each cyberattack animated | `items: [{ k: ddos \| mitm \| brute \| stuffing \| sqli \| zeroday, name, what, ex }]`, `labels?` | 6.2 |
| `incidentlab` | a lab PC through the response steps, with Back / Play / Next | `steps: [{ name, html }]`, `note?` | 6.3 |
| `incidentdesk` | tap an incident for its immediate action and prevention | `items: [{ icon, incident, now, prevent }]` (now and prevent split on `;`) | 6.3 |
| `writecheck` | a writing box with a word count and a checklist that ticks itself | `choices`, `checks: [{ k: when \| cont \| passive \| perfect \| recs \| words, label }]`, `min`, `max`, `placeholder?` | 6.3 |
| `trainlab` | a model learns to predict a flat's price in the five steps of the process | `steps: [{ name, html }]` (5), `axes: [x, y]`, `data`, `label`, `seen`, `unseen`, `answer`, `fresh` | 7.1 |
| `learntypes` | three types of machine learning, each played as an animation | `modes: [{ k: sup \| uns \| rei, name, how, ex, words }]`, `go`, `again` | 7.1 |
| `spamlab` | build an email, let the model classify it, report spam and it learns | `signals: [{ k: words \| link \| sender, label }]`, `ask`, `go`, `spam`, `ham`, `saysSpam`, `saysHam`, `fp`, `report`, `learned`, `another`, `model` | 7.1 |
| `applab` | eight AI applications, each shown at work | `items: [{ k: code \| spam \| rec \| vision \| speech \| trans \| chat \| anom, name, does, ex }]` | 7.2 |
| `coderun` | run a short program line by line with different input, and see it fail | `file`, `prompt`, `lines: [html]`, `runs: [{ label, path: [line numbers], out, ok, note }]` | 7.2 |
| `balance` | a scale the reader loads with points for both sides | `left, right: { name, items: [{ b, html }] }`, `hint`, `done`, `heavy: [left, right]` | 7.3 |
| `trustwheel` | qualities round a wheel: explore, or say which one is missing | `center`, `tabs: [2]`, `items: [{ icon, name, means }]`, `ask`, `cases: [{ t, g, why }]` | 7.3 |
| `gazelab` | eye-tracking patterns drawn on a page | `patterns: [{ k: f \| cake \| spot, name, html }]`, `mirror: { label, html }` | 9.1 |
| `readlens` | one text in three modes: Read, Skim (first sentences stay sharp) and Scan (the facts light up), with a timer | `label`, `title`, `sections: [{ h, sents }]`, `modes: [{ name, html, secs? }]` | 9.1 |
| `scanrace` | a timed race: tap the cell of the table that answers | `title`, `head`, `rows`, `items: [{ q, cells: [[row, col]], why }]` | 9.1 |
| `docpage` | a documentation page with twelve numbered parts, and a find-the-part test | `page: { url, site, version, nav, crumbs, … }`, `parts: [{ name, html }]`, `ask` | 9.2 |
| `semver` | release a patch, minor or major version and watch the number change | `start: [4, 3, 1]`, `names`, `kinds: [{ i, name, html }]` | 9.2 |
| `clues` | tap the words that signal the meaning (or the signal) in a sentence | `hint`, `items: [{ s, clue, means, note? }]`; in `s`, `{word}` is the new word and `[words]` the signal | 9.1, 9.3 |
| `mainidea` | tap the sentence that holds the main idea, or say that it is not written | `none`, `items: [{ sents, at: index \| -1, idea, why }]` | 9.3 |
| `parse` | a sentence in coloured, named parts; hide the names to test yourself | `items: [{ tab, parts: [[text, name, colour 1–4] \| text], note? }]` | 7.2, 9.3, 10.1, 10.2 |
| `packetflow` | a packet travels between stations, one stage at a time | `nodes: [{ k, name, icon, x, y }]`, `links`, `steps: [{ name, html, from, to, icon, tag, back? }]` | 10.1 |
| `timewords` | two events on a time line for each time word | `items: [{ word, kind: next \| while \| after \| until, a, b, html, use }]` | 10.1 |
| `safetysigns` | the four levels of safety message as signs | `levels: [{ k: danger \| warning \| caution \| notice, name, risk, ex, who }]`, `people`, `things` | 10.2 |
| `ssdlab` | a hardware procedure carried out on a drawn computer | `before`, `signs: [{ k, html }]`, `steps: [html]` (7) | 10.2 |
| `sketchpad` | a drawing board: boxes, lines and labels | `tools: [4 names]`, `hint`, `labelHint` | 10.2 |

## A new kind of animation

If no block above fits, add a new type to the engine in forlab-interactive. See `docs/ENGINE.md` there. The checker here reads the engine's block types, so it knows the new type as soon as it is added.
