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
  "next": null,
  "scenes": [
    {
      "extra": true,
      "nav": "Warm-up",
      "kicker": "Warm-up",
      "title": "Five steps for every worked problem",
      "blocks": [
        {
          "t": "p",
          "html": "In Lecture 4.3 you learned the building blocks of algorithms: standard flowchart symbols, sequence, selection, iteration and pseudocode. In this extension lecture you will read, trace, enrich and explain seven complete worked problems — from simple formulas to loops with counters and running totals."
        },
        {
          "t": "callout",
          "tone": "todo",
          "title": "For each problem in this lecture",
          "steps": [
            "<b>Read</b> the problem statement and identify the inputs and outputs.",
            "<b>Follow</b> the flowchart from <b>START</b> to <b>END</b>.",
            "<b>Match</b> each flowchart symbol to its exact line of pseudocode.",
            "<b>Trace</b> the algorithm in a trace table using normal and boundary test data.",
            "<b>Describe</b> how the algorithm works in clear technical English."
          ],
          "foot": "<b>Official ILOs (A1, B3):</b> Use essential computing vocabulary and describe algorithms, flowcharts and technical processes in appropriate English."
        }
      ]
    },
    {
      "nav": "Symbols & keywords",
      "kicker": "Reference",
      "title": "How to read the examples: symbols and keywords",
      "blocks": [
        {
          "t": "p",
          "html": "Every flowchart symbol maps directly to a standard pseudocode keyword and a clean English pattern. Notice how passive voice (<i>is calculated, is printed, are repeated</i>) describes what happens to data at each step."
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
        },
        {
          "t": "conceptsim",
          "kicker": "Interactive workflow",
          "title": "From flowchart to verified English explanation",
          "nodes": [
            { "label": "Flowchart", "sub": "Shapes & arrows" },
            { "label": "Pseudocode", "sub": "Keywords & variables" },
            { "label": "Trace table", "sub": "Step-by-step values" },
            { "label": "Clear English", "sub": "Passive & clauses" }
          ],
          "scenarios": [
            {
              "label": "Tracing a formula",
              "steps": [
                { "at": 0, "badge": "Sequence", "tone": "ok", "say": "Follow the straight top-to-bottom arrows: START → READ → Process → PRINT → END." },
                { "at": 1, "badge": "1-to-1 match", "tone": "ok", "say": "Each parallelogram becomes INPUT/PRINT and each rectangle becomes an assignment such as AREA = 3.14 * r * r." },
                { "at": 2, "badge": "Test data", "tone": "ok", "say": "Plug in easy known values (such as 32 °F → 0 °C or r = 10 → 314) to verify the calculation before coding." },
                { "at": 3, "badge": "Say it aloud", "tone": "ok", "say": "Summarise in one clean sentence: 'The algorithm reads the radius, calculates the area of the circle and prints it.'" }
              ]
            },
            {
              "label": "Tracing a loop",
              "steps": [
                { "at": 0, "badge": "Loop arrow", "tone": "ok", "say": "Spot the arrow pointing back up — that signals iteration and a stopping condition inside a diamond." },
                { "at": 1, "badge": "WHILE … DO", "tone": "ok", "say": "Initialise totals and counters to 0 before the WHILE loop, then update the loop variable inside the body." },
                { "at": 2, "badge": "Test small", "tone": "ok", "say": "Trace a 25-score loop with 3 scores first (70, 85, 90) and check boundary values like n = 9 vs n = 10." },
                { "at": 3, "badge": "Explain loop", "tone": "ok", "say": "Use 'while' and passive verbs: 'While I is less than n, I is printed, added to S and counted in W.'" }
              ]
            }
          ]
        }
      ]
    },
    {
      "nav": "Sequence (1–3)",
      "kicker": "Problems 1–3",
      "title": "Sequence: circle area, temperature and sum",
      "blocks": [
        {
          "t": "p",
          "html": "In a <b>sequence</b>, every step runs exactly once, in order from START to END, with no branches and no loops. Problems 1, 2 and 3 all share the classic <b>Input → Process → Output</b> shape, yet each one teaches an important enrichment habit: units and validation, integer-division pitfalls, and testing with negative and decimal data."
        },
        {
          "t": "tracelab",
          "problems": ["circle", "temp", "sum"]
        },
        {
          "t": "cards",
          "cols": 3,
          "items": [
            {
              "icon": "⭕",
              "title": "Problem 1 · Enrich it",
              "tone": "cool",
              "list": [
                "<b>Trace:</b> r = 1 → 3.14; r = 5 → 78.5; r = 10 → 314.",
                "<b>Units & accuracy:</b> if r is in cm, area is in <b>cm²</b>; use π (3.14159…) for higher accuracy.",
                "<b>Extend & check:</b> add circumference C = 2 × 3.14 × r, and guard negative inputs: <i>IF r &lt; 0 THEN PRINT \"Error\"</i>."
              ]
            },
            {
              "icon": "🌡️",
              "title": "Problem 2 · Enrich it",
              "tone": "sun",
              "list": [
                "<b>Trace:</b> 212 °F → 100 °C (boils); 98.6 °F → 37 °C; 32 °F → 0 °C (freezes); <b>−40 °F → −40 °C</b>.",
                "<b>Watch out:</b> in some languages <span class='mono'>5 / 9 = 0</span> (whole-number division). Write <span class='mono'>5.0 / 9</span> or <span class='mono'>(F − 32) × 5 / 9</span>.",
                "<b>Extend:</b> reverse formula F = 9 / 5 × C + 32."
              ]
            },
            {
              "icon": "➕",
              "title": "Problem 3 · Enrich it",
              "tone": "dark",
              "list": [
                "<b>Trace:</b> (7, 5) → 12; (−3, 10) → 7; (2.5, 4.5) → 7.",
                "<b>Extend:</b> print the average AV = (A + B) / 2, or sum, difference, product and quotient.",
                "<b>Watch out:</b> for a quotient, B must not be 0 (needs <b>selection</b>). Good test data includes positive, negative, zero and decimal values."
              ]
            }
          ]
        }
      ]
    },
    {
      "nav": "Selection (4)",
      "kicker": "Problem 4",
      "title": "Selection: the greater of two numbers",
      "blocks": [
        {
          "t": "p",
          "html": "<b>Selection (decision)</b> introduces a diamond (<span class='mono'>A &gt; B ?</span>) that splits execution into a <b>True</b> branch and a <b>False</b> branch. Only <b>one</b> branch runs on any given execution, and both branches rejoin at <b>END</b>. Good test data must test both branches <i>and</i> the <b>boundary</b> case where <span class='mono'>A = B</span>."
        },
        {
          "t": "tracelab",
          "problems": ["greater"]
        },
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "icon": "⚖️",
              "title": "Trace & boundary case (A = B)",
              "tone": "cool",
              "list": [
                "<b>A = 8, B = 3:</b> 8 &gt; 3 is <b>True</b> → prints A = 8.",
                "<b>A = 2, B = 9:</b> 2 &gt; 9 is <b>False</b> → prints B = 9.",
                "<b>A = 4, B = 4:</b> 4 &gt; 4 is <b>False</b> → prints B = 4, even though neither number is greater!"
              ]
            },
            {
              "icon": "💡",
              "title": "Enrich it",
              "tone": "sun",
              "list": [
                "<b>Improve it:</b> add a second decision: <i>IF A = B THEN PRINT \"Equal\"</i>.",
                "<b>Extend:</b> find the greatest of <b>three</b> numbers (see Practice Task 3).",
                "<b>Say it:</b> <i>If A is greater than B, the algorithm prints A; otherwise, it prints B.</i>"
              ]
            }
          ]
        }
      ]
    },
    {
      "nav": "Iteration: Evens (5)",
      "kicker": "Problem 5",
      "title": "Iteration: even numbers between 9 and 100",
      "blocks": [
        {
          "t": "p",
          "html": "<b>Iteration (a loop)</b> repeats a block of steps while a condition remains true. Here, <span class='mono'>I</span> starts at <b>10</b> (the first even number after 9), prints <span class='mono'>I</span>, adds <b>2</b> in a process rectangle (<span class='mono'>I = I + 2</span>), and repeats while <span class='mono'>I &lt;= 98</span>. When <span class='mono'>I</span> becomes <b>100</b>, the condition turns False and the loop stops after exactly <b>45 passes</b>."
        },
        {
          "t": "tracelab",
          "problems": ["evens"]
        },
        {
          "t": "callout",
          "tone": "warn",
          "title": "Enrich it: symbol check, boundary and count formula",
          "list": [
            "<b>Symbol check:</b> <span class='mono'>I = I + 2</span> is a <b>process</b> (rectangle), NOT an input/output parallelogram.",
            "<b>Boundary question:</b> does 'between 9 and 100' include 100? If yes, change the condition to <span class='mono'>I &lt;= 100</span>.",
            "<b>Count formula:</b> (98 − 10) ÷ 2 + 1 = <b>45</b> numbers printed across 45 passes.",
            "<b>Extend:</b> to print the <b>odd</b> numbers between 0 and 50, start at <span class='mono'>I = 1</span> and loop while <span class='mono'>I &lt;= 49</span>."
          ]
        }
      ]
    },
    {
      "nav": "Counter & total (6)",
      "kicker": "Problem 6",
      "title": "Iteration with a counter and running total: odd numbers less than n",
      "blocks": [
        {
          "t": "p",
          "html": "Problem 6 combines three classic loop roles inside one <span class='mono'>WHILE I &lt; n DO</span> loop: <b>I</b> generates each odd number (<span class='mono'>1, 3, 5 …</span> by increasing by 2), <b>S</b> accumulates the running <b>total</b> (<span class='mono'>S = S + I</span>), and <b>W</b> acts as a <b>counter</b> (<span class='mono'>W = W + 1</span>). Both <b>S</b> and <b>W</b> must be initialised to <b>0</b> before the loop begins."
        },
        {
          "t": "tracelab",
          "problems": ["odds"]
        },
        {
          "t": "table",
          "head": [
            "I",
            "I < n ? (n = 10)",
            "PRINT I",
            "S (total)",
            "W (count)",
            "I = I + 2"
          ],
          "rows": [
            ["<b>1</b>", "1 &lt; 10: Yes", "1", "1", "1", "3"],
            ["<b>3</b>", "3 &lt; 10: Yes", "3", "4", "2", "5"],
            ["<b>5</b>", "5 &lt; 10: Yes", "5", "9", "3", "7"],
            ["<b>7</b>", "7 &lt; 10: Yes", "7", "16", "4", "9"],
            ["<b>9</b>", "9 &lt; 10: Yes", "9", "<b>25</b>", "<b>5</b>", "11"],
            ["<b>11</b>", "11 &lt; 10: No", "—", "25", "5", "stop"]
          ]
        },
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "icon": "0️⃣",
              "title": "Why initialise & check boundaries?",
              "tone": "cool",
              "list": [
                "<b>Why initialise?</b> S and W must start at <b>0</b>, or the total and count will be wrong.",
                "<b>Condition check:</b> with n = 9, <span class='mono'>I &lt;= n</span> prints 9; <span class='mono'>I &lt; n</span> stops at 7 and does not print 9."
              ]
            },
            {
              "icon": "✨",
              "title": "Pattern & extension",
              "tone": "sun",
              "list": [
                "<b>Pattern:</b> the sum of the first <i>k</i> odd numbers is always <b>k²</b> (5 numbers → 5² = 25).",
                "<b>Extend:</b> also print the average <span class='mono'>AV = S / W</span> (only if <span class='mono'>W &gt; 0</span> so you never divide by zero)."
              ]
            }
          ]
        }
      ]
    },
    {
      "nav": "Counted loop (7)",
      "kicker": "Problem 7",
      "title": "Counted loop: the average of 25 exam scores",
      "blocks": [
        {
          "t": "p",
          "html": "When you need to read a fixed number of values — such as <b>25 exam scores</b> — initialise <span class='mono'>Sum = 0</span> and <span class='mono'>C = 0</span>, repeat reading each score <span class='mono'>S</span>, add it to <span class='mono'>Sum</span>, and increment <span class='mono'>C</span> by 1 until <span class='mono'>C = 25</span>. Only <b>after</b> the loop finishes do you compute <span class='mono'>Av = Sum / 25</span> and print <span class='mono'>Av</span>."
        },
        {
          "t": "tracelab",
          "problems": ["scores"]
        },
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "icon": "🧪",
              "title": "Test small first (Slide 17)",
              "tone": "cool",
              "list": [
                "Tracing 25 rows by hand is slow — trace with <b>3 scores</b> (70, 85, 90) first: Sum = 70 → 155 → 245, Av = 245 / 3 = <b>81.67</b>.",
                "Once the trace works cleanly, change 3 back to <b>25</b>."
              ]
            },
            {
              "icon": "🚀",
              "title": "Generalise, extend & FOR loop",
              "tone": "sun",
              "list": [
                "<b>Generalise:</b> read <b>N</b> first and use <span class='mono'>WHILE C &lt; N</span> and <span class='mono'>Av = Sum / N</span>.",
                "<b>Extend:</b> count scores ≥ 50 by placing a counter inside an <span class='mono'>IF</span> block.",
                "<b>FOR loop:</b> a fixed count can also be written as <span class='mono'>FOR C = 1 TO 25 … END FOR</span>."
              ]
            }
          ]
        }
      ]
    },
    {
      "nav": "Common errors",
      "kicker": "Debugging",
      "title": "Find and correct common flowchart and pseudocode errors",
      "blocks": [
        {
          "t": "p",
          "html": "Tracing with carefully chosen test data exposes four classic errors that appear again and again in student flowcharts and pseudocode. Toggle each case below to inspect the bug and its exact fix."
        },
        {
          "t": "comparelab",
          "mode": "transform",
          "kicker": "Bug → Fix",
          "title": "Four common errors from Problems 1–7",
          "toggleLabel": "Fix the error ⇄",
          "cases": [
            {
              "label": "1. Integer division",
              "goLabel": "Apply fix ⇄",
              "backLabel": "← Show bug",
              "before": {
                "tag": "Buggy formula (Problem 2)",
                "tokens": [
                  { "text": "C = 5 / 9 * (F - 32)", "note": "5 / 9 = 0 in integer math!", "role": "obj" },
                  { "text": "Output: 0", "note": "wrong for every F", "role": "aux" }
                ],
                "why": "In languages with whole-number division, <b>5 / 9</b> truncates to <b>0</b> before multiplying by (F − 32)."
              },
              "after": {
                "tag": "Fixed formula",
                "tokens": [
                  { "text": "C = 5.0 / 9 * (F - 32)", "note": "floating-point division", "role": "verb" },
                  { "text": "or (F - 32) * 5 / 9", "note": "multiply before dividing", "role": "subj" }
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
                "tokens": [
                  { "text": "Parallelogram", "note": "Input / Output shape", "role": "obj" },
                  { "text": "I = I + 2", "note": "calculation inside I/O!", "role": "aux" }
                ],
                "why": "Parallelograms are strictly for <b>INPUT / READ / PRINT / WRITE</b>, never for arithmetic updates."
              },
              "after": {
                "tag": "Fixed symbol",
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
                "tokens": [
                  { "text": "WHILE I < n DO", "note": "S and W never set!", "role": "obj" },
                  { "text": "S = S + I", "note": "undefined starting value", "role": "aux" }
                ],
                "why": "Without setting totals and counters before the loop, <span class='mono'>S + I</span> starts from garbage or leftover data."
              },
              "after": {
                "tag": "Initialised before loop",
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
                "tag": "Boundary issue (Problem 4 & 6)",
                "tokens": [
                  { "text": "A = 4, B = 4", "note": "A > B is False → prints 4", "role": "obj" },
                  { "text": "I < 9 vs I <= 9", "note": "9 excluded by <", "role": "aux" }
                ],
                "why": "Boundary values (equal numbers, exact upper limits, negative inputs, division by 0) expose silent logic flaws."
              },
              "after": {
                "tag": "Boundary handled explicitly",
                "tokens": [
                  { "text": "IF A = B THEN PRINT \"Equal\"", "note": "handles tie", "role": "verb" },
                  { "text": "Check < vs <=", "note": "matches specification", "role": "subj" }
                ],
                "why": "Always include <b>boundary values</b> in your trace table before writing a single line of real code."
              }
            }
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
        },
        {
          "t": "pick",
          "items": [
            {
              "q": "In Problem 5, how many even numbers are printed from 10 to 98 inclusive?",
              "options": ["44", "45", "46", "90"],
              "answer": 1,
              "why": "(98 − 10) ÷ 2 + 1 = <b>45</b> numbers (45 loop passes)."
            },
            {
              "q": "In Problem 6 with <span class='mono'>n = 10</span>, what are the final values of <b>S</b> (sum) and <b>W</b> (count)?",
              "options": ["S = 16, W = 4", "S = 25, W = 5", "S = 36, W = 6", "S = 25, W = 9"],
              "answer": 1,
              "why": "Odd numbers less than 10 are 1, 3, 5, 7, 9 → count <b>W = 5</b> and sum <b>S = 25</b> (5²)."
            },
            {
              "q": "Which flowchart symbol must be used for <span class='mono'>I = I + 2</span>?",
              "options": ["Parallelogram", "Rectangle", "Diamond", "Rounded terminal"],
              "answer": 1,
              "why": "<span class='mono'>I = I + 2</span> is a calculation/assignment, so it uses a <b>process rectangle</b>."
            },
            {
              "q": "In Problem 2, which temperature gives the <b>exact same number</b> in both Fahrenheit and Celsius?",
              "options": ["0", "32", "−40", "100"],
              "answer": 2,
              "why": "5/9 × (−40 − 32) = 5/9 × (−72) = <b>−40</b>."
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
