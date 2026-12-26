window.LECTURE = {
  code: "9.2", week: 9,
  short: "Manuals, specifications and documentation",
  title: "Reading manuals, specifications, documentation, and technical webpages",
  intro: "Identify types of technical documents and their purposes, choose between a tutorial, a how-to guide, a reference and an explanation, find your way on a documentation web page, follow a manual accurately, and interpret release notes and version numbers.",
  words: ["manual", "README", "FAQ", "reference", "breadcrumb", "Note", "Warning", "release notes"],
  outcomes: [
    "<b>Identify</b> common types of technical documents and their purposes.",
    "<b>Choose</b> the right kind of documentation: tutorial, how-to guide, reference or explanation.",
    "<b>Navigate</b> a documentation web page using its parts: search, menu, headings, notes and warnings.",
    "<b>Follow</b> a manual accurately: requirements, instructions, must / should, notes and warnings.",
    "<b>Interpret</b> release notes and version numbers."
  ],
  prev: { href: "../lecture-9-1/", label: "Lecture 9.1" },
  next: { href: "../lecture-9-3/", label: "Lecture 9.3" },

  scenes: [
    {
      nav: "Warm-up", kicker: "Warm-up · Pairs · 3 min", title: "Where do you look?",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "Read each problem.",
          "Decide which document you would open first.",
          "Say why."
        ], foot: "<b>Expected output:</b> six documents, each with a reason." },
        { t: "reveal", cta: "Which document?", items: [
          { q: "You want to know if a new game will run on your laptop.", a: "<b>System requirements:</b> they list what a computer needs to run software." },
          { q: "Your printer shows the error E-04.", a: "<b>User manual:</b> it has a troubleshooting part and an index." },
          { q: "An app looks different after last night's update.", a: "<b>Release notes:</b> they list what changed in a new version." },
          { q: "You need the exact options of a Python function.", a: "<b>Reference documentation:</b> it describes every function, command or option exactly." },
          { q: "You have just bought a smart speaker and want to set it up quickly.", a: "<b>Quick-start guide:</b> it helps you set up a product and start using it fast." },
          { q: "Many students ask how to reset their Moodle password.", a: "<b>FAQ / help-centre article:</b> it answers common questions and problems." }
        ] }
      ]
    },
    {
      nav: "Document types", kicker: "Seven documents", title: "Types of technical documents",
      blocks: [
        { t: "table", head: ["Document", "Purpose", "Typical parts"], rows: [
          ["<b>user manual</b>", "explains how to use and maintain a product in full", "contents, chapters, troubleshooting, index"],
          ["<b>quick-start guide</b>", "helps you set up a product and start using it fast", "a few steps with pictures"],
          ["<b>specification sheet / system requirements</b>", "lists technical features, or what a computer needs to run software", "tables, numbers and units; minimum vs recommended"],
          ["<b>release notes (changelog)</b>", "lists what changed in a new version", "Added, Fixed, Known issues"],
          ["<b>FAQ / help-centre article</b>", "answers common questions and problems", "questions as headings, short answers, links"],
          ["<b>README file</b>", "introduces a software project", "purpose, installation, usage, licence"],
          ["<b>reference (API) documentation</b>", "describes every function, command or option exactly", "parameters, return values, code examples"]
        ] },
        { t: "recall", label: "Which document has these parts? Say your answer, then turn the card", items: [
          { q: "contents, chapters, troubleshooting, index", a: "<b>user manual</b>" },
          { q: "a few steps with pictures", a: "<b>quick-start guide</b>" },
          { q: "tables, numbers and units; minimum vs recommended", a: "<b>specification sheet / system requirements</b>" },
          { q: "Added, Fixed, Known issues", a: "<b>release notes (changelog)</b>" },
          { q: "questions as headings, short answers, links", a: "<b>FAQ / help-centre article</b>" },
          { q: "purpose, installation, usage, licence", a: "<b>README file</b>" },
          { q: "parameters, return values, code examples", a: "<b>reference (API) documentation</b>" }
        ] }
      ]
    },
    {
      nav: "Four kinds", kicker: "The Diátaxis framework", title: "Four kinds of documentation",
      blocks: [
        { t: "p", html: "Many software teams organise their documentation by what the reader needs (the Diátaxis framework)." },
        { t: "cards", cols: 2, items: [
          { icon: "🎓", title: "Tutorial", tone: "mint", html: "<b>Learning.</b> A lesson: you follow steps to learn something new." },
          { icon: "🛠️", title: "How-to guide", tone: "blue", html: "<b>Doing a task.</b> A recipe for a real problem. It assumes you know the basics." },
          { icon: "🔍", title: "Reference", tone: "sun", html: "<b>Looking up facts.</b> Exact details: commands, functions, options, error codes." },
          { icon: "💡", title: "Explanation", tone: "rose", html: "<b>Understanding.</b> Why and how something works: background and context." }
        ] },
        { t: "sort", hint: "Which kind of documentation is each one?", groups: ["Tutorial", "How-to guide", "Reference", "Explanation"], items: [
          { t: "How to connect to a database", g: 1, why: "<b>How-to guide:</b> doing a task." },
          { t: "Your first Python program", g: 0, why: "<b>Tutorial:</b> a lesson to learn something new." },
          { t: "How memory management works", g: 3, why: "<b>Explanation:</b> why and how something works." },
          { t: "a list of all string methods", g: 2, why: "<b>Reference:</b> looking up exact details." },
          { t: "a list of error codes", g: 2, why: "<b>Reference:</b> commands, functions, options, error codes." },
          { t: "background and context", g: 3, why: "<b>Explanation:</b> background and context." }
        ] },
        { t: "callout", tone: "info", html: "<b>Example:</b> the official Python documentation has a Tutorial, HOWTOs (how-to guides) and a Library Reference." }
      ]
    },
    {
      nav: "A docs page", kicker: "Twelve parts", title: "Anatomy of a documentation web page",
      blocks: [
        { t: "p", html: "Tap a number on the page to see what the part is. Then press <b>Find the part</b> and test yourself." },
        { t: "docpage", page: {
            url: "https://docs.cloudbox.example/v3/sync/add-folder", site: "CloudBox Docs", search: "Search docs…", version: "v3.2",
            nav: [["Get started", 0], ["Install", 0], ["Sync", 0], ["Sync a folder", 1, 1], ["Pause sync", 1], ["Fix sync errors", 1], ["Share files", 0], ["Reference", 0], ["Release notes", 0]],
            crumbs: "Docs › Sync › Sync a folder", title: "Sync a folder", lead: "Keep a folder on your computer up to date with your CloudBox account.",
            before: "<b>Before you begin:</b> install CloudBox 3.0 or later and sign in.",
            steps: ["Open CloudBox and select <b>Settings › Sync</b>.", "Click <b>Add folder</b> and choose a folder.", "Click <b>Start sync</b>. A green tick shows when the folder is up to date."],
            cmd: "$ cloudbox sync add ~/Projects", note: "<b>Note:</b> Files larger than 2 GB sync only over Wi-Fi.",
            warn: "<b>Warning:</b> If you delete a synced file, it is also deleted from the cloud.", see: "<b>See also:</b> Pause sync · Fix sync errors",
            foot: "Last updated: 12 October 2026 · Was this page helpful? Yes / No"
          },
          parts: [
            { name: "URL", html: "the web address" },
            { name: "search box", html: "Search docs…" },
            { name: "version selector", html: "v3.2" },
            { name: "navigation menu", html: "Get started, Install, Sync, Share files …" },
            { name: "breadcrumb trail", html: "Docs › Sync › Sync a folder" },
            { name: "page title", html: "Sync a folder" },
            { name: "prerequisites", html: "Before you begin: install CloudBox 3.0 or later and sign in." },
            { name: "numbered steps", html: "1. Open CloudBox and select Settings › Sync. …" },
            { name: "command-line example", html: "$ cloudbox sync add ~/Projects" },
            { name: "Note", html: "extra information" },
            { name: "Warning", html: "a risk" },
            { name: "related links", html: "See also: Pause sync · Fix sync errors" }
          ], ask: [5, 11, 3, 7, 9, 4] }
      ]
    },
    {
      nav: "Manual language", kicker: "Language", title: "The language of manuals and documentation",
      blocks: [
        { t: "table", head: ["Pattern", "Meaning", "Example"], rows: [
          ["<b>imperative</b>", "do this (an instruction)", "<i>Click Start sync.</i>"],
          ["<b>must / must not</b>", "it is required / not allowed", "<i>You must have an active account.</i>"],
          ["<b>should / should not</b>", "it is recommended / not recommended", "<i>You should restart the computer.</i>"],
          ["<b>Make sure (that) …</b>", "check this before you continue", "<i>Make sure that the cable is connected.</i>"],
          ["<b>If …, …</b>", "do this only in this situation", "<i>If the light is red, unplug the router.</i>"],
          ["<b>Note:</b>", "useful extra information", "<i>Note: The first sync may be slow.</i>"],
          ["<b>Warning: / Caution:</b>", "a risk of damage, data loss or injury", "<i>Warning: Do not open the case.</i>"]
        ] },
        { t: "sub", html: "Abbreviations", hint: "Write the full meaning." },
        { t: "type", placeholder: "The meaning", items: [
          { q: "e.g.", answers: ["for example"], why: "<b>e.g.</b> = for example" },
          { q: "i.e.", answers: ["that is"], why: "<b>i.e.</b> = that is" },
          { q: "etc.", answers: ["and other things"], why: "<b>etc.</b> = and other things" },
          { q: "approx.", answers: ["approximately"], why: "<b>approx.</b> = approximately" },
          { q: "max.", answers: ["maximum"], why: "<b>min. / max.</b> = minimum / maximum" },
          { q: "N/A", answers: ["not applicable"], why: "<b>N/A</b> = not applicable" },
          { q: "v2.4", answers: ["version 2.4"], why: "<b>v2.4</b> = version 2.4" }
        ] }
      ]
    },
    {
      nav: "Reading", kicker: "Individual · 8 min", title: "Reading: an installation guide",
      blocks: [
        { t: "reading", label: "Reading text (original, written for this course; LabNet is fictional) · about 165 words", paras: [
          "<b>LabNet VPN: installation guide (version 2.4)</b>",
          "<b>System requirements:</b> Windows 10 or 11 (64-bit), macOS 13 or later, or Ubuntu 22.04. At least 200 MB of free disk space and an Internet connection. Mobile devices are not supported.",
          "<b>Before you begin:</b> You must have an active university account. Make sure that your operating system is up to date, and close all other programs.",
          "<b>Installation</b><br>1. Download the installer from the IT Services portal.<br>2. Double-click the file and follow the instructions on the screen.<br>3. When the installation is complete, restart your computer.<br>4. Open LabNet and sign in with your university email and password.",
          "<b>Note:</b> The first connection may take up to two minutes.",
          "<b>Warning:</b> Do not install LabNet on a shared or public computer. Your login details may be saved on the device.",
          "<b>Troubleshooting:</b> If you see the message <i>Connection timed out</i>, check your Internet connection and try again. If the problem continues, contact the IT Help Desk and include a screenshot of the error."
        ] },
        { t: "sub", html: "A. Scan, then read closely" },
        { t: "reveal", cta: "Check answer", items: [
          { q: "Can you install LabNet on your phone? How do you know?", a: "<b>No.</b> The system requirements say: <i>Mobile devices are not supported.</i>" },
          { q: "How much free disk space do you need?", a: "<b>At least 200 MB.</b>" },
          { q: "What must you have before you begin?", a: "<b>An active university account.</b>" },
          { q: "What should you do after the installation is complete?", a: "<b>Restart your computer</b>, then open LabNet and sign in with your university email and password." },
          { q: "Why should you not use a shared computer?", a: "<b>Your login details may be saved on the device.</b>" },
          { q: "What should you include when you contact the Help Desk?", a: "<b>A screenshot of the error.</b>" }
        ] },
        { t: "sub", html: "B. Language" },
        { t: "reveal", cta: "Show answer", items: [
          { q: "Find one example each of must, make sure and an imperative.", a: "<b>must:</b> <i>You must have an active university account.</i><br><b>make sure:</b> <i>Make sure that your operating system is up to date.</i><br><b>imperative</b> (any one): <i>Download the installer… · Double-click the file… · Open LabNet…</i>" }
        ] }
      ]
    },
    {
      nav: "Version numbers", kicker: "MAJOR.MINOR.PATCH", title: "Reading release notes and version numbers",
      blocks: [
        { t: "p", html: "Release a new version of an app and watch the number change." },
        { t: "semver", start: [4, 3, 1], names: ["MAJOR", "MINOR", "PATCH"], hint: "Version 4.3.1: 4 = major · 3 = minor · 1 = patch. Press a button to release a new version.", kinds: [
          { i: 2, name: "Patch", html: "bug fixes only" },
          { i: 1, name: "Minor", html: "new features; old features still work" },
          { i: 0, name: "Major", html: "big changes that may not be compatible with the old version" }
        ] },
        { t: "sub", html: "Types of change" },
        { t: "cards", cols: 3, items: [
          { icon: "➕", title: "Added", html: "a new feature" },
          { icon: "🔁", title: "Changed", html: "an existing feature works differently" },
          { icon: "🔧", title: "Fixed", html: "a bug was repaired" },
          { icon: "🕘", title: "Deprecated", html: "still works, but will be removed later" },
          { icon: "❌", title: "Removed", html: "no longer available" },
          { icon: "🔒", title: "Security", html: "a vulnerability was fixed" }
        ] },
        { t: "callout", tone: "info", html: "<b>Known issue:</b> a problem that is not fixed yet. Release notes are also called a <b>changelog</b> or <b>What's new</b>. The latest version is usually at the top." }
      ]
    },
    {
      nav: "Release notes", kicker: "Pairs · 4 min", title: "Practice: read the release notes",
      blocks: [
        { t: "p", html: "CampusApp release notes (fictional example for this course)" },
        { t: "table", head: ["Version", "Date", "Type", "Change"], rows: [
          ["<b>4.3.1</b>", "20 Oct 2026", "Fixed", "The app no longer crashes when you open your timetable offline."],
          ["<b>4.3.1</b>", "20 Oct 2026", "Security", "Saved logins now expire after 30 days."],
          ["<b>4.3.0</b>", "6 Oct 2026", "Added", "Dark mode."],
          ["<b>4.3.0</b>", "6 Oct 2026", "Changed", "Notifications are now grouped by course."],
          ["<b>4.3.0</b>", "6 Oct 2026", "Deprecated", "The old Grades tab. It will be removed in version 5.0."],
          ["<b>4.3.0</b>", "6 Oct 2026", "Known issue", "Exam reminders may arrive late on some Android phones."]
        ] },
        { t: "pick", items: [
          { n: "1", q: "Which is the latest version?", options: ["4.3.0", "4.3.1", "5.0"], answer: 1, why: "<b>4.3.1</b>, 20 October 2026. The latest version is usually at the top." },
          { n: "2", q: "What problem did 4.3.1 fix?", options: ["The app crashed when you opened your timetable offline.", "Exam reminders arrived late on some Android phones.", "Notifications were not grouped by course."], answer: 0, why: "Fixed: <i>The app no longer crashes when you open your timetable offline.</i>" },
          { n: "3", q: "When was dark mode added?", options: ["20 October 2026", "30 October 2026", "6 October 2026"], answer: 2, why: "Version 4.3.0, <b>6 October 2026</b>: Added: Dark mode." },
          { n: "4", q: "What will happen to the old Grades tab?", options: ["It will be removed in version 5.0.", "It will be fixed in version 4.3.2.", "It has already been removed."], answer: 0, why: "Deprecated: <i>It will be removed in version 5.0.</i>" },
          { n: "5", q: "Is 4.3.1 a major, minor or patch release?", options: ["major", "minor", "patch"], answer: 2, why: "4.3.0 → 4.3.1: the last number changed, so it is a <b>patch</b>." },
          { n: "6", q: "Your exam reminder arrived an hour late. Is this a new problem?", options: ["Yes. Nobody knows about it.", "No. It is a known issue.", "No. It was fixed in 4.3.1."], answer: 1, why: "<b>Known issue:</b> <i>Exam reminders may arrive late on some Android phones.</i>" }
        ] }
      ]
    },
    {
      extra: true, nav: "Role-play", kicker: "Pairs · 8 min", title: "Role-play: answer from the documents",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "A (user): choose a problem and explain it.",
          "B (help desk): find the answer in the documents above and explain it.",
          "Swap after three problems.",
          "Say: <i>According to the guide, … It's in the … section. You should …</i>"
        ], foot: "<b>Expected output:</b> six problems solved, with sources." },
        { t: "reveal", cta: "Key points", items: [
          { q: "I installed LabNet, but it says Connection timed out.", a: "LabNet guide, <b>Troubleshooting:</b> check your Internet connection and try again. If the problem continues, contact the IT Help Desk and include a screenshot of the error." },
          { q: "Can I install LabNet on my tablet?", a: "LabNet guide, <b>System requirements:</b> no, mobile devices are not supported." },
          { q: "I deleted a file from my CloudBox folder. Is it still in the cloud?", a: "CloudBox page, <b>Warning:</b> no. If you delete a synced file, it is also deleted from the cloud." },
          { q: "My 3 GB video doesn't sync when I use mobile data.", a: "CloudBox page, <b>Note:</b> files larger than 2 GB sync only over Wi-Fi." },
          { q: "CampusApp crashed when I opened my timetable on the bus.", a: "Release notes, <b>4.3.1 Fixed:</b> install version 4.3.1. The app no longer crashes when you open your timetable offline." },
          { q: "Is the old Grades tab going to disappear?", a: "Release notes, <b>4.3.0 Deprecated:</b> yes, it will be removed in version 5.0." }
        ] }
      ]
    },
    {
      nav: "Check", kicker: "Individual · 3 min", title: "Check your understanding",
      blocks: [
        { t: "pick", items: [
          { n: "1", q: "Which document lists the new features and bug fixes in a version?", options: ["a user manual", "release notes", "an FAQ", "a quick-start guide"], answer: 1, why: "<b>Release notes</b> list what changed in a new version." },
          { n: "2", q: "A how-to guide helps you…", options: ["learn the basics step by step", "understand why something works", "complete a specific task", "look up every option of a command"], answer: 2, why: "<b>How-to guide:</b> doing a task." },
          { n: "3", q: "<i>You must restart the computer.</i> This means it is…", options: ["required", "recommended", "optional", "not allowed"], answer: 0, why: "<b>must</b> = it is required." },
          { n: "4", q: "In documentation, <i>Warning:</i> shows…", options: ["a new feature", "a link", "a risk of damage or data loss", "a useful shortcut"], answer: 2, why: "<b>Warning:</b> a risk of damage, data loss or injury." },
          { n: "5", q: "Version 4.3.1 changes to 5.0.0. This release…", options: ["may not be compatible with the old version", "only fixes bugs", "is always smaller", "has no new features"], answer: 0, why: "<b>MAJOR:</b> big changes that may not be compatible with the old version." },
          { n: "6", q: "According to the installation guide, how much free disk space do you need?", options: ["2 GB", "20 MB", "2 MB", "200 MB"], answer: 3, why: "<b>At least 200 MB</b> of free disk space." }
        ] }
      ]
    },
    {
      extra: true, nav: "Summary", kicker: "Wrap-up", title: "Summary and exit question",
      blocks: [
        { t: "list", items: [
          "<b>Documents:</b> user manual, quick-start guide, specifications, release notes, FAQ, README, reference.",
          "<b>Documentation:</b> tutorial (learn), how-to (do a task), reference (look up), explanation (understand).",
          "<b>Web pages:</b> use search, the menu, the breadcrumb and headings; read notes and warnings closely.",
          "<b>Manuals:</b> must = required; should = recommended; Make sure = check.",
          "<b>Release notes:</b> Added, Fixed, Deprecated, Known issue; versions MAJOR.MINOR.PATCH."
        ] },
        { t: "cards", cols: 2, items: [
          { icon: "🚪", title: "Exit question", tone: "dark", html: "Name one type of document and say <b>when you would read it</b>. Then explain the difference between a <b>Note</b> and a <b>Warning</b>." },
          { icon: "🏠", title: "After class", tone: "sun", html: "Next: 9.3 Identifying main ideas, technical details, definitions, and contextual meaning." }
        ] }
      ]
    }
  ],

  summaryPage: "summary/",
  summaryDeck: [
    { t: "pairs", kicker: "Technical documents", title: "Match each <em>document</em> to its purpose",
      items: [
        ["quick-start guide", "helps you set up a product and start using it fast"],
        ["release notes", "lists what changed in a new version"],
        ["README file", "introduces a software project"],
        ["reference", "describes every function, command or option exactly"]
      ] },
    { t: "flip", kicker: "Four kinds of documentation", title: "What does the <em>reader</em> need?",
      lead: "Say what the reader needs, then turn the card.",
      items: [
        ["Tutorial", "Learning: you follow steps to learn something new.", "Your first Python program"],
        ["How-to guide", "Doing a task: a recipe for a real problem.", "How to connect to a database"],
        ["Reference", "Looking up facts: exact details.", "a list of all string methods"],
        ["Explanation", "Understanding: why and how something works.", "How memory management works"]
      ] },
    { t: "pairs", kicker: "The language of manuals", title: "What does the reader <em>have to do</em>?",
      items: [
        ["must", "it is required"],
        ["should", "it is recommended"],
        ["Make sure that …", "check this before you continue"],
        ["If …, …", "do this only in this situation"]
      ] },
    { t: "parts", kicker: "Version numbers", title: "Read version <em>4.3.1</em>",
      items: [
        { part: "4", value: "MAJOR", words: "big changes that may not be compatible with the old version" },
        { part: "3", value: "MINOR", words: "new features; old features still work" },
        { part: "1", value: "PATCH", words: "bug fixes only" }
      ] },
    { t: "exit", kicker: "Exit question", title: "A document, a <em>Note</em> and a <em>Warning</em>",
      q: "Which answer names a document, says when to read it, and explains the difference between a Note and a Warning?",
      options: [
        { text: "I read release notes after an update. A Note gives extra information; a Warning shows a risk.", right: true,
          why: "Release notes list what changed; Note = extra information; Warning = a risk of damage, data loss or injury." },
        { text: "I read release notes after an update. A Note shows a risk; a Warning gives extra information.", right: false,
          why: "The document is right, but Note and Warning are the wrong way round." },
        { text: "I read a README to repair a printer. A Note gives extra information; a Warning shows a risk.", right: false,
          why: "Note and Warning are right, but a README introduces a software project." },
        { text: "I read a quick-start guide to look up every option. A Note and a Warning mean the same.", right: false,
          why: "Reference documentation describes every option, and only a Warning shows a risk." }
      ],
      answer: "I read release notes after an update. A Note gives extra information; a Warning shows a risk." }
  ],

  quizSize: 12,
  quiz: [
    { topic: "documents", q: "Which document <b>introduces a software project</b>?",
      options: ["a README file", "a changelog", "an FAQ", "a user manual"], answer: 0,
      why: "README file: introduces a software project: purpose, installation, usage, licence." },
    { topic: "documents", q: "What is the purpose of a <b>user manual</b>?",
      options: ["to explain how to use and maintain a product in full", "to list what changed in the newest version of an app", "to answer only the most common questions of users", "to describe every function and parameter in the code"], answer: 0,
      why: "User manual: explains how to use and maintain a product in full." },
    { topic: "documents", q: "<i>Tables, numbers and units; minimum vs recommended.</i> Which document is this?",
      options: ["a specification sheet", "a tutorial", "an FAQ", "release notes"], answer: 0,
      why: "Specification sheet / system requirements: tables, numbers and units; minimum vs recommended." },
    { topic: "documents", q: "What is another name for <b>release notes</b>?",
      options: ["a changelog", "a README", "an index", "a breadcrumb"], answer: 0,
      why: "Release notes are also called a changelog or What's new." },
    { topic: "documents", q: "Which document has <b>questions as headings and short answers</b>?",
      options: ["an FAQ", "a quick-start guide", "an API reference", "a specification sheet"], answer: 0,
      why: "FAQ / help-centre article: questions as headings, short answers, links." },
    { topic: "four kinds", q: "Which kind of documentation is <b>a lesson for learning something new</b>?",
      options: ["a tutorial", "a reference", "an explanation", "a how-to guide"], answer: 0,
      why: "Tutorial: learning. A lesson: you follow steps to learn something new." },
    { topic: "four kinds", q: "Which kind <b>assumes that you know the basics</b>?",
      options: ["a how-to guide", "a tutorial", "a quick-start guide", "a README"], answer: 0,
      why: "How-to guide: a recipe for a real problem. It assumes you know the basics." },
    { topic: "four kinds", q: "<i>How memory management works</i> is the lecture's example of…",
      options: ["an explanation", "a reference", "a tutorial", "a how-to guide"], answer: 0,
      why: "Explanation: why and how something works: background and context." },
    { topic: "four kinds", q: "What is the Diátaxis framework based on?",
      options: ["what the reader needs", "how long the page is", "who wrote the code", "which language is used"], answer: 0,
      why: "Many software teams organise their documentation by what the reader needs (the Diátaxis framework)." },
    { topic: "docs page", q: "<i>Docs › Sync › Sync a folder</i>. What is this part of the page called?",
      options: ["the breadcrumb trail", "the version selector", "the page title", "the command-line example"], answer: 0,
      why: "Part 5: the breadcrumb trail: Docs › Sync › Sync a folder." },
    { topic: "docs page", q: "Which part lists <b>what you need before you begin</b>?",
      options: ["the prerequisites", "the related links", "the search box", "the URL"], answer: 0,
      why: "Part 7: prerequisites: Before you begin: install CloudBox 3.0 or later and sign in." },
    { topic: "docs page", q: "On the CloudBox page, how are files larger than 2 GB synced?",
      options: ["only over Wi-Fi", "only at night", "only by email", "only from a phone"], answer: 0,
      why: "Note: Files larger than 2 GB sync only over Wi-Fi." },
    { topic: "docs page", q: "On the CloudBox page, what does a <b>green tick</b> show?",
      options: ["The folder is up to date.", "The file was deleted.", "The version is too old.", "The folder is empty."], answer: 0,
      why: "Step 3: A green tick shows when the folder is up to date." },
    { topic: "language", q: "<i>You should restart the computer.</i> What does <b>should</b> mean?",
      options: ["It is recommended.", "It is required.", "It is not allowed.", "It is dangerous."], answer: 0,
      why: "should / should not: it is recommended / not recommended." },
    { topic: "language", q: "What does <b>i.e.</b> mean?",
      options: ["that is", "for example", "and other things", "not applicable"], answer: 0,
      why: "i.e. = that is; e.g. = for example." },
    { topic: "language", q: "<i>If the light is red, unplug the router.</i> When do you unplug the router?",
      options: ["only if the light is red", "every time you use it", "before the light is red", "when the light is green"], answer: 0,
      why: "If …, …: do this only in this situation." },
    { topic: "language", q: "Which sentence is an <b>imperative</b> instruction?",
      options: ["Click Start sync.", "The first sync may be slow.", "You must have an account.", "The cable is connected."], answer: 0,
      why: "Imperative: do this (an instruction): Click Start sync." },
    { topic: "installation guide", q: "Which of these can run LabNet?",
      options: ["macOS 13 or later", "an Android phone", "a tablet", "Windows 7"], answer: 0,
      why: "System requirements: Windows 10 or 11 (64-bit), macOS 13 or later, or Ubuntu 22.04. Mobile devices are not supported." },
    { topic: "installation guide", q: "How long may the <b>first connection</b> take?",
      options: ["up to two minutes", "up to 200 seconds", "up to one hour", "up to 24 hours"], answer: 0,
      why: "Note: The first connection may take up to two minutes." },
    { topic: "installation guide", q: "Where do you download the LabNet installer?",
      options: ["from the IT Services portal", "from the Help Desk's email", "from a shared computer", "from the release notes"], answer: 0,
      why: "Step 1: Download the installer from the IT Services portal." },
    { topic: "versions", q: "A release goes from <b>4.3 to 4.4</b>. What kind of release is it?",
      options: ["minor", "patch", "major", "deprecated"], answer: 0,
      why: "MINOR (4.3 → 4.4): new features; old features still work." },
    { topic: "versions", q: "What does <b>Deprecated</b> mean in release notes?",
      options: ["still works, but will be removed later", "no longer available in any version", "a new feature in this version", "a problem that is not fixed yet"], answer: 0,
      why: "Deprecated: still works, but will be removed later." },
    { topic: "versions", q: "Which label shows <b>a problem that is not fixed yet</b>?",
      options: ["Known issue", "Fixed", "Removed", "Security"], answer: 0,
      why: "Known issue: a problem that is not fixed yet." },
    { topic: "versions", q: "In CampusApp 4.3.1, what happens to saved logins?",
      options: ["They now expire after 30 days.", "They are now grouped by course.", "They are removed in version 5.0.", "They may arrive late on some phones."], answer: 0,
      why: "Security: Saved logins now expire after 30 days." },

    { topic: "documents", q: "A programmer needs the exact return value of a function. Which document should they open?",
      options: ["the user manual", "the reference", "the changelog", "the README file"], answer: 1,
      why: "Reference (API) documentation: parameters, return values, code examples." },
    { topic: "four kinds", q: "Which title belongs to a how-to guide?",
      options: ["How memory management works", "All commands from A to Z", "How to reset a password", "Your first Python program"], answer: 2,
      why: "How-to guide: doing a task. A recipe for a real problem." },
    { topic: "versions", q: "An app changes from 2.7.4 to 2.7.5. What should users expect?",
      options: ["bug fixes only", "new features only", "removed features", "a major version"], answer: 0,
      why: "PATCH (4.3.1 → 4.3.2): bug fixes only." },
    { topic: "language", q: "“___ that the printer is turned on before you start.” Which phrase completes the sentence?",
      options: ["You must", "Warning:", "You should", "Make sure"], answer: 3,
      why: "Make sure (that) …: check this before you continue." },
    { topic: "docs page", q: "A student uses CloudBox 3.0, but the page shows version 3.2. Which part of the page should the student use?",
      options: ["the related links", "the version selector", "the command line", "the breadcrumb trail"], answer: 1,
      why: "Part 3: the version selector (v3.2 ▼)." },
    { topic: "installation guide", q: "“Your login details may be saved on the device.” Which part of the guide is this from?",
      options: ["the Installation part", "the Troubleshooting part", "the Warning message", "the system requirements"], answer: 2,
      why: "Warning: Do not install LabNet on a shared or public computer. Your login details may be saved on the device." }
  ],

  refs: [
    "Markel, M., & Selber, S. A. (2025). <i>Technical Communication</i> (14th ed.). Macmillan Learning. ISBN 978-1-319-41425-2. Used: Ch. 11 Designing Print and Digital Documents (Navigational Aids; Help Readers Navigate the Document); Ch. 20 Writing Definitions, Descriptions, and Instructions (Writing Instructions; Writing Manuals) (page numbers not verified).",
    "Myers, T., & Buchanan, J. (2025). <i>English for IT Communication</i>. Routledge. ISBN 978-1-032-64749-4. Used: Ch. 6 User documents in SDLC (page numbers not verified).",
    "Esteras, S. R. (2008). <i>Infotech: English for Computer Users</i> (4th ed.). Cambridge University Press. ISBN 978-0-521-70299-7. Used: Unit 3 Inside the system (p. 11; reading: technical specifications).",
    "Supplementary: Procida, D. (2021, December 15). <i>Diátaxis: A new foundation for Canonical documentation</i>. Canonical.",
    "Supplementary: Preston-Werner, T. (n.d.). <i>Semantic Versioning 2.0.0</i>.",
    "Supplementary: Lacan, O. (n.d.). <i>Keep a Changelog</i> (Version 1.1.0)."
  ],
  refsNote: "The documentation page, the installation guide, the release notes and the exercises are original teaching materials written for this course; CloudBox, LabNet and CampusApp are fictional. Sources were checked on 26 October 2026. Chapter and unit titles come from the publishers' published contents pages."
};
