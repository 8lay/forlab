window.EXTRA = {
  code: "10.2",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy", intro: "Choose the best answer.", draw: 5,
      items: [
        { q: "Which is a good <b>title</b> for a procedure?", options: ["Printers", "Set up a shared printer", "It appears in the list", "Before you begin"], answer: 1, why: "The title names the task, often <b>with a verb</b>.", topic: "parts" },
        { q: "What kind of verb does a numbered step use?", options: ["an imperative", "a passive", "a past verb", "a future verb"], answer: 0, why: "Numbered steps: one action per step; <b>imperative verb</b>.", topic: "steps" },
        { q: "What do you do with <b>a switch</b>?", options: ["clear it", "enter it", "turn it on or off", "expand it"], answer: 2, why: "<b>turn on / turn off</b> (a switch).", topic: "steps" },
        { q: "Which word shows the <b>lowest</b> level of the four?", options: ["DANGER", "WARNING", "CAUTION", "NOTICE"], answer: 3, why: "DANGER > WARNING > CAUTION > <b>NOTICE</b>.", topic: "safety" },
        { q: "Where is the SSD in most lab computers?", options: ["in an M.2 slot on the motherboard", "under the keyboard", "in the power supply", "behind the monitor"], answer: 0, why: "Step 3: it is <b>in an M.2 slot on the motherboard</b>.", topic: "SSD procedure" },
        { q: "What does <b>Optional:</b> mean at the start of a step?", options: ["it is dangerous", "you do not have to do it", "it comes first", "it has a result"], answer: 1, why: "An <b>optional step</b>: you can leave it out.", topic: "steps" },
        { q: "Which is the first step of <b>Connect to the CampusNet Wi-Fi</b>?", options: ["Select Connect.", "Open a browser.", "Open Settings and select Wi-Fi.", "Wait until the status shows Connected."], answer: 2, why: "The first step is <b>Open Settings and select Wi-Fi.</b>", topic: "Wi-Fi procedure" }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium", intro: "Each sentence has one mistake. Tap it, then check the fix.",
      items: [
        { text: "In Settings, selecting Devices.", wrong: "selecting", fix: "select", why: "Use the imperative: <b>select</b>." },
        { text: "If the printer will not be listed, select Refresh.", wrong: "will not be", fix: "is not", why: "The lecture's pattern: <b>If the printer is not listed</b>, select Refresh." },
        { text: "NOTICE shows a risk of death.", wrong: "NOTICE", fix: "DANGER", why: "<b>DANGER:</b> high risk of death or severe injury." },
        { text: "Wait while the status shows Connected.", wrong: "while", fix: "until", why: "Up to a point: Wait <b>until</b> the status shows Connected." },
        { text: "To add a printer, selected Add device.", wrong: "selected", fix: "select", why: "Use the imperative: <b>select</b>." },
        { text: "Clear your student ID in the box.", wrong: "Clear", fix: "Enter", why: "<b>enter</b> = type a value; clear = a check box." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard", intro: "Fill in the words from this lecture.",
      words: [
        { word: "PROCEDURE", clue: "It has a title, prerequisites, numbered steps and results" },
        { word: "DANGER", clue: "The signal word for the highest risk" },
        { word: "CAUTION", clue: "Risk of minor or moderate injury" },
        { word: "NOTICE", clue: "Possible damage to equipment or data, not to people" },
        { word: "CONDITION", clue: "If the printer is not listed, …" },
        { word: "RESULT", clue: "What happens after a step or at the end" },
        { word: "OPTIONAL", clue: "A step that you can leave out" },
        { word: "COLLAPSE", clue: "The opposite of expand" }
      ]
    },
    {
      type: "sort", name: "Which part of a procedure?", level: "Hard", intro: "Put each sentence with its part.",
      groups: ["Prerequisite", "Safety message", "Step", "Result"],
      items: [
        { t: "You need administrator rights.", g: 0, why: "<b>Prerequisites:</b> what you need before you start." },
        { t: "You will need a Phillips screwdriver and the new SSD.", g: 0, why: "<b>Prerequisites:</b> what you need before you start." },
        { t: "Disconnect the power cable before you open the case, or you can get an electric shock.", g: 1, why: "<b>Safety message:</b> a risk, placed before the step." },
        { t: "Static electricity can damage components.", g: 1, why: "<b>Safety message:</b> NOTICE." },
        { t: "Select Add device.", g: 2, why: "<b>Step:</b> one action, imperative verb." },
        { t: "Replace the side panel.", g: 2, why: "<b>Step:</b> one action, imperative verb." },
        { t: "The printer appears in the list.", g: 3, why: "<b>Result:</b> what happens after a step." },
        { t: "The new settings are applied.", g: 3, why: "<b>Result:</b> what happens after a step." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme", intro: "The hardest questions: read every option before you choose.", draw: 5,
      items: [
        { q: "Which step has a <b>location, an action and a result</b>?", options: ["In Settings, select Wi-Fi. The list of networks opens.", "To save, select Save. It is optional.", "If it fails, select Retry. Then select Close.", "Before you begin, you need a phone."], answer: 0, why: "<b>In Settings</b> (location), <b>select Wi-Fi</b> (action), <b>the list opens</b> (result).", topic: "steps" },
        { q: "In the SSD procedure, which step comes <b>right after</b> the side panel is off?", options: ["Find the SSD.", "Replace the side panel.", "Turn on the computer.", "Insert the new SSD."], answer: 0, why: "Step 2: slide the side panel off. Step 3: <b>Find the SSD.</b>", topic: "SSD procedure" },
        { q: "<i>Before you begin: you need administrator rights.</i> Which part of a procedure is this?", options: ["prerequisites", "introduction", "results", "next steps"], answer: 0, why: "<b>Prerequisites:</b> what you need before you start.", topic: "parts" },
        { q: "Good steps use <b>exact names</b>. Which step does this?", options: ["Select Add device.", "Select the thing on the left.", "Select one of the options.", "Select it and continue."], answer: 0, why: "<b>Add device</b> is the exact name on the screen.", topic: "problems" },
        { q: "What is the difference between <b>WARNING</b> and <b>CAUTION</b>?", options: ["serious injury / minor or moderate injury", "damage to data / damage to equipment", "minor injury / high risk of death", "a new feature / a known problem"], answer: 0, why: "WARNING: risk of <b>serious</b> injury. CAUTION: risk of <b>minor or moderate</b> injury.", topic: "safety" },
        { q: "After you enter your email and password for CampusNet, what do you do <b>next</b>?", options: ["Wait until the status shows Connected.", "Select CampusNet from the list.", "Open Settings and select Wi-Fi.", "Make sure that Wi-Fi is turned on."], answer: 0, why: "Log in → <b>Wait until the status shows Connected</b> → test the connection.", topic: "Wi-Fi procedure" },
        { q: "In <i>Reset your student portal password</i>, where should the <b>note about old passwords</b> be?", options: ["before the step it refers to", "after the last step", "in the title", "on another page"], answer: 0, why: "A note comes <b>before</b> the step it refers to.", topic: "problems" }
      ]
    }
  ]
};
