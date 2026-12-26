window.EXTRA = {
  code: "9.2",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy", intro: "Choose the best answer.", draw: 5,
      items: [
        { q: "Which document helps you <b>start using a product fast</b>?", options: ["a changelog", "a quick-start guide", "an API reference", "a README"], answer: 1, why: "<b>Quick-start guide:</b> helps you set up a product and start using it fast.", topic: "documents" },
        { q: "Which document is also called a <b>changelog</b>?", options: ["release notes", "a user manual", "an FAQ", "a README file"], answer: 0, why: "Release notes are also called a <b>changelog</b> or What's new.", topic: "documents" },
        { q: "In <b>4.3.1</b>, what is the <b>4</b>?", options: ["the patch", "the minor version", "the major version", "the date"], answer: 2, why: "4 = <b>major</b> · 3 = minor · 1 = patch.", topic: "versions" },
        { q: "Which kind of documentation is for <b>understanding why</b> something works?", options: ["reference", "tutorial", "how-to guide", "explanation"], answer: 3, why: "<b>Explanation:</b> why and how something works.", topic: "four kinds" },
        { q: "What does <b>Added</b> show in release notes?", options: ["a new feature", "a repaired bug", "a removed feature", "a security risk"], answer: 0, why: "<b>Added:</b> a new feature.", topic: "versions" },
        { q: "What is the <b>URL</b> of a page?", options: ["its title", "its web address", "its last update", "its search box"], answer: 1, why: "<b>URL:</b> the web address.", topic: "docs page" },
        { q: "Which message appears in the LabNet troubleshooting part?", options: ["Update available", "Disk full", "Connection timed out", "Welcome back"], answer: 2, why: "<i>If you see the message <b>Connection timed out</b>, check your Internet connection and try again.</i>", topic: "installation guide" }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium", intro: "Each sentence has one mistake. Tap it, then check the fix.",
      items: [
        { text: "You must to have an active account.", wrong: "must to have", fix: "must have", why: "No <i>to</i> after must: <b>must have</b>." },
        { text: "Make sure that the cable connected.", wrong: "connected", fix: "is connected", why: "Make sure that the cable <b>is connected</b>." },
        { text: "If the light is red, unplugs the router.", wrong: "unplugs", fix: "unplug", why: "Use the imperative: <b>unplug</b> the router." },
        { text: "A Note shows a risk of damage or data loss.", wrong: "Note", fix: "Warning", why: "A <b>Warning</b> shows a risk; a Note gives extra information." },
        { text: "A patch release adds big changes.", wrong: "patch", fix: "major", why: "PATCH: bug fixes only. <b>MAJOR</b>: big changes." },
        { text: "Do not to install LabNet on a shared computer.", wrong: "not to install", fix: "not install", why: "The guide says: <b>Do not install</b> LabNet on a shared or public computer." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard", intro: "Fill in the words from this lecture.",
      words: [
        { word: "README", clue: "A file that introduces a software project" },
        { word: "TUTORIAL", clue: "A lesson: you follow steps to learn something new" },
        { word: "BREADCRUMB", clue: "Docs › Sync › Sync a folder is the ___ trail" },
        { word: "CHANGELOG", clue: "Another name for release notes" },
        { word: "DEPRECATED", clue: "Still works, but will be removed later" },
        { word: "PATCH", clue: "A release with bug fixes only" },
        { word: "REFERENCE", clue: "Documentation for looking up exact details" },
        { word: "WARNING", clue: "It shows a risk of damage, data loss or injury" }
      ]
    },
    {
      type: "sort", name: "Major, minor or patch?", level: "Hard", intro: "Decide what kind of release each one is.",
      groups: ["Major", "Minor", "Patch"],
      items: [
        { t: "2.6.4 → 3.0.0", g: 0, why: "The first number changed: <b>major</b>." },
        { t: "big changes that may not be compatible", g: 0, why: "<b>MAJOR:</b> big changes that may not be compatible with the old version." },
        { t: "1.9 → 2.0.0", g: 0, why: "The first number changed: <b>major</b>." },
        { t: "2.6 → 2.7", g: 1, why: "The second number changed: <b>minor</b>." },
        { t: "new features; old features still work", g: 1, why: "<b>MINOR:</b> new features; old features still work." },
        { t: "4.3.1 → 4.3.2", g: 2, why: "The last number changed: <b>patch</b>." },
        { t: "bug fixes only", g: 2, why: "<b>PATCH:</b> bug fixes only." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme", intro: "The hardest questions: read every option before you choose.", draw: 5,
      items: [
        { q: "A page says: <i>e.g. printers</i> and another says: <i>i.e. printers</i>. What is the difference?", options: ["e.g. gives an example; i.e. says exactly which", "e.g. says exactly which; i.e. gives an example", "e.g. is a warning; i.e. is a note", "there is no difference in meaning"], answer: 0, why: "<b>e.g.</b> = for example; <b>i.e.</b> = that is.", topic: "language" },
        { q: "Which sentence is a <b>requirement</b>?", options: ["You must have an active university account.", "You should restart the computer.", "The first sync may be slow.", "Was this page helpful?"], answer: 0, why: "<b>must</b> = it is required; should = it is recommended.", topic: "language" },
        { q: "In release notes, what is the difference between <b>Deprecated</b> and <b>Removed</b>?", options: ["A deprecated feature still works; a removed one is not available.", "A removed feature still works; a deprecated one is not available.", "A deprecated feature is new; a removed one is old.", "A deprecated feature is a bug; a removed one is a fix."], answer: 0, why: "<b>Deprecated:</b> still works, but will be removed later. <b>Removed:</b> no longer available.", topic: "versions" },
        { q: "Which sentence on the CloudBox page is the <b>prerequisite</b>?", options: ["install CloudBox 3.0 or later and sign in", "files larger than 2 GB sync only over Wi-Fi", "click Start sync", "pause sync, fix sync errors"], answer: 0, why: "Before you begin: <b>install CloudBox 3.0 or later and sign in</b>.", topic: "docs page" },
        { q: "What shows that the CloudBox folder is <b>up to date</b>?", options: ["a green tick", "a red light", "a Warning box", "a new version number"], answer: 0, why: "Step 3: <i>A green tick shows when the folder is up to date.</i>", topic: "docs page" },
        { q: "In the LabNet guide, which three things come under <b>Before you begin</b>?", options: ["an active account, an updated system, other programs closed", "a screenshot, a tablet, a shared computer", "a new version, dark mode, a timetable", "an installer, a restart, a sign-in"], answer: 0, why: "<b>Before you begin:</b> an active university account, an up-to-date operating system, all other programs closed.", topic: "installation guide" },
        { q: "Which three does the official Python documentation have, in the lecture?", options: ["a Tutorial, HOWTOs and a Library Reference", "a README, a Warning and an FAQ", "a changelog, an index and a menu", "a quick-start guide, a patch and a URL"], answer: 0, why: "The official Python documentation has <b>a Tutorial, HOWTOs (how-to guides) and a Library Reference</b>.", topic: "four kinds" }
      ]
    }
  ]
};
