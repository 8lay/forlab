window.LECTURE = {
  code: "10.1", week: 10,
  short: "Sequence and process description",
  title: "Language for sequence and process description",
  intro: "Tell a process description from instructions, put stages in order with sequence markers and time clauses, describe system processes with the present simple passive and after / before + -ing, show purpose and result, and describe a computing process clearly and in order.",
  words: ["process", "sequence", "stage", "passive", "queue", "compress", "synchronise", "render"],
  outcomes: [
    "<b>Distinguish</b> a process description (how it works) from instructions (how to do it).",
    "<b>Use</b> sequence markers and time clauses: first, next, finally; when, as soon as, once, while, until.",
    "<b>Use</b> the present simple passive and after / before + -ing to describe system processes.",
    "<b>Show</b> purpose and result inside a process: to, so that, which means that, as a result.",
    "<b>Describe</b> a computing process from a diagram, clearly and in order."
  ],
  prev: { href: "../lecture-9-3/", label: "Lecture 9.3" },
  next: { href: "../lecture-10-2/", label: "Lecture 10.2" },

  scenes: [
    {
      nav: "Warm-up", kicker: "Warm-up · Pairs · 3 min", title: "Put the process in order",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "Read the six stages of sending a photo in a messaging app.",
          "Put them in the correct order.",
          "Tell your partner the process using <i>First, Next, Then, Finally</i>."
        ], foot: "<b>Expected output:</b> the six stages in order, told aloud." },
        { t: "list", items: [
          "<b>Notify:</b> The server sends a notification to your friend's phone.",
          "<b>Send:</b> You choose a photo and tap Send.",
          "<b>Download:</b> Your friend opens the chat, and the photo is downloaded.",
          "<b>Compress:</b> The photo is compressed to make the file smaller.",
          "<b>Ticks:</b> Two ticks appear next to the message.",
          "<b>Upload:</b> The photo is uploaded to the app's server."
        ] },
        { t: "order", seq: true, label: "Tap the six stages in order", items: [
          { k: "Send", icon: "phone", html: "You choose a photo and tap Send." },
          { k: "Compress", icon: "cut", html: "The photo is compressed to make the file smaller." },
          { k: "Upload", icon: "up", html: "The photo is uploaded to the app's server." },
          { k: "Notify", icon: "bell", html: "The server sends a notification to your friend's phone." },
          { k: "Download", icon: "down", html: "Your friend opens the chat, and the photo is downloaded." },
          { k: "Ticks", icon: "check", html: "Two ticks appear next to the message.", early: true }
        ], tray: [3, 0, 4, 1, 5, 2] }
      ]
    },
    {
      nav: "Process or instructions?", kicker: "Two kinds of text", title: "Process description or instructions?",
      blocks: [
        { t: "cards", cols: 2, items: [
          { icon: "⚙️", title: "Process description", tone: "blue", list: ["explains how something works", "for readers who want to understand", "third person, present simple, often passive", "linked sentences in paragraphs", "<i>First, the request is sent to a DNS server. Then the IP address is returned to the browser.</i>"] },
          { icon: "📋", title: "Instructions", tone: "sun", list: ["explain how to do something", "for readers who must act", "imperative verbs (Open, Select, Enter)", "numbered steps, one action each", "<i>1. Open the browser. 2. Enter the address. 3. Press Enter.</i>"] }
        ] },
        { t: "sort", hint: "Is it from a process description or from instructions?", groups: ["Process description", "Instructions"], items: [
          { t: "The request is sent to a DNS server.", g: 0, why: "Present simple passive: it explains <b>how something works</b>." },
          { t: "Open the browser.", g: 1, why: "An imperative verb: it tells the reader <b>how to do something</b>." },
          { t: "Enter the address.", g: 1, why: "An imperative verb: <b>Enter</b>." },
          { t: "The IP address is returned to the browser.", g: 0, why: "Third person, present simple passive: <b>is returned</b>." },
          { t: "Press Enter.", g: 1, why: "An imperative verb: <b>Press</b>." },
          { t: "The photo is compressed to make the file smaller.", g: 0, why: "It explains <b>how something works</b>: is compressed." }
        ] }
      ]
    },
    {
      nav: "Sequence", kicker: "Language", title: "Sequence markers and time clauses",
      blocks: [
        { t: "table", head: ["Function", "Language", "Example"], rows: [
          ["<b>the start</b>", "First, … · To begin with, … · Initially, …", "<i>First, the user enters a web address.</i>"],
          ["<b>the next stage</b>", "Next, … · Then … · After that, … · Subsequently, …", "<i>Next, the browser sends a request.</i>"],
          ["<b>at the same time</b>", "While … · Meanwhile, … · At the same time, …", "<i>While the page loads, a spinner is shown.</i>"],
          ["<b>immediately after</b>", "As soon as … · Once … · When …", "<i>As soon as the data arrives, it is checked.</i>"],
          ["<b>up to a point</b>", "until …", "<i>The download continues until the file is complete.</i>"],
          ["<b>the end</b>", "Finally, … · Lastly, … · In the end, …", "<i>Finally, the page is displayed.</i>"]
        ] },
        { t: "sub", html: "See the time", hint: "Tap a time word to see how the two events fit together." },
        { t: "timewords", items: [
          { word: "Next", kind: "next", a: "the user enters a web address", b: "the browser sends a request", html: "First, the user enters a web address. <b>Next</b>, the browser sends a request.", use: "the next stage" },
          { word: "While", kind: "while", a: "the page loads", b: "a spinner is shown", html: "<b>While</b> the page loads, a spinner is shown.", use: "at the same time" },
          { word: "As soon as", kind: "after", a: "the data arrives", b: "it is checked", html: "<b>As soon as</b> the data arrives, it is checked.", use: "immediately after · also: Once …, When …" },
          { word: "until", kind: "until", a: "the download continues", b: "the file is complete", html: "The download continues <b>until</b> the file is complete.", use: "up to a point" }
        ] },
        { t: "callout", tone: "warn", title: "Watch out", list: [
          "Comma after <i>First, Next, After that, Finally</i>.",
          "<i>Then</i> usually has no comma.",
          "Use the present after <i>as soon as, once, until</i>: <i>as soon as it <b>arrives</b></i> (not <i>will arrive</i>).",
          "Avoid <i>and then … and then …</i>"
        ] }
      ]
    },
    {
      nav: "Passive, purpose, result", kicker: "Language", title: "The passive, -ing clauses, purpose and result",
      blocks: [
        { t: "parse", items: [
          { tab: "passive", parts: ["The password", ["is encrypted", "is / are + past participle", 1], "before it", ["is stored.", "is / are + past participle", 1]], note: "present simple passive" },
          { tab: "passive + by", parts: ["The request", ["is handled", "is / are + past participle", 1], ["by a web server.", "by + the agent", 2]], note: "when the agent matters" },
          { tab: "after / before + -ing", parts: [["After checking the address,", "after + -ing", 3], ["the router forwards", "active: the agent is important", 2], "the packet."] },
          { tab: "once + passive", parts: [["Once the payment is approved,", "once + passive", 3], "a receipt", ["is printed.", "is / are + past participle", 1]] },
          { tab: "purpose", parts: ["Files", ["are compressed", "is / are + past participle", 1], ["to save space.", "purpose: to", 4], "They are backed up", ["so that they can be restored.", "purpose: so that", 4]], note: "to / in order to / so that" },
          { tab: "result", parts: ["A copy", ["is kept", "is / are + past participle", 1], "in the cache,", ["which means that the page loads faster next time.", "result: which means (that)", 4]], note: "which means (that) · As a result, …" }
        ] },
        { t: "callout", tone: "tip", title: "Active or passive?", list: [
          "Use the <b>passive</b> when the agent is a system, is unknown or is not important.",
          "Use the <b>active</b> when the agent is important: <i>The router forwards the packet.</i>",
          "Good descriptions mix both."
        ] }
      ]
    },
    {
      nav: "A print job", kicker: "Pairs · 4 min", title: "Guided practice: how a print job works",
      blocks: [
        { t: "p", html: "Complete each sentence with one word or phrase. Use the word in brackets in the correct form. Then read the whole process aloud." },
        { t: "type", placeholder: "One word or phrase", items: [
          { q: "______ you press Print, the document is sent to the print queue.", answers: ["When", "As soon as", "Once"], why: "<b>When / As soon as</b>" },
          { q: "The document ______ (convert) into a format that the printer understands.", answers: ["is converted"], why: "<b>is converted</b>" },
          { q: "______ the printer is busy, new jobs wait in the queue.", answers: ["While", "When"], why: "<b>While / When</b>" },
          { q: "Each job stays in the queue ______ the printer is free.", answers: ["until"], why: "<b>until</b>" },
          { q: "After ______ (receive) the data, the printer starts printing.", answers: ["receiving"], why: "<b>receiving</b>" },
          { q: "______, a message tells the user that the job is complete.", answers: ["Finally", "Lastly", "In the end"], why: "<b>Finally</b>" },
          { q: "Pages can be printed on both sides ______ save paper.", answers: ["to", "in order to"], why: "<b>to / in order to</b>" },
          { q: "The queue shows each job's status, ______ users can see which job is next.", answers: ["so", "so that"], why: "<b>so / so that</b>" }
        ] }
      ]
    },
    {
      nav: "Opening a website", kicker: "Process diagram", title: "Describing a process: opening a website",
      blocks: [
        { t: "p", html: "Follow the request from the browser to the server and back, one stage at a time." },
        { t: "packetflow", title: "Opening a website",
          nodes: [
            { k: "you", name: "You", icon: "user", x: 12, y: 74 },
            { k: "browser", name: "Browser", icon: "laptop", x: 38, y: 60 },
            { k: "dns", name: "DNS server", icon: "search", x: 60, y: 20 },
            { k: "web", name: "Server", icon: "db", x: 87, y: 62 }
          ],
          links: [["you", "browser"], ["browser", "dns"], ["browser", "web"]],
          steps: [
            { name: "Enter the URL", from: "you", to: "browser", icon: "keyboard", tag: "example.com", html: "You type example.com. The browser first checks its cache for a saved copy." },
            { name: "DNS lookup", from: "browser", to: "dns", icon: "search", tag: "example.com", back: "IP address", html: "The domain name is sent to a DNS server, which returns the IP address." },
            { name: "Connection", from: "browser", to: "web", icon: "lock", tag: "TLS", html: "The browser connects to the server. For HTTPS, an encrypted (TLS) connection is set up." },
            { name: "HTTP request", from: "browser", to: "web", icon: "mail", tag: "GET", html: "The browser sends a GET request for the page." },
            { name: "Response", from: "web", to: "browser", icon: "doc", tag: "200 OK", html: "The server sends back a status code (200 OK) and the HTML file." },
            { name: "Rendering", from: "browser", to: "browser", icon: "window", html: "The browser builds the page, then requests the images, CSS and scripts." }
          ] },
        { t: "callout", tone: "todo", title: "Tell the process", html: "<i>First, … Next, … As soon as the IP address is returned, … Once the connection is set up, … Finally, …</i>" }
      ]
    },
    {
      nav: "Reading", kicker: "Individual · 8 min", title: "Reading: how an email is delivered",
      blocks: [
        { t: "reading", label: "From Send to inbox: how an email is delivered · Reading text (original, written for this course) · about 180 words", paras: [
          "<span class='pn'>1</span> When you click Send, your email does not go directly to the other person's computer. Instead, it travels through several servers, and the whole process usually takes only a few seconds.",
          "<span class='pn'>2</span> First, your email app sends the message to your outgoing mail server, using a protocol called <b>SMTP</b> (Simple Mail Transfer Protocol). Next, the outgoing server reads the recipient's address, for example lina@example.com, and asks a DNS server which mail server handles the domain example.com. The answer is called an <b>MX</b> (mail exchanger) record.",
          "<span class='pn'>3</span> As soon as the outgoing server knows the address of the recipient's mail server, it connects to it and transfers the message. The receiving server then checks the message for spam and malware. If the message looks dangerous, it is moved to a spam folder or rejected.",
          "<span class='pn'>4</span> Finally, the email is stored in the recipient's mailbox on the server. When the recipient opens their email app, the message is downloaded or synchronised, usually with a protocol called <b>IMAP</b>, so that it appears on all their devices."
        ] },
        { t: "sub", html: "A. Order the stages" },
        { t: "order", seq: true, label: "Tap the five stages in order", items: [
          { k: "Outgoing server", icon: "up", html: "sent to the outgoing server" },
          { k: "DNS", icon: "search", html: "DNS lookup" },
          { k: "Check", icon: "shield", html: "spam check" },
          { k: "Mailbox", icon: "db", html: "stored in the mailbox" },
          { k: "Devices", icon: "phone", html: "synchronised to devices" }
        ], tray: [2, 1, 3, 0, 4] },
        { t: "sub", html: "B. Language and C. Questions" },
        { t: "reveal", cta: "Check answer", items: [
          { q: "B1. Find four sequence markers.", a: "<b>First</b>, <b>Next</b>, <b>then</b>, <b>Finally</b> (and the time clauses <i>When …</i> and <i>As soon as …</i>)." },
          { q: "B2. Find three passive verbs.", a: "For example: <b>is moved</b>, <b>is stored</b>, <b>is downloaded</b> or <b>synchronised</b>; also <b>is called</b>." },
          { q: "B3. Find one purpose clause.", a: "<b>so that it appears on all their devices</b>" },
          { q: "C1. What does an MX record tell the outgoing server?", a: "<b>Which mail server</b> handles the domain (example.com)." },
          { q: "C2. What happens to a dangerous message?", a: "It is <b>moved to a spam folder</b> or <b>rejected</b>." }
        ] }
      ]
    },
    {
      extra: true, nav: "Speaking", kicker: "Pairs · 9 min", title: "Speaking: describe a process",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "Choose one process. Prepare for 1 minute; do not write sentences.",
          "Describe it to your partner in 60–90 seconds.",
          "Your partner draws a flow diagram while listening, then checks it with you.",
          "Swap roles."
        ], foot: "<b>Expected output:</b> two process descriptions and two flow diagrams." },
        { t: "reveal", cta: "Key stages", items: [
          { q: "Logging in with 2FA", a: "password entered → password checked → code sent to phone → code entered → access given" },
          { q: "Saving a file to cloud storage", a: "file saved → change detected by sync app → file uploaded → copy stored in a data centre → other devices synchronised" },
          { q: "An online order", a: "order placed → payment checked by the bank → confirmation email sent → item packed → item delivered" },
          { q: "Updating an app", a: "update released → phone checks for updates → update downloaded → update installed → app restarted" }
        ] }
      ]
    },
    {
      nav: "Check", kicker: "Individual · 3 min", title: "Check your understanding",
      blocks: [
        { t: "pick", items: [
          { n: "1", q: "Which sentence is from a process description, not instructions?", options: ["Click Send.", "The message is sent to the server.", "Open the app.", "Enter your password."], answer: 1, why: "The other three are imperatives; <b>is sent</b> is the present simple passive." },
          { n: "2", q: "______ the upload is complete, a link is created.", options: ["Until", "Meanwhile", "As soon as", "After that"], answer: 2, why: "Immediately after: <b>As soon as</b> the upload is complete, …" },
          { n: "3", q: "The data ______ before it is sent.", options: ["is encrypted", "encrypts", "encrypting", "is encrypt"], answer: 0, why: "Present simple passive: <b>is encrypted</b>." },
          { n: "4", q: "______ the request, the server sends a response.", options: ["After receive", "After received", "After it receiving", "After receiving"], answer: 3, why: "after / before + -ing: <b>After receiving</b>." },
          { n: "5", q: "Files are backed up ______ they can be restored.", options: ["because", "so that", "until", "while"], answer: 1, why: "Purpose: <b>so that</b> they can be restored." },
          { n: "6", q: "In the reading, which server asks DNS for the MX record?", options: ["the recipient's mail server", "the IMAP server", "the outgoing mail server", "the spam filter"], answer: 2, why: "Paragraph 2: <b>the outgoing server</b> reads the recipient's address and asks a DNS server." }
        ] }
      ]
    },
    {
      extra: true, nav: "Summary", kicker: "Wrap-up", title: "Summary and exit question",
      blocks: [
        { t: "list", items: [
          "<b>Process description</b> = how it works: present simple, often passive, paragraphs. <b>Instructions</b> = how to do it: imperatives, numbered steps.",
          "<b>Sequence:</b> First, Next, Then, After that, Finally; time clauses: when, as soon as, once, while, until (+ present).",
          "<b>System actions:</b> is / are + past participle; after / before + -ing.",
          "<b>Purpose and result:</b> to, so that, which means that, As a result."
        ] },
        { t: "cards", cols: 2, items: [
          { icon: "🚪", title: "Exit question", tone: "dark", html: "Describe in <b>three sentences</b> what happens when you send a message in a chat app. Use one <b>passive verb</b> and one <b>sequence marker</b>." },
          { icon: "🏠", title: "This week", tone: "sun", html: "10.1 describe processes → 10.2 understand instructions → 10.3 write instructions." }
        ] }
      ]
    }
  ],

  summaryPage: "summary/",
  summaryDeck: [
    { t: "pairs", kicker: "Two kinds of text", title: "Process description or <em>instructions</em>?",
      items: [
        ["how something works", "process description"],
        ["how to do something", "instructions"],
        ["The message is sent to the server.", "present simple passive"],
        ["Enter your password.", "imperative"]
      ] },
    { t: "steps", kicker: "Opening a website", title: "Six stages, in <em>order</em>",
      lead: "Tell the process: First, … Next, … As soon as … Once … Finally, …",
      items: [
        "Enter the URL: the browser first checks its cache for a saved copy.",
        "DNS lookup: the domain name is sent to a DNS server, which returns the IP address.",
        "Connection: the browser connects to the server.",
        "HTTP request: the browser sends a GET request for the page.",
        "Response: the server sends back a status code and the HTML file.",
        "Rendering: the browser builds the page."
      ] },
    { t: "flip", kicker: "Time clauses", title: "<em>When</em> does it happen?",
      lead: "Say the meaning, then turn the card.",
      items: [
        ["While …", "At the same time.", "While the page loads, a spinner is shown."],
        ["As soon as …", "Immediately after.", "As soon as the data arrives, it is checked."],
        ["until …", "Up to a point.", "The download continues until the file is complete."],
        ["Finally, …", "The end.", "Finally, the page is displayed."]
      ],
      note: "Use the present after as soon as, once and until: as soon as it arrives." },
    { t: "pairs", kicker: "Purpose and result", title: "Finish each <em>sentence</em>",
      items: [
        ["Files are compressed", "to save space."],
        ["They are backed up", "so that they can be restored."],
        ["A copy is kept in the cache,", "which means that the page loads faster next time."]
      ] },
    { t: "exit", kicker: "Exit question", title: "Send a message in a <em>chat app</em>",
      q: "Which description has a passive verb and a sequence marker, and explains how it works?",
      options: [
        { text: "First, you tap Send. Then the message is sent to the server. Finally, it appears on your friend's phone.", right: true,
          why: "Sequence markers (First, Then, Finally) and a passive verb (is sent)." },
        { text: "Open the app. Choose a friend and write a message. Tap Send and wait for the two ticks.", right: false,
          why: "These are imperatives: instructions, not a process description." },
        { text: "The app sends the message to the server. The server sends it to the phone. The phone shows it.", right: false,
          why: "It explains how it works, but there is no passive verb and no sequence marker." },
        { text: "First, the message will be send to the server as soon as you will tap Send on your phone.", right: false,
          why: "The passive needs a past participle (is sent), and after as soon as use the present (as soon as you tap)." }
      ],
      answer: "First, you tap Send. Then the message is sent to the server. Finally, it appears on your friend's phone." }
  ],

  quizSize: 12,
  quiz: [
    { topic: "process or instructions", q: "What does a <b>process description</b> explain?",
      options: ["how something works", "how to do something", "who made something", "which steps you must do"], answer: 0,
      why: "Process description: explains how something works. Instructions: explain how to do something." },
    { topic: "process or instructions", q: "Which verbs are used in <b>instructions</b>?",
      options: ["imperative verbs", "passive verbs", "past simple verbs", "future verbs"], answer: 0,
      why: "Instructions: imperative verbs (Open, Select, Enter)." },
    { topic: "process or instructions", q: "How are instructions usually written?",
      options: ["in numbered steps, one action each", "in linked sentences and paragraphs", "in one long passive sentence", "in a table with two columns"], answer: 0,
      why: "Instructions: numbered steps, one action each." },
    { topic: "process or instructions", q: "Who is a process description <b>for</b>?",
      options: ["readers who want to understand", "readers who must act at once", "readers who write the code", "readers who sell the product"], answer: 0,
      why: "Process description: for readers who want to understand." },
    { topic: "sequence", q: "Which phrase shows <b>the start</b> of a process?",
      options: ["To begin with, …", "After that, …", "Meanwhile, …", "Lastly, …"], answer: 0,
      why: "The start: First, … · To begin with, … · Initially, …" },
    { topic: "sequence", q: "Which word shows <b>the next stage</b>?",
      options: ["Subsequently, …", "Initially, …", "Lastly, …", "Meanwhile, …"], answer: 0,
      why: "The next stage: Next, … · Then … · After that, … · Subsequently, …" },
    { topic: "sequence", q: "Which word means <b>at the same time</b>?",
      options: ["Meanwhile", "Finally", "Once", "Next"], answer: 0,
      why: "At the same time: While … · Meanwhile, … · At the same time, …" },
    { topic: "sequence", q: "Which marker usually has <b>no comma</b> after it?",
      options: ["Then", "Next", "Finally", "First"], answer: 0,
      why: "Then usually has no comma. Comma after First, Next, After that, Finally." },
    { topic: "sequence", q: "Choose the correct sentence.",
      options: ["As soon as the data arrives, it is checked.", "As soon as the data will arrive, it is checked.", "As soon as the data arriving, it is checked.", "As soon as the data arrives, it is check."], answer: 0,
      why: "Use the present after as soon as (it arrives, not will arrive), and is + past participle: is checked." },
    { topic: "sequence", q: "<i>The download continues ___ the file is complete.</i>",
      options: ["until", "while", "once", "then"], answer: 0,
      why: "Up to a point: until …" },
    { topic: "passive", q: "How do you form the <b>present simple passive</b>?",
      options: ["is / are + past participle", "is / are + verb + -ing", "has / have + past participle", "will + past participle"], answer: 0,
      why: "Present simple passive: is / are + past participle." },
    { topic: "passive", q: "When do you add <b>by</b> to a passive sentence?",
      options: ["when the agent matters", "when the agent is unknown", "when there is no agent", "when the verb is irregular"], answer: 0,
      why: "passive + by (when the agent matters): The request is handled by a web server." },
    { topic: "passive", q: "When is the <b>active</b> better than the passive?",
      options: ["when the agent is important", "when the agent is unknown", "when the agent is a system", "when the agent is not important"], answer: 0,
      why: "Use the active when the agent is important: The router forwards the packet." },
    { topic: "passive", q: "<i>After ___ the address, the router forwards the packet.</i>",
      options: ["checking", "check", "checked", "checks"], answer: 0,
      why: "after / before + -ing: After checking the address, the router forwards the packet." },
    { topic: "purpose and result", q: "Which words show a <b>result</b>?",
      options: ["which means that", "in order to", "so that they can", "before it is"], answer: 0,
      why: "Result: which means (that) · As a result, …" },
    { topic: "purpose and result", q: "Why are files <b>compressed</b>, in the example?",
      options: ["to save space", "to make copies", "to find errors", "to change the format"], answer: 0,
      why: "Files are compressed to save space." },
    { topic: "purpose and result", q: "<i>A copy is kept in the cache.</i> What is the <b>result</b>?",
      options: ["The page loads faster next time.", "The page is deleted next time.", "The page needs a new address.", "The page is printed next time."], answer: 0,
      why: "A copy is kept in the cache, which means that the page loads faster next time." },
    { topic: "opening a website", q: "What does the browser check <b>first</b> when you enter a URL?",
      options: ["its cache", "the DNS server", "the status code", "the HTML file"], answer: 0,
      why: "The browser first checks its cache for a saved copy." },
    { topic: "opening a website", q: "What does the <b>DNS server</b> return?",
      options: ["the IP address", "the HTML file", "a status code", "a saved copy"], answer: 0,
      why: "The domain name is sent to a DNS server, which returns the IP address." },
    { topic: "opening a website", q: "What does the server send back in the <b>response</b>?",
      options: ["a status code and the HTML file", "a domain name and a password", "a DNS server and a saved copy", "a GET request and an address"], answer: 0,
      why: "The server sends back a status code (200 OK) and the HTML file." },
    { topic: "opening a website", q: "What happens in the <b>rendering</b> stage?",
      options: ["The browser builds the page.", "The server checks for spam.", "The user types the address.", "The connection is encrypted."], answer: 0,
      why: "The browser builds the page, then requests the images, CSS and scripts." },
    { topic: "email", q: "Which protocol is used to <b>send</b> the message to the outgoing mail server?",
      options: ["SMTP", "IMAP", "HTTP", "TLS"], answer: 0,
      why: "Your email app sends the message to your outgoing mail server, using a protocol called SMTP." },
    { topic: "email", q: "What does the <b>receiving server</b> check the message for?",
      options: ["spam and malware", "grammar mistakes", "the recipient's address", "missing pictures"], answer: 0,
      why: "The receiving server then checks the message for spam and malware." },
    { topic: "email", q: "Where is the email <b>stored</b> at the end?",
      options: ["in the recipient's mailbox on the server", "in the DNS server with the MX record", "in the sender's outgoing mail server", "in the cache of the sender's browser"], answer: 0,
      why: "Finally, the email is stored in the recipient's mailbox on the server." },

    { topic: "sequence", q: "“___ the file is being scanned, do not close the window.” Which word completes the sentence?",
      options: ["Then,", "While", "Next,", "Lastly"], answer: 1,
      why: "While: at the same time." },
    { topic: "passive", q: "Which sentence describes the system's action best in a process description?",
      options: ["Save the photo in the cloud.", "You must save the photo.", "The photo is saved in the cloud.", "The photo saving in the cloud."], answer: 2,
      why: "Present simple passive: is / are + past participle." },
    { topic: "purpose and result", q: "“Passwords are encrypted ___ attackers cannot read them.” Which phrase completes the sentence?",
      options: ["so that", "by using", "in order", "finally"], answer: 0,
      why: "Purpose: so that + a clause." },
    { topic: "process or instructions", q: "A student writes: “First, click Login. Then the password is checked by the server.” What is mixed here?",
      options: ["the past tense and the future tense", "a question and a short answer to it", "a purpose clause and a result clause", "instructions and a process description"], answer: 3,
      why: "click Login is an imperative (instructions); is checked is the passive (process description)." },
    { topic: "passive", q: "“The packages ___ to the customer every morning.” Which form is correct?",
      options: ["is delivered", "are delivered", "are deliver", "delivering"], answer: 1,
      why: "A plural subject: are + past participle." },
    { topic: "sequence", q: "Which sentence has a mistake?",
      options: ["Once the code is entered, access is given.", "Finally, the app is restarted by the user.", "Once the code will be entered, access is given.", "Then the new update is installed on it."], answer: 2,
      why: "Use the present after as soon as, once, until." }
  ],

  refs: [
    "Markel, M., & Selber, S. A. (2025). <i>Technical Communication</i> (14th ed.). Macmillan Learning. ISBN 978-1-319-41425-2. Used: Ch. 7 Organizing Your Information (Chronological; Cause and Effect); Ch. 20 Writing Definitions, Descriptions, and Instructions (Writing Descriptions) (page numbers not verified).",
    "Esteras, S. R. (2008). <i>Infotech: English for Computer Users</i> (4th ed.). Cambridge University Press. ISBN 978-0-521-70299-7. Used: Unit 16 The Internet and email (p. 79).",
    "Glendinning, E. H., & McEwan, J. (2006). <i>Oxford English for Information Technology</i> (2nd ed.). Oxford University Press. ISBN 978-0-19-457492-1. Used: Unit 12 The Internet (page numbers not verified)."
  ],
  refsNote: "The reading text, the process diagram, the practice sentences and the exercises are original teaching materials written for this course. The website and email processes are simplified for teaching. Unit and chapter titles come from the publishers' published contents pages."
};
