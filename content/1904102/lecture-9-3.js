window.LECTURE = {
  code: "9.3", week: 9,
  short: "Main ideas, details, definitions and context",
  title: "Identifying main ideas, technical details, definitions, and contextual meaning",
  intro: "Tell the main idea of a paragraph from its supporting details, find numbers, units, names and conditions accurately, recognise definitions from their signals, work out new words from context clues and word parts, and summarise a short technical text in your own words.",
  words: ["main idea", "detail", "topic sentence", "definition", "clue", "contrast", "summarise", "edge"],
  outcomes: [
    "<b>Identify</b> the main idea of a paragraph and tell it apart from supporting details.",
    "<b>Find</b> technical details accurately: numbers, units, names and conditions.",
    "<b>Recognise</b> definitions from their signals: is a … that, refers to, is called, brackets, dashes, i.e.",
    "<b>Work out</b> the meaning of new words from context clues and word parts.",
    "<b>Summarise</b> a short technical text in your own words."
  ],
  prev: { href: "../lecture-9-2/", label: "Lecture 9.2" },
  next: { href: "../lecture-10-1/", label: "Lecture 10.1" },

  scenes: [
    {
      nav: "Warm-up", kicker: "Warm-up · Pairs · 3 min", title: "Guess the word",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "The words in <i>italics</i> are not real English words.",
          "Guess what each one means.",
          "Say which words in the sentence helped you."
        ], foot: "<b>Expected output:</b> four guesses and the words that helped." },
        { t: "pick", items: [
          { n: "1", q: "My laptop was so <i>blenky</i> that it took five minutes to open a browser.", options: ["very slow", "very new", "very light"], answer: 0, why: "The clue is the result: <b>it took five minutes to open a browser</b>." },
          { n: "2", q: "Before you install the update, <i>trisp</i> your files to an external drive, so you don't lose them.", options: ["delete", "copy", "rename"], answer: 1, why: "The clues are <b>to an external drive</b> and <b>so you don't lose them</b>." },
          { n: "3", q: "The <i>glorp</i>, or small program that adds features to a browser, was installed automatically.", options: ["a type of screen", "a website address", "a small program for a browser"], answer: 2, why: "The sentence gives a definition: <b>or small program that adds features to a browser</b>." },
          { n: "4", q: "Unlike a <i>wexter</i>, which you install on your computer, a web app runs in your browser.", options: ["a program that you install", "a page that you print", "a user of a web app"], answer: 0, why: "The clues are the contrast (<b>Unlike</b>) and <b>which you install on your computer</b>." }
        ] }
      ]
    },
    {
      nav: "Idea or detail?", kicker: "Reading skill", title: "Main idea or supporting detail?",
      blocks: [
        { t: "cards", cols: 2, items: [
          { icon: "🎯", title: "Main idea", tone: "sun", list: ["what the paragraph is mainly about: the <b>topic</b> + the <b>writer's point</b>", "often in the first sentence (the topic sentence)", "sometimes in the last sentence: <i>In short, …</i>", "sometimes not written: you put the details together", "<b>Test:</b> can you say it in one sentence?"] },
          { icon: "🧩", title: "Supporting details", tone: "blue", list: ["<b>examples:</b> for example, such as", "<b>numbers and facts:</b> 100 ms, 500 sensors", "<b>reasons:</b> because, since", "<b>steps:</b> first, then, finally", "<b>definitions</b> of key terms"] }
        ] },
        { t: "callout", tone: "info", title: "Example", html: "<b>Topic:</b> passwords.<br><b>Main idea:</b> <i>Long passphrases are safer than short, complex passwords.</i><br><b>Detail:</b> <i>For example, blue-river-lamp-forty is long but easy to remember.</i>" },
        { t: "sort", hint: "What kind of detail does each signal show?", groups: ["example", "number or fact", "reason", "step"], items: [
          { t: "such as", g: 0, why: "<b>examples:</b> for example, such as" },
          { t: "500 sensors", g: 1, why: "<b>numbers and facts:</b> 100 ms, 500 sensors" },
          { t: "because", g: 2, why: "<b>reasons:</b> because, since" },
          { t: "finally", g: 3, why: "<b>steps:</b> first, then, finally" },
          { t: "since", g: 2, why: "<b>reasons:</b> because, since" },
          { t: "100 ms", g: 1, why: "<b>numbers and facts:</b> 100 ms, 500 sensors" }
        ] }
      ]
    },
    {
      nav: "Find the main idea", kicker: "Pairs · 4 min", title: "Practice: find the main idea",
      blocks: [
        { t: "p", html: "Read each paragraph. Is the main idea in the first sentence, in the last sentence, or not written? Say it in 8 words or fewer." },
        { t: "mainidea", none: "The main idea is not written in one sentence.", hint: "Tap the sentence that holds the main idea.", items: [
          { at: 0, idea: "Cloud storage makes group projects easier.", why: "<b>First sentence.</b> The other sentences give examples.", sents: [
            "Cloud storage has made group projects much easier.", "Team members can edit the same document at the same time, and every change is saved automatically.", "If someone's laptop breaks, the work is still safe online.", "Students no longer need to email files back and forth."] },
          { at: 3, idea: "A modern phone is a box of sensors.", why: "<b>Last sentence</b> (<i>In short, …</i>).", sents: [
            "A smartphone contains a camera, a GPS receiver, an accelerometer and a fingerprint sensor.", "Many phones also include a gyroscope and a light sensor.", "These sensors allow apps to react to the world around them.", "In short, a modern phone is a box of sensors."] },
          { at: -1, idea: "Writing tests first (test-driven development) helps find bugs earlier.", why: "<b>Not written in one sentence.</b> Did you notice? This paragraph also contains a definition: <i>This second approach, called test-driven development, …</i>", sents: [
            "Some programmers write their code first and test it later.", "Others write the tests before the code.", "This second approach, called test-driven development, means that every new feature has a test from the start, so bugs are found earlier."] }
        ] }
      ]
    },
    {
      nav: "Definitions", kicker: "Signals", title: "How texts give definitions",
      blocks: [
        { t: "p", html: "A full definition has three parts: <b>term + class + key feature</b>." },
        { t: "parse", items: [
          { tab: "A firewall", parts: [["A firewall", "term", 1], ["is a security system", "class", 2], ["that controls network traffic.", "feature", 3]] },
          { tab: "A router", parts: [["A router", "term", 1], ["is a device", "class", 2], ["that forwards data between networks.", "feature", 3]] },
          { tab: "A worm", parts: [["A program", "class", 2], ["that copies itself to other computers", "feature", 3], "is called", ["a worm.", "term", 1]], note: "With <b>is called</b>, the term comes at the end." }
        ] },
        { t: "table", head: ["Signal", "Example"], rows: [
          ["<b>X is a / an … that / which …</b>", "<i>A router is a device that forwards data between networks.</i>"],
          ["<b>X refers to … · X means …</b>", "<i>Bandwidth refers to the amount of data a connection can carry per second.</i>"],
          ["<b>… is called / is known as X</b>", "<i>A program that copies itself to other computers is called a worm.</i>"],
          ["<b>X, or …, · X ( … )</b>", "<i>Phishing, or fake messages that steal information, … · RAM (random access memory)</i>"],
          ["<b>X – … –</b>", "<i>Firmware – software stored in a device's chip – controls the hardware.</i>"],
          ["<b>X, i.e. … · X, that is, …</b>", "<i>a headless server, i.e. a server with no monitor or keyboard</i>"]
        ] },
        { t: "callout", tone: "tip", html: "Short definitions often appear <b>inside</b> a sentence, between commas, brackets or dashes." }
      ]
    },
    {
      nav: "Context clues", kicker: "New words", title: "Context clues: guessing the meaning of new words",
      blocks: [
        { t: "table", head: ["Clue", "Signals", "Example (guess the italic word)"], rows: [
          ["<b>definition / restatement</b>", "is, means, or, in other words, that is", "The file was <i>corrupted</i>, in other words damaged so that it cannot open."],
          ["<b>example</b>", "such as, for example, including", "<i>Peripherals</i>, such as printers, scanners and webcams, connect through USB."],
          ["<b>contrast</b>", "but, however, unlike, whereas", "Unlike <i>static</i> websites, which show the same page to everyone, dynamic websites change for each user."],
          ["<b>cause and effect</b>", "because, so, as a result", "The server was <i>overloaded</i>, so the website became very slow."],
          ["<b>word parts</b>", "prefixes, suffixes, roots", "<i>unencrypted</i> = un- (not) + encrypt + -ed"]
        ] },
        { t: "sub", html: "Word parts are a clue too", hint: "Tap the word to split it." },
        { t: "explode", items: [
          { word: "unencrypted", parts: [["un", "prefix", "not"], ["encrypt", "root", "encrypt"], ["ed", "suffix", "-ed"]], meaning: "<b>not</b> encrypted" }
        ] },
        { t: "callout", tone: "tip", html: "Before you guess, ask: <b>Do I need this word for my task?</b> If not, keep reading." }
      ]
    },
    {
      nav: "Meanings and clues", kicker: "Pairs · 4 min", title: "Guided practice: definitions and clues",
      blocks: [
        { t: "p", html: "Say what the coloured word means. Then tap the clue or signal that helped you." },
        { t: "clues", hint: "Tap the words that gave you the meaning.", items: [
          { s: "A {bot} [is a program that] performs automated tasks on the Internet.", clue: "is a … that", means: "<b>bot:</b> a program that does automated tasks online" },
          { s: "Data that describes other data [is called] {metadata}.", clue: "is called", means: "<b>metadata:</b> data that describes other data" },
          { s: "The download was {throttled}, [so] it was much slower than usual.", clue: "cause and effect (so)", means: "<b>throttled:</b> slowed down on purpose" },
          { s: "[Unlike] {open-source} software, proprietary software does not let users see its code.", clue: "contrast (unlike)", means: "<b>open-source:</b> software whose code users can see" },
          { s: "{Wearables}, [such as] smartwatches and fitness bands, collect health data.", clue: "example (such as)", means: "<b>wearables:</b> devices you wear" },
          { s: "The app runs {natively}, [i.e.] it is built specially for that operating system.", clue: "i.e.", means: "<b>natively:</b> built specially for that OS" },
          { s: "The update is {mandatory}[: you cannot use the app until you install it.]", clue: "explanation after a colon", means: "<b>mandatory:</b> required, not optional" },
          { s: "{Uptime} [– the time a system is working and available –] was 99.9% last month.", clue: "dashes", means: "<b>uptime:</b> time a system works and is available" }
        ] }
      ]
    },
    {
      nav: "Reading", kicker: "Individual · 9 min", title: "Reading: edge computing",
      blocks: [
        { t: "reading", label: "Edge computing: bringing the cloud closer · Reading text (original, written for this course) · about 200 words", paras: [
          "<span class='pn'>1</span> For many years, the standard model was simple: devices collected data and sent it to a powerful data centre in the cloud for processing. Today, more and more processing happens at <b>the edge</b> of the network, that is, on or near the devices that produce the data. This approach is known as <b>edge computing</b>.",
          "<span class='pn'>2</span> The main reason is <b>latency</b>, the delay between sending data and receiving a response. A round trip to a distant data centre can take 100 milliseconds or more. For a video game, this is annoying; for a self-driving car that must brake, it is dangerous. Processing data close to the source can cut the delay to a few milliseconds.",
          "<span class='pn'>3</span> Edge computing also saves bandwidth. A factory with 500 sensors might produce several terabytes of data every day. Instead of uploading everything, a local edge server <b>filters</b> the data and sends only a summary to the cloud.",
          "<span class='pn'>4</span> However, edge computing does not replace the cloud. Edge devices have limited storage, and they are harder to secure and update because they are spread across many locations. Most companies therefore use a <b>hybrid</b> approach: urgent processing at the edge, and long-term storage and analysis in the cloud."
        ] },
        { t: "sub", html: "A. Main ideas" },
        { t: "reveal", cta: "Check answer", items: [
          { q: "Which paragraph gives a limitation?", a: "<b>Paragraph 4:</b> edge devices have limited storage, and they are harder to secure and update." },
          { q: "What is the main idea of paragraph 2?", a: "Edge computing <b>reduces latency</b>: processing data close to the source cuts the delay." }
        ] },
        { t: "sub", html: "B. Details" },
        { t: "type", placeholder: "Number (and unit)", items: [
          { q: "How long can a round trip take?", answers: ["100 milliseconds or more", "100 milliseconds", "100 ms", "100ms", "100 ms or more"], why: "<b>100 milliseconds or more</b> (para. 2)" },
          { q: "How many sensors does the factory have?", answers: ["500", "500 sensors", "five hundred"], why: "<b>500</b> (para. 3)" }
        ] },
        { t: "sub", html: "C. Definitions and D. Meaning from context" },
        { t: "reveal", cta: "Check answer", items: [
          { q: "C1. Find the definitions of <i>the edge</i> and <i>latency</i>. What are the signals?", a: "<b>the edge:</b> on or near the devices that produce the data; signal: <i>that is</i>.<br><b>latency:</b> the delay between sending data and receiving a response; signal: <b>a comma</b> after the term." },
          { q: "D1. <i>hybrid</i> (para. 4): meaning? clue?", a: "<b>a mixture of two things</b>. The clue is the explanation after the colon: <i>urgent processing at the edge, and long-term storage and analysis in the cloud</i>." },
          { q: "D2. <i>filters</i> (para. 3): meaning?", a: "It keeps only the data that is needed. The clue: <i>Instead of uploading everything, … sends only a summary</i>." }
        ] }
      ]
    },
    {
      nav: "Writing", kicker: "Individual → pairs · 8 min", title: "Writing: summarise the text",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "Write a summary of the reading in 40–50 words (5 min).",
          "Start with the main idea; add two important details.",
          "Use your own words: do not copy whole sentences.",
          "Swap with a partner and use the checklist (3 min)."
        ], foot: "<b>Expected output:</b> one summary, checked by a partner." },
        { t: "writecheck", aria: "Your summary of the text about edge computing", placeholder: "The text explains that …", min: 40, max: 50, checks: [
          { re: "^\\s*[^.!?]*\\bedge\\b", label: "The first sentence gives the main idea." },
          { re: "\\b(latency|delay|bandwidth|summary|cloud|storage|secure|hybrid)\\b", min: 2, label: "There are two important details." },
          { k: "own", label: "The words are mostly my own." },
          { re: "\\b(video games?|games?|self-driving|cars?)\\b", not: true, label: "Unimportant examples (the video game) are left out." },
          { k: "words", label: "It has 40–50 words." }
        ] },
        { t: "callout", tone: "tip", title: "Useful language", html: "<i>The text explains that … · It also … · However, …</i><br>The checklist looks for key words, so your partner should check the meaning. Your text stays in this browser only." }
      ]
    },
    {
      nav: "Check", kicker: "Individual · 3 min", title: "Check your understanding",
      blocks: [
        { t: "pick", items: [
          { n: "1", q: "The main idea of a paragraph is…", options: ["the most interesting example", "what the paragraph is mainly about", "the longest sentence", "the first number"], answer: 1, why: "<b>Main idea:</b> what the paragraph is mainly about: the topic + the writer's point." },
          { n: "2", q: "<i>Malware refers to software that is designed to cause harm.</i> Which words signal the definition?", options: ["refers to", "software", "designed", "cause harm"], answer: 0, why: "Signal: <b>X refers to …</b>" },
          { n: "3", q: "<i>The screen was cracked, so the phone had to be repaired.</i> Which clue helps with <i>cracked</i>?", options: ["an example", "a contrast", "a definition", "cause and effect"], answer: 3, why: "<b>so</b> shows cause and effect." },
          { n: "4", q: "Which sentence is a supporting detail?", options: ["Backups protect data from loss.", "Cloud storage makes teamwork easier.", "For example, the SSD reads data at 7,000 MB/s.", "Edge computing reduces latency."], answer: 2, why: "<b>For example</b> and a number (7,000 MB/s) show a detail." },
          { n: "5", q: "In the reading, <i>latency</i> is…", options: ["the amount of data", "a type of sensor", "a local server", "the delay between sending data and receiving a response"], answer: 3, why: "Paragraph 2: <i>latency, the delay between sending data and receiving a response</i>." },
          { n: "6", q: "In <i>a hybrid approach</i>, hybrid means…", options: ["a mixture of two things", "cheaper", "completely new", "unsafe"], answer: 0, why: "Paragraph 4: urgent processing at the edge <b>and</b> long-term storage in the cloud." }
        ] }
      ]
    },
    {
      extra: true, nav: "Summary", kicker: "Wrap-up", title: "Summary and exit question",
      blocks: [
        { t: "list", items: [
          "<b>Main idea</b> = topic + the writer's point; often the first sentence, sometimes the last, sometimes not written.",
          "<b>Details</b> support it: examples, numbers, reasons, steps, definitions.",
          "<b>Definitions:</b> is a … that, refers to, is called, commas, brackets, dashes, i.e.",
          "<b>Context clues:</b> restatement, example, contrast, cause and effect, word parts.",
          "<b>Summary:</b> main idea + key details, in your own words."
        ] },
        { t: "cards", cols: 2, items: [
          { icon: "🚪", title: "Exit question", tone: "dark", html: "Write one <b>definition</b> of a computing term (term + class + feature). Then say which <b>context clue</b> helped you most today." },
          { icon: "🏠", title: "After class", tone: "sun", html: "Optional: PEU ICT Unit 37 Defining and classifying (p. 84)." }
        ] }
      ]
    }
  ],

  summaryPage: "summary/",
  summaryDeck: [
    { t: "flip", kicker: "Main idea", title: "Where can the <em>main idea</em> be?",
      lead: "Name the place, then turn the card.",
      items: [
        ["First sentence", "Often: the topic sentence.", "Cloud storage has made group projects much easier."],
        ["Last sentence", "Sometimes: after a signal such as In short, …", "In short, a modern phone is a box of sensors."],
        ["Not written", "Sometimes: you put the details together.", "Writing tests first (test-driven development) helps find bugs earlier."]
      ],
      note: "Main idea = the topic + the writer's point. Details are examples, numbers, reasons, steps and definitions." },
    { t: "parts", kicker: "Definitions", title: "Three parts of a <em>definition</em>",
      items: [
        { part: "Term", value: "TERM", words: "A router" },
        { part: "Class", value: "CLASS", words: "is a device" },
        { part: "Key feature", value: "FEATURE", words: "that forwards data between networks" }
      ] },
    { t: "pairs", kicker: "Context clues", title: "Match each <em>signal</em> to its clue",
      items: [
        ["in other words", "definition / restatement"],
        ["such as", "example"],
        ["unlike", "contrast"],
        ["so", "cause and effect"]
      ],
      note: "Word parts help too: unencrypted = un- (not) + encrypt + -ed." },
    { t: "exit", kicker: "Exit question", title: "Write a full <em>definition</em>",
      q: "Which sentence is a full definition: term + class + feature?",
      options: [
        { text: "A router is a device that forwards data between networks.", right: true,
          why: "Term (a router) + class (a device) + feature (that forwards data between networks)." },
        { text: "A router is very useful, and many homes have one.", right: false,
          why: "This gives an opinion and a fact, but no class and no key feature." },
        { text: "A router is a device.", right: false,
          why: "This has the term and the class, but the feature is missing." },
        { text: "Routers, such as the one in our lab, are sometimes slow.", right: false,
          why: "such as gives an example, not a definition." }
      ],
      answer: "A router is a device that forwards data between networks." }
  ],

  quizSize: 12,
  quiz: [
    { topic: "main idea", q: "What two things make a <b>main idea</b>?",
      options: ["the topic + the writer's point", "the title + the page number", "an example + a number", "a term + a class"], answer: 0,
      why: "Main idea: what the paragraph is mainly about: the topic + the writer's point." },
    { topic: "main idea", q: "Where is the main idea <b>often</b> written?",
      options: ["in the first sentence", "in the second sentence", "in the brackets", "in the longest sentence"], answer: 0,
      why: "Often in the first sentence (the topic sentence)." },
    { topic: "main idea", q: "What do you do when the main idea is <b>not written</b>?",
      options: ["put the details together", "copy the first number", "skip the whole paragraph", "look for the longest word"], answer: 0,
      why: "Sometimes not written: you put the details together." },
    { topic: "main idea", q: "What is the lecture's <b>test</b> for a main idea?",
      options: ["Can you say it in one sentence?", "Can you count its words?", "Can you find a number in it?", "Can you translate every word?"], answer: 0,
      why: "Test: can you say it in one sentence?" },
    { topic: "main idea", q: "In the paragraph about smartphones, which signal shows the main idea?",
      options: ["In short, …", "For example, …", "Unlike …", "Because …"], answer: 0,
      why: "Last sentence: In short, a modern phone is a box of sensors." },
    { topic: "details", q: "<i>For example, blue-river-lamp-forty is long but easy to remember.</i> What is this sentence?",
      options: ["a supporting detail", "a main idea", "a topic", "a definition"], answer: 0,
      why: "Detail: For example, blue-river-lamp-forty is long but easy to remember." },
    { topic: "details", q: "Which words show a <b>reason</b>?",
      options: ["because, since", "such as, for example", "first, then", "but, unlike"], answer: 0,
      why: "Supporting details: reasons: because, since." },
    { topic: "details", q: "<i>First, then, finally</i> show which kind of supporting detail?",
      options: ["steps", "reasons", "examples", "numbers"], answer: 0,
      why: "Supporting details: steps: first, then, finally." },
    { topic: "definitions", q: "<i>A router is a device that forwards data between networks.</i> Which part is the <b>class</b>?",
      options: ["a device", "a router", "forwards data", "between networks"], answer: 0,
      why: "term (a router) + class (a device) + key feature (that forwards data between networks)." },
    { topic: "definitions", q: "<i>Bandwidth refers to the amount of data a connection can carry per second.</i> What signals the definition?",
      options: ["refers to", "per second", "can carry", "the amount"], answer: 0,
      why: "Signal: X refers to … · X means …" },
    { topic: "definitions", q: "Which definition signal puts the <b>term at the end</b>?",
      options: ["… is called …", "… refers to …", "… means …", "… is a … that …"], answer: 0,
      why: "A program that copies itself to other computers is called a worm." },
    { topic: "definitions", q: "In <i>RAM (random access memory)</i>, what signals the definition?",
      options: ["the brackets", "a dash", "the word called", "the word unlike"], answer: 0,
      why: "Signals: X, or …, · X ( … ): RAM (random access memory)." },
    { topic: "definitions", q: "What is a <b>headless server</b>?",
      options: ["a server with no monitor or keyboard", "a server with no storage or memory", "a server that is switched off at night", "a server that copies itself to others"], answer: 0,
      why: "a headless server, i.e. a server with no monitor or keyboard." },
    { topic: "definitions", q: "What is <b>firmware</b>, according to the example?",
      options: ["software stored in a device's chip", "a program that steals information", "a device that connects networks", "a website that changes for each user"], answer: 0,
      why: "Firmware – software stored in a device's chip – controls the hardware." },
    { topic: "clues", q: "<i>Peripherals, such as printers, scanners and webcams, connect through USB.</i> Which clue is this?",
      options: ["example", "contrast", "word parts", "cause and effect"], answer: 0,
      why: "Example: such as, for example, including." },
    { topic: "clues", q: "<i>The file was corrupted, in other words damaged so that it cannot open.</i> Which clue is this?",
      options: ["definition / restatement", "contrast", "example", "word parts"], answer: 0,
      why: "Definition / restatement: is, means, or, in other words, that is." },
    { topic: "clues", q: "What do <b>dynamic</b> websites do?",
      options: ["They change for each user.", "They show everyone the same page.", "They work without a browser.", "They never use any data."], answer: 0,
      why: "Unlike static websites, which show the same page to everyone, dynamic websites change for each user." },
    { topic: "clues", q: "In <i>unencrypted</i>, what does <b>un-</b> mean?",
      options: ["not", "again", "before", "more"], answer: 0,
      why: "unencrypted = un- (not) + encrypt + -ed." },
    { topic: "clues", q: "What should you ask <b>before you guess</b> a new word?",
      options: ["Do I need this word for my task?", "How many letters does it have?", "Who wrote this word first?", "Is this word on the last page?"], answer: 0,
      why: "Before you guess, ask: Do I need this word for my task? If not, keep reading." },
    { topic: "reading", q: "What does <b>the edge</b> of the network mean in the reading?",
      options: ["on or near the devices that produce the data", "inside a powerful and distant data centre", "between two companies in different countries", "after the data is stored in the cloud"], answer: 0,
      why: "Paragraph 1: at the edge of the network, that is, on or near the devices that produce the data." },
    { topic: "reading", q: "How does edge computing <b>save bandwidth</b> in the factory?",
      options: ["Only a summary is sent to the cloud.", "The sensors are switched off at night.", "All the data is uploaded once a week.", "The factory uses fewer sensors."], answer: 0,
      why: "Paragraph 3: a local edge server filters the data and sends only a summary to the cloud." },
    { topic: "reading", q: "Why are edge devices <b>harder to secure and update</b>?",
      options: ["They are spread across many locations.", "They are too expensive to repair.", "They are never connected to a network.", "They are older than cloud servers."], answer: 0,
      why: "Paragraph 4: they are harder to secure and update because they are spread across many locations." },
    { topic: "reading", q: "In the hybrid approach, what happens <b>in the cloud</b>?",
      options: ["long-term storage and analysis", "urgent processing", "braking a self-driving car", "filtering the sensor data"], answer: 0,
      why: "Paragraph 4: urgent processing at the edge, and long-term storage and analysis in the cloud." },
    { topic: "summary writing", q: "What should a good <b>summary</b> start with?",
      options: ["the main idea", "a small example", "a number from the text", "a copied sentence"], answer: 0,
      why: "Start with the main idea; add two important details." },

    { topic: "main idea", q: "“Online labs save time. Students start at once, results are saved, and nobody waits for a free PC.” Where is the main idea?",
      options: ["in the first sentence", "in the last sentence", "in the word “results”", "it is not written"], answer: 0,
      why: "The first sentence gives the topic and the writer's point; the second gives details." },
    { topic: "definitions", q: "Which sentence is a full definition (term + class + feature)?",
      options: ["A worm is a very bad thing for users.", "A worm is a program that copies itself.", "A worm was found in our lab last week.", "A worm, for example, is slow to remove."], answer: 1,
      why: "Term (a worm) + class (a program) + feature (that copies itself)." },
    { topic: "clues", q: "“The old cable was brittle, so it broke when we bent it.” Which clue helps you guess brittle?",
      options: ["contrast: unlike", "word parts: un-", "cause and effect", "definition: means"], answer: 2,
      why: "so shows cause and effect: the cable broke when it was bent." },
    { topic: "clues", q: "“Unlike wired headphones, cordless ones need a battery.” What does cordless mean?",
      options: ["very loud sound", "without a wire", "not very new", "with a screen"], answer: 1,
      why: "Contrast: Unlike wired headphones shows that cordless means the opposite of wired." },
    { topic: "details", q: "“The laptop weighs 1.2 kg, has 16 GB of RAM and costs JD 550.” What kind of supporting details are these?",
      options: ["reasons for a choice", "steps in a process", "definitions of terms", "numbers and facts"], answer: 3,
      why: "Supporting details: numbers and facts." },
    { topic: "summary writing", q: "A summary of the reading includes the self-driving car, the video game and the 500 sensors. What is the problem?",
      options: ["It has too many small examples.", "It has no numbers in it.", "It uses the writer's own words.", "It starts with the main idea."], answer: 0,
      why: "Checklist: unimportant examples (the video game) are left out; a summary is the main idea + key details." }
  ],

  refs: [
    "Esteras, S. R., & Marco Fabre, E. (2007). <i>Professional English in Use ICT</i>. Cambridge University Press. ISBN 978-0-521-68543-6. Used: Unit 37 Defining and classifying (p. 84).",
    "Markel, M., & Selber, S. A. (2025). <i>Technical Communication</i> (14th ed.). Macmillan Learning. ISBN 978-1-319-41425-2. Used: Ch. 9 Emphasizing Important Information (Writing Clear, Informative Paragraphs); Ch. 20 Writing Definitions, Descriptions, and Instructions (Writing Definitions) (page numbers not verified)."
  ],
  refsNote: "The reading text, the paragraphs, the example sentences and the exercises are original teaching materials written for this course. The made-up words in the warm-up are not real English. Unit and chapter titles come from the publishers' published contents pages."
};
