window.EXTRA = {
  code: "3.1",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy",
      intro: "Choose the best answer.",
      items: [
        { q: "Moodle helps users do a task, so it is ___ software.", options: ["system", "application", "programming", "firmware"], answer: 1,
          why: "Software that helps users do specific tasks is application software." },
        { q: "What starts first when you switch on a PC?", options: ["the operating system", "the firmware (BIOS / UEFI)", "a device driver", "the web browser"], answer: 1,
          why: "The firmware is stored on a chip, starts the computer and loads the OS." },
        { q: "A small change that fixes bugs or security problems is ___.", options: ["an upgrade", "a patch / an update", "a licence", "an executable"], answer: 1,
          why: "An update or patch fixes bugs or security problems in the same version." },
        { q: "This app is compatible ___ Android 12 or later.", options: ["to", "with", "for", "at"], answer: 1,
          why: "The collocation is <i>compatible with</i>." },
        { q: "Software ___ three main types.", options: ["is divide into", "is divided into", "divided into", "is consisted of"], answer: 1,
          why: "Passive: <i>is divided into</i>." }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium",
      intro: "Each sentence has <b>one</b> error. Tap the wrong word. If the error is a group of words, tap each word in it.",
      items: [
        { text: "I installed three new softwares on my laptop yesterday.", wrong: "softwares", accept: ["new softwares", "three new softwares"], fix: "programs",
          why: "<i>software</i> is uncountable: never <i>softwares</i>. Say three programs or three pieces of software." },
        { text: "System software is consisted of the OS, drivers and utilities.", wrong: "consisted", accept: ["is consisted", "is consisted of", "consisted of"], fix: "consists",
          why: "<i>consist of</i> is active: <i>System software consists of …</i>" },
        { text: "A device driver is one type of a system software.", wrong: "a", accept: ["of a", "a system"], fix: "(delete it)",
          why: "<i>a type of</i> + noun, with no article: <i>a type of system software</i>." },
        { text: "Make sure you always use up to date software.", wrong: "up to date", fix: "up-to-date",
          why: "Before a noun, use hyphens: <i>up-to-date software</i>. (After a verb: <i>Keep your apps up to date</i>.)" },
        { text: "Upload the syllabus from Moodle to your laptop.", wrong: "Upload", fix: "Download",
          why: "Upload = send to a server. Moving a file from Moodle to your laptop is downloading." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard",
      intro: "Software terms from this lecture.",
      words: [
        { word: "compiler", clue: "Translates the whole source code into an executable before it runs" },
        { word: "interpreter", clue: "Translates and runs code line by line" },
        { word: "debugger", clue: "A tool that helps programmers find and fix bugs" },
        { word: "firmware", clue: "BIOS / UEFI: stored on a chip; starts the computer" },
        { word: "freemium", clue: "Licence: the basic version is free; extra features cost money" },
        { word: "proprietary", clue: "Owned by a company; the source code is usually not public" },
        { word: "executable", clue: "A file the computer can run, e.g. .exe" },
        { word: "driver", clue: "A small program that lets the OS talk to a printer or a graphics card" },
        { word: "distributed", clue: "Given or sold to users: “Software is ___ under different licences.”" }
      ]
    },
    {
      type: "sort", name: "Classify the software", level: "Hard",
      intro: "System, application or programming software?",
      groups: ["System", "Application", "Programming"],
      items: [
        { t: "Windows 11", g: 0, why: "An operating system." },
        { t: "a printer driver", g: 0, why: "A device driver." },
        { t: "a disk cleanup tool", g: 0, why: "A utility." },
        { t: "UEFI firmware", g: 0, why: "Firmware (some classifications treat it as a separate category)." },
        { t: "a spreadsheet program", g: 1, why: "Productivity software." },
        { t: "an email client", g: 1, why: "Communication software." },
        { t: "a video editor", g: 1, why: "Creative software." },
        { t: "a Python interpreter", g: 2, why: "Programming software." },
        { t: "Git", g: 2, why: "A version control tool: programming software." },
        { t: "a code editor", g: 2, why: "Programming software." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme",
      intro: "Precise questions. Read every option before you choose.",
      items: [
        { q: "Which statement about <b>open-source</b> software is correct?", options: ["It is always free of charge.", "Its source code is public, and its licence allows anyone to study, change and share it.", "Its source code is secret, but it is free to use.", "It is owned by one company, and users pay every month."], answer: 1,
          why: "That is the definition in the licence table. The reading never says it costs nothing; “free to use but closed” is freeware, and paying every month is a subscription." },
        { q: "Adobe Acrobat Reader is free to use, but its source code is not public. Its licence type is ___.", options: ["open source", "freeware", "subscription", "proprietary trial"], answer: 1,
          why: "Freeware: free of charge, but closed." },
        { q: "Which sentence classifies correctly?", options: ["A printer driver is a type of system software.", "A printer driver is a type of application software.", "A compiler is a type of system software.", "A web browser is a type of programming software."], answer: 0,
          why: "Drivers are system software; compilers are programming software; browsers are application software." },
        { q: "You move from the free edition to the Pro version. That is ___.", options: ["an update", "an upgrade", "a patch", "an installation"], answer: 1,
          why: "Update = a small change to the same version; upgrade = a move to a newer version or a better edition." },
        { q: "What is the relationship between <b>source code</b> and an <b>executable</b>?", options: ["They are the same file.", "Source code is human-readable; the executable is the version the computer runs, produced by a compiler.", "The executable is written by programmers; the compiler turns it into source code.", "Source code runs only in the firmware."], answer: 1,
          why: "Programmers write source code; a compiler produces the executable that the computer runs." },
        { q: "According to the reading, why does installing updates quickly keep a computer safe?", options: ["Updates add new features.", "Updates close security holes.", "Updates replace the firmware.", "Updates make the computer faster."], answer: 1,
          why: "“Updates fix bugs, close security holes and sometimes add new features.”" }
      ]
    }
  ]
};
