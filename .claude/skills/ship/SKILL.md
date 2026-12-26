---
name: ship
description: Ship a change to forlab.me or its API the way the owner wants it - npm test, commit on a fresh branch from main, PR into main, merge it yourself, then confirm the Azure API deploy and GitHub Pages succeeded. Use after every finished and tested change in this repository ("Merge now, and always").
---

# Ship a change (forlab)

The owner's standing rule: after every change, open a PR into `main`, merge it yourself without asking, then confirm
the deploy succeeded. Never leave a change on a branch.

1. **Start from current main.** Other sessions merge often. `git fetch origin main` and create your branch from
   `origin/main`. If main has moved under your work, rebuild your change on top of it; never merge an old branch
   over newer work. Read `git log origin/main -- <file>` for the files you touch first.
2. **Tests pass:** `npm test` (the content check plus the API tests, about 3 seconds). The deploy runs the same
   tests and stops if they fail. For content changes also run the `check-lecture` skill in `../forlab-interactive`
   with the fake API, and the `curriculum-checker` agent for new quiz or summary content.
3. **theme.js:** if you changed it, `cmp theme.js ../forlab-interactive/theme.js` must pass, and forlab-interactive
   gets the same change in its own PR.
4. **Never commit secrets** (`.env`, keys, tokens). They live only in Azure app settings.
5. **Commit, push, PR.** Plain English: the title says what changed, and the body has Why, What and Checked. Use the
   commit and PR attribution lines your session gives you. No model names elsewhere.
6. **Merge** the PR yourself (squash). On a conflict, go back to step 1.
7. **Confirm the deploy.** On `main`, "Build and deploy Node.js app to Azure Web App - forlab-api-8lay" (about 3
   minutes) and "pages build and deployment" must both end in `success` for the merge commit. Report the PR number
   and the result.

When a change spans both repositories, merge the side the other depends on first: the API before the pages that
call it, and lecture content before course.json lists it. One exception: when the content uses a **new block
type**, merge forlab-interactive first, because the API's deploy checks the content against that repository's `main`.
