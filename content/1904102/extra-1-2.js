window.EXTRA = {
  code: "1.2",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy",
      intro: "Choose the best answer.",
      items: [
        { q: "What does <b>GUI</b> stand for?", options: ["General User Input", "Graphical User Interface", "Global Utility Index", "Graphic Unit Integration"], answer: 1,
          why: "GUI = Graphical User Interface, said as one word, /ˈɡuːi/ (“gooey”)." },
        { q: "Data that has meaning for people is called ___.", options: ["hardware", "information", "a device", "storage"], answer: 1,
          why: "Data is raw facts, numbers and characters that have no meaning yet; information is data that has meaning for people." },
        { q: "Double-click the icon to ___ the program.", options: ["do", "make", "run", "enter"], answer: 2,
          why: "The collocation is <i>run</i> (or <i>launch</i>) a program." },
        { q: "Which word is built with a prefix meaning <b>“again”</b>?", options: ["uninstall", "reboot", "preview", "decode"], answer: 1,
          why: "re- = again: reboot = start a computer again. un- reverses, pre- means before, de- removes." },
        { q: "The physical parts of a computer system that you can touch are called ___.", options: ["software", "the cloud", "hardware", "a network"], answer: 2,
          why: "Hardware: the physical parts of a computer system that you can touch. Software: programs that tell a computer what to do." }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium",
      intro: "Each sentence has <b>one</b> error. Tap the wrong word. If the error is a group of words, tap each word in it.",
      items: [
        { text: "I installed two new softwares on the lab computers.", wrong: "softwares", accept: ["new softwares", "two new softwares"], fix: "programs",
          why: "<i>software</i> is uncountable: no -s. Say <i>two programs</i> or <i>two pieces of software</i>." },
        { text: "Can you give me an information about the new lab?", wrong: "an", accept: ["an information"], fix: "some",
          why: "<i>information</i> is uncountable: no a/an. Use <i>some information</i> or <i>a piece of information</i>." },
        { text: "Enter to the website and download the form.", wrong: "Enter", accept: ["Enter to"], fix: "Go",
          why: "We <i>go to</i> (or <i>visit</i>) a website; we enter data or a password." },
        { text: "She always carries an USB drive to the lab.", wrong: "an", accept: ["an USB"], fix: "a",
          why: "Choose by the first sound, not the letter: USB starts with /juː/, a consonant sound, so <i>a USB drive</i>." },
        { text: "Strong passwords improve the secure of your account.", wrong: "secure", accept: ["the secure", "secure of"], fix: "security",
          why: "After <i>the</i> we need a noun: <i>security</i> (-ity)." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard",
      intro: "Every answer is a word from this lecture. Tap a clue, then type.",
      words: [
        { word: "malware", clue: "A blend of malicious + software" },
        { word: "reboot", clue: "Start a computer again" },
        { word: "uninstall", clue: "Remove a program from a device" },
        { word: "network", clue: "Computers and devices connected to share data" },
        { word: "programmer", clue: "A person who writes programs" },
        { word: "wireless", clue: "“Many cafés offer free ___ Internet access.”" },
        { word: "compatible", clue: "Adjective: “This app is not ___ with older phones.”" },
        { word: "folder", clue: "A container for files" },
        { word: "pixel", clue: "A blend of picture + element" }
      ]
    },
    {
      type: "sort", name: "Sort the abbreviations", level: "Hard",
      intro: "Which type is each one?",
      groups: ["Initialism", "Acronym", "Clipping", "Blend"],
      items: [
        { t: "USB", g: 0, why: "Said letter by letter: U-S-B." },
        { t: "URL", g: 0, why: "Said letter by letter: U-R-L." },
        { t: "PDF", g: 0, why: "Said letter by letter: P-D-F." },
        { t: "JPEG", g: 1, why: "Said as one word: /ˈdʒeɪpeɡ/." },
        { t: "RAM", g: 1, why: "Said as one word." },
        { t: "PIN", g: 1, why: "Said as one word." },
        { t: "app", g: 2, why: "A short part of <i>application</i>." },
        { t: "admin", g: 2, why: "A short part of <i>administrator</i>." },
        { t: "malware", g: 3, why: "Parts of two words joined: malicious + software." },
        { t: "emoticon", g: 3, why: "Parts of two words joined: emotion + icon." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme",
      intro: "Precise questions. Read every option before you choose.",
      items: [
        { q: "Which line of the <b>install</b> word family is correct (verb → noun → person/agent → adjective)?", options: ["install → installation → installer → installed", "install → installer → installation → installing", "install → installment → installist → installable", "install → installation → installor → installed"], answer: 0,
          why: "install (verb), installation (noun), installer (usually a program that installs software), installed (adjective)." },
        { q: "Which sentence is correct?", options: ["We need some informations about the lab.", "We need an information about the lab.", "We need some information about the lab.", "We need a informations about the lab."], answer: 2,
          why: "<i>information</i> is uncountable: no -s and no a/an; use <i>some</i>." },
        { q: "A prefix usually changes the ___ of a word, while a suffix often changes its ___.", options: ["meaning … word class", "word class … meaning", "spelling … stress", "stress … meaning"], answer: 0,
          why: "install (verb) → uninstall (verb): new meaning, same class. install → installation: the suffix makes a noun." },
        { q: "Which is correct in <b>both</b> parts?", options: ["an HTML page / an URL", "a HTML page / a URL", "an HTML page / a URL", "a HTML page / an URL"], answer: 2,
          why: "H is said /eɪtʃ/ (vowel sound): <i>an HTML page</i>. U is said /juː/ (consonant sound): <i>a URL</i>." },
        { q: "Which statement about <b>-ware</b> nouns is true?", options: ["They are countable: a malware, two malwares.", "They are uncountable: some malware, not a malware.", "They are always verbs.", "They are adjectives, like <i>portable</i>."], answer: 1,
          why: "-ware nouns (software, malware, firmware) are uncountable." },
        { q: "Where is the stress in the compound noun <b>database</b>?", options: ["DA-ta-base (first part)", "da-TA-base", "da-ta-BASE (last part)", "equal on all parts"], answer: 0,
          why: "Compound nouns are usually stressed on the first part: KEYboard, DAtabase, PASSword." }
      ]
    }
  ]
};
