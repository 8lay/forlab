# Subject playbooks

One folder per subject, named by its course code. Each holds the owner's standing instructions for adding a lecture,
chapter or unit to that subject, so they never have to be given again:

| File | What it is |
|---|---|
| `PLAYBOOK.md` | every step and rule, in order: sources, the house shape, blocks, questions, design, bookkeeping, review, shipping |
| `rules.json` | the numbers and bans a script can check. `node tools/check-content.mjs --subject <id>` reads it and refuses a lecture that breaks them (and so does the deploy) |

| Subject | Playbook |
|---|---|
| English for Computing (1904102) | [`1904102/PLAYBOOK.md`](1904102/PLAYBOOK.md) |
| National Culture, الثقافة الوطنية (3400100) | [`3400100/PLAYBOOK.md`](3400100/PLAYBOOK.md) |

**How it runs by itself:**
- A request to add a lecture, chapter, unit or subject loads the playbooks automatically: the project hook
  `.claude/hooks/route-request.mjs` (in both repositories) lists every subject and its playbook in the
  conversation, so the right rules are followed without being given.
- The `add-lecture` skill works out the subject and follows its playbook; the `add-subject` skill sets up a new
  subject and writes its playbook first.
- `npm test` checks every subject in `content/` (`check-content.mjs --all`) against its `rules.json`, and
  `tools/test-playbooks.mjs` fails when a subject has no playbook, so a new subject cannot ship without one.
When the owner gives a new standing rule, add it to the playbook (and to `rules.json` when it can be checked).

`rules.json` fields (all optional): `words`, `outcomes`, `quizSize` (exact), `quizBank` (at least), `minTopics`,
`extraRounds` (round types in order), `extraLevels`, `summaryDeck` (`min`, `max`, `last`),
`headingsNeverStartWith`, `optionsNever`, `summaryNav` (the summary section's name), `summaryStartsWith` (its first
block), `sectionsEndWith` (the last block of every other section), `lineIcons` (every section has one of the engine's
line icons), `titleBefore` (`{ title, names }`: each name always follows the title), `noSourceLine` (no `src` line on any
block item: the subject's text is all from one source), `textNever` (strings that never appear, such as "(حوالي)"), `dateStyle` (dates read "9 تشرين الثاني 2004": Levantine month names كانون الثاني … كانون الأول, no "9/11/2004", no "م" after a year), and `exceptions` (`{ "<code>": { field: value } }` for lectures made
before a rule; never for a new one).
