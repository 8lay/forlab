window.EXTRA = {
  code: "4.3",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy", intro: "Choose the best answer.", draw: 5,
      items: [
        { q: "Which shape marks both the <b>Start</b> and the <b>End</b> of a flowchart?", options: ["rectangle", "oval / rounded rectangle", "diamond", "circle"], answer: 1, why: "A terminator is an <b>oval / rounded rectangle</b> marking the start or end.", topic: "symbols" },
        { q: "Which shape shows a <b>printed receipt</b> or report?", options: ["wavy-bottom rectangle", "parallelogram", "circle", "rectangle with side bars"], answer: 0, why: "The <b>document</b> symbol (wavy-bottom rectangle) shows a printed document or report.", topic: "symbols" },
        { q: "What does a <b>flowline</b> (arrow) show in a flowchart?", options: ["a yes/no question", "a printed report", "the order of the steps", "a variable value"], answer: 2, why: "A flowline shows <b>the order of the steps</b>.", topic: "symbols" },
        { q: "In the <i>Mark ≥ 50?</i> decision flowchart, a student gets <b>50</b>. What is displayed?", options: ['"Fail"', '"Pass"', '"Error"', '"50"'], answer: 1, why: "50 ≥ 50 is true (Yes): if the mark is 50 or more, <b>\"Pass\"</b> is displayed.", topic: "structures" },
        { q: "Where did Muhammad ibn Musa al-Khwarizmi work in the ninth century?", options: ["a university in Rome", "the House of Wisdom in Baghdad", "a library in Athens", "a bank in London"], answer: 1, why: "Paragraph 1: al-Khwarizmi worked at <b>the House of Wisdom in Baghdad</b>.", topic: "reading" },
        { q: "In pseudocode, what does the arrow <span class='mono'>←</span> mean in <span class='mono'>count ← count + 1</span>?", options: ["is less than", "is divided by", "becomes", "repeats"], answer: 2, why: "In pseudocode, <span class='mono'>←</span> means <b>becomes</b>.", topic: "pseudocode" },
        { q: "Which control structure carries out steps strictly one after another, in order?", options: ["sequence", "selection", "iteration", "condition"], answer: 0, why: "In a <b>sequence</b>, steps are carried out in order, one after another.", topic: "structures" }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium", intro: "Each sentence has one mistake. Tap it, then check the fix.",
      items: [
        { text: "In a flowchart, a yes or no question is drawn inside a rectangle.", wrong: "rectangle", fix: "diamond", why: "A decision (yes/no question with two exits) uses a <b>diamond</b>." },
        { text: "Input is repeated while the password is correct.", wrong: "while", fix: "until", why: "Use <b>until</b> + the condition that ends the loop." },
        { text: "In the portal login flowchart, the account is locked after two wrong attempts.", wrong: "two", fix: "three", why: "After <b>three</b> wrong attempts, the account is locked for 15 minutes." },
        { text: "If the card is valid, the PIN is checked; until, the card is returned.", wrong: "until", fix: "otherwise", why: "Use <b>otherwise</b> to introduce the alternative branch of a decision." },
        { text: "Every step of a good algorithm must be ambiguous so it has only one meaning.", wrong: "ambiguous", fix: "unambiguous", why: "<b>Unambiguous</b> means a step has only one possible meaning." },
        { text: "In the average pseudocode, average becomes total divided by four.", wrong: "four", fix: "five", why: "The algorithm reads <b>five</b> marks, so <span class='mono'>average ← total / 5</span>." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard", intro: "Fill in the words from this lecture.",
      words: [
        { word: "ALGORITHM", clue: "A finite set of clear steps that solves a problem" },
        { word: "FLOWCHART", clue: "A diagram of an algorithm with standard symbols" },
        { word: "ITERATION", clue: "Repeating one or more steps (a loop)" },
        { word: "SELECTION", clue: "Choosing a path depending on a condition" },
        { word: "CONDITION", clue: "A test that is true or false" },
        { word: "VARIABLE", clue: "A named value that can change, such as total or count" },
        { word: "DIAMOND", clue: "The flowchart shape for a yes/no decision" }
      ]
    },
    {
      type: "sort", name: "Which structure?", level: "Hard", intro: "Put each step under the control structure it belongs to.",
      groups: ["Sequence", "Selection", "Iteration"],
      items: [
        { t: "Open the app, enter your password, then select Log in.", g: 0, why: "Sequence: steps carried out in order, one after another." },
        { t: "Fill the kettle with water, then switch on the kettle.", g: 0, why: "Sequence: two steps done one after the other." },
        { t: "Insert the card, then enter the PIN.", g: 0, why: "Sequence: ordered steps with no branch or loop." },
        { t: "If the mark is 50 or more, display Pass; otherwise, display Fail.", g: 1, why: "Selection: chooses a path depending on a condition." },
        { t: "If the card has expired, return it.", g: 1, why: "Selection: tests a condition with If." },
        { t: "Do you want sugar? If yes, add it.", g: 1, why: "Selection: an optional yes/no decision." },
        { t: "Ring the bell while the count is 3 or less.", g: 2, why: "Iteration: repeats the step while a condition stays true." },
        { t: "Repeat until the password is correct or there have been three attempts.", g: 2, why: "Iteration: repeats input until an ending condition is met." },
        { t: "For each item in the basket, check the stock.", g: 2, why: "Iteration (for each): repeats the check for every item." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme", intro: "Trace the logic carefully before you choose.", draw: 5,
      items: [
        { q: "In the five-mark average pseudocode, the marks are <b>40, 50, 60, 70, 80</b>. After the <b>third</b> pass (<span class='mono'>count = 3</span>), what is <span class='mono'>total</span>?", options: ["90", "150", "220", "300"], answer: 1, why: "40 + 50 + 60 = <b>150</b> after three marks have been added.", topic: "pseudocode" },
        { q: "In the portal login flowchart, a user enters a wrong password on try 1 and the <b>right</b> password on try 2. How many times is <span class='mono'>attempts = 3?</span> checked?", options: ["never", "once", "twice", "three times"], answer: 1, why: "It is checked only after a wrong password: <b>once</b> (after try 1, when attempts is 1).", topic: "structures" },
        { q: "In the five-mark average pseudocode, what happens if you leave out the line <span class='mono'>count ← count + 1</span>?", options: ["average becomes zero immediately", "count stays 0, so the loop never ends", "the loop stops after one mark", "total cannot be added to mark"], answer: 1, why: "Without increasing <i>count</i>, <i>count = 5</i> is never true, so <b>count stays 0 and the loop never ends</b>.", topic: "pseudocode" },
        { q: "Which pair of shapes do you need for <b>Input the PIN</b> and <b>Display the new balance</b>?", options: ["two rectangles", "two parallelograms", "a rectangle and a diamond", "an oval and a circle"], answer: 1, why: "Both input and output use the input/output symbol: <b>two parallelograms</b>.", topic: "symbols" },
        { q: "Paragraph 3 of the reading text gives three everyday examples of algorithms. Which one is <b>NOT</b> in the text?", options: ["a map app finding the shortest route", "a search engine ranking web pages", "a weather forecasting app", "a bank checking whether a card payment is safe"], answer: 2, why: "Paragraph 3 lists a map app, a search engine and a bank — not <b>a weather forecasting app</b>.", topic: "reading" },
        { q: "Which sentence uses <b><i>while</i></b> accurately to describe the Slide 6 bell flowchart?", options: ["The bell rings while the count is 3 or less.", "The bell rings while the count reaches 4.", "The bell stops while the count is 1.", "The bell rings while the loop has ended."], answer: 0, why: "Use <b><i>while</i></b> + the condition that keeps the loop running: <b>The bell rings while the count is 3 or less.</b>", topic: "language" },
        { q: "When al-Khwarizmi's books on Hindu–Arabic numerals were translated into Latin, what did his name become?", options: ["Algorithmus", "Algoritmi", "Algebrus", "Alkhwari"], answer: 1, why: "Paragraph 1: when his books were translated into Latin, his name became <b>Algoritmi</b>.", topic: "reading" }
      ]
    }
  ]
};
