window.LECTURE = {
  code: "6.3", week: 6,
  short: "Security incidents and solutions",
  title: "Describing security incidents and recommending appropriate solutions",
  intro: "Describe the main steps in responding to an incident, describe a security incident with past tenses and the passive, organise a short incident report, recommend solutions with should, must, recommend + -ing and advise … to, and write an 80–100-word incident description.",
  words: ["incident", "notice", "contain", "report", "recover", "timeline", "must", "should"],
  outcomes: [
    "<b>Describe</b> the main steps in responding to an incident.",
    "<b>Describe</b> a security incident with past tenses and the passive.",
    "<b>Organise</b> a short incident report: summary, timeline, impact, cause, actions.",
    "<b>Recommend</b> solutions with should, must, recommend + -ing, advise … to.",
    "<b>Write</b> an 80–100-word incident description with two recommendations."
  ],
  prev: { href: "../lecture-6-2/", label: "Lecture 6.2" },
  next: { href: "../lecture-7-1/", label: "Lecture 7.1" },

  scenes: [
    {
      nav: "Warm-up", kicker: "Warm-up · Pairs · 2 min", title: "What would you do?",
      blocks: [
        { t: "toasts", items: [
          { icon: "⚠️", text: "You are working in the lab. Suddenly, all the files on your PC have strange names, and a message says: <b>Pay $500 to get your files back.</b>" }
        ] },
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "Read the situation.",
          "Agree on the first two things you would do."
        ], foot: "<b>Expected output:</b> two actions, in order." },
        { t: "reveal", cta: "Check answer", items: [
          { q: "What are the first two things to do?", a: "<b>1. Disconnect the PC from the network</b> (contain), then <b>2. report</b> it to IT at once, with screenshots and times." }
        ] }
      ]
    },
    {
      nav: "Responding", kicker: "Six steps", title: "Responding to an incident",
      blocks: [
        { t: "p", html: "Watch a lab PC go through the six steps. Press <b>Play</b>, or move with Back and Next." },
        { t: "incidentlab", steps: [
          { name: "Notice", html: "something unusual is detected: a warning, a strange message, slow systems" },
          { name: "Contain", html: "the device is disconnected; the account is locked" },
          { name: "Report", html: "the incident is reported to IT at once, with screenshots and times" },
          { name: "Fix", html: "passwords are reset; malware is removed; patches are installed" },
          { name: "Recover", html: "data is restored from backups; systems are tested" },
          { name: "Learn", html: "the cause is identified; changes are recommended" }
        ], note: "<b>Describing procedures:</b> use the passive (<i>the device is disconnected</i>) because the action matters more than the person." },
        { t: "order", seq: true, label: "Tap the six steps in order", items: [
          { k: "Notice", icon: "warn", html: "something unusual is detected" },
          { k: "Contain", icon: "lock", html: "the device is disconnected; the account is locked" },
          { k: "Report", icon: "headset", html: "the incident is reported to IT at once" },
          { k: "Fix", icon: "wrench", html: "passwords are reset; malware is removed" },
          { k: "Recover", icon: "drive", html: "data is restored from backups" },
          { k: "Learn", icon: "search", html: "the cause is identified" }
        ], tray: [3, 0, 5, 2, 4, 1] }
      ]
    },
    {
      nav: "Describing", kicker: "Grammar", title: "Describing what happened",
      blocks: [
        { t: "table", head: ["Use", "Language", "Example"], rows: [
          ["<b>main events</b>", "past simple", "<i>An employee opened an infected attachment.</i>"],
          ["<b>background</b>", "past continuous + while / when", "<i>While she was working, the screen went black.</i>"],
          ["<b>focus on the event</b>", "passive", "<i>The server was attacked at 3 a.m.</i>"],
          ["<b>result now</b>", "present perfect", "<i>All passwords have been reset.</i>"],
          ["<b>impact</b>", "affect, cause, lose, result in", "<i>The attack affected 300 users and caused two hours of downtime.</i>"],
          ["<b>time</b>", "at, on, later, within", "<i>The breach was discovered two days later.</i>"]
        ] },
        { t: "sort", hint: "Which form does each example use?", groups: ["past simple", "past continuous", "passive", "present perfect"], items: [
          { t: "An employee opened an infected attachment.", g: 0, why: "Main events: <b>past simple</b> (opened)." },
          { t: "While she was working, …", g: 1, why: "Background: <b>past continuous</b> + while (was working)." },
          { t: "The server was attacked at 3 a.m.", g: 2, why: "Focus on the event: <b>passive</b> (was attacked)." },
          { t: "All passwords have been reset.", g: 3, why: "Result now: <b>present perfect</b> (have been reset)." }
        ] }
      ]
    },
    {
      nav: "Incident report", kicker: "Six sections", title: "A short incident report",
      blocks: [
        { t: "cards", cols: 3, items: [
          { icon: "📝", title: "1. Summary", html: "One or two sentences: what happened, when, to which system." },
          { icon: "🕘", title: "2. Timeline", html: "Events in order, with times: <i>At 09:40… At 11:15…</i>" },
          { icon: "💥", title: "3. Impact", html: "Who and what were affected; was any data lost?" },
          { icon: "🔍", title: "4. Cause", html: "Why it happened: the vulnerability or mistake." },
          { icon: "🛠️", title: "5. Actions taken", html: "What has been done (present perfect / passive)." },
          { icon: "✅", title: "6. Recommendations", html: "How to prevent it in future: <i>should, must, we recommend…</i>" }
        ] },
        { t: "order", seq: true, label: "Tap the report sections in order", items: [
          { k: "Summary", icon: "list", html: "what happened, when, to which system" },
          { k: "Timeline", icon: "clock", html: "events in order, with times" },
          { k: "Impact", icon: "bolt", html: "who and what were affected" },
          { k: "Cause", icon: "search", html: "why it happened" },
          { k: "Actions taken", icon: "wrench", html: "what has been done" },
          { k: "Recommendations", icon: "check", html: "how to prevent it in future" }
        ], tray: [4, 2, 0, 5, 1, 3] }
      ]
    },
    {
      nav: "Recommending", kicker: "Grammar", title: "Recommending solutions",
      blocks: [
        { t: "table", head: ["Function", "Language", "Example"], rows: [
          ["<b>required</b>", "must / must not", "<i>All staff must use MFA.</i>"],
          ["<b>advice</b>", "should / should not", "<i>Users should lock their screens.</i>"],
          ["<b>formal</b>", "We recommend + -ing", "<i>We recommend installing updates automatically.</i>"],
          ["<b>advise someone</b>", "advise + person + to", "<i>We advise students to use a password manager.</i>"],
          ["<b>purpose</b>", "to / so that", "<i>Back up files weekly to reduce the impact of ransomware.</i>"]
        ] },
        { t: "sub", html: "Common errors", hint: "Tap the mistake in each sentence." },
        { t: "surgery", items: [
          { text: "We recommend to install updates automatically.", wrong: "to install", fix: "installing", why: "recommend + -ing: <b>recommend installing</b>." },
          { text: "We advise to change passwords.", wrong: "advise to change", fix: "advise users to change", why: "advise + person + to: <b>advise users to change</b>." },
          { text: "All staff must to use MFA.", wrong: "must to use", fix: "must use", why: "No <i>to</i> after must: <b>must use</b>." },
          { text: "Updates should installed automatically.", wrong: "should installed", fix: "should be installed", why: "The passive needs <i>be</i>: <b>should be installed</b>." }
        ] }
      ]
    },
    {
      nav: "Incident to solution", kicker: "Action and prevention", title: "From incident to solution",
      blocks: [
        { t: "p", html: "Tap an incident to see what to do now and how to prevent it." },
        { t: "incidentdesk", items: [
          { icon: "lock", incident: "password entered on a phishing page", now: "change it; sign out of all devices", prevent: "MFA; awareness training" },
          { icon: "monitor", incident: "ransomware on a lab PC", now: "disconnect it from the network; report", prevent: "offline backups; updates" },
          { icon: "phone", incident: "lost phone", now: "lock or wipe it remotely; change passwords", prevent: "screen lock; encryption" },
          { icon: "drive", incident: "infected USB drive", now: "stop using it; scan the PC", prevent: "scan all removable media" },
          { icon: "repeat", incident: "password reused on a leaked site", now: "change it everywhere it was used", prevent: "unique passwords; password manager" },
          { icon: "globe", incident: "website hit by a DDoS attack", now: "contact the hosting provider or ISP", prevent: "DDoS protection service" }
        ] },
        { t: "table", head: ["Incident", "Immediate action", "Prevention"], rows: [
          ["password entered on a phishing page", "change it; sign out of all devices", "MFA; awareness training"],
          ["ransomware on a lab PC", "disconnect it from the network; report", "offline backups; updates"],
          ["lost phone", "lock or wipe it remotely; change passwords", "screen lock; encryption"],
          ["infected USB drive", "stop using it; scan the PC", "scan all removable media"],
          ["password reused on a leaked site", "change it everywhere it was used", "unique passwords; password manager"],
          ["website hit by a DDoS attack", "contact the hosting provider or ISP", "DDoS protection service"]
        ] }
      ]
    },
    {
      nav: "Reading", kicker: "Individual · 6 min", title: "Reading: an incident report",
      blocks: [
        { t: "reading", label: "Incident report: ransomware in the accounts office (original; fictional) · about 170 words", paras: [
          "<b>Summary:</b> On 3 March, ransomware encrypted the files on twelve computers in the accounts office of a small software company.",
          "<b>Timeline:</b> At 08:50, an employee opened an email attachment that looked like an invoice from a supplier. While she was reading the document, the malware was installed in the background. By 09:30, the files on the shared drive had strange names, and a message demanded payment in cryptocurrency. At 09:45, the IT team disconnected the office from the network.",
          "<b>Impact:</b> Twelve computers and the shared drive were unavailable for two days. No customer data was stolen, and the ransom was not paid.",
          "<b>Cause:</b> The attachment was not blocked because the email filter had not been updated, and the employee had not received any security training.",
          "<b>Actions taken:</b> The computers have been cleaned, and all the files have been restored from the backup that was made the night before.",
          "<b>Recommendations:</b> Email filters should be updated automatically, and all staff must complete phishing awareness training. We also recommend testing the backups every month."
        ] },
        { t: "sub", html: "A. Answer the questions" },
        { t: "reveal", cta: "Check answer", items: [
          { q: "1. How did the malware get into the company?", a: "An employee opened an email attachment that looked like an invoice from a supplier." },
          { q: "2. What was the employee doing when the malware was installed?", a: "She was reading the document." },
          { q: "3. What did the IT team do at 09:45? Which response step is this?", a: "They disconnected the office from the network: <b>contain</b>." },
          { q: "4. Why was no data lost permanently?", a: "All the files have been restored from the backup that was made the night before." },
          { q: "5. Give two causes of the incident.", a: "The email filter had not been updated, and the employee had not received any security training." }
        ] },
        { t: "sub", html: "B. Language" },
        { t: "reveal", cta: "Show answer", items: [
          { q: "Find one past continuous verb and two passive verbs.", a: "Past continuous: <b>was reading</b>. Passive (any two): <b>was installed</b>, <b>was stolen</b>, <b>was not paid</b>, <b>was not blocked</b>, <b>had not been updated</b>, <b>have been cleaned</b>, <b>have been restored</b>, <b>was made</b>, <b>should be updated</b>." }
        ] }
      ]
    },
    {
      nav: "Complete the report", kicker: "Pairs · 4 min", title: "Guided practice: complete the report",
      blocks: [
        { t: "p", html: "Complete each sentence with the correct form of the word in brackets. The answer also says which report section it belongs to." },
        { t: "type", placeholder: "The correct form", items: [
          { q: "1. While I ___ (check) my email, a warning appeared.", answers: ["was checking"], why: "<b>was checking</b> (past continuous) · timeline" },
          { q: "2. The server ___ (attack) at 3 a.m. on Sunday.", answers: ["was attacked"], why: "<b>was attacked</b> (passive) · summary / timeline" },
          { q: "3. Since the attack, all passwords ___ (reset).", answers: ["have been reset"], why: "<b>have been reset</b> (present perfect / passive) · actions taken" },
          { q: "4. We recommend ___ (install) updates automatically.", answers: ["installing"], why: "<b>installing</b> (recommend + -ing) · recommendations" },
          { q: "5. Staff should ___ (report) suspicious emails at once.", answers: ["report"], why: "<b>report</b> (should) · recommendations" },
          { q: "6. We advise all users ___ (turn on) MFA.", answers: ["to turn on"], why: "<b>to turn on</b> (advise + person + to) · recommendations" },
          { q: "7. The laptop ___ (steal) from the lab yesterday.", answers: ["was stolen"], why: "<b>was stolen</b> (passive) · summary / timeline" },
          { q: "8. ___ prevent this, backups must be tested monthly.", answers: ["to"], why: "<b>To</b> (purpose) · recommendations" }
        ] }
      ]
    },
    {
      nav: "Writing", kicker: "Individual · 8 min", title: "Writing: describe an incident and recommend",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "Choose: a lost phone, a fake Wi-Fi hotspot in a café or a stolen social media account.",
          "Write 80–100 words: what happened, the impact, what has been done, two recommendations.",
          "Use past tenses, the passive and recommendation language."
        ], foot: "<b>Expected output:</b> an 80–100-word incident description." },
        { t: "writecheck", choices: ["a lost phone", "a fake Wi-Fi hotspot in a café", "a stolen social media account"],
          placeholder: "On Monday, at about 10 a.m., …", min: 80, max: 100, checks: [
            { k: "when", label: "When and where: <i>On Monday, at about 10 a.m., …</i>" },
            { k: "cont", label: "Past simple / continuous: <i>While I was …, …</i>" },
            { k: "passive", label: "Passive: <i>… was stolen / was encrypted</i>" },
            { k: "perfect", label: "Present perfect: <i>… has been reset</i>" },
            { k: "recs", label: "Two recommendations: <i>should, must, we recommend + -ing</i>" },
            { k: "words", label: "80–100 words" }
          ] },
        { t: "callout", tone: "info", html: "The checklist ticks itself when it finds the language in your text. Your text stays in this browser only." }
      ]
    },
    {
      nav: "Check", kicker: "Individual · 3 min", title: "Check your understanding",
      blocks: [
        { t: "pick", items: [
          { n: "1", q: "After ransomware appears, the first step is to…", options: ["pay the ransom", "restart the PC several times", "delete all files", "disconnect the PC from the network"], answer: 3, why: "Contain it first: <b>disconnect the PC from the network</b>, then report it." },
          { n: "2", q: "While she ___ the email, the screen went black.", options: ["read", "was reading", "has read", "is read"], answer: 1, why: "Background: past continuous + while: <b>was reading</b>." },
          { n: "3", q: "The database ___ last night.", options: ["was attacked", "attacked", "has attacking", "is attack"], answer: 0, why: "Focus on the event: passive: <b>was attacked</b>." },
          { n: "4", q: "The report section that explains why it happened is…", options: ["the summary", "the impact", "the cause", "the timeline"], answer: 2, why: "<b>Cause:</b> why it happened: the vulnerability or mistake." },
          { n: "5", q: "We recommend ___ MFA for all accounts.", options: ["to use", "use", "using", "used"], answer: 2, why: "recommend + -ing: <b>using</b>." },
          { n: "6", q: "We advise students ___ their passwords.", options: ["not share", "not to share", "to not sharing", "don't share"], answer: 1, why: "advise + person + (not) to: <b>not to share</b>." }
        ] }
      ]
    },
    {
      extra: true, nav: "Summary", kicker: "Wrap-up", title: "Summary and exit question",
      blocks: [
        { t: "list", items: [
          "<b>Response:</b> notice → contain → report → fix → recover → learn.",
          "<b>Describing incidents:</b> past simple, past continuous, passive, present perfect.",
          "<b>Report:</b> summary, timeline, impact, cause, actions taken, recommendations.",
          "<b>Recommending:</b> must, should, we recommend + -ing, advise + person + to.",
          "<b>Be factual:</b> times, numbers, no blame."
        ] },
        { t: "cards", cols: 2, items: [
          { icon: "🚪", title: "Exit question", tone: "dark", html: "Your friend reused one password, and it was leaked. Give one <b>immediate action</b> and one <b>recommendation</b>." },
          { icon: "🏠", title: "After class", tone: "sun", list: [
            "Midterm exam (30%): all topics from Weeks 1–8, 60 minutes on JUExams. Start revising Weeks 1–7.",
            "Optional: PEU ICT Unit 26 C (p. 62); Infotech Unit 19 (p. 94).",
            "Coming later: emails (Week 11) and troubleshooting (Week 13)."
          ] }
        ] }
      ]
    }
  ],

  summaryPage: "summary/",
  summaryDeck: [
    { t: "steps", kicker: "Responding to an incident", title: "Six steps, in the <em>passive</em>",
      items: [
        "Notice: something unusual is detected",
        "Contain: the device is disconnected; the account is locked",
        "Report: the incident is reported to IT at once",
        "Fix: passwords are reset; malware is removed; patches are installed",
        "Recover: data is restored from backups; systems are tested",
        "Learn: the cause is identified; changes are recommended"
      ],
      note: "Use the passive because the action matters more than the person." },
    { t: "pairs", kicker: "Describing what happened", title: "Match each <em>use</em> to its language",
      items: [
        ["main events", "past simple: An employee opened an infected attachment."],
        ["background", "past continuous + while / when: While she was working, the screen went black."],
        ["focus on the event", "passive: The server was attacked at 3 a.m."],
        ["result now", "present perfect: All passwords have been reset."]
      ] },
    { t: "pairs", kicker: "Recommending solutions", title: "Say it <em>correctly</em>",
      items: [
        ["recommend to install", "recommend installing"],
        ["advise to change", "advise users to change"],
        ["must to use", "must use"],
        ["should installed", "should be installed"]
      ],
      note: "A report has six sections: summary, timeline, impact, cause, actions taken, recommendations." },
    { t: "exit", kicker: "Exit question", title: "One action, one <em>recommendation</em>",
      q: "Your friend reused one password, and it was leaked. Which answer gives one immediate action and one correct recommendation?",
      options: [
        { text: "Change it everywhere it was used. We recommend using unique passwords and a password manager.", right: true,
          why: "The lecture's immediate action and prevention, with recommend + -ing." },
        { text: "Change it everywhere it was used. We recommend to use the same strong password on every site.", right: false,
          why: "Two mistakes: recommend + -ing (not to), and reuse is the problem: passwords must be unique." },
        { text: "Wait to see if anything happens. We advise users to change their passwords every day.", right: false,
          why: "Waiting is not an immediate action; the action is to change it everywhere it was used, and the lecture's prevention is unique passwords and a password manager." },
        { text: "Disconnect the website from the network. Users must to use a password manager.", right: false,
          why: "Disconnecting is for ransomware on a PC, and <i>must to use</i> should be <i>must use</i>." }
      ],
      answer: "Change it everywhere it was used. We recommend using unique passwords and a password manager." }
  ],

  quizSize: 12,
  quiz: [
    { topic: "response", q: "<i>The device is disconnected; the account is locked.</i> Which response step is this?",
      options: ["Contain", "Notice", "Fix", "Recover"], answer: 0,
      why: "Contain: the device is disconnected; the account is locked." },
    { topic: "response", q: "Which response step comes straight after <b>Report</b>?",
      options: ["Fix", "Contain", "Learn", "Notice"], answer: 0,
      why: "The order is notice → contain → report → fix → recover → learn." },
    { topic: "response", q: "<i>Data is restored from backups; systems are tested.</i> Which step is this?",
      options: ["Recover", "Fix", "Learn", "Contain"], answer: 0,
      why: "Recover: data is restored from backups; systems are tested." },
    { topic: "response", q: "Why do we describe the response steps in the <b>passive</b>?",
      options: ["The action matters more than the person.", "The passive is shorter than the active.", "The person is always the attacker.", "The steps happened a long time ago."], answer: 0,
      why: "Use the passive (the device is disconnected) because the action matters more than the person." },
    { topic: "describing", q: "In <i>While she was working, the screen went black</i>, what does <b>was working</b> describe?",
      options: ["the background", "the main event", "the result now", "the impact"], answer: 0,
      why: "Background: past continuous + while / when." },
    { topic: "describing", q: "Which sentence <b>focuses on the event</b> with the passive?",
      options: ["The server was attacked at 3 a.m.", "An employee opened an infected attachment.", "While she was working, the screen went black.", "The attack affected 300 users."], answer: 0,
      why: "Focus on the event: passive: The server was attacked at 3 a.m." },
    { topic: "describing", q: "Complete: <i>The attack ___ 300 users and caused two hours of downtime.</i>",
      options: ["affected", "effected", "was affected", "has affect"], answer: 0,
      why: "Impact language: affect, cause, lose, result in: The attack affected 300 users." },
    { topic: "report", q: "Which report section says who and what were affected, and whether any data was lost?",
      options: ["Impact", "Cause", "Summary", "Timeline"], answer: 0,
      why: "Impact: who and what were affected; was any data lost?" },
    { topic: "report", q: "<i>The computers have been cleaned.</i> Which report section does this belong in?",
      options: ["Actions taken", "Recommendations", "Cause", "Summary"], answer: 0,
      why: "Actions taken: what has been done (present perfect / passive)." },
    { topic: "report", q: "Which section comes <b>first</b> in a short incident report?",
      options: ["Summary", "Timeline", "Cause", "Impact"], answer: 0,
      why: "The order is summary, timeline, impact, cause, actions taken, recommendations." },
    { topic: "recommending", q: "Which sentence is correct?",
      options: ["We advise students to use a password manager.", "We advise to use a password manager.", "We recommend to use a password manager.", "Students must to use a password manager."], answer: 0,
      why: "advise + person + to: We advise students to use a password manager." },
    { topic: "recommending", q: "Which word makes a <b>requirement</b>, not advice?",
      options: ["must", "should", "recommend", "advise"], answer: 0,
      why: "Required: must / must not (All staff must use MFA). Advice: should." },
    { topic: "recommending", q: "Complete: <i>Updates ___ automatically.</i>",
      options: ["should be installed", "should installed", "should been installed", "should to install"], answer: 0,
      why: "Common error: should installed → should be installed." },
    { topic: "solutions", q: "Your phone is lost. What is the immediate action?",
      options: ["lock or wipe it remotely; change passwords", "stop using it; scan the PC", "contact the hosting provider", "turn on a screen lock"], answer: 0,
      why: "Lost phone: lock or wipe it remotely; change passwords." },
    { topic: "solutions", q: "A website is hit by a DDoS attack. What is the immediate action?",
      options: ["contact the hosting provider or ISP", "change the password everywhere", "wipe the server remotely", "stop using the USB drive"], answer: 0,
      why: "Website hit by a DDoS attack: contact the hosting provider or ISP. Prevention: DDoS protection service." },
    { topic: "solutions", q: "How do you prevent problems from an <b>infected USB drive</b>?",
      options: ["scan all removable media", "use a DDoS protection service", "lock or wipe it remotely", "contact the ISP"], answer: 0,
      why: "Infected USB drive: stop using it; scan the PC. Prevention: scan all removable media." },
    { topic: "reading", q: "In the incident report, why was no data lost permanently?",
      options: ["The files were restored from the backup made the night before.", "The ransom was paid at once.", "The email filter blocked the attachment.", "The shared drive was not affected."], answer: 0,
      why: "Actions taken: all the files have been restored from the backup that was made the night before." },
    { topic: "reading", q: "In the report, what did the IT team do at 09:45, and which step is it?",
      options: ["They disconnected the office from the network: contain.", "They restored the files: recover.", "They updated the email filter: fix.", "They trained the staff: learn."], answer: 0,
      why: "At 09:45, the IT team disconnected the office from the network: that is the contain step." },

    { topic: "response", q: "“The incident is reported to IT at once, with screenshots and times.” Which response step is this?",
      options: ["Contain", "Report", "Notice", "Fix"], answer: 1,
      why: "Report: the incident is reported to IT at once, with screenshots and times." },
    { topic: "describing", q: "Which sentence gives the background with the past continuous?",
      options: ["I checked my email, and a warning appeared.", "A warning has appeared in my email.", "While I was checking my email, a warning appeared.", "After I had checked my email, a warning appeared on the screen."], answer: 2,
      why: "Background: past continuous + while / when (was checking)." },
    { topic: "report", q: "In the incident report, “At 08:50, an employee opened an email attachment.” Which section is this sentence from?",
      options: ["Cause", "Timeline", "Impact", "Recommendations"], answer: 1,
      why: "Timeline: events in order, with times." },
    { topic: "recommending", q: "“We advise ___ MFA.”",
      options: ["to turn on", "users to turn on", "users turning on", "users turn on"], answer: 1,
      why: "advise + person + to: we advise users to turn on MFA (not advise to turn on)." },
    { topic: "solutions", q: "Ransomware appears on a lab PC. What is the immediate action?",
      options: ["lock or wipe it remotely; change passwords", "contact the hosting provider", "disconnect it from the network; report", "change it everywhere it was used"], answer: 2,
      why: "Ransomware on a lab PC: disconnect it from the network and report. Prevention: offline backups; updates." },
    { topic: "response", q: "“All the files have been restored from the backup.” Which response step is this?",
      options: ["Fix", "Contain", "Recover", "Learn"], answer: 2,
      why: "Recover: data is restored from backups; systems are tested." },
    { topic: "reading", q: "In the incident report, what did the attachment look like?",
      options: ["an invoice from a supplier", "a message from IT support", "a grade appeal from staff", "a delivery notice for staff"], answer: 0,
      why: "Timeline: an employee opened an email attachment that looked like an invoice from a supplier." },
    { topic: "reading", q: "In the report, what payment did the message demand?",
      options: ["payment in cryptocurrency", "payment by bank transfer", "payment by credit card", "payment in cash at a bank"], answer: 0,
      why: "Timeline: a message demanded payment in cryptocurrency. The ransom was not paid." },
    { topic: "describing", q: "Which sentence describes the <b>result now</b>?",
      options: ["All passwords have been reset.", "The server was attacked at 3 a.m.", "An employee opened an attachment.", "The office was disconnected."], answer: 0,
      why: "Result now: present perfect: All passwords have been reset." },
    { topic: "recommending", q: "Complete: <i>Back up files weekly ___ the impact of ransomware.</i>",
      options: ["to reduce", "for reduce", "reducing to", "so reduce"], answer: 0,
      why: "Purpose: to / so that: Back up files weekly to reduce the impact of ransomware." },
    { topic: "solutions", q: "A password was entered on a phishing page. What is the immediate action?",
      options: ["change it; sign out of all devices", "scan all removable media at once", "contact the hosting provider or ISP", "stop using it; scan the PC"], answer: 0,
      why: "Password entered on a phishing page: change it; sign out of all devices." },
    { topic: "report", q: "<i>Twelve computers and the shared drive were unavailable for two days.</i> Which section is this?",
      options: ["the impact", "the cause", "the summary", "the timeline"], answer: 0,
      why: "Impact: who and what were affected; was any data lost?" }
  ],

  refs: [
    "Esteras, S. R., & Marco Fabre, E. (2007). <i>Professional English in Use ICT</i>. Cambridge University Press. ISBN 978-0-521-68543-6. Used: Unit 26 Internet security, C Preventative tips (p. 62); Unit 40 Troubleshooting (p. 90).",
    "Esteras, S. R. (2008). <i>Infotech: English for Computer Users</i> (4th ed.). Cambridge University Press. ISBN 978-0-521-70299-7. Used: Unit 19 Internet security (p. 94).",
    "Glendinning, E. H., & McEwan, J. (2006). <i>Oxford English for Information Technology</i> (2nd ed.). Oxford University Press. ISBN 978-0-19-457492-1. Used: Unit 19 Data Security 2; Unit 20 Interview: The ex-hacker (page numbers not verified).",
    "Supplementary: National Institute of Standards and Technology. (2025). <i>Digital identity guidelines: Authentication and authenticator management</i> (NIST SP 800-63B-4), Section 3.1.1 Passwords.",
    "Supplementary: Araz, S. (n.d.). <i>Jordan adopts sweeping cybersecurity legislation</i>. Middle East Institute."
  ],
  refsNote: "The incident report, scenarios, exercises and model answers are original teaching materials; all people and events are fictional. Unit and page information comes from the publishers' published contents pages."
};
