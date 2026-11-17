window.EXTRA = {
  code: "2.2",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy",
      intro: "Choose the best answer.",
      items: [
        { q: "A projector is used ___ images on a wall or screen.", options: ["to display", "to displays", "to displaying", "for display"], answer: 0,
          why: "<i>is used to</i> + verb (or <i>is used for displaying</i>)." },
        { q: "A microphone is used for ___ sound.", options: ["record", "to record", "recording", "records"], answer: 2,
          why: "<i>is used for</i> + -ing." },
        { q: "Which verb best describes what the PSU does to power?", options: ["displays it", "supplies it", "renders it", "captures it"], answer: 1,
          why: "The PSU supplies power to the components (and converts AC into DC)." },
        { q: "The function of the fan is ___ the CPU.", options: ["cools", "to cool", "cooling for", "cooled"], answer: 1,
          why: "<i>The function of X is to</i> + verb." },
        { q: "RAM is a type of memory ___ holds data temporarily.", options: ["who", "that", "where", "what"], answer: 1,
          why: "<i>that</i> (or <i>which</i>) for things; <i>who</i> is for people." }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium",
      intro: "Each sentence has <b>one</b> error. Tap the wrong word. If the error is a group of words, tap each word in it.",
      items: [
        { text: "A printer is a device that it prints documents.", wrong: "it", accept: ["that it", "it prints"], fix: "(delete it)",
          why: "Delete the pronoun <i>it</i>: <i>that</i> already refers to the printer." },
        { text: "The keyboard allow users to enter text.", wrong: "allow", accept: ["keyboard allow"], fix: "allows",
          why: "Agreement: singular subject → verb + -s." },
        { text: "A webcam is used for make video calls.", wrong: "make", accept: ["for make"], fix: "making",
          why: "<i>used for</i> + -ing (or <i>used to make</i>)." },
        { text: "The SSD connected to the motherboard.", wrong: "connected", accept: ["SSD connected", "connected to"], fix: "is connected",
          why: "Passive = be + past participle: <i>is connected</i>." },
        { text: "The RAM modules are inserted at slots next to the CPU.", wrong: "at", accept: ["inserted at", "at slots"], fix: "into",
          why: "<i>inserted into</i>: movement inside a slot." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard",
      intro: "Function verbs and description words from this lecture.",
      words: [
        { word: "dissipate", clue: "A verb from the writing task: ___ (heat)" },
        { word: "convert", clue: "The PSU does this to AC from the wall, turning it into DC" },
        { word: "permanently", clue: "Forever, not temporarily: an SSD stores data ___" },
        { word: "mounted", clue: "“The CPU is ___ on the motherboard.”" },
        { word: "inserted", clue: "“The RAM modules are ___ into slots.”" },
        { word: "transfer", clue: "A USB cable does this to data between devices" },
        { word: "supply", clue: "Verb: the PSU ___ power to the components" },
        { word: "capture", clue: "A verb from the writing task: a webcam can ___ video" }
      ]
    },
    {
      type: "sort", name: "What is the paragraph's job?", level: "Hard",
      intro: "Each sentence comes from a technical description. Which part of the description is it?",
      groups: ["Definition", "Features", "Location", "Function"],
      items: [
        { t: "An NVMe SSD is a storage device that uses flash memory.", g: 0, why: "It says what it is: term + class + that + function." },
        { t: "A monitor is an output device that displays images.", g: 0, why: "Definition formula: A/An term is a/an class that …" },
        { t: "It is about 22 mm wide and 80 mm long.", g: 1, why: "Size and shape." },
        { t: "It has no moving parts, so it is silent.", g: 1, why: "What it is like." },
        { t: "It is inserted into an M.2 slot on the motherboard.", g: 2, why: "Where it is (passive)." },
        { t: "The PSU is at the top of the case.", g: 2, why: "Where it is." },
        { t: "Its main function is to store the operating system.", g: 3, why: "What it does." },
        { t: "A webcam allows users to make video calls.", g: 3, why: "What it lets users do." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme",
      intro: "Precise questions. Read every option before you choose.",
      items: [
        { q: "Which sentence is a complete, correct <b>definition</b>?", options: ["The motherboard which connects all the parts.", "The motherboard is a circuit board which connects all the parts.", "The motherboard is connect all the parts.", "The motherboard, it connects all the parts."], answer: 1,
          why: "A/An + term + is a/an + class + that/which + function." },
        { q: "In what order should a 90–120-word component description be written?", options: ["definition → features → location → function", "function → definition → location → features", "features → function → definition → location", "location → definition → function → features"], answer: 0,
          why: "Structure a description: definition → features → location → function." },
        { q: "Which sentence uses <b>used to</b> with a <i>different</i> meaning from the others?", options: ["A scanner is used to copy documents.", "A projector is used to display images.", "I used to play football.", "A webcam is used to make video calls."], answer: 2,
          why: "<i>I used to play</i> is a past habit. <i>be used to</i> + verb describes a function." },
        { q: "In the model description, which two verbs are <b>passive</b>?", options: ["uses … connects", "is inserted … (is) held", "has … keep", "starts … open"], answer: 1,
          why: "“It is inserted into an M.2 slot … and held in place by a small screw.”" },
        { q: "Why is an NVMe SSD more resistant to shock than a hard disk drive?", options: ["It connects through PCIe.", "It has no moving parts.", "It has a metal heat sink.", "It is 80 mm long."], answer: 1,
          why: "No moving parts makes it silent and more resistant to shock; PCIe is why it is fast." },
        { q: "“RAM is store data while programs are running.” Which correction is right?", options: ["RAM is stores data …", "RAM stores data … / RAM is used to store data …", "RAM is storing data … always", "RAM store data …"], answer: 1,
          why: "Present simple with no <i>is</i> before the verb: <i>RAM stores</i>; or the pattern <i>is used to store</i>." }
      ]
    }
  ]
};
