window.LECTURE = {
  code: "7.2", week: 7,
  short: "AI applications in computing",
  title: "Reading and discussing AI applications in computing",
  intro: "Name common AI applications and what they do, describe them with is used to / for, enables and allows, read an article about AI coding assistants, spot an answer that is almost right, and discuss AI with opinion and agreement language.",
  words: ["detect", "classify", "recognise", "recommend", "translate", "generate", "chatbot", "edge case"],
  outcomes: [
    "<b>Name</b> common AI applications in computing and what they do.",
    "<b>Describe</b> applications with is used to / for, enables, allows.",
    "<b>Read</b> an article about AI coding assistants for main ideas and details.",
    "<b>Interpret</b> AI-generated code and spot an almost right answer.",
    "<b>Discuss</b> AI applications with opinion and agreement language."
  ],
  prev: { href: "../lecture-7-1/", label: "Lecture 7.1" },
  next: { href: "../lecture-7-3/", label: "Lecture 7.3" },

  scenes: [
    {
      nav: "Warm-up", kicker: "Warm-up · Pairs · 3 min", title: "AI in your week",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "Tell your partner about two AI tools you used this week.",
          "Say what you used them for and how well they worked."
        ], foot: "<b>Expected output:</b> two tools, their purpose and one problem." },
        { t: "sub", html: "Ideas" },
        { t: "chips", items: ["a chatbot", "a translation app", "voice typing", "a code assistant", "photo search on your phone", "recommendations"] }
      ]
    },
    {
      nav: "Applications", kicker: "Eight applications", title: "AI applications in computing",
      blocks: [
        { t: "p", html: "Tap an application to see what the AI does." },
        { t: "applab", items: [
          { k: "code", name: "code assistants", does: "The AI <b>suggests and generates</b> code and <b>explains</b> errors.", ex: "auto-complete in a code editor" },
          { k: "spam", name: "spam and malware detection", does: "The AI <b>classifies</b> messages and files as safe or dangerous.", ex: "email filters, anti-malware" },
          { k: "rec", name: "recommendation systems", does: "The AI <b>predicts</b> what users will like.", ex: "video, music and shopping apps" },
          { k: "vision", name: "computer vision", does: "The AI <b>recognises</b> objects and faces in images.", ex: "face unlock, quality control" },
          { k: "speech", name: "speech recognition", does: "The AI <b>converts</b> speech to text.", ex: "voice typing, voice assistants" },
          { k: "trans", name: "machine translation", does: "The AI <b>translates</b> text between languages.", ex: "translating documentation" },
          { k: "chat", name: "chatbots", does: "The AI <b>answers</b> questions in natural language.", ex: "an IT help desk" },
          { k: "anom", name: "anomaly detection", does: "The AI <b>detects</b> unusual activity.", ex: "network monitoring, fraud detection" }
        ] },
        { t: "table", head: ["Application", "What the AI does", "Example"], rows: [
          ["<b>code assistants</b>", "suggest and generate code; explain errors", "auto-complete in a code editor"],
          ["<b>spam and malware detection</b>", "classify messages and files as safe or dangerous", "email filters, anti-malware"],
          ["<b>recommendation systems</b>", "predict what users will like", "video, music and shopping apps"],
          ["<b>computer vision</b>", "recognise objects and faces in images", "face unlock, quality control"],
          ["<b>speech recognition</b>", "convert speech to text", "voice typing, voice assistants"],
          ["<b>machine translation</b>", "translate text between languages", "translating documentation"],
          ["<b>chatbots</b>", "answer questions in natural language", "an IT help desk"],
          ["<b>anomaly detection</b>", "detect unusual activity", "network monitoring, fraud detection"]
        ] }
      ]
    },
    {
      nav: "Describing AI", kicker: "Language", title: "Describing what AI does",
      blocks: [
        { t: "p", html: "Choose a pattern to see how its sentence is made." },
        { t: "parse", items: [
          { tab: "is used to", parts: [["AI", "the AI", 1], ["is used to", "pattern", 2], ["detect", "verb", 3], ["fraud.", "object", 4]], note: "is used to + <b>verb</b>" },
          { tab: "is used for", parts: [["AI", "the AI", 1], ["is used for", "pattern", 2], ["translating", "-ing", 3], ["manuals.", "object", 4]], note: "is used for + <b>-ing / noun</b>" },
          { tab: "enables / allows", parts: [["Voice typing", "the AI", 1], ["allows", "pattern", 2], ["users", "someone", 4], ["to write", "to + verb", 3], "without a keyboard."], note: "enables / allows + <b>someone</b> + <b>to</b> + verb" },
          { tab: "helps", parts: [["Code assistants", "the AI", 1], ["help", "pattern", 2], ["beginners", "someone", 4], ["learn", "(to) verb", 3], "a new language."], note: "helps + <b>someone</b> + (to) <b>verb</b>" },
          { tab: "can", parts: [["The model", "the AI", 1], ["can", "pattern", 2], ["recognise", "verb", 3], ["faces", "object", 4], "in poor light."], note: "can + <b>verb</b>" }
        ] },
        { t: "callout", tone: "tip", title: "AI verbs", html: "<i>detect · classify · recognise · predict · recommend · generate · translate · summarise</i>" },
        { t: "sub", html: "Now you", hint: "Write the correct form of the word in brackets." },
        { t: "type", placeholder: "The correct form", items: [
          { q: "AI is used for ___ (translate) manuals.", answers: ["translating"], why: "is used for + -ing: <b>translating</b>." },
          { q: "Voice typing allows users ___ (write) without a keyboard.", answers: ["to write"], why: "allows + someone + to: <b>to write</b>." },
          { q: "Code assistants help beginners ___ (learn) a new language.", answers: ["learn", "to learn"], why: "helps + someone + (to) verb: <b>learn</b> or <b>to learn</b>." },
          { q: "The model can ___ (recognise) faces in poor light.", answers: ["recognise", "recognize"], why: "can + verb: <b>recognise</b>." }
        ] }
      ]
    },
    {
      nav: "Which application?", kicker: "Pairs · 4 min", title: "Guided practice: which application?",
      blocks: [
        { t: "p", html: "Read each situation and name the application. The answer adds the AI verb. Then make one sentence: <i>… is used to …</i>" },
        { t: "pick", items: [
          { n: "1", q: "Your phone turns your voice message into text.", options: ["speech recognition", "machine translation", "computer vision", "a chatbot"], answer: 0, why: "<b>speech recognition</b> · converts / recognises" },
          { n: "2", q: "A streaming service suggests a film.", options: ["anomaly detection", "a recommendation system", "a code assistant", "summarisation"], answer: 1, why: "<b>recommendation system</b> · recommends / predicts" },
          { n: "3", q: "A tool finishes the line of code you are typing.", options: ["computer vision", "a chatbot", "a code assistant", "machine translation"], answer: 2, why: "<b>code assistant</b> · suggests / generates" },
          { n: "4", q: "A system notices unusual logins at 3 a.m.", options: ["speech recognition", "a recommendation system", "summarisation", "anomaly detection"], answer: 3, why: "<b>anomaly detection</b> · detects" },
          { n: "5", q: "A camera finds broken products on a production line.", options: ["machine translation", "computer vision", "a code assistant", "speech recognition"], answer: 1, why: "<b>computer vision</b> · recognises / detects" },
          { n: "6", q: "An app changes an English manual into French.", options: ["machine translation", "speech recognition", "anomaly detection", "a chatbot"], answer: 0, why: "<b>machine translation</b> · translates" },
          { n: "7", q: "A tool writes a short version of a long report.", options: ["anomaly detection", "computer vision", "a recommendation system", "summarisation (generative AI)"], answer: 3, why: "<b>summarisation</b> (generative AI) · summarises" },
          { n: "8", q: "A help-desk bot answers password questions.", options: ["computer vision", "machine translation", "a chatbot", "anomaly detection"], answer: 2, why: "<b>chatbot</b> · answers" }
        ] }
      ]
    },
    {
      nav: "2025 survey", kicker: "In numbers", title: "Developers and AI: the 2025 survey",
      blocks: [
        { t: "stats", cols: 3, items: [
          { big: "84%", count: { to: 84, suffix: "%" }, html: "of developers <b>use or plan to use</b> AI tools (76% in 2024)", src: "Stack Overflow 2025, via InfoWorld" },
          { big: "46%", count: { to: 46, suffix: "%" }, html: "<b>distrust the accuracy</b> of AI tools (31% in 2024)", src: "Stack Overflow 2025, via InfoWorld" },
          { big: "45%", count: { to: 45, suffix: "%" }, html: "say <b>debugging AI-generated code</b> takes more time", src: "Stack Overflow 2025, via InfoWorld" }
        ] },
        { t: "p", html: "More than <b>49,000 developers</b> in <b>177 countries</b> answered the survey (July 2025)." },
        { t: "reveal", cta: "Key points", items: [
          { q: "Discuss: why do more people use AI tools, but fewer trust them?", a: "AI tools save time on repetitive tasks, <b>but</b> the output is not always correct, and 45% say that debugging AI-generated code takes more time. The next two sections show why." }
        ] }
      ]
    },
    {
      nav: "Reading", kicker: "Individual · 8 min", title: "Reading: AI coding assistants",
      blocks: [
        { t: "reading", label: "Reading text (original, written for this course) · about 195 words", paras: [
          "<span class='pn'>1</span> AI coding assistants are now part of many programmers' daily work. These tools are built on large language models that have been trained on huge amounts of public code and text. A developer types a prompt, such as <i>write a function that checks an email address</i>, and the assistant generates code in seconds. Some assistants can also explain errors, write tests and suggest improvements.",
          "<span class='pn'>2</span> The benefits are clear. Assistants save time on repetitive tasks, help beginners to understand new languages and reduce the need to search through documentation. However, the output is not always correct. A suggestion may look professional but contain a small logic error, use an old version of a library or even call a function that does not exist.",
          "<span class='pn'>3</span> For this reason, experienced developers treat an assistant like a fast but inexperienced colleague. They read every line, run tests and ask the tool to explain the parts that they do not understand. They also avoid pasting passwords, private keys or confidential company code into public AI tools.",
          "<span class='pn'>4</span> Used carefully, AI assistants can make programmers more productive. Used carelessly, they can add bugs and security problems to a project faster than ever before."
        ] },
        { t: "sub", html: "A. Answer the questions" },
        { t: "reveal", cta: "Check answer", items: [
          { q: "What are coding assistants built on?", a: "They are built on <b>large language models</b> that have been trained on huge amounts of public code and text." },
          { q: "Name two things they can do apart from generating code.", a: "Any two: <b>explain errors</b>, <b>write tests</b>, <b>suggest improvements</b>." },
          { q: "Give two problems with their output.", a: "Any two: it may contain <b>a small logic error</b>, use <b>an old version of a library</b>, or call <b>a function that does not exist</b>." },
          { q: "How do experienced developers treat an assistant?", a: "Like <b>a fast but inexperienced colleague</b>." },
          { q: "What should you never paste into public AI tools?", a: "<b>Passwords, private keys or confidential company code.</b>" }
        ] },
        { t: "sub", html: "B. Language" },
        { t: "type", placeholder: "One word", items: [
          { q: "Find a word meaning <i>done again and again</i> (para. 2).", answers: ["repetitive"], why: "<b>repetitive:</b> <i>Assistants save time on repetitive tasks.</i>" }
        ] }
      ]
    },
    {
      nav: "Almost right", kicker: "Run the code", title: "Reading AI output: almost right",
      blocks: [
        { t: "p", html: "The AI wrote this function. Run it with a normal list, then with an empty list." },
        { t: "coderun", file: "average.py", prompt: "Write a Python function that returns the average of a list of exam marks.",
          lines: [
            "<span class='kw'>def</span> <span class='fn'>average</span>(marks):",
            "    total = 0",
            "    <span class='kw'>for</span> m <span class='kw'>in</span> marks:",
            "        total += m",
            "    <span class='kw'>return</span> total / len(marks)"
          ],
          runs: [
            { label: "average([70, 85, 90])", path: [0, 1, 2, 3, 2, 3, 2, 3, 2, 4], ok: true, out: "81.67", note: "<b>Looks right…</b> The code is short and clear, and it works for a normal list." },
            { label: "average([])", path: [0, 1, 2, 4], ok: false, out: "ZeroDivisionError", note: "<b>…but it is almost right.</b> An empty list causes a ZeroDivisionError. The AI did not handle this <b>edge case</b>." }
          ] },
        { t: "order", seq: true, label: "What does a developer do? Tap the three actions in order", items: [
          { k: "Reads", icon: "eye", html: "reads every line" },
          { k: "Tests", icon: "bug", html: "tests unusual input" },
          { k: "Fixes", icon: "wrench", html: "fixes the code or re-prompts" }
        ], tray: [2, 0, 1] }
      ]
    },
    {
      nav: "Discussion language", kicker: "Language", title: "Language for discussion",
      blocks: [
        { t: "table", head: ["Function", "Phrases"], rows: [
          ["<b>giving an opinion</b>", "<i>In my opinion, … · I think … · From my experience, …</i>"],
          ["<b>asking for opinions</b>", "<i>What do you think? · Do you agree? · How about you, …?</i>"],
          ["<b>agreeing</b>", "<i>I agree with you. · That's a good point. · Exactly.</i>"],
          ["<b>disagreeing politely</b>", "<i>I see your point, but … · I'm not sure about that. · That's true, but …</i>"],
          ["<b>being careful (hedging)</b>", "<i>It depends on … · In some cases, … · It might …</i>"]
        ] },
        { t: "sort", hint: "What does each phrase do?", groups: ["giving an opinion", "asking for opinions", "agreeing", "disagreeing politely", "being careful"], items: [
          { t: "That's true, but …", g: 3, why: "<b>disagreeing politely</b>" },
          { t: "From my experience, …", g: 0, why: "<b>giving an opinion</b>" },
          { t: "It depends on …", g: 4, why: "<b>being careful (hedging)</b>" },
          { t: "That's a good point.", g: 2, why: "<b>agreeing</b>" },
          { t: "How about you, …?", g: 1, why: "<b>asking for opinions</b>" },
          { t: "I'm not sure about that.", g: 3, why: "<b>disagreeing politely</b>" },
          { t: "In some cases, …", g: 4, why: "<b>being careful (hedging)</b>" }
        ] }
      ]
    },
    {
      extra: true, nav: "Discussion", kicker: "Groups of 3–4 · 8 min", title: "Discussion: AI in computing",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "Choose roles: leader (asks and keeps time), reporter, language checker (notes opinion phrases).",
          "Discuss the questions (6 min).",
          "The reporter gives a one-minute summary (2 min for selected groups)."
        ], foot: "<b>Expected output:</b> a one-minute group summary." },
        { t: "reveal", cta: "Key points", items: [
          { q: "Which AI application in the table will change your future job most? Why?", a: "Give your opinion and a reason: <i>In my opinion, code assistants …, because they are used to …</i>" },
          { q: "Can a company rely on machine translation for its technical documentation? When should a human check it?", a: "Be careful: <i>It depends on …</i> AI output can be <b>almost right</b>, so check facts." },
          { q: "Would you trust an AI system to check your code for security problems? Why or why not?", a: "Use the reading: used carefully, assistants make programmers more productive; used carelessly, they can add <b>bugs and security problems</b>." }
        ] }
      ]
    },
    {
      nav: "Check", kicker: "Individual · 3 min", title: "Check your understanding",
      blocks: [
        { t: "pick", items: [
          { n: "1", q: "Converting speech to text is…", options: ["machine translation", "computer vision", "speech recognition", "summarisation"], answer: 2, why: "<b>Speech recognition</b> converts speech to text." },
          { n: "2", q: "A system that suggests films you may like is a…", options: ["recommendation system", "firewall", "compiler", "database"], answer: 0, why: "<b>Recommendation systems</b> predict what users will like." },
          { n: "3", q: "AI is used ___ detect fraud.", options: ["for", "to", "at", "by"], answer: 1, why: "is used <b>to</b> + verb." },
          { n: "4", q: "In the article, experienced developers treat an AI assistant like…", options: ["a senior expert", "a search engine", "a compiler", "a fast but inexperienced colleague"], answer: 3, why: "Paragraph 3: <i>a fast but inexperienced colleague</i>." },
          { n: "5", q: "Which phrase disagrees politely?", options: ["You're wrong.", "No way.", "I see your point, but…", "Exactly."], answer: 2, why: "Disagreeing politely: <b>I see your point, but…</b>" },
          { n: "6", q: "Code that fails only for an empty list has a problem with…", options: ["an edge case", "a token", "a label", "a prompt"], answer: 0, why: "The empty list is an <b>edge case</b> that the AI did not handle." }
        ] }
      ]
    },
    {
      extra: true, nav: "Summary", kicker: "Wrap-up", title: "Summary and exit question",
      blocks: [
        { t: "list", items: [
          "<b>Applications:</b> code assistants, spam detection, recommendations, computer vision, speech recognition, translation, chatbots, anomaly detection.",
          "<b>Language:</b> is used to + verb, is used for + -ing, enables / allows someone to.",
          "<b>AI output can be almost right:</b> read it, test edge cases, check facts.",
          "<b>Never paste</b> passwords, keys or confidential code into public AI tools.",
          "<b>Discussion:</b> give opinions, agree, disagree politely, hedge."
        ] },
        { t: "cards", cols: 2, items: [
          { icon: "🚪", title: "Exit question", tone: "dark", html: "Write two sentences: one AI application you find <b>useful</b> (<i>… is used to …</i>) and one <b>problem</b> with it." },
          { icon: "🏠", title: "After class", tone: "sun", list: [
            "Optional: PEU ICT Unit 32 Future trends (p. 74); Oxford Unit 23 Recent Developments in IT.",
            "Next: 7.3 Benefits, limitations, risks and responsible use of AI."
          ] }
        ] }
      ]
    }
  ],

  summaryPage: "summary/",
  summaryDeck: [
    { t: "pairs", kicker: "AI applications", title: "Match each <em>application</em> to what it does",
      items: [
        ["computer vision", "recognises objects and faces in images"],
        ["speech recognition", "converts speech to text"],
        ["anomaly detection", "detects unusual activity"],
        ["recommendation systems", "predict what users will like"]
      ] },
    { t: "flip", kicker: "Describing what AI does", title: "Four <em>patterns</em>",
      lead: "Say what comes after each pattern, then turn the card.",
      items: [
        ["is used to", "+ verb", "AI is used to detect fraud."],
        ["is used for", "+ -ing / noun", "AI is used for translating manuals."],
        ["enables / allows", "+ someone to", "Voice typing allows users to write without a keyboard."],
        ["helps", "+ someone + (to) verb", "Code assistants help beginners learn a new language."]
      ] },
    { t: "steps", kicker: "AI output can be almost right", title: "What a <em>developer</em> does",
      items: [
        "Reads every line",
        "Tests unusual input",
        "Fixes or re-prompts"
      ],
      note: "An empty list caused a ZeroDivisionError: the AI did not handle this edge case. Never paste passwords, keys or confidential code into public AI tools." },
    { t: "pairs", kicker: "Language for discussion", title: "Match each <em>phrase</em> to its function",
      items: [
        ["In my opinion, …", "giving an opinion"],
        ["What do you think?", "asking for opinions"],
        ["I see your point, but …", "disagreeing politely"],
        ["It depends on …", "being careful (hedging)"]
      ] },
    { t: "exit", kicker: "Exit question", title: "One application, one <em>problem</em>",
      q: "Which answer describes a useful AI application correctly and gives a problem with it?",
      options: [
        { text: "Code assistants are used to generate code. However, the output may contain a small logic error.", right: true,
          why: "is used to + verb, and a problem from the reading." },
        { text: "Code assistants are used to generating code. However, the output may contain a small logic error.", right: false,
          why: "The problem is right, but the pattern is is used to + verb: used to generate." },
        { text: "Code assistants are used for generate code. However, the output is always correct.", right: false,
          why: "is used for takes -ing (for generating), and the output is not always correct." },
        { text: "Code assistants are used to generate code. They also allow users write tests.", right: false,
          why: "This gives no problem, and allows needs someone + to: allow users to write." }
      ],
      answer: "Code assistants are used to generate code. However, the output may contain a small logic error." }
  ],

  quizSize: 12,
  quiz: [
    { topic: "applications", q: "Which application <b>recognises objects and faces in images</b>?",
      options: ["computer vision", "speech recognition", "machine translation", "anomaly detection"], answer: 0,
      why: "Computer vision: recognise objects and faces in images, e.g. face unlock, quality control." },
    { topic: "applications", q: "What does <b>anomaly detection</b> do?",
      options: ["detects unusual activity", "translates documentation", "predicts what users like", "converts speech to text"], answer: 0,
      why: "Anomaly detection: detect unusual activity, e.g. network monitoring, fraud detection." },
    { topic: "applications", q: "Auto-complete in a code editor is an example of…",
      options: ["a code assistant", "a chatbot", "computer vision", "anomaly detection"], answer: 0,
      why: "Code assistants: suggest and generate code; explain errors, e.g. auto-complete in a code editor." },
    { topic: "applications", q: "What does <b>spam and malware detection</b> do?",
      options: ["classifies messages and files as safe or dangerous", "translates messages and files between languages", "answers questions about messages and files", "writes a short version of messages and files"], answer: 0,
      why: "Spam and malware detection: classify messages and files as safe or dangerous." },
    { topic: "applications", q: "<b>An IT help desk</b> is the lecture's example of which application?",
      options: ["chatbots", "computer vision", "recommendation systems", "speech recognition"], answer: 0,
      why: "Chatbots answer questions in natural language, e.g. an IT help desk." },
    { topic: "language", q: "Which sentence is correct?",
      options: ["AI is used for detecting fraud.", "AI is used for detect fraud.", "AI is used to detecting fraud.", "AI is using to detect fraud."], answer: 0,
      why: "is used for + -ing / noun; is used to + verb." },
    { topic: "language", q: "Complete: <i>Voice typing ___ users to write without a keyboard.</i>",
      options: ["allows", "helps to", "can", "is used"], answer: 0,
      why: "enables / allows + someone to + verb." },
    { topic: "language", q: "Which sentence uses <b>can</b> correctly?",
      options: ["The model can recognise faces.", "The model can recognises faces.", "The model can to recognise faces.", "The model can recognising faces."], answer: 0,
      why: "can + verb: The model can recognise faces in poor light." },
    { topic: "language", q: "Which verb means <b>make a short version of a text</b>?",
      options: ["summarise", "classify", "recommend", "detect"], answer: 0,
      why: "A tool that writes a short version of a long report: summarisation · summarises." },
    { topic: "language", q: "Which AI verb goes with <b>computer vision</b>?",
      options: ["recognise", "translate", "summarise", "recommend"], answer: 0,
      why: "Computer vision: the AI recognises objects and faces in images." },
    { topic: "survey", q: "In the 2025 survey, what do <b>84%</b> of developers do?",
      options: ["use or plan to use AI tools", "distrust the accuracy of AI tools", "never test AI-generated code", "work in 177 different countries"], answer: 0,
      why: "84% of developers use or plan to use AI tools (76% in 2024)." },
    { topic: "survey", q: "How did <b>distrust</b> of AI accuracy change from 2024 to 2025?",
      options: ["It rose from 31% to 46%.", "It fell from 46% to 31%.", "It rose from 76% to 84%.", "It stayed at 45%."], answer: 0,
      why: "46% distrust the accuracy of AI tools (31% in 2024)." },
    { topic: "survey", q: "What do <b>45%</b> of developers say takes more time?",
      options: ["debugging AI-generated code", "reading the documentation", "writing prompts for a chatbot", "answering the survey questions"], answer: 0,
      why: "45% say debugging AI-generated code takes more time." },
    { topic: "reading", q: "What have coding assistants' language models been trained on?",
      options: ["huge amounts of public code and text", "a small list of confidential company code", "the passwords and private keys of users", "a fixed set of rules written by teachers"], answer: 0,
      why: "Paragraph 1: large language models that have been trained on huge amounts of public code and text." },
    { topic: "reading", q: "Which <b>benefit</b> of coding assistants does the article give?",
      options: ["They save time on repetitive tasks.", "They never call a wrong function.", "They always use the newest library.", "They keep private keys safe."], answer: 0,
      why: "Paragraph 2: assistants save time on repetitive tasks, help beginners to understand new languages and reduce the need to search through documentation." },
    { topic: "reading", q: "Which <b>problem</b> with the output does the article give?",
      options: ["It may call a function that does not exist.", "It may take several days to generate.", "It may work only for beginners.", "It may delete the documentation."], answer: 0,
      why: "Paragraph 2: a small logic error, an old version of a library, or a function that does not exist." },
    { topic: "reading", q: "What do experienced developers do with the parts of the code they do not understand?",
      options: ["They ask the tool to explain them.", "They delete them from the project.", "They paste them into a public tool.", "They leave them for a colleague."], answer: 0,
      why: "Paragraph 3: they read every line, run tests and ask the tool to explain the parts that they do not understand." },
    { topic: "reading", q: "According to paragraph 4, what can happen when assistants are <b>used carelessly</b>?",
      options: ["They can add bugs and security problems.", "They can make programmers more productive.", "They can stop working after a few days.", "They can reduce the need for tests."], answer: 0,
      why: "Paragraph 4: used carelessly, they can add bugs and security problems to a project faster than ever before." },
    { topic: "almost right", q: "Why is the AI's <i>average</i> function only <b>almost right</b>?",
      options: ["It does not handle an empty list.", "It adds the marks in the wrong order.", "It works only for three marks.", "It returns the total, not the average."], answer: 0,
      why: "An empty list causes a ZeroDivisionError. The AI did not handle this edge case." },
    { topic: "almost right", q: "What happens when the function gets an <b>empty list</b>?",
      options: ["It stops with a ZeroDivisionError.", "It returns 0 as the average.", "It returns 81.67 as the average.", "It returns an empty list."], answer: 0,
      why: "print(average([])) causes a ZeroDivisionError." },
    { topic: "almost right", q: "What does a developer do <b>before</b> fixing or re-prompting?",
      options: ["reads every line and tests unusual input", "pastes the code into another project at once", "asks a user to run the code at home", "deletes the function and starts again"], answer: 0,
      why: "What a developer does: reads every line, tests unusual input, then fixes or re-prompts." },
    { topic: "discussion", q: "<i>It might … / In some cases, …</i> What are these phrases used for?",
      options: ["being careful (hedging)", "asking for opinions", "agreeing strongly", "giving instructions"], answer: 0,
      why: "Being careful (hedging): It depends on … · In some cases, … · It might …" },
    { topic: "discussion", q: "Which phrase <b>asks for an opinion</b>?",
      options: ["Do you agree?", "Exactly.", "That's a good point.", "I think …"], answer: 0,
      why: "Asking for opinions: What do you think? · Do you agree? · How about you, …?" },
    { topic: "discussion", q: "Your partner says something that you fully support. Which phrase do you use?",
      options: ["Exactly.", "It depends on …", "That's true, but …", "How about you?"], answer: 0,
      why: "Agreeing: I agree with you. · That's a good point. · Exactly." },

    { topic: "applications", q: "A bank wants a system that notices a card payment that is very different from the usual ones. Which application does it need?",
      options: ["speech recognition", "machine translation", "anomaly detection", "a code assistant"], answer: 2,
      why: "Anomaly detection detects unusual activity, e.g. fraud detection." },
    { topic: "language", q: "Which sentence describes a chatbot correctly?",
      options: ["A chatbot is used to answer questions.", "A chatbot is used to answering questions.", "A chatbot is used for answer questions.", "A chatbot is used answer questions."], answer: 0,
      why: "is used to + verb: is used to answer; is used for + -ing: is used for answering." },
    { topic: "almost right", q: "An AI function works for ten names but crashes when the list has no names. What did the AI not handle?",
      options: ["a help desk", "an edge case", "a login error", "a private key"], answer: 1,
      why: "The empty list is an edge case: unusual input that the code did not handle." },
    { topic: "reading", q: "A colleague wants to paste the company's private key into a public AI tool to find a bug. What does the article advise?",
      options: ["Paste only the key.", "Use an older tool.", "Do it once only.", "Do not paste it."], answer: 3,
      why: "Paragraph 3: experienced developers avoid pasting passwords, private keys or confidential company code into public AI tools." },
    { topic: "discussion", q: "“I see your point, but I think a human should check it.” What is the speaker doing?",
      options: ["asking for an opinion", "disagreeing politely", "agreeing completely", "ending the discussion"], answer: 1,
      why: "I see your point, but … disagrees politely." },
    { topic: "survey", q: "Which conclusion matches the 2025 survey?",
      options: ["More people use AI, and fewer trust it.", "Fewer people use AI, and more trust it.", "More people use AI, and more trust it.", "Fewer people use AI, and fewer trust it."], answer: 0,
      why: "Use rose from 76% to 84%, and distrust rose from 31% to 46%." }
  ],

  refs: [
    "Esteras, S. R., & Marco Fabre, E. (2007). <i>Professional English in Use ICT</i>. Cambridge University Press. ISBN 978-0-521-68543-6. Used: Unit 30 Robots, androids, AI, C Artificial Intelligence (p. 70); Unit 32 Future trends (p. 74).",
    "Esteras, S. R. (2008). <i>Infotech: English for Computer Users</i> (4th ed.). Cambridge University Press. ISBN 978-0-521-70299-7. Used: Unit 30 New technologies (p. 150).",
    "Glendinning, E. H., & McEwan, J. (2006). <i>Oxford English for Information Technology</i> (2nd ed.). Oxford University Press. ISBN 978-0-19-457492-1. Used: Unit 23 Recent Developments in IT; Unit 24 The Future of IT (page numbers not verified).",
    "Supplementary: Krill, P. (2025, July 30). <i>AI use among software developers grows, but trust remains an issue: Stack Overflow survey</i>. InfoWorld (report on the Stack Overflow 2025 Developer Survey, 49,000+ respondents)."
  ],
  refsNote: "The reading text, code example, exercises and answers are original teaching materials written for this course. Survey figures are as reported by InfoWorld (checked 25 October 2026). Unit and page information comes from the publishers' published contents pages."
};
