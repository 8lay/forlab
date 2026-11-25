window.LECTURE = {
  code: "6.2", week: 6,
  short: "Malware, phishing and attacks",
  title: "Malware, phishing, authentication, encryption, and cyberattacks",
  intro: "Describe common types of malware, find the red flags in a phishing message, explain authentication factors, MFA and current password guidance, see how encryption protects data, and read an IT security alert and follow its advice.",
  words: ["malware", "phishing", "red flags", "MFA", "encryption", "ciphertext", "DDoS", "zero-day"],
  outcomes: [
    "<b>Describe</b> common types of malware: virus, worm, trojan, ransomware, spyware.",
    "<b>Identify</b> the red flags in a phishing message.",
    "<b>Explain</b> authentication factors, MFA and current password guidance.",
    "<b>Explain</b> how encryption protects data.",
    "<b>Read</b> an IT security alert and follow its advice."
  ],
  prev: { href: "../lecture-6-1/", label: "Lecture 6.1" },
  next: { href: "../lecture-6-3/", label: "Lecture 6.3" },

  scenes: [
    {
      nav: "Warm-up", kicker: "Warm-up · Pairs · 2 min", title: "Real or fake?",
      blocks: [
        { t: "p", html: "Read the three subject lines. Which ones are suspicious? Why? Decide for each one." },
        { t: "inbox", items: [
          { subject: "Your Moodle assignment was submitted successfully", verdict: "real", why: "No red flags: no urgency or threat, no request for your password and nothing to click." },
          { subject: "URGENT: verify your bank card or it will be blocked today", verdict: "suspicious", why: "An urgent subject and a threat: <i>it will be blocked today</i>." },
          { subject: "Congratulations! You have won a free laptop. Click here", verdict: "suspicious", why: "Too good to be true, and it asks you to click." }
        ] }
      ]
    },
    {
      nav: "Types of malware", kicker: "Malware lab", title: "Types of malware",
      blocks: [
        { t: "p", html: "<b>Malware</b> is malicious software. Choose a type and watch how it works and what it does. For the <b>keylogger</b>, type in the box." },
        { t: "malwarelab", items: [
          { k: "virus", name: "virus", how: "attaches to a file; spreads when the file is opened", effect: "damages or deletes files" },
          { k: "worm", name: "worm", how: "spreads by itself across a network", effect: "slows down or crashes the network" },
          { k: "trojan", name: "trojan", how: "looks like a useful program but hides malware", effect: "opens a back door for attackers" },
          { k: "ransomware", name: "ransomware", how: "encrypts files and demands payment", effect: "files cannot be opened" },
          { k: "spyware", name: "spyware", how: "secretly collects information", effect: "records browsing or personal data" },
          { k: "keylogger", name: "keylogger", how: "records every key you press", effect: "steals passwords" },
          { k: "botnet", name: "botnet", how: "a network of infected computers controlled by an attacker", effect: "used for spam and DDoS attacks" }
        ], ransomNote: "Files cannot be opened. Payment demanded.", spyItems: ["browsing", "personal data"] },
        { t: "table", head: ["Type", "How it works", "Typical effect"], rows: [
          ["<b>virus</b>", "attaches to a file; spreads when the file is opened", "damages or deletes files"],
          ["<b>worm</b>", "spreads by itself across a network", "slows down or crashes the network"],
          ["<b>trojan</b>", "looks like a useful program but hides malware", "opens a back door for attackers"],
          ["<b>ransomware</b>", "encrypts files and demands payment", "files cannot be opened"],
          ["<b>spyware</b>", "secretly collects information", "records browsing or personal data"],
          ["<b>keylogger</b>", "records every key you press", "steals passwords"],
          ["<b>botnet</b>", "a network of infected computers controlled by an attacker", "used for spam and DDoS attacks"]
        ] }
      ]
    },
    {
      nav: "A phishing email", kicker: "Red flags", title: "Anatomy of a phishing email",
      blocks: [
        { t: "p", html: "This email is a fictional example created for training. Find its <b>six red flags</b>: tap each suspicious part. Point at (or tab to) the button to see where its link really goes." },
        { t: "phishmail", label: "Fictional example created for training",
          from: "Student Accounts Team &lt;accounts@student-portal-verify.net&gt;",
          subject: "URGENT: Your account will be closed in 24 hours",
          greeting: "Dear Student,",
          body: [
            { text: "We detected unusual activity on your account. To avoid suspension, you must verify your username and password within 24 hours.", flag: "pw" },
            { text: "Click the button below to keep your account active." }
          ],
          button: "Verify my account", link: "http://student-portal-verify.net/login.php",
          sign: ["Regards,", "IT Department"],
          flags: [
            { k: "from", text: "the sender's domain is not the university's" },
            { k: "subject", text: "an urgent subject and a threat" },
            { k: "greet", text: "a generic greeting: Dear Student" },
            { k: "pw", text: "it asks for your password" },
            { k: "link", text: "the link goes to another website (and uses http)" },
            { k: "sign", text: "a vague signature: no name, no phone" }
          ] }
      ]
    },
    {
      nav: "Social engineering", kicker: "Types of phishing", title: "Social engineering: types of phishing",
      blocks: [
        { t: "table", head: ["Type", "Meaning"], rows: [
          ["<b>phishing</b>", "fake messages that trick people into giving information or clicking links"],
          ["<b>spear phishing</b>", "phishing aimed at one person or group, using personal details"],
          ["<b>smishing</b>", "phishing by SMS or messaging apps"],
          ["<b>vishing</b>", "phishing by voice call"],
          ["<b>quishing</b>", "phishing with a QR code"],
          ["<b>social engineering</b>", "tricking people instead of hacking computers"]
        ] },
        { t: "callout", tone: "tip", title: "Language", list: [
          "<i>pretend to be</i> a bank",
          "<i>impersonate</i> a manager",
          "<i>trick someone into</i> + -ing",
          "<i>too good to be true</i>"
        ] },
        { t: "sort", hint: "How does each message reach you?", groups: ["smishing", "vishing", "quishing"], items: [
          { t: "by SMS", g: 0, why: "<b>smishing</b>: phishing by SMS or messaging apps." },
          { t: "by a messaging app", g: 0, why: "<b>smishing</b>: phishing by SMS or messaging apps." },
          { t: "by a voice call", g: 1, why: "<b>vishing</b>: phishing by voice call." },
          { t: "with a QR code", g: 2, why: "<b>quishing</b>: phishing with a QR code." }
        ] }
      ]
    },
    {
      nav: "Authentication", kicker: "Proving who you are", title: "Authentication: proving who you are",
      blocks: [
        { t: "p", html: "There are three kinds of <b>factor</b>. Choose how a login proves who you are: it is <b>MFA</b> only with two or more <b>different</b> factors. Choose a password and type one to check its length." },
        { t: "authlab", factors: [
          { k: "know", name: "something you know", ex: "a password, a PIN" },
          { k: "have", name: "something you have", ex: "your phone (a code or app), a security key" },
          { k: "are", name: "something you are", ex: "a fingerprint, your face (biometrics)" }
        ], methods: [
          { label: "a password", f: "know", pw: true },
          { label: "a PIN", f: "know" },
          { label: "a code on your phone", f: "have" },
          { label: "a security key", f: "have" },
          { label: "a fingerprint", f: "are" },
          { label: "your face", f: "are" }
        ], alone: 15, withMfa: 8, rulesTitle: "Passwords: NIST 2025", rules: [
          "At least <b>15 characters</b> if a password is used alone (<b>8</b> with MFA).",
          "No forced mix of character types.",
          "No regular forced changes; change only after a compromise.",
          "Check against lists of leaked passwords; allow password managers."
        ] },
        { t: "table", head: ["Factor", "Examples"], rows: [
          ["<b>something you know</b>", "a password, a PIN"],
          ["<b>something you have</b>", "your phone (a code or app), a security key"],
          ["<b>something you are</b>", "a fingerprint, your face (biometrics)"],
          ["<b>MFA</b>", "two or more different factors together"]
        ] }
      ]
    },
    {
      nav: "Encryption", kicker: "Encryption lab", title: "How encryption works",
      blocks: [
        { t: "p", html: "Type a message and send it. Someone listening on the network sees only <b>ciphertext</b>. Try both kinds of key, and try the wrong key." },
        { t: "cryptolab", plain: "Meet at 10",
          steps: [
            { name: "Plaintext", html: "readable data: <i>Meet at 10</i>" },
            { name: "Encrypt", html: "an algorithm and a key scramble the data" },
            { name: "Ciphertext", html: "unreadable: <i>Xq7#p2!Lk9</i>; sent over the network" },
            { name: "Decrypt", html: "the receiver uses a key to reverse it" },
            { name: "Plaintext", html: "readable again: <i>Meet at 10</i>" }
          ],
          modes: [
            { name: "Symmetric", note: "<b>Symmetric:</b> one shared key." },
            { name: "Public-key", note: "<b>Public-key:</b> a public key encrypts; only the private key decrypts." }
          ],
          https: "HTTPS (the padlock) encrypts data between your browser and a website." }
      ]
    },
    {
      nav: "Cyberattacks", kicker: "Attack lab", title: "Common cyberattacks",
      blocks: [
        { t: "p", html: "Choose an attack and watch what happens." },
        { t: "attacklab", items: [
          { k: "ddos", name: "DoS / DDoS", what: "floods a server with traffic so it stops working", ex: "a website goes offline" },
          { k: "mitm", name: "man-in-the-middle", what: "secretly intercepts communication", ex: "on a fake public Wi-Fi network" },
          { k: "brute", name: "brute-force attack", what: "tries many passwords until one works", ex: "guessing a 4-digit PIN" },
          { k: "stuffing", name: "credential stuffing", what: "uses leaked passwords on other sites", ex: "why password reuse is dangerous" },
          { k: "sqli", name: "SQL injection", what: "puts malicious SQL into a form", ex: "reads a whole database" },
          { k: "zeroday", name: "zero-day", what: "uses a vulnerability with no patch yet", ex: "before the vendor knows" }
        ], labels: { server: "server", user: "user", wifi: "fake public Wi-Fi", site: "website", leak: "leaked passwords", siteN: "site",
          form: "a form", db: "a whole database", sql: "malicious SQL", vuln: "vulnerability", attack: "attack", vendor: "the vendor knows",
          patch: "patch", offline: "offline", tries: "tries" } },
        { t: "table", head: ["Attack", "What happens", "Example"], rows: [
          ["<b>DoS / DDoS</b>", "floods a server with traffic so it stops working", "a website goes offline"],
          ["<b>man-in-the-middle</b>", "secretly intercepts communication", "on a fake public Wi-Fi network"],
          ["<b>brute-force attack</b>", "tries many passwords until one works", "guessing a 4-digit PIN"],
          ["<b>credential stuffing</b>", "uses leaked passwords on other sites", "why password reuse is dangerous"],
          ["<b>SQL injection</b>", "puts malicious SQL into a form", "reads a whole database"],
          ["<b>zero-day</b>", "uses a vulnerability with no patch yet", "before the vendor knows"]
        ] }
      ]
    },
    {
      nav: "Reading", kicker: "Individual · 7 min", title: "Reading: an IT security alert",
      blocks: [
        { t: "reading", label: "IT security alert (original; fictional details) · about 170 words", paras: [
          "<b>IT Security Alert: fake \"grade appeal\" emails</b>",
          "<span class='pn'>1</span>Since Monday, several students have received emails that appear to come from the Registration Office. The subject line is \"Grade appeal: action required\", and the message says that the student's grade in one course will be lowered unless they confirm their details within 12 hours.",
          "<span class='pn'>2</span>The email contains a link to a page that looks exactly like the student portal. However, the address of the page is grade-appeals-portal.com, not the university's domain. Students who entered their username and password on this page have had their accounts accessed by attackers, who then used them to send more phishing emails.",
          "<span class='pn'>3</span>The Registration Office never asks for passwords by email. If you receive this message, do not click the link. Report it to the IT help desk, and then delete it.",
          "<span class='pn'>4</span>If you have already entered your password, change it immediately, sign out of all devices and turn on multi-factor authentication. Then contact the help desk, so that we can check your account for unusual activity."
        ] },
        { t: "sub", html: "A. Answer the questions" },
        { t: "reveal", cta: "Check answer", items: [
          { q: "1. Who does the email pretend to come from?", a: "the Registration Office (paragraph 1)" },
          { q: "2. What threat does the email make?", a: "The student's grade in one course will be lowered unless they confirm their details within 12 hours." },
          { q: "3. How can you tell the page is fake?", a: "Its address is grade-appeals-portal.com, not the university's domain." },
          { q: "4. What did the attackers do with the stolen accounts?", a: "They used them to send more phishing emails." },
          { q: "5. Give three actions if you have already entered your password.", a: "Change it immediately, sign out of all devices and turn on multi-factor authentication (then contact the help desk)." }
        ] },
        { t: "sub", html: "B. Language" },
        { t: "type", single: true, placeholder: "One word", items: [
          { q: "Find a verb meaning <i>seem to</i> (paragraph 1).", answers: ["appear"], why: "<i>emails that <b>appear</b> to come from the Registration Office</i>" }
        ] }
      ]
    },
    {
      nav: "Name the threat", kicker: "Pairs · 4 min", title: "Guided practice: name the threat",
      blocks: [
        { t: "p", html: "Read each situation and name the malware or attack. The answer also gives one control that could help." },
        { t: "pick", items: [
          { n: "1", q: "All the files on a PC are locked, and a message demands payment.", options: ["ransomware", "worm", "spyware", "keylogger"], answer: 0, why: "<b>ransomware</b> · control: backups" },
          { n: "2", q: "A free game secretly lets attackers control the computer.", options: ["virus", "trojan", "spyware", "worm"], answer: 1, why: "<b>trojan</b> · control: install only trusted software" },
          { n: "3", q: "SMS: <i>Your parcel is waiting. Pay JD 1 here.</i>", options: ["vishing", "quishing", "smishing", "spear phishing"], answer: 2, why: "<b>smishing</b> · control: don't click; check the real website" },
          { n: "4", q: "Thousands of computers send traffic to a website until it crashes.", options: ["brute-force attack", "SQL injection", "man-in-the-middle", "DDoS (botnet)"], answer: 3, why: "<b>DDoS (botnet)</b> · control: DDoS protection" },
          { n: "5", q: "Malware spreads across the lab network without anyone opening a file.", options: ["worm", "virus", "trojan", "spyware"], answer: 0, why: "<b>worm</b> · controls: patches, firewall" },
          { n: "6", q: "An attacker on café Wi-Fi reads data sent between users and websites.", options: ["credential stuffing", "man-in-the-middle", "DDoS", "zero-day"], answer: 1, why: "<b>man-in-the-middle</b> · controls: HTTPS, VPN" },
          { n: "7", q: "Passwords leaked from one site are tried on many other sites.", options: ["brute-force attack", "keylogger", "credential stuffing", "phishing"], answer: 2, why: "<b>credential stuffing</b> · controls: unique passwords, MFA" },
          { n: "8", q: "A program records every key you press.", options: ["botnet", "ransomware", "worm", "keylogger"], answer: 3, why: "<b>keylogger</b> · controls: anti-malware, MFA" }
        ] }
      ]
    },
    {
      extra: true, nav: "Speaking", kicker: "Speaking · Pairs · 5 min", title: "Speaking: spot the red flags",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "Read each message (all fictional).",
          "Explain to your partner why it is suspicious.",
          "Say what you would do."
        ], foot: "<b>Expected output:</b> red flags and an action for each message." },
        { t: "toasts", items: [
          { icon: "💬", text: "<b>SMS:</b> Your bank account is locked. Call this number now to unlock it." },
          { icon: "📱", text: "<b>WhatsApp:</b> Hi, it's your cousin. I lost my phone. Please send me JD 50 urgently." },
          { icon: "✉️", text: "<b>Email from IT Support:</b> Your mailbox is full. Log in here within 2 hours to keep your messages." },
          { icon: "💼", text: "<b>Job ad:</b> Earn JD 500 a week from home. Send a copy of your ID to start." }
        ] }
      ]
    },
    {
      nav: "Check", kicker: "Individual · 3 min", title: "Check your understanding",
      blocks: [
        { t: "pick", items: [
          { n: "1", q: "Malware that encrypts files and demands payment is…", options: ["a worm", "spyware", "ransomware", "a keylogger"], answer: 2, why: "<b>Ransomware</b> encrypts files and demands payment." },
          { n: "2", q: "Phishing by SMS is called…", options: ["smishing", "vishing", "spear phishing", "quishing"], answer: 0, why: "<b>Smishing</b> is phishing by SMS or messaging apps." },
          { n: "3", q: "A fingerprint is something you…", options: ["know", "have", "send", "are"], answer: 3, why: "A fingerprint is <b>something you are</b> (biometrics)." },
          { n: "4", q: "Ciphertext is…", options: ["readable data", "data that has been encrypted", "a password", "a key"], answer: 1, why: "<b>Ciphertext</b> is unreadable data: data that has been encrypted." },
          { n: "5", q: "An attack that floods a server with traffic is…", options: ["SQL injection", "a keylogger", "a DDoS attack", "a trojan"], answer: 2, why: "A <b>DDoS attack</b> floods a server with traffic so it stops working." },
          { n: "6", q: "NIST (2025): a password used alone should be at least…", options: ["8 characters", "15 characters", "6 characters", "30 characters"], answer: 1, why: "At least <b>15 characters</b> if a password is used alone (8 with MFA)." }
        ] }
      ]
    },
    {
      extra: true, nav: "Summary", kicker: "Wrap-up", title: "Summary and exit question",
      blocks: [
        { t: "list", items: [
          "<b>Malware:</b> virus, worm, trojan, ransomware, spyware, keylogger, botnet.",
          "<b>Phishing red flags:</b> sender, urgency, generic greeting, password request, strange link.",
          "<b>Authentication:</b> know / have / are; MFA = two different factors; long passwords.",
          "<b>Encryption:</b> plaintext → ciphertext with a key; HTTPS.",
          "<b>Attacks:</b> DDoS, man-in-the-middle, brute force, credential stuffing, SQL injection, zero-day."
        ] },
        { t: "cards", cols: 2, items: [
          { icon: "🚪", title: "Exit question", tone: "dark", html: "Describe one suspicious message you have received. Give <b>two red flags</b>." },
          { icon: "🏠", title: "After class", tone: "sun", list: [
            "Check: is MFA on for your email and social media?",
            "Optional: PEU ICT Unit 26 (p. 62); Infotech Unit 19 (p. 94).",
            "Next: Describing security incidents and recommending solutions."
          ] }
        ] }
      ]
    }
  ],

  summaryPage: "summary/",
  summaryDeck: [
    { t: "pairs", kicker: "Types of malware", title: "Match each <em>malware</em> to how it works",
      items: [
        ["virus", "attaches to a file; spreads when the file is opened"],
        ["worm", "spreads by itself across a network"],
        ["trojan", "looks like a useful program but hides malware"],
        ["ransomware", "encrypts files and demands payment"],
        ["keylogger", "records every key you press"],
        ["botnet", "a network of infected computers controlled by an attacker"]
      ] },
    { t: "flip", kicker: "Authentication", title: "Three kinds of <em>factor</em>",
      lead: "Think of two examples, then turn the card.",
      items: [
        ["something you know", "a password, a PIN", "NIST 2025: at least 15 characters if a password is used alone"],
        ["something you have", "your phone (a code or app), a security key", "MFA = two or more different factors together"],
        ["something you are", "a fingerprint, your face", "biometrics"]
      ] },
    { t: "steps", kicker: "How encryption works", title: "From <em>plaintext</em> to ciphertext and back",
      items: [
        "Plaintext: readable data (Meet at 10)",
        "Encrypt: an algorithm and a key scramble the data",
        "Ciphertext: unreadable (Xq7#p2!Lk9); sent over the network",
        "Decrypt: the receiver uses a key to reverse it",
        "Plaintext: readable again (Meet at 10)"
      ],
      note: "<b>Symmetric:</b> one shared key. <b>Public-key:</b> a public key encrypts; only the private key decrypts." },
    { t: "exit", kicker: "Exit question", title: "Two <em>red flags</em>",
      q: "<i>SMS: Your bank account is locked. Call this number now to unlock it.</i> Which answer gives two real red flags?",
      options: [
        { text: "It is urgent (<i>now</i>), and it says your account is locked.", right: true,
          why: "Urgency and a threat are red flags, like the phishing email's urgent subject and threat." },
        { text: "It is short, and it is about a bank account.", right: false,
          why: "Being short or about a bank is not a red flag from the lecture." },
        { text: "It comes by SMS, and it uses HTTPS.", right: false,
          why: "HTTPS is not a red flag, and the message has no link at all." },
        { text: "It has a full name and a phone number in the signature.", right: false,
          why: "The red flag is a vague signature (no name, no phone); this message has no signature." }
      ],
      answer: "Urgency (now) and a threat (your account is locked)." }
  ],

  quizSize: 12,
  quiz: [
    { topic: "malware", q: "Which malware spreads <b>by itself</b> across a network, without anyone opening a file?",
      options: ["a worm", "a virus", "a trojan", "spyware"], answer: 0,
      why: "A worm spreads by itself across a network; a virus spreads when a file is opened." },
    { topic: "malware", q: "A program looks useful but hides malware and opens a back door for attackers. It is…",
      options: ["a trojan", "a botnet", "a keylogger", "a worm"], answer: 0,
      why: "A trojan looks like a useful program but hides malware; it opens a back door for attackers." },
    { topic: "malware", q: "What is a <b>botnet</b> used for?",
      options: ["spam and DDoS attacks", "encrypting files for payment", "recording every key you press", "attaching to files and deleting them"], answer: 0,
      why: "A botnet is a network of infected computers controlled by an attacker, used for spam and DDoS attacks." },
    { topic: "phishing", q: "In the phishing email, why is <i>accounts@student-portal-verify.net</i> a red flag?",
      options: ["The sender's domain is not the university's.", "The sender uses a generic greeting.", "The address asks for your password.", "The address has no phone number."], answer: 0,
      why: "Red flag 1: the sender's domain is not the university's." },
    { topic: "phishing", q: "The button links to <i>http://student-portal-verify.net/login.php</i>. What are the two problems?",
      options: ["It goes to another website, and it uses http.", "It goes to the university's site, but slowly.", "It uses https, and it asks for a PIN.", "It is urgent, and it has a vague signature."], answer: 0,
      why: "Red flag 5: the link goes to another website (and uses http)." },
    { topic: "phishing", q: "<i>Dear Student,</i> is a red flag because it is…",
      options: ["a generic greeting", "a vague signature", "an urgent subject", "a password request"], answer: 0,
      why: "Red flag 3: a generic greeting (Dear Student)." },
    { topic: "social", q: "A message uses your name and your manager's details to target only you. This is…",
      options: ["spear phishing", "smishing", "vishing", "quishing"], answer: 0,
      why: "Spear phishing is phishing aimed at one person or group, using personal details." },
    { topic: "social", q: "A caller pretends to be your bank and asks for your PIN. This is…",
      options: ["vishing", "smishing", "quishing", "spear phishing"], answer: 0,
      why: "Vishing is phishing by voice call." },
    { topic: "social", q: "Complete: <i>The message tricked him into ___ the link.</i>",
      options: ["clicking", "to click", "click", "clicked"], answer: 0,
      why: "The pattern is trick someone into + -ing: tricked him into clicking." },
    { topic: "authentication", q: "A login asks for a password and then a PIN. Is this MFA?",
      options: ["No: both are something you know.", "Yes: there are two steps.", "Yes: a PIN is something you have.", "No: MFA needs three factors."], answer: 0,
      why: "MFA needs two or more different factors; a password and a PIN are both something you know." },
    { topic: "authentication", q: "Which login is <b>MFA</b>?",
      options: ["a password + a code from your phone", "a password + a PIN", "a fingerprint + your face", "a PIN + a second PIN"], answer: 0,
      why: "A password (something you know) and a phone code (something you have) are two different factors." },
    { topic: "authentication", q: "NIST 2025: with MFA, a password should be at least…",
      options: ["8 characters", "15 characters", "4 characters", "20 characters"], answer: 0,
      why: "At least 15 characters if a password is used alone, and 8 with MFA." },
    { topic: "encryption", q: "In the encryption steps, what scrambles the data?",
      options: ["an algorithm and a key", "the receiver's browser", "the plaintext itself", "the network"], answer: 0,
      why: "Step 2, Encrypt: an algorithm and a key scramble the data." },
    { topic: "encryption", q: "In <b>public-key</b> encryption, which key decrypts?",
      options: ["only the private key", "the public key", "one shared key", "any key the receiver has"], answer: 0,
      why: "Public-key: a public key encrypts; only the private key decrypts." },
    { topic: "encryption", q: "What does HTTPS (the padlock) encrypt?",
      options: ["data between your browser and a website", "the files on your hard disk", "your password list", "the website's database"], answer: 0,
      why: "HTTPS encrypts data between your browser and a website." },
    { topic: "attacks", q: "Guessing a 4-digit PIN by trying many until one works is…",
      options: ["a brute-force attack", "credential stuffing", "SQL injection", "a zero-day"], answer: 0,
      why: "A brute-force attack tries many passwords until one works, for example guessing a 4-digit PIN." },
    { topic: "attacks", q: "A <b>zero-day</b> attack uses…",
      options: ["a vulnerability with no patch yet", "a leaked password list", "a fake public Wi-Fi network", "malicious SQL in a form"], answer: 0,
      why: "A zero-day uses a vulnerability with no patch yet, before the vendor knows." },
    { topic: "reading", q: "In the alert, how can you tell the grade-appeal page is fake?",
      options: ["Its address is grade-appeals-portal.com, not the university's domain.", "It looks exactly like the student portal.", "It came from the Registration Office.", "Its subject line says action is required."], answer: 0,
      why: "Paragraph 2: the address of the page is grade-appeals-portal.com, not the university's domain." },

    { topic: "phishing", q: "The phishing email ends “Regards, IT Department”. Which red flag is this?",
      options: ["a generic greeting", "a vague signature", "an urgent subject", "a strange link"], answer: 1,
      why: "Red flag 6: a vague signature, with no name and no phone." },
    { topic: "malware", q: "Malware spreads across the lab network without anyone opening a file. Which controls help?",
      options: ["patches, firewall", "unique passwords, MFA", "HTTPS, VPN", "DDoS protection"], answer: 0,
      why: "This is a worm: patches and a firewall help." },
    { topic: "encryption", q: "What does symmetric encryption use?",
      options: ["a public key and a private key", "a different key for each message", "one shared key", "a key only for decrypting"], answer: 2,
      why: "Symmetric: one shared key. Public-key: a public key encrypts; only the private key decrypts." },
    { topic: "attacks", q: "An attacker on café Wi-Fi reads data sent between users and websites. Which controls help?",
      options: ["unique passwords, MFA", "backups", "DDoS protection", "HTTPS, VPN"], answer: 3,
      why: "This is man-in-the-middle: HTTPS and a VPN help." },
    { topic: "authentication", q: "A password is used alone. Under NIST 2025, is Amman2026! (10 characters) long enough?",
      options: ["Yes: it mixes letters, digits and a symbol.", "No: alone it needs at least 15 characters.", "Yes: the minimum for any password is 8.", "No: it must also be changed every month."], answer: 1,
      why: "At least 15 characters if a password is used alone (8 with MFA); no forced mix of types and no regular forced changes." },
    { topic: "social", q: "How is spear phishing different from ordinary phishing?",
      options: ["It is aimed at one person or group.", "It arrives by SMS or messaging apps.", "It uses a voice call to trick people.", "It sends the victim a QR code."], answer: 0,
      why: "Spear phishing is aimed at one person or group, using personal details. SMS = smishing; voice = vishing; QR = quishing." },
    { topic: "reading", q: "In the alert, what does the Registration Office <b>never</b> do?",
      options: ["ask for passwords by email", "send emails to students", "change students' grades", "send any email about grades"], answer: 0,
      why: "Paragraph 3: the Registration Office never asks for passwords by email." },
    { topic: "reading", q: "How long does the fake email give students to confirm their details?",
      options: ["12 hours", "24 hours", "2 hours", "48 hours"], answer: 0,
      why: "Paragraph 1: the grade will be lowered unless they confirm their details within 12 hours." },
    { topic: "reading", q: "You receive the fake email but have not clicked. What should you do?",
      options: ["report it, then delete it", "reply and ask for details", "click to check the page", "forward it to classmates"], answer: 0,
      why: "Paragraph 3: do not click the link. Report it to the IT help desk, and then delete it." },
    { topic: "language", q: "In the alert, emails that <i>appear to come from</i> the Registration Office…",
      options: ["seem to come from it", "really come from it", "never come from it", "usually come from it"], answer: 0,
      why: "appear (to) means seem (to): the emails only seem to come from the Registration Office." },
    { topic: "malware", q: "A keylogger records every key you press. Its typical effect is that it…",
      options: ["steals passwords", "deletes your files", "slows the network", "sends spam emails"], answer: 0,
      why: "Keylogger: records every key you press; typical effect: steals passwords." },
    { topic: "encryption", q: "Ciphertext is sent over the network. What does someone listening on the network see?",
      options: ["only unreadable ciphertext", "the plaintext message", "the receiver's own key", "the sender's private key"], answer: 0,
      why: "Ciphertext is unreadable; the receiver uses a key to reverse it." }
  ],

  refs: [
    "Esteras, S. R., & Marco Fabre, E. (2007). <i>Professional English in Use ICT</i>. Cambridge University Press. ISBN 978-0-521-68543-6. Used: Unit 26 Internet security: A Internet crime, B Malware: viruses, worms, trojans and spyware, C Preventative tips (p. 62); Unit 28 Online banking, C Online security (p. 66).",
    "Esteras, S. R. (2008). <i>Infotech: English for Computer Users</i> (4th ed.). Cambridge University Press. ISBN 978-0-521-70299-7. Used: Unit 19 Internet security (p. 94).",
    "Glendinning, E. H., & McEwan, J. (2006). <i>Oxford English for Information Technology</i> (2nd ed.). Oxford University Press. ISBN 978-0-19-457492-1. Used: Unit 18 Data Security 1; Unit 19 Data Security 2 (page numbers not verified).",
    "Supplementary: National Institute of Standards and Technology. (2025). <i>Digital identity guidelines: Authentication and authenticator management</i> (NIST SP 800-63B-4), Section 3.1.1 Passwords."
  ],
  refsNote: "The phishing email, messages, security alert, exercises and answers are original teaching materials; all senders, domains and details are fictional. Password guidance follows NIST SP 800-63B-4 (checked 25 October 2026). Unit and page information comes from the publishers' published contents pages."
};
