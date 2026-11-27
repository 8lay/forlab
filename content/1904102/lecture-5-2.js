window.LECTURE = {
  "code": "5.2",
  "week": 5,
  "short": "Worked examples: flowcharts and pseudocode",
  "title": "Worked examples: flowcharts and pseudocode",
  "intro": "Apply sequence, selection and iteration to seven classic computing problems. Match every flowchart symbol to its line of pseudocode, trace each algorithm by hand with test and boundary data, spot common errors, and describe the logic in clear English.",
  "words": [
    "sequence",
    "selection",
    "iteration",
    "trace table",
    "counter",
    "total",
    "boundary",
    "pseudocode"
  ],
  "outcomes": [
    "<b>Read</b> a flowchart and <b>match</b> each symbol to a line of pseudocode.",
    "<b>Recognize</b> sequence, selection and iteration in seven worked problems.",
    "<b>Trace</b> an algorithm with test data in a trace table.",
    "<b>Find and correct</b> common errors in flowcharts and pseudocode.",
    "<b>Describe</b> each algorithm in clear English and <b>write</b> your own."
  ],
  "prev": {
    "href": "../lecture-5-1/",
    "label": "Lecture 5.1"
  },
  "next": {
    "href": "../lecture-6-1/",
    "label": "Lecture 6.1"
  },
  "scenes": [
    {
      "nav": "Warm-up",
      "kicker": "Warm-up",
      "title": "Sort the seven worked problems first",
      "blocks": [
        {
          "t": "p",
          "html": "For every problem in this lecture, follow five habits: read the problem, follow the flowchart from START, match each symbol to pseudocode, trace with test data, and explain it in English. Before diving in, sort the seven worked problems into <b>Sequence</b>, <b>Selection</b>, or <b>Iteration</b>."
        },
        {
          "t": "sort",
          "groups": ["Sequence (1–3)", "Selection (4)", "Iteration (5–7)"],
          "items": [
            { "t": "1. Calculate the area of a circle", "g": 0, "why": "Straight Input → Process → Output: every step runs once in order." },
            { "t": "2. Convert Fahrenheit to Celsius", "g": 0, "why": "A single formula sequence from F to C." },
            { "t": "3. Read two numbers and print their sum", "g": 0, "why": "Runs once top-to-bottom with no branches or loops." },
            { "t": "4. Print the greater of two numbers", "g": 1, "why": "Uses a decision diamond (IF A > B) to choose one of two branches." },
            { "t": "5. Print even numbers between 9 and 100", "g": 2, "why": "Repeats PRINT I and I = I + 2 while I <= 98." },
            { "t": "6. Odd numbers < n, their sum and count", "g": 2, "why": "A WHILE loop with a running total (S) and a counter (W)." },
            { "t": "7. Average of 25 exam scores", "g": 2, "why": "A counted loop reading 25 scores before dividing Sum by 25." }
          ]
        }
      ]
    },
    {
      "nav": "Symbols & keywords",
      "kicker": "Reference & snap match",
      "title": "Match every flowchart symbol to pseudocode",
      "blocks": [
        {
          "t": "p",
          "html": "Every flowchart symbol translates cleanly into a standard pseudocode keyword and a passive-voice English sentence (<i>is calculated, is printed, are repeated</i>). Lock all six pairs in with the snap-match game below."
        },
        {
          "t": "symmatch"
        },
        {
          "t": "table",
          "head": [
            "Flowchart symbol",
            "Pseudocode",
            "Say it in English"
          ],
          "rows": [
            ["<b>Terminal (rounded)</b>", "<i>START · END</i>", "<i>The algorithm starts / ends.</i>"],
            ["<b>Input/output (parallelogram)</b>", "<i>INPUT · READ · PRINT · WRITE</i>", "<i>The user enters r. The area is printed.</i>"],
            ["<b>Process (rectangle)</b>", "<i>SET I = 10 · C = A + B</i>", "<i>I is set to 10. C is calculated.</i>"],
            ["<b>Decision (diamond)</b>", "<i>IF … THEN … ELSE … END IF</i>", "<i>If A is greater than B, A is printed; otherwise, B is printed.</i>"],
            ["<b>Loop (arrow back up)</b>", "<i>WHILE … DO … END WHILE</i>", "<i>The steps are repeated while I is less than n.</i>"],
            ["<b>Connector (circle)</b>", "(no keyword)", "<i>The flowchart continues at A.</i>"]
          ]
        }
      ]
    },
    {
      "nav": "Sequence (1–3)",
      "kicker": "Live formula machines",
      "title": "Problems 1–3: circle area, thermometer & sum",
      "blocks": [
        {
          "t": "p",
          "html": "In a <b>sequence</b>, every step runs once in order. Study each problem's flowchart, pseudocode, and marginal notes below, then test all three formulas live in the formula machine underneath."
        },
        {
          "t": "flowpair",
          "id": "circle",
          "title": "Problem 1: the area of a circle",
          "tag": "SEQUENCE",
          "how": [
            "The user <b>enters</b> the radius <i>r</i>.",
            "The area <b>is calculated</b>: <span class='mono'>3.14 × r × r</span>.",
            "The result <b>is printed</b>.",
            "Every step runs <b>once</b>, in order: this is a <b>sequence</b>."
          ],
          "say": "The algorithm reads the radius, calculates the area of the circle and prints it.",
          "enrich": [
            "<b>Units:</b> if <i>r</i> is in cm, the area is in cm².",
            "<b>Accuracy:</b> use π (3.14159…) instead of 3.14 for a more exact answer.",
            "<b>Extend:</b> also calculate the circumference: <i>C = 2 × 3.14 × r</i>.",
            "<b>Check:</b> a negative radius makes no sense. Add a decision: <i>IF r &lt; 0 THEN PRINT \"Error\"</i>."
          ]
        },
        {
          "t": "flowpair",
          "id": "temp",
          "title": "Problem 2: Fahrenheit to Celsius",
          "tag": "SEQUENCE",
          "how": [
            "The user <b>enters</b> a temperature in Fahrenheit (<i>F</i>).",
            "32 <b>is subtracted</b> from <i>F</i>, and the result <b>is multiplied</b> by 5/9.",
            "The temperature in Celsius (<i>C</i>) <b>is printed</b>."
          ],
          "say": "The algorithm converts a temperature from Fahrenheit to Celsius.",
          "enrich": [
            "<b>Test data:</b> 212 °F (water boils) → 100 °C; 32 °F (water freezes) → 0 °C.",
            "<b>Watch out:</b> in some languages <b>5 / 9 = 0</b> (whole-number division). Write <i>5.0 / 9</i> or <i>(F − 32) × 5 / 9</i>.",
            "<b>Extend:</b> write the reverse algorithm: <i>F = 9 / 5 × C + 32</i>.",
            "−40 is the same in both scales."
          ]
        },
        {
          "t": "flowpair",
          "id": "sum",
          "title": "Problem 3: the sum of two numbers",
          "tag": "SEQUENCE",
          "how": [
            "The user <b>enters</b> two numbers, <i>A</i> and <i>B</i>.",
            "Their sum <b>is stored</b> in <i>C</i>.",
            "<i>C</i> <b>is printed</b>."
          ],
          "say": "The algorithm reads two numbers, adds them and prints their sum.",
          "enrich": [
            "<b>Extend 1:</b> print the <b>average</b> too: <i>AV = (A + B) / 2</i>.",
            "<b>Extend 2:</b> print the sum, difference, product and quotient.",
            "<b>Watch out:</b> for the quotient, <i>B</i> must not be 0. Which structure do you need? (<b>selection</b>)",
            "<b>Good test data:</b> positive, negative, zero and decimal values."
          ]
        },
        {
          "t": "formulalab"
        }
      ]
    },
    {
      "nav": "Selection (4)",
      "kicker": "Decision gate",
      "title": "Problem 4: the greater of two numbers (and the A = B trap)",
      "blocks": [
        {
          "t": "p",
          "html": "In <b>selection</b>, a diamond splits flow into True and False paths — only <b>one</b> branch runs, and both meet again at END. Study the flowchart and pseudocode, then drop the slide test pairs <span class='mono'>(8, 3)</span>, <span class='mono'>(2, 9)</span> and the sneaky boundary tie <span class='mono'>(4, 4)</span> through the gate below."
        },
        {
          "t": "flowpair",
          "id": "greater",
          "title": "Problem 4: the greater of two numbers",
          "tag": "SELECTION (DECISION)",
          "how": [
            "The user <b>enters</b> two numbers.",
            "The algorithm <b>checks whether</b> A is greater than B.",
            "<b>If</b> it is, A <b>is printed</b>; <b>otherwise</b>, B <b>is printed</b>.",
            "Only <b>one</b> branch runs. Both branches meet again at END."
          ],
          "say": "If A is greater than B, the algorithm prints A; otherwise, it prints B.",
          "enrich": [
            "<b>Equal values:</b> for 4 and 4, the algorithm prints 4, but neither number is greater.",
            "<b>Improve it:</b> add a second decision: <i>IF A = B THEN PRINT \"Equal\"</i>.",
            "<b>Extend:</b> find the greatest of <b>three</b> numbers (see the practice set).",
            "<b>Good test data</b> covers every branch and the <b>boundary</b> (A = B)."
          ]
        },
        {
          "t": "branchgate"
        }
      ]
    },
    {
      "nav": "Iteration: Evens (5)",
      "kicker": "Live loop odometer",
      "title": "Problem 5: even numbers between 9 and 100",
      "blocks": [
        {
          "t": "p",
          "html": "Starting at <span class='mono'>I = 10</span> (the first even number after 9), the loop prints <span class='mono'>I</span> and runs <span class='mono'>I = I + 2</span> while <span class='mono'>I &lt;= 98</span> — stopping only when <span class='mono'>I</span> hits 100 after 45 passes. Review the flowchart and pseudocode, then run the odometer below."
        },
        {
          "t": "flowpair",
          "id": "evens",
          "title": "Problem 5: even numbers between 9 and 100",
          "tag": "ITERATION (LOOP)",
          "how": [
            "<b>I</b> starts at 10, the first even number after 9.",
            "I <b>is printed</b>, then <b>increased by 2</b>.",
            "The steps <b>are repeated while</b> I is less than or equal to 98.",
            "When I becomes 100, the loop <b>stops</b>."
          ],
          "say": "The algorithm prints the even numbers from 10 to 98.",
          "enrich": [
            "<b>Symbol check:</b> <i>I = I + 2</i> is a <b>process</b>, not input/output.",
            "<b>Boundary:</b> is 100 \"between 9 and 100\"? If yes, use <i>I &lt;= 100</i>.",
            "<b>Count:</b> (98 − 10) ÷ 2 + 1 = <b>45</b> numbers.",
            "<b>Extend:</b> print the <b>odd</b> numbers between 0 and 50: start at 1."
          ]
        },
        {
          "t": "loopmeter"
        }
      ]
    },
    {
      "nav": "Counter & total (6)",
      "kicker": "Worked trace + geometric proof",
      "title": "Problem 6: odd numbers < n, running total S & counter W",
      "blocks": [
        {
          "t": "p",
          "html": "Problem 6 introduces the classic <b>total + counter</b> duo inside a <span class='mono'>WHILE I &lt; n DO</span> loop: both <span class='mono'>S</span> (total) and <span class='mono'>W</span> (counter) must start at <b>0</b> before the loop. Step through <span class='mono'>n = 10</span> (and compare the boundary <span class='mono'>n = 9</span>, where <span class='mono'>I &lt; n</span> excludes 9), then build the geometric <b>k²</b> proof below."
        },
        {
          "t": "tracelab",
          "problems": ["odds"]
        },
        {
          "t": "flowpair",
          "onlyNotes": true,
          "title": "Problem 6 notes",
          "tag": "ITERATION + COUNTER + TOTAL",
          "how": [
            "<b>S</b> is a <b>total</b> (sum); <b>W</b> is a <b>counter</b>; <b>I</b> is the current odd number.",
            "<b>While</b> I is less than n, I <b>is printed</b>, <b>added</b> to S and <b>counted</b> in W.",
            "I <b>increases by 2</b> (1, 3, 5 …).",
            "After the loop, S and W <b>are printed</b>."
          ],
          "say": "The algorithm prints the odd numbers below n, then their sum and how many there are.",
          "enrich": [
            "<b>Why initialise?</b> S and W must start at <b>0</b>, or the total and count are wrong.",
            "<b>Condition check:</b> with n = 9, <i>I &lt;= n</i> prints 9; <i>I &lt; n</i> does not.",
            "<b>Pattern:</b> the sum of the first k odd numbers is <b>k²</b> (5 numbers → 25).",
            "<b>Extend:</b> also print the <b>average</b>: <i>AV = S / W</i> (if W &gt; 0)."
          ]
        },
        {
          "t": "oddgrid"
        }
      ]
    },
    {
      "nav": "Counted loop (7)",
      "kicker": "Fill the trace table",
      "title": "Problem 7: average of 25 exam scores (test small first!)",
      "blocks": [
        {
          "t": "p",
          "html": "Tracing 25 scores by hand is tedious — smart developers trace with <b>3 scores</b> (70, 85, 90) first, verify the exit condition and average, and then restore 25 (or generalise to <span class='mono'>N</span>). Study the flowchart and pseudocode below, then fill in the four missing trace cells."
        },
        {
          "t": "flowpair",
          "id": "scores25",
          "title": "Problem 7: the average of 25 exam scores",
          "tag": "ITERATION (COUNTED LOOP)",
          "how": [
            "<b>Sum</b> and the counter <b>C</b> are set to 0.",
            "A score <b>is entered</b> and <b>added</b> to Sum; C <b>increases by 1</b>.",
            "The steps <b>are repeated until</b> C equals 25.",
            "Then the average <b>is calculated</b> and <b>printed</b>."
          ],
          "say": "The algorithm reads 25 scores, adds them up and prints their average.",
          "enrich": [
            "<b>Test small:</b> trace with 3 values, then change 3 back to 25.",
            "<b>Generalise:</b> read <b>N</b> first and use <i>WHILE C &lt; N</i> and <i>Av = Sum / N</i>.",
            "<b>Extend:</b> count the scores <b>≥ 50</b> (a counter inside an IF).",
            "<b>FOR loop:</b> <i>FOR C = 1 TO 25 … END FOR</i>."
          ]
        },
        {
          "t": "tracefill"
        }
      ]
    },
    {
      "nav": "Debug & explain",
      "kicker": "Bugs & clear English",
      "title": "Fix common errors & polish your spoken explanations",
      "blocks": [
        {
          "t": "p",
          "html": "Toggle each classic bug below to see the exact fix, then repair the spoken English descriptions so they use <i>while</i>, <i>until</i>, and passive voice accurately."
        },
        {
          "t": "comparelab",
          "mode": "transform",
          "kicker": "Bug → Fix",
          "title": "Four classic flowchart & pseudocode mistakes",
          "toggleLabel": "Fix the error ⇄",
          "cases": [
            {
              "label": "1. Integer division",
              "goLabel": "Apply fix ⇄",
              "backLabel": "← Show bug",
              "before": {
                "tag": "Buggy formula (Problem 2)",
                "join": "→",
                "tokens": [
                  { "text": "C = 5 / 9 * (F - 32)", "note": "5 / 9 = 0 in integer math!", "role": "obj" },
                  { "text": "Output: 0", "note": "wrong for every F", "role": "aux" }
                ],
                "why": "In languages with whole-number division, <b>5 / 9</b> truncates to <b>0</b> before multiplying by (F − 32)."
              },
              "after": {
                "tag": "Fixed formula (two safe options)",
                "lanes": [
                  {
                    "label": "Option A · Use decimal 5.0",
                    "tone": "mint",
                    "join": "→",
                    "tokens": [
                      { "text": "C = 5.0 / 9 * (F - 32)", "note": "floating-point division", "role": "verb" },
                      { "text": "212 °F → 100 °C", "note": "exact result", "role": "subj" }
                    ]
                  },
                  {
                    "label": "Option B · Multiply before dividing",
                    "tone": "blue",
                    "join": "→",
                    "tokens": [
                      { "text": "C = (F - 32) * 5 / 9", "note": "numerator multiplied first", "role": "verb" },
                      { "text": "212 °F → 100 °C", "note": "exact result", "role": "subj" }
                    ]
                  }
                ],
                "why": "Using <b>5.0 / 9</b> or multiplying first preserves the decimal value so 212 °F → <b>100 °C</b>."
              }
            },
            {
              "label": "2. Wrong symbol",
              "goLabel": "Apply fix ⇄",
              "backLabel": "← Show bug",
              "before": {
                "tag": "Buggy flowchart (Problem 5)",
                "join": "→",
                "tokens": [
                  { "text": "Parallelogram", "note": "Input / Output shape", "role": "obj" },
                  { "text": "I = I + 2", "note": "calculation inside I/O!", "role": "aux" }
                ],
                "why": "Parallelograms are strictly for <b>INPUT / READ / PRINT / WRITE</b>, never for arithmetic updates."
              },
              "after": {
                "tag": "Fixed symbol",
                "join": "→",
                "tokens": [
                  { "text": "Rectangle", "note": "Process shape", "role": "verb" },
                  { "text": "I = I + 2", "note": "calculation / assignment", "role": "subj" }
                ],
                "why": "Any calculation or variable update such as <span class='mono'>I = I + 2</span> belongs in a <b>process rectangle</b>."
              }
            },
            {
              "label": "3. Missing initialisation",
              "goLabel": "Apply fix ⇄",
              "backLabel": "← Show bug",
              "before": {
                "tag": "Buggy loop (Problems 6–7)",
                "join": "→",
                "tokens": [
                  { "text": "WHILE I < n DO", "note": "S and W never set!", "role": "obj" },
                  { "text": "S = S + I", "note": "undefined starting value", "role": "aux" }
                ],
                "why": "Without setting totals and counters before the loop, <span class='mono'>S + I</span> starts from undefined data."
              },
              "after": {
                "tag": "Initialised before loop",
                "join": "→",
                "tokens": [
                  { "text": "SET S = 0", "note": "total starts at 0", "role": "verb" },
                  { "text": "SET W = 0", "note": "counter starts at 0", "role": "verb" },
                  { "text": "WHILE I < n DO", "note": "safe accumulation", "role": "subj" }
                ],
                "why": "<b>Totals start at 0</b> and <b>counters start at 0</b> before the loop, then increase inside the loop."
              }
            },
            {
              "label": "4. Boundary oversight",
              "goLabel": "Apply fix ⇄",
              "backLabel": "← Show bug",
              "before": {
                "tag": "Two boundary traps (Problems 4 & 6)",
                "lanes": [
                  {
                    "label": "Problem 4 · Equal inputs (tie)",
                    "tone": "rose",
                    "join": "→",
                    "tokens": [
                      { "text": "A = 4, B = 4", "note": "equal pair", "role": "obj" },
                      { "text": "A > B is False", "note": "silently prints 4", "role": "aux" }
                    ]
                  },
                  {
                    "label": "Problem 6 · Strict loop bound",
                    "tone": "purple",
                    "join": "→",
                    "tokens": [
                      { "text": "n = 9", "note": "odd upper limit", "role": "obj" },
                      { "text": "WHILE I < 9", "note": "excludes 9, stops at 7", "role": "aux" }
                    ]
                  }
                ],
                "why": "Boundary values (equal numbers, exact upper limits, negative inputs, division by 0) expose silent logic flaws."
              },
              "after": {
                "tag": "Boundaries handled explicitly",
                "lanes": [
                  {
                    "label": "Problem 4 · Handle tie",
                    "tone": "mint",
                    "join": "→",
                    "tokens": [
                      { "text": "IF A = B", "note": "check equality first", "role": "verb" },
                      { "text": "PRINT \"Equal\"", "note": "clear tie output", "role": "subj" }
                    ]
                  },
                  {
                    "label": "Problem 6 · Match specification",
                    "tone": "blue",
                    "join": "→",
                    "tokens": [
                      { "text": "Check < vs <=", "note": "strict vs inclusive", "role": "verb" },
                      { "text": "Trace n = 9", "note": "verify final pass", "role": "subj" }
                    ]
                  }
                ],
                "why": "Always include <b>boundary values</b> in your trace table before writing a single line of real code."
              }
            }
          ]
        },
        {
          "t": "surgery",
          "items": [
            { "text": "The steps are repeated until I is less than n.", "wrong": "until", "fix": "while", "why": "Use <b>while</b> with the condition that keeps the loop running (<i>while I is less than n</i>)." },
            { "text": "In Problem 6, each odd number is added with the running total S.", "wrong": "with", "fix": "to", "why": "We say a value <b>is added to</b> a total (<i>I is added to S</i>)." },
            { "text": "In a selection structure, both branches run before meeting again at END.", "wrong": "both", "fix": "one", "why": "Only <b>one</b> branch runs on any execution; both paths rejoin at END." }
          ]
        }
      ]
    },
    {
      "nav": "Practice: 6 tasks",
      "kicker": "Individual → Pairs · 30 min",
      "title": "Practice: draw, write and trace",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "For each of the <b>6 tasks</b> below, <b>draw</b> the flowchart and <b>write</b> the pseudocode.",
            "<b>Trace</b> each algorithm using the test data shown in brackets.",
            "<b>Describe</b> two of your algorithms aloud to your partner in clear English."
          ],
          "foot": "<b>Expected output:</b> six flowcharts, six pseudocode answers and six traces."
        },
        {
          "t": "reveal",
          "cta": "Show model answer & trace",
          "items": [
            {
              "q": "1. Area and perimeter of a rectangle (test: <span class='mono'>L = 6, W = 4</span>)",
              "a": "<b>Model answer → Area = 24, Perimeter = 20</b><br><span class='mono'>START<br>INPUT L, W<br>AREA = L * W<br>P = 2 * (L + W)<br>PRINT AREA, P<br>END</span><br>Trace: L = 6, W = 4 → AREA = 6 × 4 = <b>24</b>, P = 2 × (6 + 4) = <b>20</b>."
            },
            {
              "q": "2. Celsius to Fahrenheit: <span class='mono'>F = 9/5 × C + 32</span> (test: <span class='mono'>C = 25</span>)",
              "a": "<b>Model answer → F = 77</b><br><span class='mono'>START<br>INPUT C<br>F = 9 / 5 * C + 32<br>PRINT F<br>END</span><br>Trace: C = 25 → 9/5 × 25 + 32 = 45 + 32 = <b>77</b>."
            },
            {
              "q": "3. The greatest of three numbers (test: <span class='mono'>4, 9, 7</span>)",
              "a": "<b>Model answer → MAX = 9</b><br><span class='mono'>START<br>INPUT A, B, C<br>SET MAX = A<br>IF B &gt; MAX THEN SET MAX = B END IF<br>IF C &gt; MAX THEN SET MAX = C END IF<br>PRINT MAX<br>END</span><br>Trace: MAX = 4 → 9 &gt; 4 (MAX = 9) → 7 &gt; 9 False → prints <b>9</b>."
            },
            {
              "q": "4. Pass or fail: print <i>Pass</i> if mark ≥ 50, else <i>Fail</i> (test: <span class='mono'>49, 50</span>)",
              "a": "<b>Model answer → 49: Fail, 50: Pass</b><br><span class='mono'>START<br>INPUT mark<br>IF mark &gt;= 50 THEN<br>&nbsp;&nbsp;PRINT \"Pass\"<br>ELSE<br>&nbsp;&nbsp;PRINT \"Fail\"<br>END IF<br>END</span><br>Trace: 49 ≥ 50 False → <b>Fail</b>; 50 ≥ 50 True (boundary!) → <b>Pass</b>."
            },
            {
              "q": "5. Print the multiples of 5 from 5 to 50 and their sum",
              "a": "<b>Model answer → 5, 10, 15 … 50; sum = 275</b><br><span class='mono'>START<br>SET I = 5<br>SET S = 0<br>WHILE I &lt;= 50 DO<br>&nbsp;&nbsp;PRINT I<br>&nbsp;&nbsp;S = S + I<br>&nbsp;&nbsp;I = I + 5<br>END WHILE<br>PRINT S<br>END</span><br>Trace: 10 passes (5 + 10 + … + 50) → sum = <b>275</b>."
            },
            {
              "q": "6. Read N marks; print the average and how many are ≥ 50 (test: <span class='mono'>N = 4: 45, 80, 62, 30</span>)",
              "a": "<b>Model answer → Average = 54.25, Pass count = 2</b><br><span class='mono'>START<br>INPUT N<br>SET Sum = 0 · SET P = 0 · SET C = 0<br>WHILE C &lt; N DO<br>&nbsp;&nbsp;INPUT M<br>&nbsp;&nbsp;Sum = Sum + M<br>&nbsp;&nbsp;IF M &gt;= 50 THEN P = P + 1 END IF<br>&nbsp;&nbsp;C = C + 1<br>END WHILE<br>Av = Sum / N<br>PRINT Av, P<br>END</span><br>Trace: Sum = 45 + 80 + 62 + 30 = 217; Av = 217 / 4 = <b>54.25</b>; marks ≥ 50 are 80 and 62 → <b>P = 2</b>."
            }
          ]
        }
      ]
    },
    {
      "extra": true,
      "nav": "Summary",
      "kicker": "Wrap-up",
      "title": "Summary and exit question",
      "blocks": [
        {
          "t": "list",
          "items": [
            "<b>Sequence</b> (Problems 1–3): every step runs once, in order.",
            "<b>Selection</b> (Problem 4): a decision chooses <b>one</b> of two branches.",
            "<b>Iteration</b> (Problems 5–7): steps repeat <b>while</b> a condition is true.",
            "<b>Totals</b> start at 0 and <b>counters</b> increase by 1.",
            "<b>Trace</b> with test data, including <b>boundary</b> values, before you code."
          ]
        },
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "icon": "🚪",
              "title": "Exit question",
              "tone": "dark",
              "html": "Describe <b>Problem 6</b> in <b>two</b> sentences, using <i>while</i> and <i>is added to</i>.<br><small><i>Model: The algorithm sets S and W to 0 and I to 1, and while I is less than n, I is printed, I is added to S, W increases by 1 and I increases by 2. After the loop ends, the total S and the count W are printed.</i></small>"
            },
            {
              "icon": "🏠",
              "title": "Next steps",
              "tone": "sun",
              "list": [
                "Complete all six practice tasks (flowcharts, pseudocode and traces).",
                "Explain one flowchart aloud to a partner in clear English.",
                "Next: Week 5, networking terminology."
              ]
            }
          ]
        }
      ]
    }
  ],
  "summaryPage": "summary/",
  "summaryDeck": [
    {
      "t": "pairs",
      "kicker": "Symbols → Pseudocode",
      "title": "Match every <em>symbol</em> to its <em>keyword</em>",
      "lead": "Every worked flowchart translates line-by-line into clean pseudocode and passive English.",
      "items": [
        ["Terminal (rounded)", "START · END — The algorithm starts / ends."],
        ["Parallelogram (I/O)", "INPUT · READ · PRINT · WRITE — The user enters r. The area is printed."],
        ["Rectangle (process)", "SET I = 10 · C = A + B — I is set to 10. C is calculated."],
        ["Diamond (decision)", "IF … THEN … ELSE … END IF — Only one branch runs."],
        ["Loop arrow back up", "WHILE … DO … END WHILE — Steps repeat while a condition is true."],
        ["Connector (circle)", "(no keyword) — The flowchart continues at A."]
      ],
      "note": "Always double-check symbols: updates like <b>I = I + 2</b> belong in a <b>rectangle</b>, never a parallelogram."
    },
    {
      "t": "flip",
      "kicker": "Three structures",
      "title": "The seven worked problems by <em>structure</em>",
      "lead": "Tap each card to check which problems use it and the key enrichment lesson.",
      "items": [
        ["Sequence (Problems 1–3)", "Circle area · °F → °C · Sum of two numbers", "Watch out for 5/9 integer division and negative or zero inputs"],
        ["Selection (Problem 4)", "Greater of two numbers (IF A > B)", "Test both branches AND the boundary where A = B"],
        ["Iteration (Problem 5)", "Even numbers 10 to 98 (45 passes)", "I = I + 2 is a process; count = (98 − 10) ÷ 2 + 1 = 45"],
        ["Counter + Total (Problems 6–7)", "Odd numbers < n · Average of 25 scores", "Initialise totals and counters to 0; test small (3 scores) first"]
      ]
    },
    {
      "t": "steps",
      "kicker": "Problem 6 trace (n = 10)",
      "title": "Watch <em>I</em>, <em>S</em> (total) and <em>W</em> (counter) move",
      "lead": "Initialise S = 0, W = 0, I = 1, then trace every pass of WHILE I < 10 DO.",
      "items": [
        "I = 1 (&lt; 10): PRINT 1 → S = 1, W = 1, I = 3",
        "I = 3 (&lt; 10): PRINT 3 → S = 4, W = 2, I = 5",
        "I = 5 (&lt; 10): PRINT 5 → S = 9, W = 3, I = 7",
        "I = 7 (&lt; 10): PRINT 7 → S = 16, W = 4, I = 9",
        "I = 9 (&lt; 10): PRINT 9 → S = 25, W = 5, I = 11",
        "I = 11 (11 &lt; 10 is No): stop → PRINT S (25), PRINT W (5)"
      ],
      "note": "Pattern: the sum of the first <i>k</i> odd numbers is always <b>k²</b> (5 odd numbers → <b>25</b>)."
    },
    {
      "t": "steps",
      "kicker": "Problem 7 small test",
      "title": "Test a 25-score loop with <em>3 scores</em> first",
      "lead": "Set Sum = 0 and C = 0, trace 70, 85 and 90, then change 3 back to 25.",
      "items": [
        "Score 1 = 70 → Sum = 70, C = 1 (C = 3? No → repeat)",
        "Score 2 = 85 → Sum = 155, C = 2 (C = 3? No → repeat)",
        "Score 3 = 90 → Sum = 245, C = 3 (C = 3? Yes → exit loop)",
        "After loop: Av = 245 / 3 = <b>81.67</b> → PRINT 81.67"
      ],
      "note": "Generalise by reading <b>N</b> first (WHILE C &lt; N; Av = Sum / N), or write a counted <b>FOR C = 1 TO 25</b> loop."
    },
    {
      "t": "pairs",
      "kicker": "Common errors",
      "title": "Catch these <em>four bugs</em> while tracing",
      "lead": "Good test data — including negative, zero, decimal and boundary values — catches bugs before coding.",
      "items": [
        ["5 / 9 * (F - 32)", "Can give 0 in integer division — write <b>5.0 / 9</b> or <b>(F − 32) × 5 / 9</b>"],
        ["I = I + 2 in parallelogram", "Wrong symbol — variable updates use a <b>process rectangle</b>"],
        ["Missing SET S = 0", "Uninitialised total or counter gives wrong results — <b>start at 0</b>"],
        ["Skipping A = B or I = n", "Boundary bugs stay hidden — always test <b>equal & edge values</b>"]
      ]
    },
    {
      "t": "exit",
      "kicker": "Exit question",
      "title": "Describe <em>Problem 6</em> in clear English",
      "q": "Which two-sentence description accurately explains <b>Problem 6</b> using <i>while</i> and <i>is added to</i>?",
      "options": [
        {
          "text": "The algorithm sets S and W to 0 and I to 1, and while I is less than n, I is printed, I is added to S, W increases by 1 and I increases by 2. After the loop ends, S and W are printed.",
          "right": true,
          "why": "Exact match: initialises S, W and I, uses <i>while</i> for the loop condition, <i>is added to</i> for S = S + I, and prints S and W after the loop."
        },
        {
          "text": "While I is greater than n, I is added to W and S increases by 1. Then n is printed before the loop starts.",
          "right": false,
          "why": "Wrong condition (it should be I < n) and swaps the roles of the total S and the counter W."
        },
        {
          "text": "The algorithm reads n once, prints every even number while I is less than n, and I is added to n at each step.",
          "right": false,
          "why": "Problem 6 prints odd numbers starting at 1 (not even numbers) and adds I to S (not to n)."
        },
        {
          "text": "If I is less than n, I is added to S once and the algorithm stops immediately without repeating.",
          "right": false,
          "why": "Problem 6 uses iteration (a WHILE loop), not a single IF decision."
        }
      ],
      "answer": "Initialise S = 0, W = 0 and I = 1; while I is less than n, I is printed, I is added to S, W increases by 1 and I increases by 2; finally S and W are printed."
    }
  ],
  "quizSize": 12,
  "quiz": [
    {
      "topic": "symbols",
      "q": "Which flowchart symbol matches the pseudocode keywords <b>INPUT, READ, PRINT, WRITE</b>?",
      "options": [
        "Rectangle (process)",
        "Parallelogram (input/output)",
        "Diamond (decision)",
        "Circle (connector)"
      ],
      "answer": 1,
      "why": "All input and output operations (INPUT, READ, PRINT, WRITE) use a <b>parallelogram</b>."
    },
    {
      "topic": "symbols",
      "q": "In a flowchart, what does a <b>circle</b> connector symbol indicate?",
      "options": [
        "The algorithm starts or ends",
        "A decision splits into two branches",
        "The flowchart continues at a matching label such as A",
        "A variable is set to zero"
      ],
      "answer": 2,
      "why": "A circle is a <b>connector</b> (no pseudocode keyword): <i>The flowchart continues at A.</i>"
    },
    {
      "topic": "sequence",
      "q": "In Problem 1 (<span class='mono'>AREA = 3.14 * r * r</span>), what is printed when the test input is <span class='mono'>r = 5</span>?",
      "options": [
        "15.7",
        "31.4",
        "78.5",
        "314"
      ],
      "answer": 2,
      "why": "3.14 × 5 × 5 = 3.14 × 25 = <b>78.5</b>."
    },
    {
      "topic": "sequence",
      "q": "In Problem 2 (<span class='mono'>C = 5/9 × (F − 32)</span>), what Celsius temperature is printed for <span class='mono'>F = 98.6</span>?",
      "options": [
        "32",
        "37",
        "40",
        "100"
      ],
      "answer": 1,
      "why": "5/9 × (98.6 − 32) = 5/9 × 66.6 = <b>37</b> °C (normal human body temperature)."
    },
    {
      "topic": "sequence",
      "q": "In Problem 2, which temperature has the <b>exact same numerical value</b> in both Fahrenheit and Celsius?",
      "options": [
        "0",
        "32",
        "−40",
        "100"
      ],
      "answer": 2,
      "why": "5/9 × (−40 − 32) = 5/9 × (−72) = <b>−40</b>."
    },
    {
      "topic": "sequence",
      "q": "If you extend Problem 3 to also print the <b>quotient</b> <span class='mono'>A / B</span>, which control structure is needed to prevent dividing by zero?",
      "options": [
        "Sequence only",
        "Selection (IF B = 0 …)",
        "A counted FOR loop",
        "A circle connector"
      ],
      "answer": 1,
      "why": "You need <b>selection</b> to check whether B is 0 before dividing."
    },
    {
      "topic": "selection",
      "q": "In Problem 4 (<span class='mono'>IF A &gt; B THEN PRINT A ELSE PRINT B</span>), what happens when <span class='mono'>A = 4</span> and <span class='mono'>B = 4</span>?",
      "options": [
        "A > B is True, so it prints A = 4",
        "A > B is False, so it prints B = 4",
        "It prints 'Equal' automatically",
        "Both PRINT A and PRINT B run"
      ],
      "answer": 1,
      "why": "4 &gt; 4 is <b>False</b>, so the ELSE branch runs and prints B = 4 — even though neither number is greater. Only one branch runs."
    },
    {
      "topic": "iteration",
      "q": "In Problem 5 (even numbers between 9 and 100), what value of <b>I</b> finally makes <span class='mono'>I &lt;= 98</span> turn False and stop the loop?",
      "options": [
        "98",
        "99",
        "100",
        "102"
      ],
      "answer": 2,
      "why": "On pass 45, 98 is printed and I = 98 + 2 becomes <b>100</b>; 100 ≤ 98 is No, so the loop stops."
    },
    {
      "topic": "iteration",
      "q": "How many times does the loop in Problem 5 run to print 10, 12, 14 … 98?",
      "options": [
        "44 times",
        "45 times",
        "46 times",
        "50 times"
      ],
      "answer": 1,
      "why": "(98 − 10) ÷ 2 + 1 = <b>45</b> passes."
    },
    {
      "topic": "iteration",
      "q": "In Problem 6 (odd numbers less than n), what are the final printed values of <b>S</b> and <b>W</b> when <span class='mono'>n = 10</span>?",
      "options": [
        "S = 16, W = 4",
        "S = 25, W = 5",
        "S = 30, W = 5",
        "S = 25, W = 9"
      ],
      "answer": 1,
      "why": "The odd numbers below 10 are 1, 3, 5, 7, 9: count <b>W = 5</b> and sum <b>S = 25</b>."
    },
    {
      "topic": "iteration",
      "q": "In Problem 6, what is the mathematical pattern for the sum <b>S</b> of the first <i>k</i> odd numbers?",
      "options": [
        "2k",
        "k + 1",
        "k²",
        "k × (k + 1)"
      ],
      "answer": 2,
      "why": "1 = 1², 1+3 = 4 = 2², 1+3+5 = 9 = 3², 1+3+5+7+9 = 25 = <b>5²</b> (k²)."
    },
    {
      "topic": "iteration",
      "q": "In Problem 6, what changes if <span class='mono'>n = 9</span> and you use <span class='mono'>I &lt; n</span> instead of <span class='mono'>I &lt;= n</span>?",
      "options": [
        "I < n prints 9, while I <= n stops at 7",
        "I <= n prints 9, while I < n stops at 7",
        "Both conditions print the exact same numbers",
        "I < n causes an infinite loop"
      ],
      "answer": 1,
      "why": "At I = 9, 9 &lt;= 9 is True (prints 9), whereas 9 &lt; 9 is False (stops after printing 7)."
    },
    {
      "topic": "iteration",
      "q": "In Problem 7's small trace with 3 scores (<b>70, 85, 90</b>), what are <b>Sum</b> and <b>Av</b>?",
      "options": [
        "Sum = 235, Av = 78.33",
        "Sum = 245, Av = 81.67",
        "Sum = 255, Av = 85.00",
        "Sum = 245, Av = 9.80"
      ],
      "answer": 1,
      "why": "70 + 85 + 90 = <b>245</b>, and 245 ÷ 3 = <b>81.67</b>."
    },
    {
      "topic": "iteration",
      "q": "How do you generalise Problem 7 so it works for <b>any</b> number of scores instead of always 25?",
      "options": [
        "Remove the counter C completely",
        "Read N first, loop WHILE C < N, and divide Sum by N",
        "Set Sum = 25 before the loop starts",
        "Move Av = Sum / 25 inside the loop"
      ],
      "answer": 1,
      "why": "Read <b>N</b> first, repeat <span class='mono'>WHILE C &lt; N</span>, and compute <span class='mono'>Av = Sum / N</span> after the loop."
    },
    {
      "topic": "practice",
      "q": "In Practice Task 1 (rectangle with <span class='mono'>L = 6, W = 4</span>), what values are printed for <b>AREA</b> and <b>P</b>?",
      "options": [
        "AREA = 24, P = 10",
        "AREA = 24, P = 20",
        "AREA = 20, P = 24",
        "AREA = 10, P = 24"
      ],
      "answer": 1,
      "why": "AREA = 6 × 4 = <b>24</b>, and P = 2 × (6 + 4) = <b>20</b>."
    },
    {
      "topic": "practice",
      "q": "In Practice Task 2 (<span class='mono'>F = 9 / 5 * C + 32</span>), what Fahrenheit value is printed for <span class='mono'>C = 25</span>?",
      "options": [
        "57",
        "77",
        "82",
        "45"
      ],
      "answer": 1,
      "why": "9/5 × 25 + 32 = 45 + 32 = <b>77</b> °F."
    },
    {
      "topic": "practice",
      "q": "In Practice Task 5 (multiples of 5 from 5 to 50), what is the final sum <b>S</b>?",
      "options": [
        "225",
        "250",
        "275",
        "500"
      ],
      "answer": 2,
      "why": "5 + 10 + 15 + 20 + 25 + 30 + 35 + 40 + 45 + 50 = <b>275</b>."
    },
    {
      "topic": "practice",
      "q": "In Practice Task 6 (<span class='mono'>N = 4: 45, 80, 62, 30</span>), what are the average and the count of marks ≥ 50?",
      "options": [
        "Average = 54.25, count = 2",
        "Average = 54.25, count = 3",
        "Average = 55.25, count = 2",
        "Average = 71.00, count = 2"
      ],
      "answer": 0,
      "why": "(45 + 80 + 62 + 30) ÷ 4 = 217 ÷ 4 = <b>54.25</b>; only 80 and 62 are ≥ 50, so <b>P = 2</b>."
    },
    {
      "topic": "practice",
      "q": "If Practice task 5 used WHILE I < 50 instead of I <= 50, what would the final sum S be?",
      "options": [
        "275",
        "225",
        "250",
        "230"
      ],
      "answer": 1,
      "why": "5 + 10 + … + 45 = 225: 50 is not less than 50, so it is not added."
    },
    {
      "topic": "symbols",
      "q": "Which pseudocode goes with the decision (diamond) symbol?",
      "options": [
        "WHILE … DO … END WHILE",
        "IF … THEN … ELSE … END IF",
        "INPUT · READ · PRINT · WRITE",
        "START · END"
      ],
      "answer": 1,
      "why": "Decision (diamond): IF … THEN … ELSE … END IF."
    },
    {
      "topic": "errors",
      "q": "Which spoken description is correct?",
      "options": [
        "The steps are repeated until I is less than n.",
        "Each odd number is added with the total S.",
        "The steps are repeated while I is less than n.",
        "In a selection, both branches run before END."
      ],
      "answer": 2,
      "why": "while + the condition that keeps the loop running; a value is added to a total; only one branch of a selection runs."
    },
    {
      "topic": "iteration",
      "q": "Problem 6 (odd numbers less than n) runs with n = 7. What are the final S and W?",
      "options": [
        "S = 16, W = 4",
        "S = 9, W = 4",
        "S = 12, W = 3",
        "S = 9, W = 3"
      ],
      "answer": 3,
      "why": "I < 7 gives 1, 3 and 5: S = 9 and W = 3. 7 itself is not less than 7."
    },
    {
      "topic": "iteration",
      "q": "In Problem 5 (even numbers between 9 and 100), why does I start at 10?",
      "options": [
        "10 is the number of passes",
        "10 is the first even number after 9",
        "the loop must run exactly 10 times",
        "I = I + 2 needs a starting value of 10"
      ],
      "answer": 1,
      "why": "I = 10 is the first even number after 9; the loop then adds 2 each time."
    },
    {
      "topic": "practice",
      "q": "Practice task 6 runs with N = 3 and the marks 50, 49 and 70. What are the average and the count of marks ≥ 50?",
      "options": [
        "Average = 56.33, count = 1",
        "Average = 84.5, count = 2",
        "Average = 56.33, count = 2",
        "Average = 169, count = 2"
      ],
      "answer": 2,
      "why": "Sum = 169, Av = 169 / 3 = 56.33; 50 and 70 are ≥ 50 (50 is the boundary and counts), so 2."
    },
    {
      "topic": "errors",
      "q": "A student codes Problem 2 as <span class='mono'>C = 5 / 9 * (F - 32)</span> in a language with integer division and gets <b>0</b> for <span class='mono'>F = 212</span>. Why did this happen?",
      "options": [
        "Whole-number division turns 5 / 9 into zero before scaling",
        "Parentheses around F minus 32 always evaluate to zero first",
        "Multiplying by 212 overflows a standard decimal variable",
        "The formula must add 32 before dividing by nine instead"
      ],
      "answer": 0,
      "why": "In integer division, <span class='mono'>5 / 9 = 0</span>, so <span class='mono'>0 * (212 - 32) = 0</span>. Write <span class='mono'>5.0 / 9</span> or <span class='mono'>(F - 32) * 5 / 9</span>."
    },
    {
      "topic": "errors",
      "q": "In Problem 5's flowchart, a student draws <span class='mono'>I = I + 2</span> inside a <b>parallelogram</b>. Why is that flowchart symbol incorrect?",
      "options": [
        "Parallelograms are only for loop conditions and branches",
        "Updating a variable is a process and requires a rectangle",
        "Every addition step must be placed inside a terminal oval",
        "A parallelogram can only display numbers greater than ten"
      ],
      "answer": 1,
      "why": "Parallelograms are strictly for input/output (READ/PRINT). Calculations like <span class='mono'>I = I + 2</span> are processes and require a <b>rectangle</b>."
    },
    {
      "topic": "errors",
      "q": "A student writes Problem 6 without <span class='mono'>SET S = 0</span> and <span class='mono'>SET W = 0</span> before the loop. What problem does this create?",
      "options": [
        "The loop condition I < n can never become false at all",
        "The program skips printing the first odd number every run",
        "The running total and counter begin without known zeros",
        "The variable I increases by one instead of increasing by two"
      ],
      "answer": 2,
      "why": "Totals (S) and counters (W) must be initialised to <b>0</b> before the loop; otherwise S + I and W + 1 start from undefined values."
    },
    {
      "topic": "errors",
      "q": "Why does Slide 17 recommend tracing Problem 7 with <b>3 scores</b> first instead of immediately tracing all 25 scores by hand?",
      "options": [
        "Small traces verify the loop logic fast before restoring 25",
        "Trace tables can never hold more than three input rows",
        "A WHILE loop stops automatically after exactly three passes",
        "Dividing a running total by 25 always rounds down to zero"
      ],
      "answer": 0,
      "why": "Testing small (3 scores: 70, 85, 90 → 81.67) verifies every step and exit condition quickly; then you simply restore 25."
    },
    {
      "topic": "selection",
      "q": "In Practice Task 4 (Pass if <span class='mono'>mark &gt;= 50</span>, else Fail), why does the test set specifically pair <b>49</b> and <b>50</b>?",
      "options": [
        "They verify that negative marks trigger an error message",
        "They confirm the loop repeats exactly fifty times in order",
        "They calculate the average of two passing exam scores here",
        "They test both sides of the exact boundary value fifty"
      ],
      "answer": 3,
      "why": "49 (just below) tests Fail and 50 (exact boundary) tests Pass — catching accidental <span class='mono'>&gt;</span> vs <span class='mono'>&gt;=</span> bugs immediately."
    },
    {
      "topic": "iteration",
      "q": "In Problem 6, a student wants to extend the algorithm to print the average <span class='mono'>AV = S / W</span>. Why must they guard it with <span class='mono'>IF W &gt; 0</span>?",
      "options": [
        "Because W can equal zero when n is one or less at start",
        "Because S is always negative whenever n is an even number",
        "Because WHILE loops cannot divide two variables afterwards",
        "Because W stores the sum while S stores the odd counter"
      ],
      "answer": 0,
      "why": "If the user enters n ≤ 1, the loop never runs and <b>W stays 0</b>; checking <span class='mono'>W &gt; 0</span> prevents a divide-by-zero crash."
    }
  ]
};
