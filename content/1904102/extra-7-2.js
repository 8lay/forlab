window.EXTRA = {
  code: "7.2",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy", intro: "Choose the best answer.", draw: 5,
      items: [
        { q: "Which application <b>translates text between languages</b>?", options: ["machine translation", "computer vision", "anomaly detection", "a code assistant"], answer: 0, why: "<b>Machine translation:</b> translate text between languages, e.g. translating documentation.", topic: "applications" },
        { q: "Voice typing is an example of…", options: ["fraud detection", "speech recognition", "quality control", "a shopping app"], answer: 1, why: "<b>Speech recognition:</b> e.g. voice typing, voice assistants.", topic: "applications" },
        { q: "Which pattern is right?", options: ["is used to + -ing", "can + to + verb", "is used to + verb", "allows + -ing"], answer: 2, why: "is used to + <b>verb</b>: <i>AI is used to detect fraud.</i>", topic: "language" },
        { q: "Which phrase <b>gives an opinion</b>?", options: ["In my opinion, …", "Do you agree?", "How about you?", "What do you think?"], answer: 0, why: "Giving an opinion: <b>In my opinion, …</b> · I think … · From my experience, …", topic: "discussion" },
        { q: "How many countries were in the 2025 developer survey?", options: ["49", "84", "76", "177"], answer: 3, why: "More than 49,000 developers in <b>177 countries</b> answered the survey.", topic: "survey" },
        { q: "What does the average function return for [70, 85, 90]?", options: ["ZeroDivisionError", "81.67", "245", "0"], answer: 1, why: "It works for a normal list: <b>81.67</b>.", topic: "almost right" },
        { q: "What does a developer type to ask an assistant for code?", options: ["a prompt", "a private key", "a password", "a survey"], answer: 0, why: "Paragraph 1: <i>A developer types a prompt … and the assistant generates code in seconds.</i>", topic: "reading" }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium", intro: "Each sentence has one mistake. Tap it, then check the fix.",
      items: [
        { text: "AI is used to detecting unusual activity.", wrong: "detecting", fix: "detect", why: "is used to + verb: <b>is used to detect</b>." },
        { text: "Computer vision is used for recognise faces.", wrong: "recognise", fix: "recognising", why: "is used for + -ing: <b>for recognising</b>." },
        { text: "Voice typing allows users write without a keyboard.", wrong: "users write", fix: "users to write", why: "allows + someone + to: <b>allows users to write</b>." },
        { text: "The model can recognises faces in poor light.", wrong: "recognises", fix: "recognise", why: "can + verb: <b>can recognise</b>." },
        { text: "Chatbots answers questions in natural language.", wrong: "answers", fix: "answer", why: "Plural subject: chatbots <b>answer</b>." },
        { text: "I am agree with you about code assistants.", wrong: "am agree", fix: "agree", why: "The phrase is <b>I agree with you</b>." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard", intro: "Fill in the words from this lecture.",
      words: [
        { word: "CHATBOT", clue: "It answers questions in natural language" },
        { word: "VISION", clue: "Computer ___ recognises objects and faces in images" },
        { word: "ANOMALY", clue: "___ detection finds unusual activity" },
        { word: "DETECT", clue: "AI is used to ___ fraud" },
        { word: "REPETITIVE", clue: "Done again and again; assistants save time on these tasks" },
        { word: "CLASSIFY", clue: "AI verb: decide if a message is safe or dangerous" },
        { word: "COLLEAGUE", clue: "Developers treat an assistant like a fast but inexperienced ___" },
        { word: "HEDGING", clue: "Being careful: It depends on …, It might …" }
      ]
    },
    {
      type: "sort", name: "What does the article say?", level: "Hard", intro: "Sort what the lecture says about AI coding assistants.",
      groups: ["Benefit", "Problem", "What careful developers do"],
      items: [
        { t: "save time on repetitive tasks", g: 0, why: "Paragraph 2: a <b>benefit</b>." },
        { t: "help beginners to understand new languages", g: 0, why: "Paragraph 2: a <b>benefit</b>." },
        { t: "reduce the need to search through documentation", g: 0, why: "Paragraph 2: a <b>benefit</b>." },
        { t: "contain a small logic error", g: 1, why: "Paragraph 2: a <b>problem</b> with the output." },
        { t: "use an old version of a library", g: 1, why: "Paragraph 2: a <b>problem</b> with the output." },
        { t: "call a function that does not exist", g: 1, why: "Paragraph 2: a <b>problem</b> with the output." },
        { t: "read every line and run tests", g: 2, why: "Paragraph 3: what <b>experienced developers</b> do." },
        { t: "avoid pasting passwords into public AI tools", g: 2, why: "Paragraph 3: what <b>experienced developers</b> do." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme", intro: "The hardest questions: read every option before you choose.", draw: 5,
      items: [
        { q: "<i>AI is used for ___ messages and to ___ speech to text.</i> Which pair is correct?", options: ["classifying / convert", "classify / converting", "classifying / converting", "classify / convert"], answer: 0, why: "for + -ing (<b>classifying</b>); to + verb (<b>convert</b>).", topic: "language" },
        { q: "Which line of the function causes the error when the list is empty?", options: ["return total / len(marks)", "total = 0", "for m in marks:", "total += m"], answer: 0, why: "The list has no marks, so <b>len(marks)</b> is zero: ZeroDivisionError.", topic: "almost right" },
        { q: "Which paragraph of the article gives <b>three benefits and three problems</b>?", options: ["paragraph 1", "paragraph 3", "paragraph 2", "paragraph 4"], answer: 2, why: "Paragraph 2: save time, help beginners, reduce the need to search; a logic error, an old version, a function that does not exist.", topic: "reading" },
        { q: "<i>A suggestion may look professional but…</i> What is the danger?", options: ["It may still be wrong.", "It may be too short.", "It may be too slow.", "It may cost too much."], answer: 0, why: "It may contain a small logic error, use an old library or call a function that does not exist.", topic: "reading" },
        { q: "Which phrase agrees <b>and then</b> disagrees?", options: ["That's true, but …", "I agree with you.", "Exactly.", "I'm not sure about that."], answer: 0, why: "Disagreeing politely: <b>That's true, but …</b>", topic: "discussion" },
        { q: "Which number went <b>up</b> by 8 points from 2024 to 2025?", options: ["developers who use or plan to use AI tools", "developers who distrust the accuracy of AI tools", "developers who say debugging takes more time", "countries that answered the developer survey"], answer: 0, why: "76% → 84% is 8 points; distrust rose 15 points (31% → 46%).", topic: "survey" },
        { q: "A phone unlocks when it sees your face. Which pair is right?", options: ["computer vision · recognises", "speech recognition · converts", "machine translation · translates", "chatbot · answers"], answer: 0, why: "Computer vision recognises objects and faces, e.g. <b>face unlock</b>.", topic: "applications" }
      ]
    }
  ]
};
