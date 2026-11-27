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

The `add-lecture` skill finds the subject and follows its playbook. A new subject starts from `_template/`.
When the owner gives a new standing rule, add it to the playbook (and to `rules.json` when it can be checked).

`rules.json` fields (all optional): `words`, `outcomes`, `quizSize` (exact), `quizBank` (at least), `minTopics`,
`extraRounds` (round types in order), `extraLevels`, `summaryDeck` (`min`, `max`, `last`),
`headingsNeverStartWith`, `optionsNever`, and `exceptions` (`{ "<code>": { field: value } }` for lectures made
before a rule; never for a new one).
