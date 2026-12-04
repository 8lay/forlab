# <Subject name> (<code>): how to add a lecture

The standing order for adding a lecture (chapter, unit) to <Subject name>. Do all of this without being asked.
The general guide is `docs/ADDING-A-LECTURE.md`; this file says how this subject does it. The numbers are in
`rules.json` beside this file.

## 0. Before you start
- Sources (slides, a PDF, a book unit), and how to read them (for example as images if the text layer is damaged).
- How a lecture's code is chosen (week N, lecture M; or unit N).

## 1. Curriculum only
- What a student may read, and the wording to keep.
- Subject-specific wording rules (titles, names, terms).

## 2. The house shape
| Part | Rule |
|---|---|
| `words` | |
| `outcomes` | |
| Sections | |
| `quizSize` / `quiz` | |
| Extra quiz | |
| Summary | |

## 3. Sections and blocks
## 4. Questions
## 5. Design (the subject's own scenes and colours; never borrowed from another subject)
## 6. The bookkeeping (every file to touch, in both repositories)

- Screenshot tracing: `python3 tools/build-trace-index.py <id>` after every lecture, and the subject in
  `TRACE_SUBJECTS` in `admin/index.html` (`rtl: true` for an Arabic subject). `npm test` checks the index.

## 7. Review, then ship
