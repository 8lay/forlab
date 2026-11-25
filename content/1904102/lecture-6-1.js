window.LECTURE = {
  code: "6.1", week: 6,
  short: "Cybersecurity terminology",
  title: "Essential cybersecurity terminology",
  intro: "Learn the key words of cybersecurity: asset, threat, vulnerability, risk, attack, incident and breach. Explain the CIA triad, name common security controls and what they protect, use the word families, and explain a security term to a non-expert with an analogy.",
  words: ["asset", "threat", "vulnerability", "risk", "breach", "CIA", "firewall", "MFA"],
  outcomes: [
    "<b>Define</b> key terms: asset, threat, vulnerability, risk, attack, incident, breach.",
    "<b>Explain</b> confidentiality, integrity and availability (the CIA triad).",
    "<b>Name</b> common security controls and what they protect.",
    "<b>Use</b> word families: secure → security, authorise → unauthorised, encrypt → encryption.",
    "<b>Explain</b> a security term to a non-expert with an analogy."
  ],
  prev: { href: "../lecture-5-2/", label: "Lecture 5.2" },
  next: { href: "../lecture-6-2/", label: "Lecture 6.2" },

  scenes: [
    {
      extra: true, nav: "Warm-up", kicker: "Warm-up · Pairs · 3 min", title: "How safe are your habits?",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "Answer <b>yes</b> or <b>no</b> to each question.",
          "Compare with your partner.",
          "Which habit is the most dangerous? Why?"
        ], foot: "<b>Expected output:</b> five answers and one dangerous habit." },
        { t: "sub", html: "Do you…" },
        { t: "list", items: [
          "use the same password on several websites?",
          "use a code from your phone to log in to your email?",
          "install updates on your phone quickly?",
          "click links in messages from unknown senders?",
          "use public Wi-Fi for online banking?"
        ] }
      ]
    },
    {
      nav: "Key terms", kicker: "Vocabulary", title: "Key security terms",
      blocks: [
        { t: "p", html: "<b>Cybersecurity</b> is protecting systems, networks and data from attacks, for example with firewalls and training." },
        { t: "table", head: ["Term", "Meaning", "Example"], rows: [
          ["<b>cybersecurity</b>", "protecting systems, networks and data from attacks", "firewalls, training"],
          ["<b>asset</b>", "anything of value that must be protected", "student records, a laptop"],
          ["<b>threat</b>", "something that could cause harm", "an attacker, malware, a flood"],
          ["<b>vulnerability</b>", "a weakness that can be used in an attack", "an unpatched app, a weak password"],
          ["<b>risk</b>", "the likelihood of harm and its impact", "an unpatched public server = high risk"],
          ["<b>attack</b>", "an attempt to damage a system or get access", "a phishing email"],
          ["<b>exploit</b>", "to use a weakness (verb); code that does this (noun)", "exploit a bug"],
          ["<b>incident</b>", "an event that harms security", "a stolen password"],
          ["<b>breach</b>", "an incident in which data is accessed or stolen", "10,000 records leaked"]
        ] },
        { t: "flow", nodes: [
          { icon: "bolt", title: "Attack", html: "an attempt to damage a system or get access: <i>a phishing email</i>" },
          { icon: "warn", title: "Incident", html: "an event that harms security: <i>a stolen password</i>" },
          { icon: "db", title: "Breach", html: "an incident in which data is accessed or stolen: <i>10,000 records leaked</i>" }
        ] }
      ]
    },
    {
      nav: "Threat, vulnerability, risk", kicker: "An analogy", title: "Threat, vulnerability, risk: an analogy",
      blocks: [
        { t: "p", html: "Choose <b>A house</b> or <b>A university network</b>. The threat keeps trying while the vulnerability is open. Apply the control and watch the risk fall." },
        { t: "riskscene", scenes: [
          { art: "house", name: "A house", asset: "your laptop inside", threat: "a burglar", vuln: "an open window",
            risk: "high, if the window is open on the ground floor", control: "lock the window", closed: "→ the window is locked" },
          { art: "network", name: "A university network", asset: "the student database", threat: "an attacker on the Internet",
            vuln: "a server without the latest update", risk: "high, because the data is valuable", control: "install the update (patch)",
            closed: "→ the update is installed" }
        ], note: "A threat without a vulnerability is a low risk." },
        { t: "callout", tone: "tip", html: "Risk depends on <b>likelihood</b> (how probable?) and <b>impact</b> (how serious?). A threat without a vulnerability is a low risk." }
      ]
    },
    {
      nav: "The CIA triad", kicker: "The goals of security", title: "The goals of security: the CIA triad",
      blocks: [
        { t: "p", html: "Security has three goals: <b>confidentiality</b>, <b>integrity</b> and <b>availability</b>. Tap a corner of the triangle, then open <b>Which goal is harmed?</b> and decide for three situations." },
        { t: "ciatriad", modes: ["goals", "harmed"], goals: [
          { k: "c", name: "Confidentiality", means: "Only authorised people can see the data.", ex: "Your grades are visible only to you and your instructors.", controls: "passwords, encryption" },
          { k: "i", name: "Integrity", means: "Data is accurate and not changed without permission.", ex: "A student cannot change his own grade.", controls: "access control, audit logs" },
          { k: "a", name: "Availability", means: "Systems work when people need them.", ex: "Moodle works during an online exam.", controls: "backups, DDoS protection" }
        ], cases: [
          { t: "A student changes his grade in the system.", g: "i" },
          { t: "Moodle is down during an exam.", g: "a" },
          { t: "Someone reads a classmate's medical record.", g: "c" }
        ] }
      ]
    },
    {
      nav: "Security controls", kicker: "Controls", title: "Security controls and what they protect",
      blocks: [
        { t: "p", html: "Each control mainly protects one or more of the CIA goals. Tap a control: the triangle lights the goals it mainly protects." },
        { t: "ciatriad", modes: ["controls"], goals: [
          { k: "c", name: "Confidentiality", means: "Only authorised people can see the data.", ex: "", controls: "" },
          { k: "i", name: "Integrity", means: "Data is accurate and not changed without permission.", ex: "", controls: "" },
          { k: "a", name: "Availability", means: "Systems work when people need them.", ex: "", controls: "" }
        ], controls: [
          { name: "firewall", does: "filters network traffic; blocks unwanted connections", protects: ["c", "a"] },
          { name: "anti-malware", does: "detects and removes malicious software", protects: ["i"] },
          { name: "encryption", does: "makes data unreadable without a key", protects: ["c"] },
          { name: "multi-factor authentication (MFA)", does: "asks for two or more proofs of identity", protects: ["c"] },
          { name: "backup", does: "keeps copies of data to restore later", protects: ["a"] },
          { name: "patching (updates)", does: "fixes known vulnerabilities", protects: ["c", "i", "a"] },
          { name: "security awareness training", does: "teaches users to recognise attacks", protects: ["c", "i", "a"] }
        ] },
        { t: "table", head: ["Control", "What it does", "Protects mainly"], rows: [
          ["<b>firewall</b>", "filters network traffic; blocks unwanted connections", "confidentiality, availability"],
          ["<b>anti-malware</b>", "detects and removes malicious software", "integrity"],
          ["<b>encryption</b>", "makes data unreadable without a key", "confidentiality"],
          ["<b>multi-factor authentication (MFA)</b>", "asks for two or more proofs of identity", "confidentiality"],
          ["<b>backup</b>", "keeps copies of data to restore later", "availability"],
          ["<b>patching (updates)</b>", "fixes known vulnerabilities", "all three"],
          ["<b>security awareness training</b>", "teaches users to recognise attacks", "all three"]
        ] }
      ]
    },
    {
      nav: "Word families", kicker: "Vocabulary", title: "Word families",
      blocks: [
        { t: "table", head: ["Root", "Forms", "Example"], rows: [
          ["<b>secure</b>", "security · securely · insecure", "<i>Store passwords securely.</i>"],
          ["<b>authenticate</b>", "authentication", "<i>Users authenticate with a code.</i>"],
          ["<b>authorise</b>", "authorisation · authorised · unauthorised", "<i>unauthorised access</i>"],
          ["<b>encrypt</b>", "encryption · encrypted · decrypt", "<i>The file is encrypted.</i>"],
          ["<b>vulnerable</b>", "vulnerability", "<i>a vulnerability in the browser</i>"],
          ["<b>mal-</b> (bad)", "malware · malicious", "<i>malicious software</i>"],
          ["<b>cyber-</b>", "cybersecurity · cyberattack · cybercrime", "<i>a cyberattack on a bank</i>"]
        ] },
        { t: "cards", cols: 2, items: [
          { icon: "🪪", title: "authentication ≠ authorisation", tone: "blue", list: ["<b>authentication</b> = Who are you?", "<b>authorisation</b> = What are you allowed to do?"] },
          { icon: "⚖️", title: "hacker ≠ attacker", tone: "rose", html: "<b>hacker</b> can be neutral; <b>attacker</b> is always negative." }
        ] },
        { t: "sub", html: "Use the right form", hint: "Type the form of the word in brackets that completes the lecture's example." },
        { t: "type", placeholder: "One word", items: [
          { q: "Store passwords ___. (secure)", answers: ["securely"], why: "It tells us <i>how</i> we store them: <b>securely</b>." },
          { q: "Users ___ with a code. (authentication)", answers: ["authenticate"], why: "The sentence needs a verb: users <b>authenticate</b>." },
          { q: "___ access means access without permission. (authorise)", answers: ["unauthorised", "unauthorized"], why: "<b>unauthorised</b> access: not allowed." },
          { q: "The file is ___. (encrypt)", answers: ["encrypted"], why: "After <i>is</i>, use the form <b>encrypted</b>." },
          { q: "a ___ in the browser (vulnerable)", answers: ["vulnerability"], why: "After <i>a</i>, we need the noun: a <b>vulnerability</b>." },
          { q: "___ software (mal-)", answers: ["malicious"], why: "mal- (bad): <b>malicious</b> software." }
        ] }
      ]
    },
    {
      nav: "In numbers", kicker: "Cybersecurity in numbers", title: "Cybersecurity in numbers",
      blocks: [
        { t: "stats", cols: 3, items: [
          { big: "12,195", count: { to: 12195 }, html: "confirmed data breaches analysed (from 22,000+ incidents)", src: "Verizon DBIR 2025" },
          { big: "44%", count: { to: 44, suffix: "%" }, html: "of breaches involved <b>ransomware</b>", src: "Verizon DBIR 2025" },
          { big: "30%", count: { to: 30, suffix: "%" }, html: "of breaches involved a <b>third party</b>: double the previous year", src: "Verizon DBIR 2025" }
        ] },
        { t: "reveal", cta: "Show answer", items: [
          { q: "Discuss: what is a <b>third party</b>?", a: "a supplier, partner or service provider" }
        ] }
      ]
    },
    {
      nav: "Guided practice", kicker: "Pairs · 4 min", title: "Guided practice: threat, vulnerability or asset?",
      blocks: [
        { t: "p", html: "Sort each item. (For <i>which CIA goal is harmed?</i>, see the triangle in <b>The CIA triad</b>.)" },
        { t: "sort", groups: ["Threat", "Vulnerability", "Asset"], items: [
          { t: "an out-of-date browser", g: 1, why: "A weakness that can be used in an attack: a <b>vulnerability</b>." },
          { t: "a criminal group", g: 0, why: "Something that could cause harm: a <b>threat</b>." },
          { t: "the university's grade database", g: 2, why: "Something of value that must be protected: an <b>asset</b>." },
          { t: "the password 123456", g: 1, why: "A weak password is a <b>vulnerability</b>." },
          { t: "ransomware", g: 0, why: "Ransomware could cause harm: a <b>threat</b>." },
          { t: "customers' card numbers", g: 2, why: "Data of value that must be protected: an <b>asset</b>." }
        ] }
      ]
    },
    {
      nav: "Reading", kicker: "Individual · 7 min", title: "Reading: security is everyone's job",
      blocks: [
        { t: "reading", label: "Reading text (original, written for this course) · about 170 words", paras: [
          "<span class='pn'>1</span>Many people think that cybersecurity is only the job of the IT department. In fact, every user is part of an organisation's defence. Attackers know that it is often easier to trick a person than to break through a firewall.",
          "<span class='pn'>2</span>Security professionals describe their goals with three words: confidentiality, integrity and availability. Confidentiality means that only authorised people can see information. Integrity means that the information is correct and has not been changed without permission. Availability means that systems work when people need them.",
          "<span class='pn'>3</span>To protect these goals, organisations use technical controls, such as firewalls, encryption and backups. However, technical controls are not enough. If an employee uses the same weak password everywhere, or opens an infected attachment, an attacker can get past the strongest firewall.",
          "<span class='pn'>4</span>For this reason, many universities and companies now run security awareness training. Students and staff learn to recognise suspicious messages, to use multi-factor authentication and to report incidents quickly. A short report sent in the first few minutes can stop a small incident from becoming a serious breach."
        ] },
        { t: "sub", html: "A. True, False or Not Given?" },
        { t: "pick", items: [
          { n: "1", q: "Only the IT department is responsible for security.", options: ["True", "False", "Not Given"], answer: 1, why: "Paragraph 1: many people think so, but <i>in fact, every user is part of an organisation's defence</i>." },
          { n: "2", q: "Integrity means data is correct and unchanged.", options: ["True", "False", "Not Given"], answer: 0, why: "Paragraph 2: <i>the information is correct and has not been changed without permission</i>." },
          { n: "3", q: "A strong firewall can stop every attack.", options: ["True", "False", "Not Given"], answer: 1, why: "Paragraph 3: <i>an attacker can get past the strongest firewall</i>." },
          { n: "4", q: "Most universities in Jordan run security training.", options: ["True", "False", "Not Given"], answer: 2, why: "Paragraph 4 says <i>many universities and companies</i>; it says nothing about universities in Jordan." },
          { n: "5", q: "Reporting an incident quickly can reduce the damage.", options: ["True", "False", "Not Given"], answer: 0, why: "Paragraph 4: <i>a short report sent in the first few minutes can stop a small incident from becoming a serious breach</i>." }
        ] },
        { t: "sub", html: "B. Find a word meaning…" },
        { t: "type", placeholder: "One word", items: [
          { q: "deceive (paragraph 1)", answers: ["trick"], why: "<i>it is often easier to <b>trick</b> a person</i>" },
          { q: "containing malware (paragraph 3)", answers: ["infected"], why: "<i>opens an <b>infected</b> attachment</i>" }
        ] }
      ]
    },
    {
      extra: true, nav: "Speaking", kicker: "Speaking · Pairs · 6 min", title: "Speaking: explain it with an analogy",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "A chooses a term but does not say it.",
          "A explains it to a non-expert with an analogy.",
          "B guesses the term. Then swap."
        ], foot: "<b>Expected output:</b> at least three explanations each." },
        { t: "chips", items: ["firewall", "MFA", "encryption", "patch", "vulnerability", "malware", "backup", "breach"] },
        { t: "callout", tone: "tip", html: "Model: the lecture's house analogy. <i>Asset: your laptop inside. Threat: a burglar. Vulnerability: an open window. Control: lock the window.</i>" }
      ]
    },
    {
      nav: "Check", kicker: "Individual · 3 min", title: "Check your understanding",
      blocks: [
        { t: "pick", items: [
          { n: "1", q: "A weakness that can be used in an attack is a…", options: ["threat", "asset", "vulnerability", "control"], answer: 2, why: "A <b>vulnerability</b> is a weakness that can be used in an attack." },
          { n: "2", q: "<i>Only authorised people can see the data</i> describes…", options: ["availability", "confidentiality", "integrity", "a backup"], answer: 1, why: "<b>Confidentiality</b>: only authorised people can see the data." },
          { n: "3", q: "Something of value that must be protected is an…", options: ["asset", "attack", "exploit", "incident"], answer: 0, why: "An <b>asset</b> is anything of value that must be protected." },
          { n: "4", q: "Which control keeps copies of data?", options: ["firewall", "MFA", "encryption", "backup"], answer: 3, why: "A <b>backup</b> keeps copies of data to restore later." },
          { n: "5", q: "___ access = access without permission.", options: ["Authentic", "Insecurely", "Unauthorised", "Authorise"], answer: 2, why: "<b>Unauthorised</b> access is access without permission." },
          { n: "6", q: "Malware means…", options: ["a type of firewall", "malicious software", "a security update", "a backup"], answer: 1, why: "mal- (bad): <b>malware</b> = malicious software." }
        ] }
      ]
    },
    {
      extra: true, nav: "Summary", kicker: "Wrap-up", title: "Summary and exit question",
      blocks: [
        { t: "list", items: [
          "<b>Asset</b> (value) · <b>threat</b> (possible harm) · <b>vulnerability</b> (weakness) · <b>risk</b> (likelihood × impact).",
          "<b>Attack</b> → <b>incident</b> → <b>breach</b> (data accessed or stolen).",
          "Goals: <b>confidentiality</b>, <b>integrity</b>, <b>availability</b> (CIA).",
          "Controls: firewall, anti-malware, encryption, MFA, backup, patching, training.",
          "<b>authentication</b> (who?) ≠ <b>authorisation</b> (what?)"
        ] },
        { t: "cards", cols: 2, items: [
          { icon: "🚪", title: "Exit question", tone: "dark", html: "Choose one asset you own (e.g. your phone). Name one <b>threat</b>, one <b>vulnerability</b> and one <b>control</b>." },
          { icon: "🏠", title: "After class", tone: "sun", list: [
            "Turn on MFA for your university email if it is available.",
            "Optional: PEU ICT Unit 26 (p. 62); Infotech Unit 19 (p. 94).",
            "Next: Malware, phishing, authentication, encryption and attacks."
          ] }
        ] }
      ]
    }
  ],

  summaryPage: "summary/",
  summaryDeck: [
    { t: "pairs", kicker: "Key terms", title: "Match each <em>term</em> to its <em>meaning</em>",
      items: [
        ["asset", "anything of value that must be protected"],
        ["threat", "something that could cause harm"],
        ["vulnerability", "a weakness that can be used in an attack"],
        ["risk", "the likelihood of harm and its impact"],
        ["breach", "an incident in which data is accessed or stolen"]
      ],
      note: "A threat without a vulnerability is a <b>low risk</b>." },
    { t: "flip", kicker: "The CIA triad", title: "The three <em>goals</em> of security",
      lead: "Think of the meaning, then turn the card.",
      items: [
        ["Confidentiality", "Only authorised people can see the data.", "Controls: passwords, encryption"],
        ["Integrity", "Data is accurate and not changed without permission.", "Controls: access control, audit logs"],
        ["Availability", "Systems work when people need them.", "Controls: backups, DDoS protection"]
      ] },
    { t: "pairs", kicker: "Security controls", title: "What each <em>control</em> does",
      items: [
        ["firewall", "filters network traffic; blocks unwanted connections"],
        ["anti-malware", "detects and removes malicious software"],
        ["encryption", "makes data unreadable without a key"],
        ["MFA", "asks for two or more proofs of identity"],
        ["backup", "keeps copies of data to restore later"],
        ["patching", "fixes known vulnerabilities"]
      ],
      note: "<b>authentication</b> = Who are you? <b>authorisation</b> = What are you allowed to do?" },
    { t: "exit", kicker: "Exit question", title: "One asset, one threat, one vulnerability, one control",
      q: "Which answer puts each word in the right place for <b>your laptop</b>?",
      options: [
        { text: "Asset: your laptop · threat: malware · vulnerability: an unpatched app · control: patching (updates)", right: true,
          why: "The laptop has value (asset), malware could cause harm (threat), an unpatched app is a weakness (vulnerability), and patching fixes known vulnerabilities (control)." },
        { text: "Asset: malware · threat: your laptop · vulnerability: patching (updates) · control: an unpatched app", right: false,
          why: "Every word is in the wrong place: malware is a threat, and patching is a control, not a weakness." },
        { text: "Asset: your laptop · threat: an unpatched app · vulnerability: malware · control: patching (updates)", right: false,
          why: "Threat and vulnerability are swapped: malware could cause harm (threat); an unpatched app is the weakness." },
        { text: "Asset: your laptop · threat: malware · vulnerability: a firewall · control: an unpatched app", right: false,
          why: "A firewall is a control, and an unpatched app is a vulnerability, not a control." }
      ],
      answer: "Asset: your laptop · threat: malware · vulnerability: an unpatched app · control: patching (updates)." }
  ],

  quizSize: 12,
  quiz: [
    { topic: "terms", q: "In the lecture's terms, a server without the latest update is…",
      options: ["a vulnerability", "a threat", "an asset", "an incident"], answer: 0,
      why: "A vulnerability is a weakness that can be used in an attack, such as a server without the latest update." },
    { topic: "terms", q: "<i>10,000 records leaked.</i> Why is this a <b>breach</b> and not only an incident?",
      options: ["Data was accessed or stolen.", "Someone tried to get access.", "The data had a high value.", "A weakness was found in it."], answer: 0,
      why: "A breach is an incident in which data is accessed or stolen." },
    { topic: "terms", q: "Which pair shows a <b>threat</b> and an <b>asset</b> it could harm?",
      options: ["malware · student records", "a weak password · a laptop", "a firewall · the network", "a backup · the database"], answer: 0,
      why: "Malware is something that could cause harm (a threat); student records are of value and must be protected (an asset)." },
    { topic: "terms", q: "In <i>Attackers exploit a bug</i>, the word <b>exploit</b> is…",
      options: ["a verb: to use a weakness", "a noun: code that uses a weakness", "a noun: an event that harms security", "a verb: to fix a known weakness"], answer: 0,
      why: "Exploit is a verb (to use a weakness) and a noun (code that does this); here attackers do it to a bug, so it is the verb: to use a weakness." },
    { topic: "risk", q: "Risk depends on two things. Which two?",
      options: ["likelihood and impact", "threat and asset", "attack and incident", "confidentiality and integrity"], answer: 0,
      why: "Risk depends on likelihood (how probable?) and impact (how serious?)." },
    { topic: "risk", q: "In the house analogy, what makes the risk <b>low</b>?",
      options: ["The window is locked.", "The window is open on the ground floor.", "The laptop is inside the house.", "A burglar is near the house."], answer: 0,
      why: "Locking the window is the control: it removes the vulnerability, and a threat without a vulnerability is a low risk." },
    { topic: "risk", q: "In the university network analogy, why is the risk <b>high</b>?",
      options: ["The server lacks the latest update, and the data is valuable.", "The database has a backup, and the data is old.", "The server has a firewall, and the data is public.", "The attacker has no Internet access to the server."], answer: 0,
      why: "The vulnerability is a server without the latest update, and the risk is high because the data is valuable." },
    { topic: "CIA", q: "A classmate can see <b>your grades</b>. Which goal has failed?",
      options: ["confidentiality", "integrity", "availability", "authentication"], answer: 0,
      why: "Confidentiality means your grades are visible only to you and your instructors." },
    { topic: "CIA", q: "Access control and audit logs are listed as controls for…",
      options: ["integrity", "availability", "confidentiality", "all three goals"], answer: 0,
      why: "Integrity: data is accurate and not changed without permission. Controls: access control, audit logs." },
    { topic: "CIA", q: "Which controls does the lecture list for <b>availability</b>?",
      options: ["backups and DDoS protection", "passwords and encryption", "access control and audit logs", "MFA and anti-malware"], answer: 0,
      why: "Availability (systems work when people need them): backups, DDoS protection." },
    { topic: "controls", q: "Which control protects <b>all three</b> goals?",
      options: ["patching (updates)", "encryption", "backup", "MFA"], answer: 0,
      why: "Patching fixes known vulnerabilities and protects all three goals (like security awareness training)." },
    { topic: "controls", q: "Files are lost, and copies must be restored. Which control helps?",
      options: ["backup", "anti-malware", "encryption", "a firewall"], answer: 0,
      why: "A backup keeps copies of data to restore later (availability)." },
    { topic: "controls", q: "A thief takes a laptop but cannot read its files without a key. Which control is working?",
      options: ["encryption", "a firewall", "a backup", "patching"], answer: 0,
      why: "Encryption makes data unreadable without a key." },
    { topic: "words", q: "Which question does <b>authorisation</b> answer?",
      options: ["What are you allowed to do?", "Who are you?", "Is the data accurate?", "Does the system work?"], answer: 0,
      why: "authentication = Who are you? authorisation = What are you allowed to do?" },
    { topic: "words", q: "Which word is <b>always negative</b>?",
      options: ["attacker", "hacker", "security", "authentication"], answer: 0,
      why: "A hacker can be neutral; an attacker is always negative." },
    { topic: "words", q: "In the word family of <b>encrypt</b>, which form is the noun?",
      options: ["encryption", "encrypted", "decrypt", "encrypting"], answer: 0,
      why: "encrypt → encryption · encrypted · decrypt. The noun is encryption: makes data unreadable without a key." },
    { topic: "reading", q: "Verizon DBIR 2025: 30% of breaches involved a <b>third party</b>. A third party is…",
      options: ["a supplier, partner or service provider", "an attacker on the Internet", "a type of ransomware", "the IT department"], answer: 0,
      why: "A third party is a supplier, partner or service provider." },
    { topic: "reading", q: "According to the reading, how can an attacker get past the strongest firewall?",
      options: ["An employee reuses a weak password or opens an infected attachment.", "The firewall filters network traffic and blocks connections.", "Staff learn to recognise suspicious messages.", "The organisation keeps backups of its data."], answer: 0,
      why: "Paragraph 3: if an employee uses the same weak password everywhere, or opens an infected attachment, an attacker can get past the strongest firewall." },

    { topic: "controls", q: "Which goal does encryption mainly protect?",
      options: ["integrity", "availability", "confidentiality", "all three goals"], answer: 2,
      why: "Encryption makes data unreadable without a key: it mainly protects confidentiality." },
    { topic: "CIA", q: "A student changes his grade in the system. Which CIA goal is harmed?",
      options: ["confidentiality", "integrity", "availability", "all three goals"], answer: 1,
      why: "Integrity: data is accurate and not changed without permission." },
    { topic: "words", q: "“Store passwords ___.”",
      options: ["secure", "security", "insecure", "securely"], answer: 3,
      why: "We need the adverb form: store passwords securely." },
    { topic: "terms", q: "In the guided practice, ransomware is an example of which term?",
      options: ["a threat", "a vulnerability", "an asset", "a control"], answer: 0,
      why: "Ransomware is something that could cause harm: a threat." },
    { topic: "controls", q: "Which goal does anti-malware mainly protect?",
      options: ["confidentiality", "availability", "integrity", "all three goals"], answer: 2,
      why: "Anti-malware detects and removes malicious software: it mainly protects integrity." },
    { topic: "controls", q: "Which control fixes known vulnerabilities?",
      options: ["a backup", "patching (updates)", "encryption", "security awareness training"], answer: 1,
      why: "Patching (updates) fixes known vulnerabilities, and it protects all three goals." },
    { topic: "numbers", q: "The Verizon DBIR 2025 confirmed 12,195 data breaches. From how many incidents?",
      options: ["22,000+", "10,000+", "44,000+", "30,000+"], answer: 0,
      why: "12,195 confirmed data breaches were analysed, from 22,000+ incidents." },
    { topic: "numbers", q: "What share of breaches involved a <b>third party</b>, double the previous year?",
      options: ["30%", "44%", "15%", "60%"], answer: 0,
      why: "30% of breaches involved a third party: double the previous year." },
    { topic: "reading", q: "According to paragraph 1, what do attackers know is often easier?",
      options: ["tricking a person", "breaking a firewall", "stealing a backup", "changing a grade"], answer: 0,
      why: "Attackers know that it is often easier to trick a person than to break through a firewall." },
    { topic: "reading", q: "Paragraph 4: what do students and staff learn in security awareness training?",
      options: ["to report incidents quickly", "to build their own firewalls", "to repair infected computers", "to change grades in a system"], answer: 0,
      why: "They learn to recognise suspicious messages, to use multi-factor authentication and to report incidents quickly." },
    { topic: "analogy", q: "In the house analogy, what is <b>a burglar</b>?",
      options: ["the threat", "the asset", "the control", "the weakness"], answer: 0,
      why: "House: threat: a burglar; asset: your laptop inside; vulnerability: an open window; control: lock the window." },
    { topic: "analogy", q: "In the university network analogy, what is the <b>asset</b>?",
      options: ["the student database", "the latest update", "the Internet attacker", "the server patch"], answer: 0,
      why: "University network: asset: the student database; threat: an attacker on the Internet." }
  ],

  refs: [
    "Esteras, S. R., & Marco Fabre, E. (2007). <i>Professional English in Use ICT</i>. Cambridge University Press. ISBN 978-0-521-68543-6. Used: Unit 26 Internet security: A Internet crime, C Preventative tips (p. 62).",
    "Esteras, S. R. (2008). <i>Infotech: English for Computer Users</i> (4th ed.). Cambridge University Press. ISBN 978-0-521-70299-7. Used: Unit 19 Internet security (p. 94).",
    "Glendinning, E. H., & McEwan, J. (2006). <i>Oxford English for Information Technology</i> (2nd ed.). Oxford University Press. ISBN 978-0-19-457492-1. Used: Unit 18 Data Security 1; Unit 19 Data Security 2 (page numbers not verified).",
    "Supplementary: Verizon. (2025, April 23). <i>Verizon's 2025 Data Breach Investigations Report: Alarming surge in cyberattacks through third-parties</i> [Press release]."
  ],
  refsNote: "The analogies, reading text, exercises and answers are original teaching materials. They are not reproduced from the textbooks. Statistics come from Verizon's press release (checked 25 October 2026). Unit and page information comes from the publishers' published contents pages."
};
