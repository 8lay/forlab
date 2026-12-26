window.EXTRA = {
  code: "10.1",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy", intro: "Choose the best answer.", draw: 5,
      items: [
        { q: "Which word shows <b>the end</b> of a process?", options: ["Initially", "Lastly", "Next", "While"], answer: 1, why: "The end: Finally, … · <b>Lastly</b>, … · In the end, …", topic: "sequence" },
        { q: "Which sentence is an <b>instruction</b>?", options: ["Select Wi-Fi.", "The page is displayed.", "The file is uploaded.", "The router forwards the packet."], answer: 0, why: "An imperative verb: <b>Select</b>.", topic: "process or instructions" },
        { q: "<i>The domain name ___ to a DNS server.</i>", options: ["sends", "sending", "is sent", "is send"], answer: 2, why: "Present simple passive: <b>is sent</b>.", topic: "passive" },
        { q: "What is shown <b>while</b> the page loads?", options: ["a receipt", "an MX record", "a tick", "a spinner"], answer: 3, why: "<i>While the page loads, <b>a spinner</b> is shown.</i>", topic: "sequence" },
        { q: "Which protocol usually <b>synchronises</b> the message to the recipient's devices?", options: ["IMAP", "SMTP", "DNS", "TLS"], answer: 0, why: "<i>… usually with a protocol called <b>IMAP</b>, so that it appears on all their devices.</i>", topic: "email" },
        { q: "What is stage 2 of opening a website?", options: ["Rendering", "DNS lookup", "Response", "Connection"], answer: 1, why: "Enter the URL → <b>DNS lookup</b> → Connection …", topic: "opening a website" },
        { q: "<i>The photo is compressed ___ make the file smaller.</i>", options: ["until", "so that", "to", "while"], answer: 2, why: "Purpose: <b>to</b> + verb.", topic: "purpose and result" }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium", intro: "Each sentence has one mistake. Tap it, then check the fix.",
      items: [
        { text: "The password is encrypt before it is stored.", wrong: "encrypt", fix: "encrypted", why: "Passive: is + past participle: <b>is encrypted</b>." },
        { text: "Once the connection will be set up, the browser sends a request.", wrong: "will be", fix: "is", why: "Use the present after once: <b>Once the connection is set up</b>." },
        { text: "After check the address, the router forwards the packet.", wrong: "check", fix: "checking", why: "after + -ing: <b>After checking</b>." },
        { text: "Files are compressed for save space.", wrong: "for", fix: "to", why: "Purpose: <b>to</b> save space." },
        { text: "The request is handled from a web server.", wrong: "from", fix: "by", why: "The agent comes after <b>by</b>." },
        { text: "The page is display on the screen.", wrong: "display", fix: "displayed", why: "Passive: is + past participle: <b>is displayed</b>." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard", intro: "Fill in the words from this lecture.",
      words: [
        { word: "UNTIL", clue: "A time word: up to a point" },
        { word: "MEANWHILE", clue: "At the same time" },
        { word: "PASSIVE", clue: "is / are + past participle" },
        { word: "QUEUE", clue: "Print jobs wait here while the printer is busy" },
        { word: "CACHE", clue: "The browser checks it first for a saved copy" },
        { word: "SMTP", clue: "The protocol for sending a message to the outgoing mail server" },
        { word: "FINALLY", clue: "A marker for the last stage" },
        { word: "RENDERING", clue: "The stage where the browser builds the page" }
      ]
    },
    {
      type: "sort", name: "Which function?", level: "Hard", intro: "Put each word or phrase with its function.",
      groups: ["The start", "The next stage", "At the same time", "Immediately after"],
      items: [
        { t: "Initially, …", g: 0, why: "<b>The start:</b> First, … · To begin with, … · Initially, …" },
        { t: "To begin with, …", g: 0, why: "<b>The start:</b> First, … · To begin with, … · Initially, …" },
        { t: "After that, …", g: 1, why: "<b>The next stage:</b> Next, … · Then … · After that, … · Subsequently, …" },
        { t: "Subsequently, …", g: 1, why: "<b>The next stage:</b> Next, … · Then … · After that, … · Subsequently, …" },
        { t: "Meanwhile, …", g: 2, why: "<b>At the same time:</b> While … · Meanwhile, … · At the same time, …" },
        { t: "While …", g: 2, why: "<b>At the same time:</b> While … · Meanwhile, … · At the same time, …" },
        { t: "As soon as …", g: 3, why: "<b>Immediately after:</b> As soon as … · Once … · When …" },
        { t: "Once …", g: 3, why: "<b>Immediately after:</b> As soon as … · Once … · When …" }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme", intro: "The hardest questions: read every option before you choose.", draw: 5,
      items: [
        { q: "Which description of a print job is <b>in the right order</b>?", options: ["sent to the queue → converted → printed → message shown", "message shown → printed → converted → sent to the queue", "converted → message shown → sent to the queue → printed", "printed → sent to the queue → message shown → converted"], answer: 0, why: "Press Print → queue → converted → printing → a message says the job is complete.", topic: "sequence" },
        { q: "Which sentence has a <b>purpose</b> and a passive?", options: ["Files are backed up so that they can be restored.", "Back up your files every day to be safe.", "The router forwards the packet to the server.", "The page loads faster, as a result."], answer: 0, why: "<b>are backed up</b> (passive) + <b>so that</b> (purpose).", topic: "purpose and result" },
        { q: "What happens <b>between</b> the DNS lookup and the HTTP request?", options: ["The browser connects to the server.", "The server sends the HTML file.", "The browser builds the page.", "The browser checks its cache."], answer: 0, why: "Stage 3, <b>Connection</b>: the browser connects to the server.", topic: "opening a website" },
        { q: "Why does the outgoing server ask a DNS server?", options: ["to find the mail server for the domain", "to check the message for malware", "to store the email in the mailbox", "to show the email on all devices"], answer: 0, why: "It asks <b>which mail server handles the domain</b>. The answer is an MX record.", topic: "email" },
        { q: "Which sentence is <b>active</b>, because the agent is important?", options: ["The router forwards the packet.", "The file is saved every minute.", "The password is encrypted.", "The page is displayed."], answer: 0, why: "Use the active <b>when the agent is important</b>: <i>The router forwards the packet.</i>", topic: "passive" },
        { q: "Rewrite as a process description: <i>Enter your code. We check it.</i>", options: ["First, the code is entered. Then it is checked.", "Enter the code, then check the code.", "The code will enter, and it checks.", "Please enter the code so we can check it."], answer: 0, why: "Third person, present simple passive: <b>is entered … is checked</b>.", topic: "process or instructions" },
        { q: "Which change improves <i>The file is opened and then it is read and then it is closed</i>?", options: ["First, the file is opened. Next, it is read. Finally, it is closed.", "The file is opened, and then read, and then closed, and then finished.", "The file opened and then read and then closed.", "Open the file, and then read it, and then close it."], answer: 0, why: "Avoid <i>and then … and then …</i>: use <b>First, Next, Finally</b>.", topic: "sequence" }
      ]
    }
  ]
};
