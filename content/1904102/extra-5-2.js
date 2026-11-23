window.EXTRA = {
  code: "5.2",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy", intro: "Choose the best answer.", draw: 5,
      items: [
        { q: "Which flowchart symbol marks <b>START</b> and <b>END</b>?", options: ["Diamond", "Rounded terminal", "Rectangle", "Parallelogram"], answer: 1, why: "A <b>rounded terminal</b> marks START and END.", topic: "symbols" },
        { q: "Which control structure runs every step <b>once, in order</b> (Problems 1–3)?", options: ["Selection", "Iteration", "Sequence", "Connector"], answer: 2, why: "In a <b>sequence</b>, every step runs once in order.", topic: "sequence" },
        { q: "What value must a running <b>total</b> (such as S or Sum) start at before a loop?", options: ["0", "1", "2", "10"], answer: 0, why: "Totals always start at <b>0</b> before the loop begins.", topic: "iteration" },
        { q: "In Problem 1, if <span class='mono'>r = 10</span>, what is <span class='mono'>AREA = 3.14 * r * r</span>?", options: ["31.4", "62.8", "314", "100"], answer: 2, why: "3.14 × 10 × 10 = <b>314</b>.", topic: "sequence" },
        { q: "In Problem 2, what Celsius value does <span class='mono'>212 °F</span> (boiling water) convert to?", options: ["0 °C", "37 °C", "100 °C", "180 °C"], answer: 2, why: "5/9 × (212 − 32) = 5/9 × 180 = <b>100 °C</b>.", topic: "sequence" },
        { q: "In Problem 3, what is <span class='mono'>C = A + B</span> for the test pair <span class='mono'>A = −3, B = 10</span>?", options: ["−13", "7", "13", "−7"], answer: 1, why: "−3 + 10 = <b>7</b>.", topic: "sequence" },
        { q: "In Problem 4, how many branches of an <span class='mono'>IF … ELSE</span> run on a single execution?", options: ["Zero", "Only one", "Both", "Depends on the loop"], answer: 1, why: "<b>Only one</b> branch runs; both branches meet again at END.", topic: "selection" }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium", intro: "Each sentence has one mistake. Tap it, then check the fix.",
      items: [
        { text: "In Problem 5, the step I = I + 2 should be drawn inside a parallelogram.", wrong: "parallelogram", fix: "rectangle", why: "I = I + 2 is a process (calculation), so it belongs in a <b>rectangle</b>." },
        { text: "In Problem 6, both the total S and the counter W should start at one before the loop.", wrong: "one", fix: "zero", why: "Totals and counters must be initialised to <b>zero</b> before the loop begins." },
        { text: "In a selection structure, both branches run before meeting again at END.", wrong: "both", fix: "one", why: "In selection, only <b>one</b> branch runs on any execution." },
        { text: "In Problem 5, the loop printing even numbers from 10 to 98 runs fifty times.", wrong: "fifty", fix: "forty-five", why: "(98 − 10) ÷ 2 + 1 = <b>45</b> (forty-five) times." },
        { text: "In Problem 6, the sum of the first k odd numbers equals twice k.", wrong: "twice k", fix: "k squared", why: "The pattern for the sum of the first k odd numbers is <b>k²</b> (5 → 25)." },
        { text: "Always trace an algorithm with normal data only and skip boundary values.", wrong: "skip", fix: "include", why: "Good test data must always <b>include</b> boundary values such as A = B or mark = 50." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard", intro: "Fill in the words from this lecture.",
      words: [
        { word: "TRACE", clue: "Run an algorithm by hand in a table using test data" },
        { word: "COUNTER", clue: "Variable like W or C that increases by 1 each pass" },
        { word: "TOTAL", clue: "Variable like S or Sum that accumulates values from 0" },
        { word: "BOUNDARY", clue: "Edge test case such as A = B or mark = 50" },
        { word: "WHILE", clue: "Pseudocode keyword that repeats steps while a condition is true" },
        { word: "RECTANGLE", clue: "Flowchart symbol used for a process like I = I + 2" },
        { word: "SEQUENCE", clue: "Structure where every step runs once, in order" }
      ]
    },
    {
      type: "sort", name: "Which structure?", level: "Hard", intro: "Put each problem or feature under its control structure.",
      groups: ["Sequence (1–3)", "Selection (4)", "Iteration (5–7)"],
      items: [
        { t: "Problem 1: calculate the area of a circle.", g: 0, why: "Problem 1 runs READ → AREA → PRINT once in order: sequence." },
        { t: "Problem 2: convert Fahrenheit to Celsius.", g: 0, why: "Problem 2 is a straight Input → Process → Output sequence." },
        { t: "Problem 3: read A and B and print their sum.", g: 0, why: "Problem 3 runs once from top to bottom with no branches or loops." },
        { t: "Problem 4: print the greater of two numbers.", g: 1, why: "Problem 4 uses IF A > B THEN … ELSE …: selection." },
        { t: "Only one of two branches runs before meeting at END.", g: 1, why: "Choosing one path from a diamond is selection." },
        { t: "Test the tie case A = B where neither number is greater.", g: 1, why: "Testing both branches and A = B checks selection boundaries." },
        { t: "Problem 5: print even numbers from 10 to 98.", g: 2, why: "Repeating PRINT I and I = I + 2 uses iteration." },
        { t: "Problem 6: accumulate odd numbers in total S and counter W.", g: 2, why: "Repeating WHILE I < n DO is iteration with counter and total." },
        { t: "Problem 7: read 25 exam scores and compute their average.", g: 2, why: "Repeating INPUT S until C = 25 is a counted loop (iteration)." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme", intro: "Precise tracing and debugging questions. Trace carefully before you choose.", draw: 5,
      items: [
        { q: "In Problem 6 with <span class='mono'>n = 9</span> and condition <span class='mono'>I &lt; n</span>, what is the final value of <b>S</b>?", options: ["9", "16", "25", "20"], answer: 1, why: "Odd numbers strictly less than 9 are 1, 3, 5, 7 (4 numbers): 4² = <b>16</b>.", topic: "iteration" },
        { q: "In Practice Task 3 (<span class='mono'>SET MAX = A</span>; two IF checks), tracing <span class='mono'>4, 9, 7</span> updates MAX how many times after <span class='mono'>SET MAX = A</span>?", options: ["0 times", "1 time", "2 times", "3 times"], answer: 1, why: "MAX starts at 4; 9 &gt; 4 updates MAX to 9 (<b>1 time</b>); 7 &gt; 9 is False.", topic: "selection" },
        { q: "In Problem 1, what check prevents a nonsensical negative radius?", options: ["IF r = 0 THEN PRINT 'Error'", "IF r < 0 THEN PRINT 'Error'", "WHILE r < 0 DO r = r + 1", "SET r = 3.14"], answer: 1, why: "Slide 5: add a decision <span class='mono'>IF r &lt; 0 THEN PRINT \"Error\"</span>.", topic: "errors" },
        { q: "In Problem 5, if 100 IS included ('between 9 and 100' inclusive of 100), how many numbers are printed?", options: ["45", "46", "47", "50"], answer: 1, why: "With <span class='mono'>I &lt;= 100</span>, 100 is printed as the <b>46th</b> even number.", topic: "iteration" },
        { q: "In Practice Task 4, what does <span class='mono'>IF mark &gt;= 50 THEN PRINT 'Pass' ELSE PRINT 'Fail'</span> output for the boundary input <span class='mono'>50</span>?", options: ["Fail", "Pass", "Error", "Nothing"], answer: 1, why: "50 ≥ 50 is True, so it prints <b>Pass</b>.", topic: "selection" },
        { q: "In Problem 7, which loop header can replace <span class='mono'>SET C = 0; WHILE C &lt; 25 DO … C = C + 1</span>?", options: ["IF C = 25 THEN", "FOR C = 1 TO 25 … END FOR", "SET C = 25 TO 1", "PRINT C = 25"], answer: 1, why: "Slide 17 Enrich it: a fixed 25-pass loop can be written with <span class='mono'>FOR C = 1 TO 25 … END FOR</span>.", topic: "iteration" },
        { q: "In Problem 2, how can you avoid whole-number truncation in <span class='mono'>5 / 9 * (F - 32)</span>?", options: ["Write (F - 32) * 5 / 9 or 5.0 / 9", "Remove the parentheses around F - 32", "Change 5 / 9 to 9 / 5", "Set F = 0 before dividing"], answer: 0, why: "Slide 7 Watch out: write <span class='mono'>5.0 / 9</span> or <span class='mono'>(F − 32) × 5 / 9</span>.", topic: "errors" }
      ]
    }
  ]
};
