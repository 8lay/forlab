window.EXTRA = {
  code: "6.2",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy", intro: "Choose the best answer.", draw: 5,
      items: [
        { q: "Malware that <b>secretly collects information</b> is…", options: ["spyware", "a worm", "ransomware", "a botnet"], answer: 0, why: "<b>Spyware</b> secretly collects information and records browsing or personal data.", topic: "malware" },
        { q: "Phishing with a <b>QR code</b> is called…", options: ["smishing", "vishing", "quishing", "spear phishing"], answer: 2, why: "<b>Quishing</b> is phishing with a QR code.", topic: "social" },
        { q: "Your face is an example of…", options: ["something you know", "something you have", "something you are", "a security key"], answer: 2, why: "A fingerprint and your face are <b>something you are</b> (biometrics).", topic: "authentication" },
        { q: "Readable data, before encryption and after decryption, is…", options: ["ciphertext", "plaintext", "a key", "an algorithm"], answer: 1, why: "<b>Plaintext</b> is readable data: Meet at 10.", topic: "encryption" },
        { q: "A man-in-the-middle attack…", options: ["secretly intercepts communication", "floods a server with traffic", "tries many passwords", "puts SQL into a form"], answer: 0, why: "A <b>man-in-the-middle</b> attack secretly intercepts communication, for example on a fake public Wi-Fi network.", topic: "attacks" },
        { q: "What is the typical effect of <b>ransomware</b>?", options: ["the network slows down", "files cannot be opened", "passwords are recorded", "spam is sent"], answer: 1, why: "Ransomware encrypts files and demands payment: <b>files cannot be opened</b>.", topic: "malware" },
        { q: "<i>Tricking people instead of hacking computers</i> is…", options: ["social engineering", "a brute-force attack", "encryption", "a zero-day"], answer: 0, why: "<b>Social engineering</b> is tricking people instead of hacking computers.", topic: "social" }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium", intro: "Each sentence has one mistake. Tap it, then check the fix.",
      items: [
        { text: "A worm attaches to a file and spreads when the file is opened.", wrong: "worm", fix: "virus", why: "A <b>virus</b> attaches to a file; a worm spreads by itself across a network." },
        { text: "The attacker tricked him into give his password.", wrong: "give", fix: "giving", why: "trick someone into + -ing: tricked him into <b>giving</b>." },
        { text: "Ciphertext is readable data, such as Meet at 10.", wrong: "Ciphertext", fix: "Plaintext", why: "<b>Plaintext</b> is readable data; ciphertext is unreadable." },
        { text: "MFA is two or more of the same factor together.", wrong: "of the same factor", fix: "different factors", why: "MFA = two or more <b>different factors</b> together." },
        { text: "Symmetric encryption uses two different keys.", wrong: "two different keys", fix: "one shared key", accept: ["Symmetric"], why: "Symmetric: <b>one shared key</b>. (Or change Symmetric to <b>Public-key</b>: a public key encrypts; only the private key decrypts.)" },
        { text: "A keylogger records your browsing.", wrong: "your browsing", fix: "every key you press", accept: ["keylogger"], why: "A keylogger records <b>every key you press</b>. (Or change keylogger to <b>spyware</b>, which records browsing or personal data.)" }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard", intro: "Fill in the words from this lecture.",
      words: [
        { word: "VIRUS", clue: "Malware that attaches to a file and spreads when the file is opened" },
        { word: "WORM", clue: "Malware that spreads by itself across a network" },
        { word: "TROJAN", clue: "Looks like a useful program but hides malware" },
        { word: "BOTNET", clue: "A network of infected computers controlled by an attacker" },
        { word: "KEYLOGGER", clue: "Records every key you press" },
        { word: "SMISHING", clue: "Phishing by SMS or messaging apps" },
        { word: "QUISHING", clue: "Phishing with a QR code" },
        { word: "CIPHERTEXT", clue: "Unreadable data, sent over the network" }
      ]
    },
    {
      type: "sort", name: "Malware, trick or attack?", level: "Hard", intro: "Put each term in its group.",
      groups: ["Malware", "Social engineering", "Cyberattack"],
      items: [
        { t: "virus", g: 0, why: "A <b>virus</b> is a type of malware." },
        { t: "trojan", g: 0, why: "A <b>trojan</b> is a type of malware." },
        { t: "spyware", g: 0, why: "<b>Spyware</b> is a type of malware." },
        { t: "smishing", g: 1, why: "<b>Smishing</b> (phishing by SMS) tricks people: social engineering." },
        { t: "spear phishing", g: 1, why: "<b>Spear phishing</b> is phishing aimed at one person or group: social engineering." },
        { t: "vishing", g: 1, why: "<b>Vishing</b> (phishing by voice call) tricks people: social engineering." },
        { t: "credential stuffing", g: 2, why: "<b>Credential stuffing</b> is one of the common cyberattacks." },
        { t: "SQL injection", g: 2, why: "<b>SQL injection</b> is one of the common cyberattacks." },
        { t: "man-in-the-middle", g: 2, why: "<b>Man-in-the-middle</b> is one of the common cyberattacks." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme", intro: "The hardest questions: read every option before you choose.", draw: 5,
      items: [
        { q: "In the alert, the fake email says a grade will be lowered unless students confirm their details within 12 hours. Which red flag is this?", options: ["a generic greeting", "an urgent subject and a threat", "a vague signature", "the sender's domain"], answer: 1, why: "A deadline and a threat (a lowered grade) are the red flag <b>an urgent subject and a threat</b>.", topic: "reading" },
        { q: "In the alert, what did the attackers do with the stolen accounts?", options: ["deleted the students' grades", "used them to send more phishing emails", "sold the accounts to the help desk", "changed the university's domain"], answer: 1, why: "Paragraph 2: the attackers <b>used them to send more phishing emails</b>.", topic: "reading" },
        { q: "You have already entered your password on the fake page. Which list matches the alert's advice?", options: ["change it immediately, sign out of all devices, turn on MFA, contact the help desk", "delete the email, wait 12 hours, then confirm your details on the same page again", "reply to the Registration Office, send your password again and ask for a new grade", "click the link again, check the page and then report it to the help desk later"], answer: 0, why: "Paragraph 4: <b>change it immediately, sign out of all devices and turn on multi-factor authentication</b>, then contact the help desk.", topic: "reading" },
        { q: "Which rule is part of the NIST 2025 password guidance?", options: ["Force a mix of character types.", "Force a change every few months.", "Check passwords against lists of leaked passwords.", "Do not allow password managers."], answer: 2, why: "NIST 2025: <b>check against lists of leaked passwords</b>; allow password managers; no forced mix; no regular forced changes.", topic: "authentication" },
        { q: "Guided practice: passwords leaked from one site are tried on many other sites. Which controls could help?", options: ["unique passwords, MFA", "backups", "DDoS protection", "HTTPS, VPN"], answer: 0, why: "This is credential stuffing: <b>unique passwords, MFA</b>.", topic: "attacks" },
        { q: "Guided practice: a free game secretly lets attackers control the computer. Which control could help?", options: ["backups", "install only trusted software", "DDoS protection", "HTTPS"], answer: 1, why: "This is a trojan: <b>install only trusted software</b>.", topic: "malware" },
        { q: "Thousands of computers send traffic to a website until it crashes. These computers form a…", options: ["botnet", "firewall", "keylogger", "back door"], answer: 0, why: "A <b>botnet</b> is a network of infected computers controlled by an attacker, used for DDoS attacks.", topic: "attacks" }
      ]
    }
  ]
};
