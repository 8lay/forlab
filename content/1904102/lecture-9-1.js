window.LECTURE = {
  code: "9.1", week: 9,
  short: "Skimming, scanning and predicting",
  title: "Technical reading strategies: skimming, scanning, and predicting",
  intro: "Choose the right strategy for a reading purpose, predict a text from its title, headings and pictures, skim in a time limit, scan a text or a table for numbers, names and times, and use layout and language signals to find information fast.",
  words: ["predict", "skim", "scan", "close reading", "heading", "caption", "signal", "F-pattern"],
  outcomes: [
    "<b>Choose</b> the right strategy (predicting, skimming, scanning or close reading) for a reading purpose.",
    "<b>Predict</b> the content of a technical text from its title, headings and pictures.",
    "<b>Skim</b> a text in a time limit to identify its purpose and main sections.",
    "<b>Scan</b> a text or a table quickly for specific information: numbers, names and times.",
    "<b>Use</b> layout and language signals (headings, lists, bold text, signal words) to find information."
  ],
  prev: { href: "../lecture-7-3/", label: "Lecture 7.3" },
  next: { href: "../lecture-9-2/", label: "Lecture 9.2" },

  scenes: [
    {
      nav: "Warm-up", kicker: "Warm-up · Pairs · 3 min", title: "Do you read every word?",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "Look at the six texts.",
          "For each one, decide: do you read every word, read quickly for the general idea, or look for one thing?",
          "Give a reason for two of your answers."
        ], foot: "<b>Expected output:</b> six decisions and two reasons." },
        { t: "reveal", cta: "One possible answer", items: [
          { q: "the Wi-Fi password on a router sticker", a: "<b>Look for one thing:</b> you know what you need and what it looks like." },
          { q: "a news article about a data breach", a: "<b>Read quickly for the general idea:</b> what is it about?" },
          { q: "the safety warnings for a new laptop battery", a: "<b>Read every word:</b> details matter in warnings." },
          { q: "a 40-page user manual, to see if it covers your problem", a: "<b>Read quickly:</b> look at the headings and ask, <i>Is it useful for me?</i>" },
          { q: "an error message before you click OK", a: "<b>Read every word:</b> details matter." },
          { q: "a textbook chapter the night before an exam", a: "<b>Read quickly</b> first; then <b>read closely</b> the parts that matter." }
        ] }
      ]
    },
    {
      nav: "Four strategies", kicker: "Choose your strategy", title: "Four reading strategies",
      blocks: [
        { t: "cards", cols: 2, items: [
          { icon: "💡", title: "Predicting: before you read", tone: "sun", list: ["Look at the title, headings, pictures and captions.", "Ask: <i>What will this text tell me? Which words will I see?</i>", "It prepares your mind and your vocabulary."] },
          { icon: "📄", title: "Skimming: for the general idea", tone: "blue", list: ["Read fast: the title, headings, the first sentence of each paragraph and the conclusion.", "Do not stop at unknown words.", "Ask: <i>What is it about? Is it useful for me?</i>"] },
          { icon: "🔍", title: "Scanning: for one piece of information", tone: "mint", list: ["Know what you need and what it looks like: a number, a name, a date, a capital letter.", "Move your eyes quickly; stop only when you find it.", "Then read the sentence around it."] },
          { icon: "📖", title: "Close reading: every word", tone: "rose", list: ["Read slowly and carefully when details matter.", "Use it for instructions, warnings, contracts and exam questions.", "Often comes after skimming or scanning."] }
        ] },
        { t: "sort", hint: "Which strategy is it?", groups: ["Predicting", "Skimming", "Scanning", "Close reading"], items: [
          { t: "Which words will I see?", g: 0, why: "<b>Predicting:</b> a question to ask before you read." },
          { t: "Read the first sentence of each paragraph.", g: 1, why: "<b>Skimming:</b> for the general idea." },
          { t: "Stop only when you find the date.", g: 2, why: "<b>Scanning:</b> for one piece of information." },
          { t: "Read a contract slowly and carefully.", g: 3, why: "<b>Close reading:</b> every word, when details matter." },
          { t: "Do not stop at unknown words.", g: 1, why: "<b>Skimming:</b> read fast for the general idea." },
          { t: "Look at the pictures and captions before you read.", g: 0, why: "<b>Predicting:</b> before you read." },
          { t: "Know what it looks like: a capital letter, a number.", g: 2, why: "<b>Scanning:</b> know what you need and what it looks like." }
        ] }
      ]
    },
    {
      nav: "Signals", kicker: "Layout and language", title: "Signals that help you read faster",
      blocks: [
        { t: "table", head: ["Layout signal", "What it shows"], rows: [
          ["<b>title and headings</b>", "the topic of each section"],
          ["<b>bold and italic words</b>", "key terms"],
          ["<b>bulleted lists</b>", "a group of items"],
          ["<b>numbered lists</b>", "steps in order"],
          ["<b>tables</b>", "details to compare or look up"]
        ] },
        { t: "p", html: "Also look for <b>captions</b> under pictures and diagrams, and <b>Note</b> and <b>Warning</b> boxes." },
        { t: "table", head: ["Language signal", "What to look for"], rows: [
          ["<b>topic sentence</b>", "usually the first sentence of a paragraph"],
          ["<b>sequence</b>", "<i>First, … Then, … Finally, …</i>"],
          ["<b>contrast</b>", "<i>However, … but … although …</i>"],
          ["<b>example</b>", "<i>For example, … such as …</i>"],
          ["<b>result</b>", "<i>As a result, … therefore … so …</i>"],
          ["<b>summary</b>", "<i>In short, … In conclusion, …</i>"]
        ] },
        { t: "sub", html: "Find the signal", hint: "Tap the signal word or phrase in each sentence." },
        { t: "clues", hint: "Tap the word or phrase that is a signal.", items: [
          { s: "Store them on 2 different types of storage, [for example] your laptop's SSD and an external hard drive.", clue: "example", means: "<b>for example</b> shows that an example is coming." },
          { s: "Automatic backups are best. [However], test your backups.", clue: "contrast", means: "<b>However</b> shows that a contrast is coming." },
          { s: "[First], read the title and the headings.", clue: "sequence", means: "<b>First</b> shows the start of a sequence." },
          { s: "A laptop is stolen, [so] the student loses the assignment.", clue: "result", means: "<b>so</b> shows a result." },
          { s: "[In short], a backup is only useful if it works.", clue: "summary", means: "<b>In short</b> shows a summary." }
        ] },
        { t: "callout", tone: "tip", html: "When you <b>skim</b>, read the signals and skip the rest. When you <b>scan</b>, signals tell you which section to search." }
      ]
    },
    {
      nav: "Eye-tracking", kicker: "Research", title: "How people read on the web: eye-tracking research",
      blocks: [
        { t: "p", html: "Watch where the eyes stop on the page in each pattern." },
        { t: "gazelab", patterns: [
          { k: "f", name: "F-pattern", html: "Readers look along the top, then a shorter line lower down, then down the left side." },
          { k: "cake", name: "Layer-cake", html: "Readers look at the headings and skip the text below them: a kind of <b>skimming</b>." },
          { k: "spot", name: "Spotted", html: "Readers jump over large parts of the page to find one item, such as a link or a number: <b>scanning</b>." }
        ], mirror: { label: "Arabic text", html: "With Arabic text, the pattern is mirrored (right to left)." } },
        { t: "list", items: [
          "The F-pattern is common when a page is mostly plain text and the reader wants to be efficient.",
          "<b>Tip for readers:</b> read headings and the first words of each line.",
          "<b>Tip for writers:</b> put the most important information first."
        ] },
        { t: "p", html: "<small>Source: Nielsen Norman Group (Pernice, 2017)</small>" }
      ]
    },
    {
      nav: "Predicting", kicker: "Pairs · 4 min", title: "Predicting: before you read",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "Read only the title, the headings and the picture description.",
          "Write three words you expect to see in the text.",
          "Write two questions you think the text will answer.",
          "Compare with your partner."
        ], foot: "<b>Expected output:</b> three predicted words and two questions." },
        { t: "cards", cols: 2, items: [
          { icon: "📄", title: "Don't lose your work: the 3-2-1 backup rule", tone: "blue", list: ["1. Why back up?", "2. What is the 3-2-1 rule?", "3. How often?", "4. Test your backups"] },
          { icon: "💾", title: "Picture", tone: "sun", html: "a laptop, an external hard drive and a cloud icon" }
        ] },
        { t: "pick", items: [
          { n: "A", q: "Which three words do you expect to see in this text?", options: ["copy, storage, restore", "password, login, account", "speaker, volume, sound", "game, graphics, player"], answer: 0, why: "The title is about backups, and the picture shows a hard drive and a cloud: <b>copy</b>, <b>storage</b> and <b>restore</b> are all in the text." },
          { n: "B", q: "Which question will the section <i>How often?</i> answer?", options: ["Which laptop should I buy?", "When should I make a backup?", "Who made the 3-2-1 rule?", "Where is the cloud?"], answer: 1, why: "The heading tells you the topic of the section: <b>when</b> to back up." }
        ] }
      ]
    },
    {
      nav: "Skim, then scan", kicker: "Individual · 8 min", title: "Reading: skim, then scan",
      blocks: [
        { t: "p", html: "First press <b>Skim</b> and start the clock: 90 seconds for questions A. Then press <b>Scan</b>: 60 seconds for questions B." },
        { t: "readlens", label: "Reading text (original, written for this course) · about 180 words", title: "Don't lose your work: the 3-2-1 backup rule",
          modes: [
            { name: "Read", html: "The whole text. Use <b>Skim</b> and <b>Scan</b> first; read closely at the end." },
            { name: "Skim", secs: 90, html: "<b>Skim:</b> read the title, the headings, the first sentence of each paragraph and the conclusion. Do not stop at unknown words." },
            { name: "Scan", secs: 60, html: "<b>Scan:</b> know what you need and what it looks like: a number, a name, a time. Then read the sentence around it." }
          ],
          sections: [
            { h: "Why back up?", sents: ["Every year, students lose assignments because a laptop is stolen, a hard drive fails or ransomware encrypts their files.", "A backup is a copy of your data that you can use to restore it.", "Without one, a single problem can destroy weeks of work."] },
            { h: "What is the 3-2-1 rule?", sents: ["Many IT professionals follow a simple rule.", "Keep <em class='rk'>3 copies</em> of your important data: the original and two backups.", "Store them on <em class='rk'>2 different types</em> of storage, for example your laptop's SSD and an external hard drive.", "Keep <em class='rk'>1 copy</em> off-site, in a different place, such as a <em class='rk'>cloud storage service</em>."] },
            { h: "How often?", sents: ["It depends on how quickly your data changes.", "For a graduation project, a <em class='rk'>daily</em> backup is sensible.", "For photos, <em class='rk'>once a week</em> may be enough.", "Automatic backups are best, because people forget."] },
            { h: "Test your backups", sents: ["A backup is only useful if it works.", "<em class='rk'>Once a month</em>, try to restore <em class='rk'>one or two files</em>.", "If the restore fails, you have found the problem before it became a disaster."] }
          ] },
        { t: "sub", html: "A. Skim (90 seconds)" },
        { t: "reveal", cta: "Check answer", items: [
          { q: "What is the main purpose of the text?", a: "To explain a simple rule for protecting your data (the <b>3-2-1 backup rule</b>)." },
          { q: "Which section explains how to check a backup?", a: "<b>Test your backups</b> (the last section)." }
        ] },
        { t: "sub", html: "B. Scan (60 seconds)" },
        { t: "type", placeholder: "A short answer", items: [
          { q: "How many copies of your data does the rule recommend?", answers: ["3", "three", "3 copies", "three copies"], why: "<b>3 copies:</b> the original and two backups." },
          { q: "How often should you back up a graduation project?", answers: ["daily", "every day", "once a day"], why: "<b>Daily</b> (every day)." },
          { q: "How often should you test a restore?", answers: ["once a month", "monthly", "every month"], why: "<b>Once a month.</b>" },
          { q: "Give one example of off-site storage.", answers: ["a cloud storage service", "cloud storage service", "cloud storage", "cloud", "the cloud"], why: "<b>A cloud storage service.</b>" }
        ] },
        { t: "sub", html: "C. Check your predictions" },
        { t: "reveal", cta: "Show answer", items: [
          { q: "Which of your words and questions were in the text?", a: "Look at your three words and two questions again and tick the ones you found." },
          { q: "Strategy check: where did you find B2 and B3 quickly?", a: "Under the headings <b>How often?</b> and <b>Test your backups</b>: the headings told you where to scan." }
        ] }
      ]
    },
    {
      nav: "Scanning race", kicker: "Pairs · Race · 5 min", title: "Scanning race: find it fast",
      blocks: [
        { t: "scanrace", title: "Campus IT Services (fictional example for this course)", hint: "Six questions, one clock. Tap the cell in the table that answers each question. The first pair to finish wins.",
          head: ["Service", "Where", "When", "Notes"], rows: [
            ["Password reset", "self-service portal", "24 hours a day", "verify with your phone"],
            ["Wi-Fi problems", "Help Desk, Room G12", "Sun–Thu, 8:30–15:30", "bring your device"],
            ["Laptop loan", "Library, 1st floor", "Sun–Thu, 9:00–14:00", "student card; max. 3 days"],
            ["Printing credit", "online payment", "24 hours a day", "min. JD 2"],
            ["Software licences", "IT Services portal", "24 hours a day", "free for registered students"],
            ["Lab booking", "email the lab team", "48 hours before", "groups of 10 or more"]
          ], items: [
            { q: "Where do you go for Wi-Fi problems?", cells: [[1, 1]] },
            { q: "How long can you keep a loan laptop?", cells: [[2, 3]] },
            { q: "What is the minimum printing credit?", cells: [[3, 3]] },
            { q: "When does the laptop loan service close?", cells: [[2, 2]] },
            { q: "How early must you book a lab?", cells: [[5, 2]] },
            { q: "Which three services are available 24 hours a day?", cells: [[0, 2], [3, 2], [4, 2]] }
          ] },
        { t: "reveal", cta: "Check answer", items: [
          { q: "All six answers", a: "1. the Help Desk, Room G12 · 2. 3 days (maximum) · 3. JD 2 · 4. at 14:00 (2 p.m.) · 5. 48 hours before · 6. password reset, printing credit, software licences" }
        ] }
      ]
    },
    {
      extra: true, nav: "Speaking", kicker: "Pairs · 8 min", title: "Speaking: how would you read it?",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "Choose two situations each.",
          "Explain which strategies you would use and how, step by step.",
          "Your partner asks one question about your plan.",
          "Use: <i>First, I'd … Then I'd look for … I wouldn't read every word because …</i>"
        ], foot: "<b>Expected output:</b> a reading plan for two situations, explained aloud." },
        { t: "reveal", cta: "Key points", items: [
          { q: "You have 10 minutes before a lab to find out how to submit code on a new online platform.", a: "<b>Skim</b> the headings to find the right section, then <b>read closely</b>: these are instructions." },
          { q: "You must choose between two cloud storage plans and their long price pages.", a: "<b>Scan</b> for the details you want to compare: numbers and prices. Tables help you compare." },
          { q: "Your manager sends a 12-page security policy and asks: Does it say anything about USB drives?", a: "<b>Scan</b> for <i>USB</i> (capital letters), then read the sentence around it." },
          { q: "You are revising Week 5 (networks) for an exam next week.", a: "<b>Skim</b> for the main sections, then <b>read closely</b>." },
          { q: "You want to know if a new game will run on your laptop. The game's web page is very long.", a: "<b>Scan</b> for one piece of information: know what it looks like, for example a number." }
        ] }
      ]
    },
    {
      nav: "Check", kicker: "Individual · 3 min", title: "Check your understanding",
      blocks: [
        { t: "pick", items: [
          { n: "1", q: "You look quickly through a long text to find one date. This is…", options: ["skimming", "predicting", "scanning", "close reading"], answer: 2, why: "<b>Scanning:</b> for one piece of information." },
          { n: "2", q: "Skimming means reading quickly to get…", options: ["the general idea", "every detail", "one number", "the meaning of each word"], answer: 0, why: "<b>Skimming:</b> for the general idea." },
          { n: "3", q: "Which part is <b>least</b> useful for predicting the content of a text?", options: ["the title", "the headings", "a picture caption", "the page number"], answer: 3, why: "Predict from the title, headings, pictures and captions, not from <b>the page number</b>." },
          { n: "4", q: "Which signal word shows that a contrast is coming?", options: ["Finally", "However", "Therefore", "For example"], answer: 1, why: "Contrast: <b>However</b>, but, although." },
          { n: "5", q: "In the F-pattern, readers look most at…", options: ["the bottom of the page", "the right side", "the images only", "the top and the left side"], answer: 3, why: "They look along <b>the top</b>, then a shorter line lower down, then down <b>the left side</b>." },
          { n: "6", q: "According to the reading, how many copies of your data should you keep?", options: ["three", "one", "two", "four"], answer: 0, why: "<b>Three:</b> the original and two backups." }
        ] }
      ]
    },
    {
      extra: true, nav: "Summary", kicker: "Wrap-up", title: "Summary and exit question",
      blocks: [
        { t: "list", items: [
          "<b>Predict</b> from the title, headings and pictures before you read.",
          "<b>Skim</b> for the general idea: headings, first sentences, conclusion.",
          "<b>Scan</b> for one piece of information: know what it looks like (a number, a name, a time).",
          "<b>Read closely</b> when details matter: instructions, warnings, exam questions.",
          "<b>Use signals:</b> headings, lists, bold text, <i>However</i>, <i>For example</i>, <i>Finally</i>."
        ] },
        { t: "cards", cols: 2, items: [
          { icon: "🚪", title: "Exit question", tone: "dark", html: "You need the <b>minimum RAM</b> for a game from a three-page review. Which <b>strategy</b> do you use, and what do you <b>look for</b>?" },
          { icon: "🏠", title: "After class", tone: "sun", html: "Next: 9.2 Reading manuals, specifications, documentation, and technical webpages." }
        ] }
      ]
    }
  ],

  summaryPage: "summary/",
  summaryDeck: [
    { t: "flip", kicker: "Four reading strategies", title: "Which <em>strategy</em>, and what for?",
      lead: "Say when you use it, then turn the card.",
      items: [
        ["Predicting", "Before you read: look at the title, headings, pictures and captions.", "What will this text tell me?"],
        ["Skimming", "For the general idea: headings, first sentences, conclusion.", "What is it about?"],
        ["Scanning", "For one piece of information: a number, a name, a time.", "Then read the sentence around it."],
        ["Close reading", "Every word, when details matter: instructions, warnings, exam questions.", "Often comes after skimming or scanning."]
      ] },
    { t: "pairs", kicker: "Language signals", title: "Match each <em>signal</em> to what is coming",
      items: [
        ["However, …", "a contrast"],
        ["such as …", "an example"],
        ["As a result, …", "a result"],
        ["In short, …", "a summary"]
      ],
      note: "Layout signals: headings, bold words, lists, tables, captions, Note and Warning boxes." },
    { t: "pairs", kicker: "Eye-tracking research", title: "How people read on the <em>web</em>",
      items: [
        ["F-pattern", "along the top, then a shorter line, then down the left side"],
        ["layer-cake", "the headings, not the text below them: skimming"],
        ["spotted", "jumps to find one item, such as a link: scanning"]
      ],
      note: "With Arabic text, the F-pattern is mirrored (right to left)." },
    { t: "exit", kicker: "Exit question", title: "The minimum <em>RAM</em> for a game",
      q: "You need the minimum RAM for a game from a three-page review. Which strategy do you use, and what do you look for?",
      options: [
        { text: "Scanning. I look for a number near the word RAM, and then read the sentence around it.", right: true,
          why: "Scanning finds one piece of information, and you know what it looks like: a number." },
        { text: "Skimming. I read the first sentence of each paragraph and the conclusion of the review.", right: false,
          why: "Skimming gives the general idea, not one exact number." },
        { text: "Close reading. I read all three pages slowly, because every word of a review matters.", right: false,
          why: "Close reading is for instructions, warnings, contracts and exam questions. Here you need one number." },
        { text: "Predicting. I look at the title and decide how much RAM the game probably needs.", right: false,
          why: "Predicting prepares you before you read; it does not give you the number in the text." }
      ],
      answer: "Scanning. I look for a number near the word RAM, and then read the sentence around it." }
  ],

  quizSize: 12,
  quiz: [
    { topic: "strategies", q: "Which strategy do you use <b>before</b> you read a text?",
      options: ["predicting", "scanning", "close reading", "skimming"], answer: 0,
      why: "Predicting: before you read. Look at the title, headings, pictures and captions." },
    { topic: "strategies", q: "What do you read when you <b>skim</b>?",
      options: ["the title, headings, first sentences and the conclusion", "only the numbers, names and dates in the tables", "every word of the instructions and warnings", "only the captions under pictures and diagrams"], answer: 0,
      why: "Skimming: read fast: the title, headings, the first sentence of each paragraph and the conclusion." },
    { topic: "strategies", q: "What should you do at an <b>unknown word</b> when you skim?",
      options: ["do not stop", "look it up", "copy it down", "read it aloud"], answer: 0,
      why: "Skimming: do not stop at unknown words." },
    { topic: "strategies", q: "What do you do <b>after</b> you find the number you were scanning for?",
      options: ["read the sentence around it", "read the whole text again", "close the document at once", "write a summary of the text"], answer: 0,
      why: "Scanning: then read the sentence around it." },
    { topic: "strategies", q: "Which text needs <b>close reading</b>?",
      options: ["the safety warnings of a device", "a list of film titles", "a page of search results", "the menu of a news site"], answer: 0,
      why: "Close reading: use it for instructions, warnings, contracts and exam questions." },
    { topic: "strategies", q: "Which question do you ask when you <b>predict</b>?",
      options: ["Which words will I see?", "How many words did I read?", "Where is the page number?", "Who checked this text?"], answer: 0,
      why: "Predicting: ask What will this text tell me? Which words will I see?" },
    { topic: "strategies", q: "Close reading often comes…",
      options: ["after skimming or scanning", "before you see the title", "only on web pages", "in place of predicting"], answer: 0,
      why: "Close reading: often comes after skimming or scanning." },
    { topic: "signals", q: "What do <b>bold and italic words</b> usually show?",
      options: ["key terms", "steps in order", "page numbers", "old information"], answer: 0,
      why: "Layout signals: bold and italic words: key terms." },
    { topic: "signals", q: "Which layout signal shows <b>steps in order</b>?",
      options: ["a numbered list", "a bulleted list", "a caption", "a table"], answer: 0,
      why: "Numbered lists: steps in order. Bulleted lists: a group of items." },
    { topic: "signals", q: "Where is the <b>topic sentence</b> of a paragraph, usually?",
      options: ["in the first sentence", "in the last word", "under the picture", "in the page title"], answer: 0,
      why: "Topic sentence: usually the first sentence of a paragraph." },
    { topic: "signals", q: "<i>Therefore</i> and <i>as a result</i> show…",
      options: ["a result", "a contrast", "an example", "a sequence"], answer: 0,
      why: "Result: As a result, … therefore … so …" },
    { topic: "signals", q: "Which phrase shows that a <b>summary</b> is coming?",
      options: ["In conclusion, …", "For example, …", "Although …", "Then, …"], answer: 0,
      why: "Summary: In short, … In conclusion, …" },
    { topic: "signals", q: "What are <b>tables</b> useful for?",
      options: ["details to compare or look up", "stories that you read for fun", "ideas that have no details", "words that you do not need"], answer: 0,
      why: "Tables: details to compare or look up." },
    { topic: "eye-tracking", q: "In the <b>layer-cake</b> pattern, what do readers look at?",
      options: ["the headings", "the text below the headings", "the right side of each line", "the bottom of the page"], answer: 0,
      why: "Layer-cake: readers look at the headings and skip the text below them: a kind of skimming." },
    { topic: "eye-tracking", q: "Which pattern is a kind of <b>scanning</b>?",
      options: ["spotted", "layer-cake", "F-pattern", "mirrored"], answer: 0,
      why: "Spotted: readers jump over large parts of the page to find one item, such as a link or a number." },
    { topic: "eye-tracking", q: "What happens to the F-pattern with <b>Arabic text</b>?",
      options: ["It is mirrored (right to left).", "It becomes a layer-cake.", "It starts at the bottom.", "It stays the same."], answer: 0,
      why: "With Arabic text, the pattern is mirrored (right to left)." },
    { topic: "eye-tracking", q: "When is the F-pattern <b>common</b>?",
      options: ["when a page is mostly plain text", "when a page is mostly pictures", "when a page has only one link", "when a page is read aloud"], answer: 0,
      why: "The F-pattern is common when a page is mostly plain text and the reader wants to be efficient." },
    { topic: "eye-tracking", q: "What is the lecture's tip for <b>writers</b>?",
      options: ["Put the most important information first.", "Put the most important information last.", "Write long paragraphs with no headings.", "Use only plain text on every page."], answer: 0,
      why: "Tip for writers: put the most important information first." },
    { topic: "predicting", q: "You see a picture of a laptop, an external hard drive and a cloud icon. What is the text probably about?",
      options: ["backing up data", "repairing a screen", "buying a printer", "playing online games"], answer: 0,
      why: "The picture belongs to the text Don't lose your work: the 3-2-1 backup rule." },
    { topic: "reading", q: "What does the <b>2</b> in the 3-2-1 rule mean?",
      options: ["two different types of storage", "two copies in the cloud", "two backups every day", "two files to restore"], answer: 0,
      why: "Store them on 2 different types of storage, for example your laptop's SSD and an external hard drive." },
    { topic: "reading", q: "What does <b>off-site</b> mean in the text?",
      options: ["in a different place", "on the same laptop", "without the Internet", "in a printed copy"], answer: 0,
      why: "Keep 1 copy off-site, in a different place, such as a cloud storage service." },
    { topic: "reading", q: "Why are <b>automatic</b> backups best?",
      options: ["because people forget", "because they are smaller", "because they are free", "because files never change"], answer: 0,
      why: "Automatic backups are best, because people forget." },
    { topic: "reading", q: "According to the text, how often should you back up <b>photos</b>?",
      options: ["once a week", "once a day", "once a month", "once a year"], answer: 0,
      why: "For photos, once a week may be enough." },
    { topic: "scanning", q: "In the services table, what must you bring to the Help Desk for Wi-Fi problems?",
      options: ["your device", "your student card", "your phone number", "JD 2 in cash"], answer: 0,
      why: "Wi-Fi problems · Help Desk, Room G12 · bring your device." },

    { topic: "strategies", q: "You have a 60-page manual and need the meaning of error E-12. What should you do first?",
      options: ["read all 60 pages", "scan for “E-12”", "read only the title", "skim the conclusion"], answer: 1,
      why: "Scanning: know what you need and what it looks like; stop only when you find it." },
    { topic: "strategies", q: "You want to know if a long article is useful for your project. What should you do?",
      options: ["skim it for the general idea", "scan it for one phone number", "read every word two times", "count all the paragraphs"], answer: 0,
      why: "Skimming asks: What is it about? Is it useful for me?" },
    { topic: "signals", q: "“The app is free. ___, some features need a paid plan.” Which signal word fits?",
      options: ["Therefore", "In short", "However", "Finally"], answer: 2,
      why: "Contrast: However, … but … although …" },
    { topic: "signals", q: "“Use two types of storage, such as an SSD and a hard drive.” What does “such as” show?",
      options: ["a contrast", "a result", "a summary", "an example"], answer: 3,
      why: "Example: For example, … such as …" },
    { topic: "eye-tracking", q: "A reader jumps straight to a blue link in the middle of a page. Which pattern is this?",
      options: ["the F-shaped pattern", "the layer-cake pattern", "the spotted pattern", "the mirrored pattern"], answer: 2,
      why: "Spotted: readers jump over large parts of the page to find one item, such as a link or a number." },
    { topic: "reading", q: "A student keeps the original on a laptop SSD and two backups on an external hard drive, all in one room. Which part of the rule is missing?",
      options: ["the 1 copy off-site", "the 3 copies of data", "the 2 storage types", "the original files"], answer: 0,
      why: "The rule needs 3 copies, 2 different types of storage and 1 copy off-site, in a different place." }
  ],

  refs: [
    "Markel, M., & Selber, S. A. (2025). <i>Technical Communication</i> (14th ed.). Macmillan Learning. ISBN 978-1-319-41425-2. Used: Ch. 9 Emphasizing Important Information (titles, headings, lists and paragraphs); Appendix A Skimming Your Sources and Taking Notes (page numbers not verified).",
    "Supplementary: Pernice, K. (2017, November 12). <i>F-shaped pattern of reading on the web: Misunderstood, but still relevant (even on mobile)</i>. Nielsen Norman Group."
  ],
  refsNote: "The reading text, the IT services table, the situations and the exercises are original teaching materials written for this course. The reading-pattern research is summarised from the Nielsen Norman Group article (checked 26 October 2026). Chapter titles come from the publisher's published table of contents."
};
