window.EXTRA = {
  code: "7.3",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy", intro: "Choose the best answer.", draw: 5,
      items: [
        { q: "AI explains errors and concepts. Which benefit is this?", options: ["speed", "support for learning", "automation", "accessibility"], answer: 1, why: "<b>Support for learning:</b> explains errors and concepts.", topic: "benefits" },
        { q: "AI needs a lot of computing power and energy. What is this?", options: ["a limitation", "a benefit", "a solution", "an objective"], answer: 0, why: "<b>Limitation:</b> needs a lot of computing power and energy.", topic: "limitations" },
        { q: "A chatbot invents a reference. Which risk is this?", options: ["over-reliance", "changes to jobs", "hallucination", "a data leak"], answer: 2, why: "<b>Hallucination:</b> a chatbot invents a reference or a statistic.", topic: "risks" },
        { q: "Which quality <b>protects personal data</b>?", options: ["privacy-enhanced", "fair", "valid", "interpretable"], answer: 0, why: "<b>Privacy-enhanced:</b> protects personal data.", topic: "trustworthy AI" },
        { q: "Which phrase introduces a <b>solution</b>?", options: ["As a result, …", "It tends to …", "One limitation of …", "To reduce this risk, …"], answer: 3, why: "Solutions: <b>To reduce this risk, …</b> · This can be solved by + -ing.", topic: "language" },
        { q: "Which years does Jordan's AI plan cover?", options: ["2020–2024", "2023–2027", "2022–2030", "2025–2030"], answer: 1, why: "Paragraph 1: <i>Strategy and Implementation Plan 2023–2027</i>.", topic: "reading" },
        { q: "Which one should you <b>never</b> paste into a public tool?", options: ["a public web page", "your own question", "a dictionary word", "confidential code"], answer: 3, why: "Don't paste personal data, passwords or <b>confidential code</b>.", topic: "responsible use" }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium", intro: "Each sentence has one mistake. Tap it, then check the fix.",
      items: [
        { text: "One advantage of AI is what it saves time.", wrong: "what", fix: "that", why: "One advantage of AI is <b>that</b> …" },
        { text: "Over-reliance can lead for serious problems.", wrong: "lead for", fix: "lead to", why: "This can <b>lead to</b> + noun." },
        { text: "This risk can be solved by test the model with diverse data.", wrong: "test", fix: "testing", why: "solved by + -ing: <b>by testing</b>." },
        { text: "AI makes it possible analyse data in seconds.", wrong: "possible analyse", fix: "possible to analyse", why: "AI makes it possible <b>to</b> …" },
        { text: "The results are unfair because biased training data.", wrong: "because", fix: "because of", why: "because <b>of</b> + noun: because of biased training data." },
        { text: "AI tends give confident answers.", wrong: "tends give", fix: "tends to give", why: "It tends <b>to</b> …" }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard", intro: "Fill in the words from this lecture.",
      words: [
        { word: "BIAS", clue: "The risk when a CV-screening model prefers one group" },
        { word: "RELIABLE", clue: "Valid and ___: gives correct results, again and again" },
        { word: "ACCOUNTABLE", clue: "People know who is responsible" },
        { word: "DRAWBACK", clue: "A major ___ is that …: a phrase for problems" },
        { word: "DEEPFAKE", clue: "A ___ voice copies a manager's voice" },
        { word: "ETHICS", clue: "Jordan's strategy includes a national code of ___" },
        { word: "FAIR", clue: "Trustworthy quality: harmful bias is managed" },
        { word: "VERIFY", clue: "Do this to facts, and to requests by another channel" }
      ]
    },
    {
      type: "sort", name: "Problem, cause or solution?", level: "Hard", intro: "Put each part of an explanation in its place.",
      groups: ["Problem", "Cause", "Solution"],
      items: [
        { t: "The model prefers one group.", g: 0, why: "This is what goes wrong: the <b>problem</b>." },
        { t: "A major drawback is that the reference is false.", g: 0, why: "<i>A major drawback is that …</i> gives a <b>problem</b>." },
        { t: "A student cannot debug code without AI.", g: 0, why: "Over-reliance: the <b>problem</b>." },
        { t: "… because of biased training data", g: 1, why: "<i>because of …</i> gives the <b>cause</b>." },
        { t: "… because of confidential code in a public tool", g: 1, why: "<i>because of …</i> gives the <b>cause</b>." },
        { t: "To reduce this risk, use human review.", g: 2, why: "<i>To reduce this risk, …</i> gives a <b>solution</b>." },
        { t: "This can be solved by checking reliable sources.", g: 2, why: "<i>This can be solved by + -ing</i> gives a <b>solution</b>." },
        { t: "Use AI to learn, not to replace thinking.", g: 2, why: "The <b>solution</b> for over-reliance." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme", intro: "The hardest questions: read every option before you choose.", draw: 5,
      items: [
        { q: "“The chatbot may put a false reference in your report.” Is this a limitation or a risk?", options: ["a risk: it is the harm that may result", "a limitation: it is what AI cannot do well", "a benefit: it saves time on your report", "a rule: it comes from the syllabus"], answer: 0, why: "The lecture's example: a <b>risk</b> is the harm that may result (a false reference in your report).", topic: "limitations" },
        { q: "Which answer is <b>balanced</b>?", options: ["Voice typing helps many users; however, AI is weak with unusual cases.", "AI analyses data in seconds, and it is available 24 hours a day.", "AI is a black box, and its knowledge can be out of date.", "AI automates repetitive tasks; as a result, it is always right."], answer: 0, why: "A balanced answer gives <b>both sides</b>.", topic: "language" },
        { q: "A student submits AI-written work without saying so. Which <b>two</b> rules are broken?", options: ["don't submit AI output as your own; say when you used AI", "don't paste passwords; keep your own notes", "don't trust references; use AI to explain errors", "don't use a keyboard; verify facts"], answer: 0, why: "Don't: submit AI output as your own work. Do: say when and how you used AI.", topic: "responsible use" },
        { q: "Which quality is missing if people do not know how a system is used?", options: ["accountable, transparent", "valid and reliable", "privacy-enhanced", "fair"], answer: 0, why: "<b>Accountable, transparent:</b> people know who is responsible and how it is used.", topic: "trustworthy AI" },
        { q: "Which risk in Jordan's plan is about people <b>not wanting to change</b>?", options: ["resistance to new technology", "too little funding", "concerns about data privacy", "a shortage of the right skills"], answer: 0, why: "Paragraph 4: <b>resistance to new technology</b>.", topic: "reading" },
        { q: "In how many <b>public projects</b> does the strategy aim to use AI?", options: ["25", "50", "68", "5"], answer: 0, why: "Paragraph 3: use AI in <b>25</b> public projects (50 is start-ups; 68 is all the projects in the plan).", topic: "reading" },
        { q: "Which pair matches a risk and its solution?", options: ["over-reliance → use AI to learn, not to replace thinking", "bias → verify requests by another channel", "misuse by attackers → test with diverse data", "academic dishonesty → check facts in reliable sources"], answer: 0, why: "Over-reliance: <b>use AI to learn, not to replace thinking</b>.", topic: "risks" }
      ]
    }
  ]
};
