window.EXTRA = {
  code: "6.1",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy", intro: "Choose the best answer.", draw: 5,
      items: [
        { q: "<i>Something that could cause harm</i> is a…", options: ["threat", "control", "backup", "patch"], answer: 0, why: "A <b>threat</b> is something that could cause harm: an attacker, malware, a flood.", topic: "terms" },
        { q: "<i>An event that harms security</i> is…", options: ["an asset", "an incident", "a control", "a patch"], answer: 1, why: "An <b>incident</b> is an event that harms security, for example a stolen password.", topic: "terms" },
        { q: "Which control <b>filters network traffic</b> and blocks unwanted connections?", options: ["backup", "encryption", "firewall", "anti-malware"], answer: 2, why: "A <b>firewall</b> filters network traffic and blocks unwanted connections.", topic: "controls" },
        { q: "Which control <b>asks for two or more proofs of identity</b>?", options: ["MFA", "a firewall", "a backup", "patching"], answer: 0, why: "<b>Multi-factor authentication (MFA)</b> asks for two or more proofs of identity.", topic: "controls" },
        { q: "Which control <b>detects and removes</b> malicious software?", options: ["encryption", "anti-malware", "a backup", "MFA"], answer: 1, why: "<b>Anti-malware</b> detects and removes malicious software.", topic: "controls" },
        { q: "The word part <b>mal-</b> means…", options: ["new", "bad", "safe", "network"], answer: 1, why: "<b>mal-</b> (bad): malware, malicious.", topic: "words" },
        { q: "<i>An attempt to damage a system or get access</i> is…", options: ["an asset", "a risk", "an attack", "a patch"], answer: 2, why: "An <b>attack</b> is an attempt to damage a system or get access, for example a phishing email.", topic: "terms" },
        { q: "<i>Protecting systems, networks and data from attacks</i> is…", options: ["encryption", "cybersecurity", "a backup", "a breach"], answer: 1, why: "<b>Cybersecurity</b> is protecting systems, networks and data from attacks, for example with firewalls and training.", topic: "terms" }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium", intro: "Each sentence has one mistake. Tap it, then check the fix.",
      items: [
        { text: "Always store your passwords secure.", wrong: "secure", fix: "securely", why: "How do we store them? Store passwords <b>securely</b>." },
        { text: "The file is encryption, so it cannot be read without a key.", wrong: "encryption", fix: "encrypted", why: "After <i>is</i>, use the form <b>encrypted</b>: the file is encrypted." },
        { text: "Users authentication with a code from their phone.", wrong: "authentication", fix: "authenticate", why: "The sentence needs a verb: users <b>authenticate</b> with a code." },
        { text: "The update fixes a vulnerable in the browser.", wrong: "vulnerable", fix: "vulnerability", why: "After <i>a</i>, we need the noun: a <b>vulnerability</b> in the browser." },
        { text: "Integrity means that only authorised people can see the data.", wrong: "Integrity", fix: "Confidentiality", why: "<b>Confidentiality</b>: only authorised people can see the data. Integrity is about data being accurate." },
        { text: "Backups mainly protect confidentiality.", wrong: "confidentiality", fix: "availability", why: "A backup keeps copies of data to restore later: it mainly protects <b>availability</b>." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard", intro: "Fill in the words from this lecture.",
      words: [
        { word: "ASSET", clue: "Anything of value that must be protected" },
        { word: "THREAT", clue: "Something that could cause harm" },
        { word: "BREACH", clue: "An incident in which data is accessed or stolen" },
        { word: "EXPLOIT", clue: "To use a weakness (verb); code that does this (noun)" },
        { word: "INCIDENT", clue: "An event that harms security" },
        { word: "FIREWALL", clue: "Filters network traffic and blocks unwanted connections" },
        { word: "INTEGRITY", clue: "The goal: data is accurate and not changed without permission" },
        { word: "PATCH", clue: "An update that fixes a known vulnerability" }
      ]
    },
    {
      type: "sort", name: "Which goal?", level: "Hard", intro: "Put each example or control under the CIA goal it belongs to.",
      groups: ["Confidentiality", "Integrity", "Availability"],
      items: [
        { t: "Your grades are visible only to you and your instructors.", g: 0, why: "Only authorised people can see the data: <b>confidentiality</b>." },
        { t: "passwords, encryption", g: 0, why: "The lecture lists passwords and encryption as controls for <b>confidentiality</b>." },
        { t: "A student cannot change his own grade.", g: 1, why: "Data is accurate and not changed without permission: <b>integrity</b>." },
        { t: "A student changes his grade in the system.", g: 1, why: "Data was changed without permission: <b>integrity</b> is harmed." },
        { t: "Moodle works during an online exam.", g: 2, why: "Systems work when people need them: <b>availability</b>." },
        { t: "Moodle is down during an exam.", g: 2, why: "The system does not work when people need it: <b>availability</b> is harmed." },
        { t: "anti-malware (mainly)", g: 1, why: "Anti-malware detects and removes malicious software; it mainly protects <b>integrity</b>." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme", intro: "The hardest questions: read every option before you choose.", draw: 5,
      items: [
        { q: "Which control is listed as mainly protecting <b>both</b> confidentiality and availability?", options: ["encryption", "a firewall", "a backup", "MFA"], answer: 1, why: "A <b>firewall</b> filters traffic and blocks unwanted connections: it protects confidentiality and availability.", topic: "controls" },
        { q: "In the reading, what can stop a small incident from becoming a serious breach?", options: ["a stronger firewall", "a short report sent in the first few minutes", "a new IT department", "more encryption"], answer: 1, why: "Paragraph 4: <b>a short report sent in the first few minutes</b> can stop a small incident from becoming a serious breach.", topic: "reading" },
        { q: "In paragraph 3 of the reading, which <b>technical controls</b> are named?", options: ["firewalls, encryption and backups", "firewalls, MFA and training", "passwords, encryption and patches", "backups, audit logs and MFA"], answer: 0, why: "Paragraph 3: organisations use technical controls, such as <b>firewalls, encryption and backups</b>.", topic: "reading" },
        { q: "Which list is the full word family of <b>authorise</b> in the lecture?", options: ["authorisation · authorised · unauthorised", "security · securely · insecure", "encryption · encrypted · decrypt", "authentication · authorised · insecure"], answer: 0, why: "authorise → <b>authorisation · authorised · unauthorised</b> (unauthorised access).", topic: "words" },
        { q: "According to the Verizon DBIR 2025, what did <b>44%</b> of breaches involve?", options: ["a third party", "ransomware", "a weak password", "a flood"], answer: 1, why: "44% of breaches involved <b>ransomware</b>; 30% involved a third party.", topic: "numbers" },
        { q: "In the analogy, the burglar is to the house as ___ is to the university network.", options: ["the student database", "a server without the latest update", "an attacker on the Internet", "installing the update"], answer: 2, why: "Both are the <b>threat</b>: a burglar (house) and an attacker on the Internet (network).", topic: "risk" },
        { q: "In the university network analogy, which is the <b>control</b>?", options: ["the student database", "an attacker on the Internet", "a server without the latest update", "install the update (patch)"], answer: 3, why: "The control is to <b>install the update (patch)</b>: it closes the vulnerability.", topic: "risk" }
      ]
    }
  ]
};
