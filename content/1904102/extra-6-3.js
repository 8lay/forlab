window.EXTRA = {
  code: "6.3",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy", intro: "Choose the best answer.", draw: 5,
      items: [
        { q: "What is the <b>first</b> step in responding to an incident?", options: ["Report", "Notice", "Fix", "Learn"], answer: 1, why: "<b>Notice:</b> something unusual is detected: a warning, a strange message, slow systems.", topic: "response" },
        { q: "<i>Passwords are reset; malware is removed; patches are installed.</i> Which step is this?", options: ["Fix", "Contain", "Notice", "Report"], answer: 0, why: "<b>Fix:</b> passwords are reset; malware is removed; patches are installed.", topic: "response" },
        { q: "<i>Users should lock their screens.</i> What is <b>should</b> used for?", options: ["a requirement", "advice", "a purpose", "a time"], answer: 1, why: "Advice: <b>should / should not</b>.", topic: "recommending" },
        { q: "Which report section says <b>how to prevent it in future</b>?", options: ["Timeline", "Impact", "Recommendations", "Summary"], answer: 2, why: "<b>Recommendations:</b> how to prevent it in future: should, must, we recommend…", topic: "report" },
        { q: "What prevents problems after a <b>lost phone</b>?", options: ["screen lock; encryption", "scan all removable media", "DDoS protection service", "offline backups"], answer: 0, why: "Lost phone: prevention: <b>screen lock; encryption</b>.", topic: "solutions" },
        { q: "What prevents a <b>password entered on a phishing page</b> from happening again?", options: ["MFA; awareness training", "a DDoS protection service", "scanning removable media", "contacting the ISP"], answer: 0, why: "Password entered on a phishing page: prevention: <b>MFA; awareness training</b>.", topic: "solutions" },
        { q: "Which tense do we use for the <b>main events</b>?", options: ["present perfect", "past simple", "past continuous", "present simple"], answer: 1, why: "Main events: <b>past simple</b> (An employee opened an infected attachment).", topic: "describing" }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium", intro: "Each sentence has one mistake. Tap it, then check the fix.",
      items: [
        { text: "We recommend to test the backups every month.", wrong: "to test", fix: "testing", why: "recommend + -ing: we recommend <b>testing</b> the backups." },
        { text: "We advise to use a password manager.", wrong: "advise to use", fix: "advise students to use", why: "advise + person + to: we <b>advise students to use</b> a password manager." },
        { text: "Users must to lock their screens.", wrong: "must to lock", fix: "must lock", why: "No <i>to</i> after must: users <b>must lock</b> their screens." },
        { text: "Email filters should updated automatically.", wrong: "should updated", fix: "should be updated", why: "The passive needs <i>be</i>: email filters <b>should be updated</b>." },
        { text: "While she was read the document, the malware was installed.", wrong: "was read", fix: "was reading", why: "Background: past continuous: while she <b>was reading</b>." },
        { text: "Since the attack, all passwords have reset.", wrong: "have reset", fix: "have been reset", why: "Result now, passive: all passwords <b>have been reset</b>." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard", intro: "Fill in the words from this lecture.",
      words: [
        { word: "NOTICE", clue: "Response step 1: something unusual is detected" },
        { word: "CONTAIN", clue: "Response step 2: the device is disconnected; the account is locked" },
        { word: "RECOVER", clue: "Response step 5: data is restored from backups" },
        { word: "TIMELINE", clue: "Report section: events in order, with times" },
        { word: "IMPACT", clue: "Report section: who and what were affected" },
        { word: "CAUSE", clue: "Report section: why it happened" },
        { word: "PASSIVE", clue: "Use it when the action matters more than the person: the device is disconnected" }
      ]
    },
    {
      type: "sort", name: "Which section?", level: "Hard", intro: "Put each sentence in the report section it belongs to.",
      groups: ["Timeline", "Actions taken", "Recommendations"],
      items: [
        { t: "At 08:50, an employee opened an email attachment.", g: 0, why: "An event in order, with a time: <b>timeline</b>." },
        { t: "At 09:45, the IT team disconnected the office from the network.", g: 0, why: "An event in order, with a time: <b>timeline</b>." },
        { t: "While I was checking my email, a warning appeared.", g: 0, why: "The guided practice answer: <b>timeline</b>." },
        { t: "The computers have been cleaned.", g: 1, why: "What has been done (present perfect / passive): <b>actions taken</b>." },
        { t: "Since the attack, all passwords have been reset.", g: 1, why: "What has been done: <b>actions taken</b>." },
        { t: "All the files have been restored from the backup.", g: 1, why: "What has been done: <b>actions taken</b>." },
        { t: "Email filters should be updated automatically.", g: 2, why: "How to prevent it in future (should): <b>recommendations</b>." },
        { t: "We advise all users to turn on MFA.", g: 2, why: "advise + person + to: <b>recommendations</b>." },
        { t: "We also recommend testing the backups every month.", g: 2, why: "We recommend + -ing: <b>recommendations</b>." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme", intro: "The hardest questions: read every option before you choose.", draw: 5,
      items: [
        { q: "<i>While she was reading the document, the malware was installed.</i> Which two forms does this sentence use?", options: ["past continuous and passive", "past simple and present perfect", "present perfect and passive", "present perfect and past continuous"], answer: 0, why: "<b>was reading</b> is past continuous (background); <b>was installed</b> is passive.", topic: "describing" },
        { q: "In the report, why was the attachment not blocked?", options: ["The email filter had not been updated.", "The employee had paid the ransom.", "The backup was made the night before.", "The office was disconnected."], answer: 0, why: "Cause: the attachment was not blocked because <b>the email filter had not been updated</b>.", topic: "reading" },
        { q: "<i>The cause is identified; changes are recommended.</i> Which response step is this?", options: ["Report", "Recover", "Learn", "Fix"], answer: 2, why: "<b>Learn:</b> the cause is identified; changes are recommended.", topic: "response" },
        { q: "Ransomware on a lab PC: which <b>prevention</b> does the lecture give?", options: ["offline backups; updates", "lock or wipe it remotely", "contact the hosting provider", "change it everywhere it was used"], answer: 0, why: "Ransomware on a lab PC: action: disconnect it; report. Prevention: <b>offline backups; updates</b>.", topic: "solutions" },
        { q: "<i>Be factual: times, numbers, no blame.</i> Which sentence follows this advice?", options: ["At 09:45, the office was disconnected from the network.", "A careless employee ruined everything.", "Some time in the morning, something bad happened.", "Nobody knows what happened or when."], answer: 0, why: "It gives a <b>time</b> and the facts, and it blames nobody.", topic: "describing" },
        { q: "Complete: <i>The attack ___ two hours of downtime.</i>", options: ["resulted in", "resulted", "was resulted in", "resulting"], answer: 0, why: "Impact language (affect, cause, lose, <b>result in</b>): the attack resulted in two hours of downtime.", topic: "describing" },
        { q: "Which recommendation in the report uses <b>we recommend + -ing</b>?", options: ["We also recommend testing the backups every month.", "Email filters should be updated automatically.", "All staff must complete phishing awareness training.", "The computers have been cleaned."], answer: 0, why: "Recommendations: <b>We also recommend testing the backups every month.</b>", topic: "reading" }
      ]
    }
  ]
};
