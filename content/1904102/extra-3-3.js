window.EXTRA = {
  code: "3.3",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy",
      intro: "Choose the best answer.",
      items: [
        { q: "The app lets users ___ files with classmates.", options: ["share", "to share", "sharing", "shares"], answer: 0,
          why: "<i>lets</i> + object + verb, with no <i>to</i>." },
        { q: "It allows ___ offline.", options: ["to work", "users to work", "users work", "working users"], answer: 1,
          why: "<i>allows</i> + object + <i>to</i> + verb." },
        { q: "The installer creates shortcuts. → Shortcuts ___.", options: ["is created", "are created", "created", "are create"], answer: 1,
          why: "Plural subject → <i>are</i> + past participle." },
        { q: "<b>Minimum</b> requirements are ___.", options: ["the specification for the best performance", "the lowest specification on which the software can run", "the price of the cheapest licence", "the newest version of the OS"], answer: 1,
          why: "Minimum = the lowest specification to run; recommended = the specification for good performance." },
        { q: "The program that installs another program is called ___.", options: ["the installer", "the install location", "the licence", "the shortcut"], answer: 0,
          why: "installer = the program that installs another program." }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium",
      intro: "Each sentence has <b>one</b> error. Tap the wrong word. If the error is a group of words, tap each word in it.",
      items: [
        { text: "WhatsApp lets you to send messages and make video calls.", wrong: "to", accept: ["you to", "to send"], fix: "(delete it)",
          why: "<i>lets</i> + verb, no <i>to</i>: <i>lets you send</i>." },
        { text: "The installer is download from the developer's website.", wrong: "download", accept: ["is download"], fix: "downloaded",
          why: "Passive = be + past participle: <i>is downloaded</i>." },
        { text: "The program files is copied to the drive.", wrong: "is", accept: ["is copied", "files is"], fix: "are",
          why: "Plural subject (<i>files</i>) → <i>are copied</i>." },
        { text: "The code is wrote by a team of developers.", wrong: "wrote", accept: ["is wrote"], fix: "written",
          why: "Irregular past participle: <i>is written</i>." },
        { text: "PageNest supports to PDF and Word files.", wrong: "to", accept: ["supports to"], fix: "(delete it)",
          why: "<i>supports</i> + noun: <i>supports PDF and Word files</i>." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard",
      intro: "Software description and installation words from this lecture. Use British spelling.",
      words: [
        { word: "requirement", clue: "The hardware or software that a program needs" },
        { word: "feature", clue: "A part, tool or property of the software" },
        { word: "activate", clue: "Make a licence work, often with a key or by signing in" },
        { word: "synchronised", clue: "Notes are ___ automatically between laptop and phone" },
        { word: "launched", clue: "The app is ___ after installation" },
        { word: "shortcut", clue: "Created on the desktop so the app can be opened quickly" },
        { word: "minimum", clue: "The lowest specification on which software can run" },
        { word: "offline", clue: "A mode for editing notes without an internet connection" }
      ]
    },
    {
      type: "sort", name: "Label the facts", level: "Hard",
      intro: "Facts about Lumen Photo, a fictional photo editor. Label each one.",
      groups: ["Function", "Feature", "Platform", "Requirement", "Licence / price"],
      items: [
        { t: "It removes red-eye from photos automatically.", g: 0, why: "An action the software performs." },
        { t: "It lets users resize hundreds of photos at once.", g: 0, why: "What it does." },
        { t: "It has a dark interface with customizable toolbars.", g: 1, why: "A property of the software." },
        { t: "It runs on Windows and macOS.", g: 2, why: "The operating systems it runs on." },
        { t: "It requires 8 GB of RAM.", g: 3, why: "Hardware it needs." },
        { t: "It needs a graphics card with 4 GB of VRAM for 3D effects.", g: 3, why: "Hardware it needs." },
        { t: "It is free for students; a business licence costs JD 60 a year.", g: 4, why: "Licence and price." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme",
      intro: "Precise questions. Read every option before you choose.",
      items: [
        { q: "Omar has Windows 11, a 4-core CPU, 8 GB of RAM and 50 GB free on an SSD. CodeCanvas 3 needs at least 4 GB of RAM and recommends 16 GB. Which is true?", options: ["He cannot install it.", "He meets the minimum requirements, but his RAM is below the recommended level.", "He meets every recommended requirement.", "He needs a dedicated GPU."], answer: 1,
          why: "8 GB is above the minimum (4 GB) but below the recommended 16 GB, so it may be slower with large projects." },
        { q: "Why are installation steps usually written in the <b>passive</b>?", options: ["Because the user is always unknown.", "Because the process is more important than the person doing it.", "Because instructions must use the passive.", "Because the passive is shorter."], answer: 1,
          why: "The process matters; the doer is obvious (the user, the system). Instructions, by contrast, use the imperative." },
        { q: "Put the automatic update in order: (b) a notification is displayed · (c) the update is downloaded · (e) it is checked for errors · (d) old files are replaced · (f) the user is asked to restart · (a) the computer is restarted.", options: ["b → c → e → d → f → a", "c → b → e → d → a → f", "b → e → c → d → f → a", "b → c → d → e → a → f"], answer: 0,
          why: "First a notification is displayed; then the update is downloaded and checked; after that, the old files are replaced; finally, the user is asked to restart, and the computer is restarted." },
        { q: "PageNest's basic version is free; Pro costs JD 3 per month for extra storage. Its licence model is ___.", options: ["open source", "freeware", "freemium", "a free trial"], answer: 2,
          why: "Freemium: the basic version is free; extra features cost money (here as a subscription)." },
        { q: "“The files copied to the drive.” What is wrong with it in a process description?", options: ["Nothing.", "It is missing <i>be</i>: it means the files did the copying. Correct: The files are copied to the drive.", "The participle is irregular.", "It should use the imperative."], answer: 1,
          why: "Without <i>are</i>, the sentence is active: the files copied something." },
        { q: "“It comes with more than 40 filters.” In the Lumen Photo task, this was labelled ___.", options: ["a requirement", "a feature", "a platform", "a price"], answer: 1,
          why: "Tools that are part of the software are features (function is accepted only if you explain “it applies filters”)." }
      ]
    }
  ]
};
