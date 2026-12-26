window.LECTURE = {
  code: "7.3", week: 7,
  short: "Benefits, limitations, risks and responsible use of AI",
  title: "Explaining benefits, limitations, risks, and responsible use of AI",
  intro: "Explain the main benefits and limitations of AI, explain AI risks, their causes and how to reduce them, say which trustworthy-AI quality is missing when a system fails, explain rules for responsible use, and take part in a structured debate.",
  words: ["benefit", "limitation", "risk", "bias", "privacy", "fair", "explainable", "accountable"],
  outcomes: [
    "<b>Explain</b> the main benefits and limitations of AI.",
    "<b>Explain</b> AI risks, their causes and ways to reduce them.",
    "<b>Explain</b> which trustworthy-AI quality is missing when a system fails.",
    "<b>Explain</b> rules for responsible use of AI and the reasons for them.",
    "<b>Take part</b> in a structured debate about AI."
  ],
  prev: { href: "../lecture-7-2/", label: "Lecture 7.2" },
  next: { href: "../lecture-9-1/", label: "Lecture 9.1" },

  scenes: [
    {
      nav: "Warm-up", kicker: "Warm-up · Whole class · 2 min", title: "Agree or disagree?",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "Read each statement.",
          "Show thumbs up (agree) or thumbs down (disagree).",
          "One student from each side gives a reason."
        ], foot: "<b>Expected output:</b> a vote and a reason for each statement." },
        { t: "reveal", cta: "What the lecture says", items: [
          { q: "AI will replace most programmers in the next ten years.", a: "Some routine tasks are automated. To reduce this risk, <b>learn new skills</b> and <b>focus on judgement</b>." },
          { q: "AI answers are usually correct.", a: "AI can hallucinate: it gives <b>confident but false answers</b>. Its output must always be checked." },
          { q: "Students should be allowed to use AI in all assignments.", a: "Check your instructor's rules before using AI: any permitted AI assistance <b>must follow the instructor's requirements</b>." }
        ] }
      ]
    },
    {
      nav: "Benefits and limits", kicker: "A balanced answer", title: "Benefits and limitations",
      blocks: [
        { t: "p", html: "Put benefits and limitations on the scale. A balanced answer gives both sides." },
        { t: "balance", hint: "Tap a benefit or a limitation to put it on the scale.",
          heavy: ["Only benefits weigh this side down. Add a <b>limitation</b>.", "The limitations are heavier. Add a <b>benefit</b>."],
          done: "<b>Balanced:</b> AI saves time; however, its output must always be checked.",
          left: { name: "Benefits", items: [
            { b: "speed", html: "analyses huge amounts of data in seconds" },
            { b: "automation", html: "of repetitive tasks" },
            { b: "available 24 hours a day" },
            { b: "personalisation", html: "recommendations, adaptive learning" },
            { b: "accessibility", html: "voice typing, image descriptions" },
            { b: "support for learning", html: "explains errors and concepts" }
          ] },
          right: { name: "Limitations", items: [
            { b: "hallucinations", html: "confident but false answers" },
            { b: "only as good as its training data" },
            { b: "a black box", html: "often cannot explain its decisions" },
            { b: "out-of-date knowledge", html: "knowledge can be out of date" },
            { b: "weak with unusual cases", html: "edge cases" },
            { b: "needs a lot of computing power and energy" }
          ] } }
      ]
    },
    {
      nav: "Risks", kicker: "Seven risks", title: "Risks and how to reduce them",
      blocks: [
        { t: "table", head: ["Risk", "Example", "How to reduce it"], rows: [
          ["<b>hallucination</b>", "a chatbot invents a reference or a statistic", "check facts in reliable sources"],
          ["<b>bias</b>", "a CV-screening model prefers one group because of biased training data", "test with diverse data; human review"],
          ["<b>privacy and data leaks</b>", "a user pastes personal data or confidential code into a public tool", "never share sensitive data"],
          ["<b>misuse by attackers</b>", "convincing phishing emails; deepfake voices", "verify requests by another channel"],
          ["<b>over-reliance</b>", "a student cannot debug code without AI", "use AI to learn, not to replace thinking"],
          ["<b>academic dishonesty</b>", "submitting AI-written work as your own", "follow the instructor's rules; declare use"],
          ["<b>changes to jobs</b>", "some routine tasks are automated", "learn new skills; focus on judgement"]
        ] },
        { t: "recall", label: "How do you reduce each risk? Say your answer, then turn the card", items: [
          { q: "hallucination: a chatbot invents a reference or a statistic", a: "Check facts in reliable sources." },
          { q: "bias: a CV-screening model prefers one group", a: "Test with diverse data; human review." },
          { q: "privacy and data leaks: a user pastes confidential code into a public tool", a: "Never share sensitive data." },
          { q: "misuse by attackers: deepfake voices", a: "Verify requests by another channel." },
          { q: "over-reliance: a student cannot debug code without AI", a: "Use AI to learn, not to replace thinking." },
          { q: "academic dishonesty: submitting AI-written work as your own", a: "Follow the instructor's rules; declare use." },
          { q: "changes to jobs: some routine tasks are automated", a: "Learn new skills; focus on judgement." }
        ] },
        { t: "callout", tone: "tip", title: "Limitation or risk?", html: "A <b>limitation</b> is something AI cannot do well (it can hallucinate). A <b>risk</b> is the harm that may result (a false reference in your report)." }
      ]
    },
    {
      nav: "Trustworthy AI", kicker: "NIST, 2023", title: "What makes AI trustworthy?",
      blocks: [
        { t: "p", html: "The NIST AI Risk Management Framework (2023) lists the characteristics of trustworthy AI. Explore them, then find the one that is missing when a system fails." },
        { t: "trustwheel", center: "Trustworthy AI", tabs: ["Explore", "What is missing?"], ask: "A system fails. Which quality is missing? Tap it on the wheel.", items: [
            { icon: "check", name: "Valid and reliable", means: "gives correct results, again and again" },
            { icon: "lock", name: "Safe, secure, resilient", means: "does not cause harm; resists attacks; recovers from problems" },
            { icon: "users", name: "Accountable, transparent", means: "people know who is responsible and how it is used" },
            { icon: "bulb", name: "Explainable, interpretable", means: "users can understand why it gave an output" },
            { icon: "key", name: "Privacy-enhanced", means: "protects personal data (Week 6: Jordan's PDPL)" },
            { icon: "compare", name: "Fair", means: "harmful bias is managed" }
          ], cases: [
            { t: "A CV-screening model prefers one group because of biased training data.", g: 5, why: "harmful bias is managed." },
            { t: "Nobody knows why the system gave this output.", g: 3, why: "users can understand why it gave an output." },
            { t: "The tool shows one user's personal data to other users.", g: 4, why: "protects personal data." },
            { t: "The system stops after an attack and does not recover.", g: 1, why: "resists attacks; recovers from problems." },
            { t: "Something goes wrong, but nobody knows who is responsible.", g: 2, why: "people know who is responsible and how it is used." },
            { t: "The system is right one day and wrong the next.", g: 0, why: "gives correct results, again and again." }
          ] }
      ]
    },
    {
      nav: "Responsible use", kicker: "In your studies", title: "Responsible use of AI in your studies",
      blocks: [
        { t: "sort", hint: "Do or don't? Put each one in its group.", groups: ["Do", "Don't"], items: [
          { t: "check your instructor's rules before using AI", g: 0, why: "Any permitted AI assistance must follow the instructor's requirements." },
          { t: "submit AI output as your own work", g: 1, why: "This is <b>academic dishonesty</b>." },
          { t: "verify facts and test code", g: 0, why: "AI can hallucinate: its output must always be checked." },
          { t: "paste personal data, passwords or confidential code", g: 1, why: "This is a <b>privacy and data leak</b> risk." },
          { t: "say when and how you used AI", g: 0, why: "Follow the instructor's rules; <b>declare use</b>." },
          { t: "trust references without checking them", g: 1, why: "A chatbot can invent a reference." },
          { t: "use AI to explain concepts and errors", g: 0, why: "Use AI to learn, not to replace thinking." },
          { t: "use AI in exams or quizzes unless it is allowed", g: 1, why: "Follow the instructor's rules." },
          { t: "keep your own notes, ideas and decisions", g: 0, why: "Use AI to learn, not to replace thinking." }
        ] },
        { t: "callout", tone: "info", title: "Syllabus #24 D", html: "Students must follow University rules on misuse of AI-generated content; any permitted AI assistance must follow the instructor's requirements." }
      ]
    },
    {
      nav: "Language", kicker: "Useful phrases", title: "Explaining advantages, problems and solutions",
      blocks: [
        { t: "table", head: ["Function", "Phrases"], rows: [
          ["<b>advantages</b>", "<i>One advantage of AI is that … · AI makes it possible to …</i>"],
          ["<b>problems</b>", "<i>A major drawback is that … · One limitation of … is …</i>"],
          ["<b>cause and effect</b>", "<i>… because of … · As a result, … · This can lead to + noun</i>"],
          ["<b>possibility</b>", "<i>AI may / might / can … · It tends to …</i>"],
          ["<b>solutions</b>", "<i>To reduce this risk, … · This can be solved by + -ing</i>"]
        ] },
        { t: "sub", html: "Complete the phrases", hint: "One word in each gap." },
        { t: "type", placeholder: "One word", items: [
          { q: "One advantage of AI is ___ it is available 24 hours a day.", answers: ["that"], why: "One advantage of AI is <b>that</b> …" },
          { q: "AI makes it possible ___ analyse huge amounts of data in seconds.", answers: ["to"], why: "AI makes it possible <b>to</b> …" },
          { q: "The model prefers one group because ___ biased training data.", answers: ["of"], why: "… because <b>of</b> + noun" },
          { q: "This can be solved by ___ (test) with diverse data.", answers: ["testing"], why: "This can be solved by + <b>-ing</b>" },
          { q: "To ___ this risk, check facts in reliable sources.", answers: ["reduce"], why: "To <b>reduce</b> this risk, …" }
        ] }
      ]
    },
    {
      nav: "Reading", kicker: "Individual · 6 min", title: "Reading: Jordan's AI strategy",
      blocks: [
        { t: "reading", label: "Reading text (original; based on a published summary of the strategy) · about 175 words", paras: [
          "<span class='pn'>1</span> In November 2022, Jordan's Ministry of Digital Economy and Entrepreneurship launched the Jordanian Artificial Intelligence Strategy and Implementation Plan 2023–2027. The strategy was developed with international partners, and its aim is to use AI to support the economy, public services and social development.",
          "<span class='pn'>2</span> The plan has five main objectives: building AI skills, supporting research and development, encouraging investment and start-ups, creating a sound legal and ethical framework, and using AI in public and strategic sectors such as health, education and energy. It includes 68 projects over five years.",
          "<span class='pn'>3</span> The strategy also sets clear targets for 2027. For example, it aims to train 15,000 people, support 50 new AI start-ups and use AI in 25 public projects.",
          "<span class='pn'>4</span> However, the plan also recognises risks. These include a shortage of the right skills, too little funding, concerns about data privacy, resistance to new technology and the loss of some jobs. For this reason, the legal and ethical part of the strategy includes a national code of ethics for AI, so that the technology is used responsibly."
        ] },
        { t: "sub", html: "A. Answer the questions" },
        { t: "reveal", cta: "Check answer", items: [
          { q: "Who launched the strategy, and when?", a: "Jordan's <b>Ministry of Digital Economy and Entrepreneurship</b>, in <b>November 2022</b>." },
          { q: "How many projects does it include?", a: "<b>68</b> projects over five years." },
          { q: "Name two sectors where AI will be used.", a: "Any two: <b>health</b>, <b>education</b>, <b>energy</b>." },
          { q: "Give two targets for 2027.", a: "Any two: train <b>15,000 people</b>, support <b>50 new AI start-ups</b>, use AI in <b>25 public projects</b>." },
          { q: "Give two risks, and say how the strategy responds.", a: "Any two: a shortage of the right skills, too little funding, concerns about data privacy, resistance to new technology, the loss of some jobs. The strategy includes <b>a national code of ethics for AI</b>, so that the technology is used responsibly." }
        ] },
        { t: "sub", html: "B. Language" },
        { t: "type", placeholder: "One word", items: [
          { q: "Find a word meaning <i>new small companies</i> (para. 2).", answers: ["start-ups", "startups", "start ups"], why: "<b>start-ups:</b> <i>encouraging investment and start-ups</i>" }
        ] },
        { t: "sub", html: "The strategy in numbers" },
        { t: "stats", cols: 4, items: [
          { big: "68", count: { to: 68 }, html: "projects over five years" },
          { big: "15,000", count: { to: 15000 }, html: "people to train by 2027" },
          { big: "50", count: { to: 50 }, html: "new AI start-ups to support" },
          { big: "25", count: { to: 25 }, html: "public projects to use AI in" }
        ] }
      ]
    },
    {
      nav: "B, L or R?", kicker: "Pairs · 4 min", title: "Guided practice: benefit, limitation or risk?",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: ["Read each sentence.", "Write B (benefit), L (limitation) or R (risk).", "For one risk, say how to reduce it."], foot: "<b>Expected output:</b> eight labels and one solution." },
        { t: "sort", hint: "Benefit, limitation or risk?", groups: ["Benefit", "Limitation", "Risk"], items: [
          { t: "AI can check thousands of log files in seconds.", g: 0, why: "<b>Benefit</b> · speed" },
          { t: "The chatbot knows nothing about events after its training data ends.", g: 1, why: "<b>Limitation</b> · out-of-date knowledge" },
          { t: "A face-recognition system makes more mistakes with some groups.", g: 2, why: "<b>Risk</b> · bias → test with diverse data" },
          { t: "Voice typing helps users who cannot use a keyboard.", g: 0, why: "<b>Benefit</b> · accessibility" },
          { t: "A student pastes a classmate's personal data into a public chatbot.", g: 2, why: "<b>Risk</b> · privacy → never share personal data" },
          { t: "The model cannot explain how it reached its decision.", g: 1, why: "<b>Limitation</b> · a black box (not explainable)" },
          { t: "Attackers use AI to copy a manager's voice.", g: 2, why: "<b>Risk</b> · misuse (deepfake) → verify by phone" },
          { t: "An AI tutor gives students help 24 hours a day.", g: 0, why: "<b>Benefit</b> · available 24 hours a day" }
        ] }
      ]
    },
    {
      extra: true, nav: "Debate", kicker: "Groups of 4 · 9 min", title: "Debate: AI in programming assignments",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "Motion: <b>AI coding assistants should be allowed in all programming assignments.</b>",
          "Two students argue for, two against (2 min to prepare).",
          "Each side speaks for 1 minute; then discuss freely (4 min).",
          "Agree on a compromise rule (1 min)."
        ], foot: "Use the language from Lectures 7.2 and 7.3.<br><b>Expected output:</b> a compromise rule, for example: <i>AI is allowed for …, but students must …</i>" },
        { t: "reveal", cta: "Key points", items: [
          { q: "How can you argue for the motion?", a: "<i>One advantage is that …</i> AI explains errors and concepts and saves time on repetitive tasks." },
          { q: "How can you argue against the motion?", a: "<i>A major drawback is that … This can lead to …</i> over-reliance: a student cannot debug code without AI." },
          { q: "How can you answer the other side politely?", a: "<i>I see your point, but … · That's true, however … · It depends on …</i>" },
          { q: "How can you reach a compromise?", a: "<i>To reduce this risk, we could … AI is allowed for …, but students must …</i>" }
        ] }
      ]
    },
    {
      nav: "Check", kicker: "Individual · 3 min", title: "Check your understanding",
      blocks: [
        { t: "pick", items: [
          { n: "1", q: "An AI answer that invents a fact is a…", options: ["bias", "hallucination", "token", "prompt"], answer: 1, why: "<b>Hallucination:</b> a confident but false answer." },
          { n: "2", q: "Unfair results caused by training data that leaves out some groups show…", options: ["bias", "encryption", "latency", "accuracy"], answer: 0, why: "<b>Bias:</b> because of biased training data." },
          { n: "3", q: "One ___ of AI is that it works 24 hours a day.", options: ["drawback", "risk", "advantage", "limitation"], answer: 2, why: "<b>Advantages:</b> <i>One advantage of AI is that …</i>" },
          { n: "4", q: "AI whose outputs users can understand is…", options: ["resilient", "multimodal", "generative", "explainable"], answer: 3, why: "<b>Explainable, interpretable:</b> users can understand why it gave an output." },
          { n: "5", q: "This can lead ___ job losses.", options: ["for", "to", "in", "on"], answer: 1, why: "This can lead <b>to</b> + noun." },
          { n: "6", q: "The course syllabus says permitted AI assistance must…", options: ["never be used", "be paid for", "follow the instructor's requirements", "be used in exams"], answer: 2, why: "Syllabus #24 D: any permitted AI assistance must <b>follow the instructor's requirements</b>." }
        ] }
      ]
    },
    {
      extra: true, nav: "Summary", kicker: "Wrap-up", title: "Summary and exit question",
      blocks: [
        { t: "list", items: [
          "<b>Benefits:</b> speed, automation, 24/7, personalisation, accessibility.",
          "<b>Limitations:</b> hallucinations, training data, black box, out-of-date knowledge.",
          "<b>Risks:</b> bias, privacy, misuse, over-reliance, dishonesty; each has a solution.",
          "<b>Trustworthy AI:</b> reliable, secure, accountable, explainable, private, fair.",
          "<b>Responsible use:</b> follow the instructor's rules, verify, declare, protect data."
        ] },
        { t: "cards", cols: 2, items: [
          { icon: "🚪", title: "Exit question", tone: "dark", html: "Explain one AI risk in three steps: the <b>problem</b>, its <b>cause</b> and a <b>solution</b>." },
          { icon: "🏠", title: "After class", tone: "sun", list: [
            "Optional: PEU ICT Unit 30 C (p. 70), Unit 32 Future trends (p. 74) and Unit 38 Qualifying and comparing (p. 86).",
            "Optional: Infotech Unit 30 New technologies (p. 150)."
          ] }
        ] }
      ]
    }
  ],

  summaryPage: "summary/",
  summaryDeck: [
    { t: "pairs", kicker: "Benefits and limitations", title: "Match each <em>word</em> to its meaning",
      items: [
        ["speed", "analyses huge amounts of data in seconds"],
        ["accessibility", "voice typing, image descriptions"],
        ["hallucinations", "confident but false answers"],
        ["black box", "often cannot explain its decisions"]
      ],
      note: "A balanced answer gives both sides: AI saves time; however, its output must always be checked." },
    { t: "pairs", kicker: "Risks", title: "Match each <em>risk</em> to how you reduce it",
      items: [
        ["bias", "test with diverse data; human review"],
        ["privacy and data leaks", "never share sensitive data"],
        ["misuse by attackers", "verify requests by another channel"],
        ["over-reliance", "use AI to learn, not to replace thinking"]
      ] },
    { t: "flip", kicker: "Trustworthy AI", title: "Four of the six <em>qualities</em>",
      lead: "Think of the meaning, then turn the card.",
      items: [
        ["Valid and reliable", "Gives correct results, again and again."],
        ["Accountable, transparent", "People know who is responsible and how it is used."],
        ["Explainable, interpretable", "Users can understand why it gave an output."],
        ["Fair", "Harmful bias is managed."]
      ],
      note: "The other two: safe, secure, resilient; and privacy-enhanced." },
    { t: "exit", kicker: "Exit question", title: "Problem, cause, <em>solution</em>",
      q: "Which answer explains one AI risk in three steps: the problem, its cause and a solution?",
      options: [
        { text: "A model prefers one group because of biased training data. To reduce this risk, test with diverse data.", right: true,
          why: "Problem, cause (because of …) and solution (To reduce this risk, …)." },
        { text: "A model prefers one group because of diverse data. To reduce this risk, trust its first answer.", right: false,
          why: "The cause is biased training data, and the solution is to test with diverse data and human review." },
        { text: "A model prefers one group. This is a problem, and many companies use models today.", right: false,
          why: "This gives the problem but no cause and no solution." },
        { text: "To reduce this risk, test with diverse data. This can be solved by test with human review.", right: false,
          why: "This gives only solutions, and by needs -ing: by testing." }
      ],
      answer: "A model prefers one group because of biased training data. To reduce this risk, test with diverse data." }
  ],

  quizSize: 12,
  quiz: [
    { topic: "benefits", q: "Which of these is a <b>benefit</b> of AI in the lecture?",
      options: ["automation of repetitive tasks", "out-of-date knowledge", "confident but false answers", "a black box"], answer: 0,
      why: "Benefits: speed, automation of repetitive tasks, available 24 hours a day, personalisation, accessibility, support for learning." },
    { topic: "benefits", q: "Voice typing and image descriptions are examples of which benefit?",
      options: ["accessibility", "personalisation", "speed", "automation"], answer: 0,
      why: "Accessibility: voice typing, image descriptions." },
    { topic: "benefits", q: "Recommendations and adaptive learning are examples of…",
      options: ["personalisation", "accessibility", "over-reliance", "transparency"], answer: 0,
      why: "Personalisation: recommendations, adaptive learning." },
    { topic: "limitations", q: "What does <b>a black box</b> mean in the lecture?",
      options: ["AI often cannot explain its decisions.", "AI needs no training data.", "AI works 24 hours a day.", "AI is protected from attacks."], answer: 0,
      why: "Limitation: often cannot explain its decisions (a black box)." },
    { topic: "limitations", q: "Complete: <i>AI is only as good as its ___.</i>",
      options: ["training data", "user interface", "instructor", "office hours"], answer: 0,
      why: "Limitation: only as good as its training data." },
    { topic: "limitations", q: "Which of these is a <b>limitation</b>, not a benefit?",
      options: ["weak with unusual cases", "support for learning", "available 24 hours a day", "speed"], answer: 0,
      why: "Limitation: weak with unusual cases (edge cases)." },
    { topic: "limitations", q: "What is the difference between a <b>limitation</b> and a <b>risk</b>?",
      options: ["A limitation is something AI cannot do well; a risk is the harm that may result.", "A limitation is the harm that may result; a risk is something AI does very well.", "A limitation is a rule from the instructor; a risk is a rule from the University.", "A limitation is always a benefit for users; a risk is always a benefit for attackers."], answer: 0,
      why: "A limitation is something AI cannot do well (it can hallucinate). A risk is the harm that may result (a false reference in your report)." },
    { topic: "risks", q: "How do you reduce the risk of <b>hallucination</b>?",
      options: ["check facts in reliable sources", "verify requests by phone only", "learn new skills", "automate routine tasks"], answer: 0,
      why: "Hallucination: check facts in reliable sources." },
    { topic: "risks", q: "Which risk do <b>convincing phishing emails and deepfake voices</b> show?",
      options: ["misuse by attackers", "over-reliance", "changes to jobs", "academic dishonesty"], answer: 0,
      why: "Misuse by attackers: convincing phishing emails; deepfake voices. Verify requests by another channel." },
    { topic: "risks", q: "<i>Test with diverse data; human review.</i> Which risk does this reduce?",
      options: ["bias", "privacy and data leaks", "changes to jobs", "over-reliance"], answer: 0,
      why: "Bias: test with diverse data; human review." },
    { topic: "risks", q: "Some routine tasks are automated. What does the lecture recommend?",
      options: ["learn new skills; focus on judgement", "stop using every AI tool at work", "share more data with public tools", "verify requests by another channel"], answer: 0,
      why: "Changes to jobs: learn new skills; focus on judgement." },
    { topic: "trustworthy AI", q: "Which quality means the system <b>gives correct results, again and again</b>?",
      options: ["valid and reliable", "privacy-enhanced", "accountable, transparent", "fair"], answer: 0,
      why: "Valid and reliable: gives correct results, again and again." },
    { topic: "trustworthy AI", q: "<b>Resists attacks; recovers from problems</b>: which quality is this?",
      options: ["safe, secure, resilient", "explainable, interpretable", "fair", "valid and reliable"], answer: 0,
      why: "Safe, secure, resilient: does not cause harm; resists attacks; recovers from problems." },
    { topic: "trustworthy AI", q: "What does <b>fair</b> mean in the NIST framework?",
      options: ["Harmful bias is managed.", "Every user pays the same.", "The results are always fast.", "The code is always public."], answer: 0,
      why: "Fair: harmful bias is managed." },
    { topic: "responsible use", q: "Which of these should you <b>do</b> when you use AI in your studies?",
      options: ["say when and how you used AI", "submit AI output as your own work", "trust references without checking them", "paste a classmate's personal data"], answer: 0,
      why: "Do: say when and how you used AI." },
    { topic: "responsible use", q: "When may you use AI in an exam or a quiz?",
      options: ["only when it is allowed", "when the exam is long", "when you are out of time", "when the answer is short"], answer: 0,
      why: "Don't use AI in exams or quizzes unless it is allowed." },
    { topic: "responsible use", q: "What must students follow, according to Syllabus #24 D?",
      options: ["University rules on misuse of AI-generated content", "the NIST rules on programming languages", "the advice of the AI tool that they use", "the rules of the company that sells the tool"], answer: 0,
      why: "Syllabus #24 D: students must follow University rules on misuse of AI-generated content." },
    { topic: "language", q: "Which phrase introduces a <b>problem</b>?",
      options: ["A major drawback is that …", "One advantage of AI is that …", "AI makes it possible to …", "To reduce this risk, …"], answer: 0,
      why: "Problems: A major drawback is that … · One limitation of … is …" },
    { topic: "language", q: "<i>As a result, …</i> What does this phrase show?",
      options: ["cause and effect", "possibility", "an advantage", "a solution"], answer: 0,
      why: "Cause and effect: … because of … · As a result, … · This can lead to + noun." },
    { topic: "language", q: "Which sentence is correct?",
      options: ["This can be solved by checking the facts.", "This can be solved by check the facts.", "This can be solved to checking the facts.", "This can be solve by checking the facts."], answer: 0,
      why: "This can be solved by + -ing." },
    { topic: "reading", q: "What is the aim of Jordan's AI strategy?",
      options: ["to use AI to support the economy, public services and social development", "to replace public services with AI start-ups from other countries", "to stop the use of AI in health, education and energy until 2027", "to sell the country's data to international partners over five years"], answer: 0,
      why: "Paragraph 1: its aim is to use AI to support the economy, public services and social development." },
    { topic: "reading", q: "How many people does the strategy aim to train by 2027?",
      options: ["15,000", "68", "50", "2,500"], answer: 0,
      why: "Paragraph 3: it aims to train 15,000 people." },
    { topic: "reading", q: "Which of these is one of the plan's five main objectives?",
      options: ["building AI skills", "closing old companies", "banning new technology", "reducing research"], answer: 0,
      why: "Paragraph 2: building AI skills, supporting research and development, encouraging investment and start-ups, creating a sound legal and ethical framework, and using AI in public and strategic sectors." },
    { topic: "reading", q: "Why does the strategy include a national code of ethics for AI?",
      options: ["so that the technology is used responsibly", "so that every project ends in one year", "so that start-ups pay for the training", "so that public projects do not need funding"], answer: 0,
      why: "Paragraph 4: a national code of ethics for AI, so that the technology is used responsibly." },

    { topic: "risks", q: "A manager phones and asks for a password. The voice sounds real, but it could be a deepfake. What should the employee do?",
      options: ["give the password quickly", "check through another channel", "ask the caller to speak louder", "send it by email instead"], answer: 1,
      why: "Misuse by attackers: verify requests by another channel." },
    { topic: "trustworthy AI", q: "A bank's AI refuses a loan, and nobody can say why. Which quality is missing?",
      options: ["accessible", "resilient", "explainable", "automated"], answer: 2,
      why: "Explainable, interpretable: users can understand why it gave an output." },
    { topic: "responsible use", q: "A student wants AI help with a report. What should the student do first?",
      options: ["submit the AI text directly", "ask a friend to declare AI use", "delete all the references", "check the instructor's rules"], answer: 3,
      why: "Do: check your instructor's rules before using AI." },
    { topic: "language", q: "Complete: <i>AI saves time; ___, its output must always be checked.</i>",
      options: ["however", "because", "so that", "such as"], answer: 0,
      why: "A balanced answer gives both sides: AI saves time; however, its output must always be checked." },
    { topic: "limitations", q: "A chatbot cannot answer a question about last week's news. Which limitation is this?",
      options: ["too much computing power", "a black box decision", "out-of-date knowledge", "errors in unusual cases"], answer: 2,
      why: "Limitation: knowledge can be out of date." },
    { topic: "reading", q: "“These include a shortage of the right skills and too little funding.” What does “These” refer to?",
      options: ["the targets for 2027", "the risks in the plan", "the new AI start-ups", "the public sectors"], answer: 1,
      why: "Paragraph 4: the plan also recognises risks. These include a shortage of the right skills, too little funding…" }
  ],

  refs: [
    "Esteras, S. R., & Marco Fabre, E. (2007). <i>Professional English in Use ICT</i>. Cambridge University Press. ISBN 978-0-521-68543-6. Used: Unit 30 Robots, androids, AI, C Artificial Intelligence (p. 70); Unit 32 Future trends (p. 74); Unit 38 Qualifying and comparing (p. 86).",
    "Esteras, S. R. (2008). <i>Infotech: English for Computer Users</i> (4th ed.). Cambridge University Press. ISBN 978-0-521-70299-7. Used: Unit 30 New technologies (p. 150).",
    "Glendinning, E. H., & McEwan, J. (2006). <i>Oxford English for Information Technology</i> (2nd ed.). Oxford University Press. ISBN 978-0-19-457492-1. Used: Unit 24 The Future of IT (page numbers not verified).",
    "Supplementary: Hunton Andrews Kurth. (2023, January 31). <i>NIST releases new framework for managing AI and promoting trustworthy and responsible use and development</i> (summary of NIST AI RMF 1.0, 26 January 2023).",
    "Supplementary: Digital Watch Observatory. (n.d.). <i>Jordanian Artificial Intelligence Strategy and Implementation Plan (2023–2027)</i> (summary of the Ministry of Digital Economy and Entrepreneurship strategy)."
  ],
  refsNote: "The reading text, exercises, debate and answers are original teaching materials. The reading is based on a published summary of Jordan's AI strategy (checked 25 October 2026). The responsible-use rules quote the course syllabus (§24 D). Unit and page information comes from the publishers' published contents pages."
};
