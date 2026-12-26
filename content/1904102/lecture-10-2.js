window.LECTURE = {
  code: "10.2", week: 10,
  short: "Understanding instructions and procedures",
  title: "Understanding technical instructions and procedures",
  intro: "Name the parts of a procedure, read steps where the location, goal or condition comes before the action, tell DANGER, WARNING, CAUTION and NOTICE apart, follow a hardware procedure step by step, and spot the problems in badly written instructions.",
  words: ["procedure", "prerequisite", "condition", "result", "DANGER", "WARNING", "CAUTION", "NOTICE"],
  outcomes: [
    "<b>Identify</b> the parts of a procedure: title, introduction, prerequisites, steps, results and safety messages.",
    "<b>Interpret</b> step patterns: location, goal or condition before the action; results; optional steps.",
    "<b>Distinguish</b> the four levels of safety messages: DANGER, WARNING, CAUTION, NOTICE.",
    "<b>Follow</b> a written procedure accurately, step by step.",
    "<b>Spot</b> problems in instructions: wrong order, missing information, unclear or overloaded steps."
  ],
  prev: { href: "../lecture-10-1/", label: "Lecture 10.1" },
  next: null,

  scenes: [
    {
      nav: "Warm-up", kicker: "Warm-up · Pairs · 3 min", title: "What's wrong with these instructions?",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "Read each instruction.",
          "Say what the problem is.",
          "Suggest a better version for two of them."
        ], foot: "<b>Expected output:</b> five problems and two better versions." },
        { t: "reveal", cta: "One possible answer", items: [
          { q: "Restart the computer. Before that, save your work.", a: "<b>Wrong order.</b> Better: <i>Save your work. Then restart the computer.</i>" },
          { q: "Click the button.", a: "<b>Missing information:</b> which button? Better: <i>Select Save.</i>" },
          { q: "Enter the code.", a: "<b>Missing information:</b> which code, and where? Better: <i>Enter the code from your phone.</i>" },
          { q: "Install the driver, configure the settings, restart and log in.", a: "<b>Too many actions</b> in one step. Better: one action per step." },
          { q: "Don't forget not to disconnect the cable.", a: "<b>Unclear.</b> Better: <i>Do not disconnect the cable.</i>" }
        ] }
      ]
    },
    {
      nav: "Parts of a procedure", kicker: "Seven parts", title: "The anatomy of a procedure",
      blocks: [
        { t: "table", head: ["Part", "What it does", "Example"], rows: [
          ["<b>title</b>", "names the task, often with a verb", "<i>Set up a shared printer</i>"],
          ["<b>introduction</b>", "says what the procedure is for and who should use it", "<i>Use this procedure to add the lab printer to your laptop.</i>"],
          ["<b>prerequisites</b>", "what you need before you start", "<i>Before you begin: you need administrator rights.</i>"],
          ["<b>safety messages</b>", "risks, placed before the step they refer to", "<i>WARNING: Disconnect the power first.</i>"],
          ["<b>numbered steps</b>", "one action per step; imperative verb", "<i>3. Select Add device.</i>"],
          ["<b>results</b>", "what happens after a step or at the end", "<i>The printer appears in the list.</i>"],
          ["<b>next steps</b>", "where to go next", "<i>Next: print a test page.</i>"]
        ] },
        { t: "order", seq: true, label: "Build the procedure: tap the seven parts in order", items: [
          { k: "Title", icon: "tag", html: "Set up a shared printer" },
          { k: "Introduction", icon: "info", html: "Use this procedure to add the lab printer to your laptop." },
          { k: "Prerequisites", icon: "key", html: "Before you begin: you need administrator rights." },
          { k: "Safety message", icon: "warn", html: "WARNING: Disconnect the power first." },
          { k: "Numbered step", icon: "list", html: "3. Select Add device." },
          { k: "Result", icon: "check", html: "The printer appears in the list." },
          { k: "Next steps", icon: "arrow", html: "Next: print a test page." }
        ], tray: [4, 0, 5, 2, 6, 1, 3] }
      ]
    },
    {
      nav: "Reading steps", kicker: "Step patterns", title: "Reading steps: what comes first?",
      blocks: [
        { t: "parse", items: [
          { tab: "location → action", parts: [["In Settings,", "location", 1], ["select Devices.", "action", 2]] },
          { tab: "goal → action", parts: [["To add a printer,", "goal", 3], ["select Add device.", "action", 2]] },
          { tab: "condition → action", parts: [["If the printer is not listed,", "condition", 4], ["select Refresh.", "action", 2]] },
          { tab: "action → result", parts: [["Select Save.", "action", 2], ["The new settings are applied.", "result", 1]] },
          { tab: "optional step", parts: [["Optional:", "you can leave this step out", 3], ["Enter a name for the printer.", "action", 2]] },
          { tab: "menu path", parts: ["Select", ["File > Print.", "menu path", 1]] },
          { tab: "sub-steps", parts: ["4. Choose the paper:", ["a) Select Size.", "sub-step", 2], ["b) Select A4.", "sub-step", 2]] }
        ] },
        { t: "sub", html: "UI verbs (Lecture 3.2)" },
        { t: "chips", items: ["select (a button, an option)", "enter (type a value)", "clear (a check box)", "turn on / turn off (a switch)", "go to (a menu or website)", "expand / collapse"] },
        { t: "sort", hint: "What comes before the action?", groups: ["location", "goal", "condition"], items: [
          { t: "In Settings, select Devices.", g: 0, why: "<b>In Settings</b> tells you where to do the action." },
          { t: "To add a printer, select Add device.", g: 1, why: "<b>To add a printer</b> is the goal." },
          { t: "If the printer is not listed, select Refresh.", g: 2, why: "<b>If the printer is not listed</b> is the condition." },
          { t: "If the new drive is not detected, check that it is fully inserted.", g: 2, why: "<b>If …</b> gives a condition." },
          { t: "In Settings, select Privacy.", g: 0, why: "<b>In Settings</b> tells you where." }
        ] }
      ]
    },
    {
      nav: "Safety messages", kicker: "Four levels", title: "Safety messages: four levels",
      blocks: [
        { t: "p", html: "Tap a level to see its sign, from the highest risk to the lowest." },
        { t: "safetysigns", people: "a risk to people", things: "equipment or data, not people", levels: [
          { k: "danger", name: "DANGER", risk: "high risk of death or severe injury", ex: "Hazardous voltage inside the UPS. Contact will cause death or serious injury.", who: "people" },
          { k: "warning", name: "WARNING", risk: "risk of serious injury", ex: "A damaged lithium battery can catch fire. Do not bend or puncture it.", who: "people" },
          { k: "caution", name: "CAUTION", risk: "risk of minor or moderate injury", ex: "The server is heavy. Lift it with two people.", who: "people" },
          { k: "notice", name: "NOTICE", risk: "possible damage to equipment or data, not to people", ex: "Removing the drive during a copy can corrupt your data.", who: "things" }
        ] },
        { t: "callout", tone: "tip", html: "Read safety messages <b>before</b> the step they refer to." }
      ]
    },
    {
      nav: "Connect to the Wi-Fi", kicker: "Pairs · 4 min", title: "Practice: put the procedure in order",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "The steps of <b>Connect to the CampusNet Wi-Fi</b> are mixed up.",
          "Put them in the correct order.",
          "Find one result and one condition."
        ], foot: "<b>Expected output:</b> the correct order, one result and one condition." },
        { t: "list", items: [
          "<b>Log in:</b> When the login window opens, enter your university email address and password.",
          "<b>Test:</b> Open a browser and visit any website to test the connection.",
          "<b>Settings:</b> Open Settings and select Wi-Fi.",
          "<b>Connect:</b> Select Connect.",
          "<b>Wait:</b> Wait until the status shows Connected.",
          "<b>Network:</b> Select CampusNet from the list of networks.",
          "<b>Switch:</b> Make sure that Wi-Fi is turned on."
        ] },
        { t: "order", seq: true, label: "Tap the seven steps in order", items: [
          { k: "Settings", icon: "gear", html: "Open Settings and select Wi-Fi." },
          { k: "Switch", icon: "wifi", html: "Make sure that Wi-Fi is turned on." },
          { k: "Network", icon: "list", html: "Select CampusNet from the list of networks." },
          { k: "Connect", icon: "link", html: "Select Connect." },
          { k: "Log in", icon: "key", html: "When the login window opens, enter your university email address and password." },
          { k: "Wait", icon: "clock", html: "Wait until the status shows Connected." },
          { k: "Test", icon: "globe", html: "Open a browser and visit any website to test the connection." }
        ], tray: [4, 6, 0, 3, 5, 2, 1] },
        { t: "reveal", cta: "Show answer", items: [
          { q: "Which part is a condition?", a: "<b>When the login window opens</b>, enter your university email address and password." },
          { q: "Which part is a result?", a: "Wait until <b>the status shows Connected</b>." }
        ] }
      ]
    },
    {
      nav: "Replace the SSD", kicker: "Individual · 9 min", title: "Reading: a hardware procedure",
      blocks: [
        { t: "sub", html: "Procedure: Replace the SSD in a lab desktop computer" },
        { t: "p", html: "Use this procedure to replace a faulty SSD (solid-state drive) in a lab desktop computer. Read the safety messages first, then follow the steps on the drawing." },
        { t: "ssdlab", before: "<b>Before you begin:</b> Back up any data that you need. You will need a Phillips screwdriver and the new SSD.",
          signs: [
            { k: "warning", html: "<b>WARNING:</b> Disconnect the power cable before you open the case. Parts inside the power supply can give you an electric shock." },
            { k: "notice", html: "<b>NOTICE:</b> Static electricity can damage components. Touch a metal part of the case before you touch any component." }
          ],
          steps: [
            "Shut down the computer and disconnect all cables.",
            "Remove the two screws at the back of the case, and slide the side panel off.",
            "Find the SSD. In most lab computers, it is in an M.2 slot on the motherboard.",
            "Remove the screw that holds the SSD, and pull the drive gently out of the slot.",
            "Insert the new SSD at an angle of about 30 degrees, press it down and replace the screw.",
            "Replace the side panel and reconnect the cables.",
            "Turn on the computer. If the new drive is not detected, check that it is fully inserted."
          ] },
        { t: "sub", html: "A. Parts" },
        { t: "reveal", cta: "Check answer", items: [
          { q: "What is the purpose?", a: "To <b>replace a faulty SSD</b> in a lab desktop computer." },
          { q: "What two things do you need?", a: "<b>A Phillips screwdriver</b> and <b>the new SSD</b>." }
        ] },
        { t: "sub", html: "B. Follow it closely" },
        { t: "reveal", cta: "Check answer", items: [
          { q: "What must you do before opening the case?", a: "<b>Disconnect the power cable.</b>" },
          { q: "Why touch a metal part first?", a: "Because <b>static electricity can damage components</b>." },
          { q: "Where is the SSD usually?", a: "In <b>an M.2 slot on the motherboard</b>." },
          { q: "What if the drive is not detected?", a: "<b>Check that it is fully inserted.</b>" }
        ] },
        { t: "sub", html: "C. Safety: is each message about people or equipment?" },
        { t: "sort", groups: ["people", "equipment"], items: [
          { t: "WARNING: Disconnect the power cable before you open the case.", g: 0, why: "<b>WARNING</b> is about people: parts inside the power supply can give you an electric shock." },
          { t: "NOTICE: Static electricity can damage components.", g: 1, why: "<b>NOTICE</b> is about equipment or data, not people." }
        ] }
      ]
    },
    {
      nav: "Find the problems", kicker: "Pairs · 4 min", title: "Find the problems",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "Read the procedure <b>Reset your student portal password</b>.",
          "Find five problems: wrong order, too many actions, unclear step, badly placed note, missing information.",
          "Say how to fix each one."
        ], foot: "<b>Expected output:</b> five problems and five fixes." },
        { t: "reading", label: "Reset your student portal password", paras: [
          "1. Select Forgot password.",
          "2. Go to the login page of the student portal.",
          "3. Enter your student ID, the code from your phone and your new password, and select Save.",
          "4. Do the next thing with the security question.",
          "5. Log in with your new password.",
          "6. Note: You cannot use any of your last five passwords."
        ] },
        { t: "reveal", cta: "Check answer", items: [
          { q: "Steps 1 and 2", a: "<b>Wrong order:</b> steps 1 and 2 must change places." },
          { q: "Step 3", a: "<b>Too many actions:</b> step 3 should be three or four steps." },
          { q: "Step 4", a: "<b>Unclear:</b> step 4 does not say what to do (e.g. <i>Answer your security question.</i>)." },
          { q: "The note in step 6", a: "<b>Note too late:</b> the password rule must come before the reader chooses a password." },
          { q: "What is missing before step 1?", a: "<b>Missing prerequisite:</b> <i>Before you begin: you need the phone that is registered with your account.</i>" }
        ] }
      ]
    },
    {
      extra: true, nav: "Speaking", kicker: "Pairs · 9 min", title: "Speaking: draw the network",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "A reads a diagram card aloud as instructions. B draws without seeing the card.",
          "B asks clarification questions.",
          "Compare the drawing with the card. Then swap: B uses card 2."
        ], foot: "<b>Expected output:</b> two drawings that match the cards. Your lecturer has the diagram cards." },
        { t: "sketchpad", tools: ["Box", "Solid line", "Dotted line", "Label"], hint: "B can draw here. Choose a tool, then drag on the board. For a label, write it first and then tap where it goes.", labelHint: "Write a label, e.g. router" },
        { t: "cards", cols: 3, items: [
          { icon: "🗣️", title: "Giving", tone: "blue", html: "<i>Start by drawing … in the top-left corner. Below / To the right of the router, draw … Connect … to … with a solid / dotted line. Label it …</i>" },
          { icon: "✅", title: "Checking", tone: "mint", html: "<i>Have you got that? Is that clear?</i>" },
          { icon: "❓", title: "Clarifying", tone: "sun", html: "<i>Could you say that again? Do you mean …? Is it a solid line or a dotted line? Where exactly?</i>" }
        ] }
      ]
    },
    {
      nav: "Check", kicker: "Individual · 3 min", title: "Check your understanding",
      blocks: [
        { t: "pick", items: [
          { n: "1", q: "<i>In Settings, select Privacy.</i> What does <i>In Settings</i> tell you?", options: ["the result", "where to do the action", "a warning", "an optional step"], answer: 1, why: "location → action: <b>where to do the action</b>." },
          { n: "2", q: "Which signal word shows the highest risk?", options: ["NOTICE", "CAUTION", "WARNING", "DANGER"], answer: 3, why: "<b>DANGER</b> > WARNING > CAUTION > NOTICE." },
          { n: "3", q: "<i>Select Save. The settings are applied.</i> The second sentence is…", options: ["the result", "a condition", "a prerequisite", "a sub-step"], answer: 0, why: "action → <b>result</b>." },
          { n: "4", q: "NOTICE is used for…", options: ["a risk of death", "a risk of serious injury", "possible damage to equipment or data", "a new feature"], answer: 2, why: "<b>NOTICE:</b> possible damage to equipment or data, not to people." },
          { n: "5", q: "Which step is the best written?", options: ["The Save button should be clicked.", "Select Save.", "You might want to save, maybe.", "Saving and closing and exiting."], answer: 1, why: "One action, imperative verb, exact name: <b>Select Save.</b>" },
          { n: "6", q: "In the reading, what must you do before you open the case?", options: ["install the operating system", "touch the screen", "disconnect the power cable", "remove the SSD"], answer: 2, why: "<b>WARNING:</b> Disconnect the power cable before you open the case." }
        ] }
      ]
    },
    {
      extra: true, nav: "Summary", kicker: "Wrap-up", title: "Summary and exit question",
      blocks: [
        { t: "list", items: [
          "<b>A procedure:</b> title, introduction, prerequisites, safety messages, numbered steps, results, next steps.",
          "<b>In a step,</b> the location, goal or condition comes before the action; the result comes after.",
          "<b>Safety levels:</b> DANGER > WARNING > CAUTION > NOTICE; read them before the step.",
          "<b>Good steps:</b> one action, imperative verb, exact names."
        ] },
        { t: "cards", cols: 2, items: [
          { icon: "🚪", title: "Exit question", tone: "dark", html: "Write one step that has a <b>condition</b> and a <b>result</b>, for any app you use. Example pattern: <i>If …, select … . The … opens.</i>" },
          { icon: "🏠", title: "After class", tone: "sun", html: "Next: 10.3 Writing clear step-by-step technical instructions." }
        ] }
      ]
    }
  ],

  summaryPage: "summary/",
  summaryDeck: [
    { t: "steps", kicker: "The anatomy of a procedure", title: "Seven parts, in <em>order</em>",
      items: [
        "Title: names the task, often with a verb.",
        "Introduction: says what the procedure is for and who should use it.",
        "Prerequisites: what you need before you start.",
        "Safety messages: risks, placed before the step they refer to.",
        "Numbered steps: one action per step; imperative verb.",
        "Results: what happens after a step or at the end.",
        "Next steps: where to go next."
      ] },
    { t: "flip", kicker: "Safety messages", title: "How high is the <em>risk</em>?",
      lead: "Name the risk, then turn the card. The highest risk is first.",
      items: [
        ["DANGER", "High risk of death or severe injury.", "Hazardous voltage inside the UPS."],
        ["WARNING", "Risk of serious injury.", "A damaged lithium battery can catch fire."],
        ["CAUTION", "Risk of minor or moderate injury.", "The server is heavy. Lift it with two people."],
        ["NOTICE", "Possible damage to equipment or data, not to people.", "Removing the drive during a copy can corrupt your data."]
      ] },
    { t: "pairs", kicker: "Step patterns", title: "What does the <em>first part</em> tell you?",
      items: [
        ["In Settings, …", "location"],
        ["To add a printer, …", "goal"],
        ["If the printer is not listed, …", "condition"],
        ["Optional: …", "optional step"]
      ],
      note: "Good steps have one action, an imperative verb and exact names." },
    { t: "exit", kicker: "Exit question", title: "One step, a <em>condition</em> and a <em>result</em>",
      q: "Which step has a condition, an action and a result, in the right order?",
      options: [
        { text: "If the app asks for a code, select Send code. The code window opens.", right: true,
          why: "Condition (If …) → action (select Send code) → result (The code window opens)." },
        { text: "Select Send code if the app asks for a code, and wait, and then maybe log in.", right: false,
          why: "The condition should come before the action, and one step should have one action." },
        { text: "In Settings, select Privacy. To change your name, select Edit.", right: false,
          why: "This has a location and a goal, but no condition and no result." },
        { text: "The code window opens. If the app asks for a code, select Send code.", right: false,
          why: "The result comes after the action, not before it." }
      ],
      answer: "If the app asks for a code, select Send code. The code window opens." }
  ],

  quizSize: 12,
  quiz: [
    { topic: "parts", q: "What does the <b>title</b> of a procedure do?",
      options: ["It names the task, often with a verb.", "It lists what you need before you start.", "It says what happens at the end.", "It shows where to go next."], answer: 0,
      why: "title: names the task, often with a verb: Set up a shared printer." },
    { topic: "parts", q: "What are <b>prerequisites</b>?",
      options: ["what you need before you start", "what happens after a step", "where to go next", "risks for the reader"], answer: 0,
      why: "prerequisites: what you need before you start." },
    { topic: "parts", q: "Where should a <b>safety message</b> be placed?",
      options: ["before the step it refers to", "after the step it refers to", "at the end of the procedure", "in the title of the procedure"], answer: 0,
      why: "safety messages: risks, placed before the step they refer to." },
    { topic: "parts", q: "<i>The printer appears in the list.</i> Which part of a procedure is this?",
      options: ["a result", "a prerequisite", "a title", "a safety message"], answer: 0,
      why: "results: what happens after a step or at the end." },
    { topic: "parts", q: "Which part says what the procedure is for and who should use it?",
      options: ["the introduction", "the next steps", "the results", "the title"], answer: 0,
      why: "introduction: says what the procedure is for and who should use it." },
    { topic: "parts", q: "<i>Next: print a test page.</i> Which part is this?",
      options: ["next steps", "prerequisites", "introduction", "safety message"], answer: 0,
      why: "next steps: where to go next." },
    { topic: "steps", q: "How many actions should <b>one step</b> have?",
      options: ["one", "two", "three", "as many as possible"], answer: 0,
      why: "numbered steps: one action per step; imperative verb." },
    { topic: "steps", q: "<i>To add a printer, select Add device.</i> What comes first?",
      options: ["the goal", "the location", "the condition", "the result"], answer: 0,
      why: "goal → action: To add a printer, select Add device." },
    { topic: "steps", q: "<i>If the printer is not listed, select Refresh.</i> What is the first part?",
      options: ["a condition", "a location", "a result", "a menu path"], answer: 0,
      why: "condition → action: If the printer is not listed, select Refresh." },
    { topic: "steps", q: "What does <b>File > Print</b> show?",
      options: ["a menu path", "a sub-step", "a result", "a condition"], answer: 0,
      why: "menu path: Select File > Print." },
    { topic: "steps", q: "Which UI verb goes with <b>a check box</b>?",
      options: ["clear", "enter", "expand", "go to"], answer: 0,
      why: "UI verbs: clear (a check box)." },
    { topic: "Wi-Fi procedure", q: "What do you do <b>when the login window opens</b> for CampusNet?",
      options: ["enter your university email address and password", "select CampusNet from the list of networks", "visit any website to test the connection", "make sure that Wi-Fi is turned on"], answer: 0,
      why: "When the login window opens, enter your university email address and password." },
    { topic: "safety", q: "Which safety message shows a <b>high risk of death or severe injury</b>?",
      options: ["DANGER", "WARNING", "CAUTION", "NOTICE"], answer: 0,
      why: "DANGER: high risk of death or severe injury." },
    { topic: "safety", q: "<i>A damaged lithium battery can catch fire.</i> Which level is this?",
      options: ["WARNING", "DANGER", "CAUTION", "NOTICE"], answer: 0,
      why: "WARNING: risk of serious injury. A damaged lithium battery can catch fire." },
    { topic: "safety", q: "<i>The server is heavy. Lift it with two people.</i> Which level is this?",
      options: ["CAUTION", "NOTICE", "DANGER", "WARNING"], answer: 0,
      why: "CAUTION: risk of minor or moderate injury." },
    { topic: "safety", q: "Which level is about <b>equipment or data, not people</b>?",
      options: ["NOTICE", "CAUTION", "WARNING", "DANGER"], answer: 0,
      why: "NOTICE: possible damage to equipment or data, not to people." },
    { topic: "safety", q: "Which order goes from the <b>highest</b> risk to the lowest?",
      options: ["DANGER, WARNING, CAUTION, NOTICE", "WARNING, DANGER, NOTICE, CAUTION", "NOTICE, CAUTION, WARNING, DANGER", "DANGER, CAUTION, WARNING, NOTICE"], answer: 0,
      why: "Safety levels: DANGER > WARNING > CAUTION > NOTICE." },
    { topic: "SSD procedure", q: "What should you do <b>before you begin</b> to replace the SSD?",
      options: ["back up any data that you need", "insert the new SSD in the slot", "slide the side panel off", "turn on the computer"], answer: 0,
      why: "Before you begin: Back up any data that you need." },
    { topic: "SSD procedure", q: "Which two things do you need to <b>replace the SSD</b>?",
      options: ["a Phillips screwdriver and the new SSD", "a phone and your student ID", "administrator rights and a printer", "a new power supply and a cable"], answer: 0,
      why: "You will need a Phillips screwdriver and the new SSD." },
    { topic: "SSD procedure", q: "Why should you disconnect the power cable first?",
      options: ["Parts inside can give you an electric shock.", "The computer will start faster next time.", "The new drive needs a different cable.", "The side panel is locked by the cable."], answer: 0,
      why: "WARNING: Parts inside the power supply can give you an electric shock." },
    { topic: "SSD procedure", q: "At what <b>angle</b> do you insert the new SSD?",
      options: ["about 30 degrees", "about 90 degrees", "about 3 degrees", "about 180 degrees"], answer: 0,
      why: "Step 5: Insert the new SSD at an angle of about 30 degrees, press it down and replace the screw." },
    { topic: "problems", q: "<i>Enter your student ID, the code and your new password, and select Save.</i> What is the problem?",
      options: ["too many actions in one step", "a note that comes too late", "no imperative verb", "a missing title"], answer: 0,
      why: "Too many actions: it should be three or four steps." },
    { topic: "problems", q: "A password rule comes <b>after</b> the reader chooses a password. What is the problem?",
      options: ["The note is too late.", "The step is overloaded.", "The title is unclear.", "The result is missing."], answer: 0,
      why: "Note too late: the password rule must come before the reader chooses a password." },
    { topic: "problems", q: "<i>Do the next thing with the security question.</i> What is wrong with this step?",
      options: ["It does not say what to do.", "It has too many actions.", "It comes in the wrong order.", "It is a safety message."], answer: 0,
      why: "Unclear: the step does not say what to do (e.g. Answer your security question.)." },

    { topic: "steps", q: "“In the File menu, select New. A blank page opens.” What is “A blank page opens”?",
      options: ["an action", "a location", "a warning", "a result"], answer: 3,
      why: "action → result: what happens after a step." },
    { topic: "safety", q: "“Do not turn off the laptop during the update. You may lose your files.” Which signal word fits?",
      options: ["DANGER", "NOTICE", "WARNING", "CAUTION"], answer: 1,
      why: "NOTICE: possible damage to equipment or data, not to people." },
    { topic: "safety", q: "“Hot surface: you may get a small burn.” Which signal word fits?",
      options: ["CAUTION", "NOTICE", "DANGER", "WARNING"], answer: 0,
      why: "CAUTION: risk of minor or moderate injury." },
    { topic: "problems", q: "“Print the page. Before that, turn on the printer.” How should it be fixed?",
      options: ["Add a warning at the end.", "Put both actions in the title.", "Change the order of the steps.", "Make the first step optional."], answer: 2,
      why: "Wrong order: the first action must come first." },
    { topic: "steps", q: "Which step puts the condition in the right place?",
      options: ["Select Retry, if an error appears.", "If an error appears, select Retry.", "Select Retry, and then an error appears.", "Select Retry before an error appears."], answer: 1,
      why: "In a step, the location, goal or condition comes before the action." },
    { topic: "parts", q: "“You need the Wi-Fi password and a laptop.” Where does this sentence belong in a procedure?",
      options: ["in the next steps part", "in the results part", "under “Before you begin”", "after the very last step"], answer: 2,
      why: "prerequisites: what you need before you start: Before you begin: …" }
  ],

  refs: [
    "Markel, M., & Selber, S. A. (2025). <i>Technical Communication</i> (14th ed.). Macmillan Learning. ISBN 978-1-319-41425-2. Used: Ch. 20 Writing Definitions, Descriptions, and Instructions (Writing Instructions; Writing Manuals) (page numbers not verified).",
    "Myers, T., & Buchanan, J. (2025). <i>English for IT Communication</i>. Routledge. ISBN 978-1-032-64749-4. Used: Ch. 6 User documents in SDLC (page numbers not verified).",
    "Supplementary: Google. (2026, October 9). <i>Procedures</i>. Google developer documentation style guide.",
    "Supplementary: Clarion Safety Systems. (n.d.). <i>Understanding ANSI Z535.6: A guide to safety information in product manuals and materials</i>.",
    "Supplementary: Microsoft. (n.d.). <i>Describing interactions with UI</i>. Microsoft Writing Style Guide."
  ],
  refsNote: "The procedures, the diagram cards, the practice texts and the exercises are original teaching materials written for this course; CampusNet is fictional. Sources were checked on 26 October 2026. Chapter titles come from the publishers' published contents pages."
};
