window.LECTURE = {
  "code": "4.3",
  "week": 4,
  "short": "Algorithms and flowcharting",
  "title": "Algorithms and flowcharting: terminology, symbols, sequence, decision, and iteration",
  "intro": "Before writing code, developers plan the steps. Learn the core terms, standard flowchart symbols, the three control structures and pseudocode, and describe every path in clear English.",
  "words": [
    "algorithm",
    "sequence",
    "selection",
    "iteration",
    "condition",
    "variable",
    "pseudocode",
    "flowchart"
  ],
  "outcomes": [
    "<b>Define</b> key terms: <i>algorithm, sequence, selection, iteration, condition, variable</i>.",
    "<b>Name</b> standard flowchart symbols and say what each one shows.",
    "<b>Recognize</b> sequence, decision and iteration in flowcharts and pseudocode.",
    "<b>Describe</b> a flowchart in clear English: <i>If … otherwise …; repeat … until …</i>",
    "<b>Draw</b> and <b>present</b> a simple flowchart in a group."
  ],
  "prev": {
    "href": "../lecture-4-2/",
    "label": "Lecture 4.2"
  },
  "next": {
    "href": "../lecture-5-1/",
    "label": "Lecture 5.1"
  },
  "scenes": [
    {
      "nav": "Warm-up",
      "kicker": "Warm-up",
      "title": "An everyday algorithm",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Put the steps for <b>making tea</b> in order.",
            "Which step is a <b>decision</b>?",
            "Which step may be <b>repeated</b>?"
          ],
          "foot": "<b>Expected output:</b> an order, one decision and one repeated step."
        },
        {
          "t": "sub",
          "html": "Build and run the tea algorithm",
          "hint": "Tap the scrambled steps in order to brew the tea, toggle Sugar (Yes / No), or press Watch it run."
        },
        {
          "t": "tea"
        },
        {
          "t": "reveal",
          "style": "msg",
          "cta": "Check",
          "items": [
            {
              "q": "The steps in order",
              "a": "<b>c → e → b → f → a → d</b>: Fill the kettle → Switch on the kettle → Is the water boiling? If not, wait → Put a tea bag in the cup → Pour the water into the cup → Do you want sugar? If yes, add it. <i>(Step f can also happen while waiting for the kettle.)</i>"
            },
            {
              "q": "Which step is a decision?",
              "a": "<b>d) Do you want sugar? If yes, add it.</b> (and <b>b</b> also tests a yes/no condition: <i>Is the water boiling?</i>)"
            },
            {
              "q": "Which step may be repeated?",
              "a": "<b>b) Is the water boiling? If not, wait.</b> You check and wait repeatedly until the water boils."
            }
          ]
        },
        {
          "t": "p",
          "html": "<small><i>The slide gives the steps only; these answers apply the terms taught in this lecture.</i></small>"
        }
      ]
    },
    {
      "nav": "Key terms",
      "kicker": "Vocabulary",
      "title": "Key terms for algorithms",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Term",
            "Meaning",
            "Example"
          ],
          "rows": [
            [
              "<b>algorithm</b>",
              "a finite set of clear steps that solves a problem",
              "a recipe; a route-finding app"
            ],
            [
              "<b>input / output</b>",
              "data that goes in / the result that comes out",
              "marks in → average out"
            ],
            [
              "<b>sequence</b>",
              "steps carried out <b>in order</b>",
              "step 1 → step 2 → step 3"
            ],
            [
              "<b>selection (decision)</b>",
              "choosing a path depending on a <b>condition</b>",
              "<i>If the mark ≥ 50 …</i>"
            ],
            [
              "<b>iteration (loop)</b>",
              "<b>repeating</b> one or more steps",
              "<i>Repeat 3 times …</i>"
            ],
            [
              "<b>condition</b>",
              "a test that is <b>true or false</b>",
              "<i>Is the password correct?</i>"
            ],
            [
              "<b>variable</b>",
              "a named value that can change",
              "<i>total, count</i>"
            ],
            [
              "<b>pseudocode</b>",
              "algorithm steps in structured English",
              "<i>IF … THEN … ELSE</i>"
            ],
            [
              "<b>flowchart</b>",
              "a diagram of an algorithm with standard symbols",
              "see the next section"
            ]
          ]
        },
        {
          "t": "sub",
          "html": "Quick check",
          "hint": "Match each computing idea to its exact term."
        },
        {
          "t": "pick",
          "items": [
            {
              "q": "<i>Is the password correct?</i> is a test that is true or false. This is called a…",
              "options": [
                "variable",
                "condition",
                "sequence"
              ],
              "answer": 1,
              "why": "A <b>condition</b> is a test that is true or false."
            },
            {
              "q": "<i>total</i> and <i>count</i> are named values that can change. Each one is a…",
              "options": [
                "variable",
                "flowchart",
                "condition"
              ],
              "answer": 0,
              "why": "A <b>variable</b> is a named value that can change."
            },
            {
              "q": "Algorithm steps written in structured English (such as <i>IF … THEN … ELSE</i>) are called…",
              "options": [
                "a flowchart",
                "a sequence",
                "pseudocode"
              ],
              "answer": 2,
              "why": "<b>Pseudocode</b> writes algorithm steps in structured English; a flowchart is a diagram."
            }
          ]
        }
      ]
    },
    {
      "nav": "Flowchart symbols",
      "kicker": "Standard symbols · ISO 5807",
      "title": "Standard flowchart symbols",
      "blocks": [
        {
          "t": "p",
          "html": "Tap any ISO 5807 symbol to watch it animate, or switch to Flash quiz to test yourself on all eight shapes."
        },
        {
          "t": "symbols",
          "note": "Shape names: <i>oval / rounded rectangle, rectangle, diamond, parallelogram</i>.",
          "items": [
            {
              "icon": "terminator",
              "name": "Terminator",
              "short": "Start / End",
              "shape": "oval / rounded rectangle",
              "def": "The <b>start</b> or <b>end</b> of an algorithm.",
              "ex": "<i>Start</i> · <i>End</i>"
            },
            {
              "icon": "process",
              "name": "Process",
              "short": "Action",
              "shape": "rectangle",
              "def": "An action or a calculation.",
              "ex": "<span class='mono'>total ← total + mark</span>"
            },
            {
              "icon": "decision",
              "name": "Decision",
              "short": "Yes / No",
              "shape": "diamond",
              "def": "A <b>yes/no</b> question with two exits.",
              "ex": "<i>Mark ≥ 50?</i> · <i>Password correct?</i>"
            },
            {
              "icon": "io",
              "name": "Input / output (data)",
              "short": "Data in / out",
              "shape": "parallelogram",
              "def": "Data going in or a result coming out.",
              "ex": "<i>Input PIN</i> · <i>Display balance</i>"
            },
            {
              "icon": "flowline",
              "name": "Flowline",
              "short": "Order",
              "shape": "arrow",
              "def": "Shows the <b>order</b> of the steps.",
              "ex": "Connects each box to the next step"
            },
            {
              "icon": "predefined",
              "name": "Predefined process",
              "short": "Sub-process",
              "shape": "rectangle with side bars",
              "def": "A sub-process that is defined somewhere else.",
              "ex": "Calls a separate, already-defined flowchart"
            },
            {
              "icon": "connector",
              "name": "Connector",
              "short": "Page join",
              "shape": "circle",
              "def": "Joins two parts of a flowchart (e.g. across pages).",
              "ex": "Links the bottom of one page to the top of the next"
            },
            {
              "icon": "document",
              "name": "Document",
              "short": "Printed",
              "shape": "wavy-bottom rectangle",
              "def": "A printed document or report.",
              "ex": "<i>Print a receipt</i>"
            }
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "icon": "🔷",
          "title": "Four core shapes to know by name",
          "list": [
            "<b>oval / rounded rectangle</b> → Terminator (start or end)",
            "<b>rectangle</b> → Process (action or calculation)",
            "<b>diamond</b> → Decision (yes/no question with two exits)",
            "<b>parallelogram</b> → Input / output (data in or out)"
          ]
        }
      ]
    },
    {
      "nav": "Three control structures",
      "kicker": "Control structures",
      "title": "Three control structures",
      "blocks": [
        {
          "t": "sub",
          "html": "Watch all three structures run",
          "hint": "Switch between Sequence, Selection and Iteration. In Selection, drag the Mark slider or tap 35, 50 or 72 to watch the path flip live."
        },
        {
          "t": "flowsim",
          "mode": "structures"
        },
        {
          "t": "callout",
          "tone": "warn",
          "icon": "info",
          "title": "Why rectangles here instead of parallelograms?",
          "html": "Here we used <b>rectangles</b> because this diagram describes a <b>user workflow</b> (steps a person performs). In real <b>program algorithms</b> and formal flowcharts, use a <b>parallelogram</b> for input/output — for example, reading a password or opening/displaying the dashboard for the user."
        },
        {
          "t": "conceptsim",
          "kicker": "Control-flow visualizer",
          "title": "Watch the execution pointer move through Sequence, Selection, and Iteration",
          "nodes": [
            {
              "tag": "OVAL",
              "label": "Start",
              "sub": "Terminator"
            },
            {
              "tag": "PARALLELOGRAM",
              "label": "Input",
              "sub": "Read value"
            },
            {
              "tag": "DIAMOND",
              "label": "Decision",
              "sub": "True / False?"
            },
            {
              "tag": "RECTANGLE",
              "label": "Process",
              "sub": "Action / Retry"
            },
            {
              "tag": "OVAL",
              "label": "End",
              "sub": "Stop cleanly"
            }
          ],
          "scenarios": [
            {
              "label": "Selection (if / else)",
              "steps": [
                {
                  "at": 0,
                  "from": 0,
                  "tone": "ok",
                  "badge": "TERMINATOR",
                  "say": "Execution begins at the <b>Start</b> oval — every valid flowchart has one clear entry point."
                },
                {
                  "at": 1,
                  "from": 0,
                  "tone": "ok",
                  "badge": "INPUT",
                  "say": "A <b>parallelogram</b> reads user input (e.g., <code>score = 78</code>)."
                },
                {
                  "at": 2,
                  "from": 1,
                  "tone": "ok",
                  "badge": "DECISION (DIAMOND)",
                  "say": "The <b>diamond</b> tests a Yes/No condition: <code>score &gt;= 50?</code> — because it is True, flow takes the Pass branch."
                },
                {
                  "at": 3,
                  "from": 2,
                  "tone": "ok",
                  "badge": "PROCESS",
                  "say": "The <b>rectangle</b> runs the chosen action (<code>status = 'Pass'</code>), skipping the False branch completely."
                },
                {
                  "at": 4,
                  "from": 3,
                  "tone": "ok",
                  "badge": "TERMINATE",
                  "say": "Flow reaches the <b>End</b> oval — a selection runs <i>at most once</i> without looping back."
                }
              ]
            },
            {
              "label": "Iteration (while loop)",
              "steps": [
                {
                  "at": 0,
                  "from": 0,
                  "tone": "ok",
                  "badge": "TERMINATOR",
                  "say": "Execution begins at the <b>Start</b> oval before entering the loop."
                },
                {
                  "at": 1,
                  "from": 0,
                  "tone": "ok",
                  "badge": "INITIAL INPUT",
                  "say": "User enters a wrong PIN on attempt 1 (<code>attempts = 1</code>)."
                },
                {
                  "at": 2,
                  "from": 1,
                  "tone": "bad",
                  "badge": "CONDITION FALSE",
                  "say": "Decision diamond checks <code>PIN valid?</code> → <b>No</b>, and <code>attempts &lt; 3</code> → loop back!"
                },
                {
                  "at": 3,
                  "from": 2,
                  "tone": "ok",
                  "badge": "UPDATE COUNTER",
                  "say": "Process increments <code>attempts = attempts + 1</code> (crucial! Without changing the condition variable, you get an <b>infinite loop</b>)."
                },
                {
                  "at": 1,
                  "from": 3,
                  "tone": "ok",
                  "badge": "LOOP BACK",
                  "say": "Arrow returns upward to Input so the user enters the correct PIN on attempt 2."
                },
                {
                  "at": 4,
                  "from": 2,
                  "tone": "ok",
                  "badge": "EXIT LOOP",
                  "say": "Now <code>PIN valid?</code> is <b>Yes</b> — the loop terminates cleanly and reaches End."
                }
              ]
            }
          ]
        },
        {
          "t": "cards",
          "cols": 3,
          "items": [
            {
              "icon": "1️⃣",
              "title": "Sequence",
              "tone": "blue",
              "html": "<i>First, … Then, … Finally, …</i><br>The steps run <b>in order</b>, one after another."
            },
            {
              "icon": "🔀",
              "title": "Selection (decision)",
              "tone": "sun",
              "html": "<i>If the mark is 50 or more, “Pass” is displayed; otherwise, “Fail” is displayed.</i>"
            },
            {
              "icon": "🔁",
              "title": "Iteration (loop)",
              "tone": "mint",
              "html": "<i>The bell rings while the count is 3 or less. The loop is <b>repeated</b> three times.</i>"
            }
          ]
        }
      ]
    },
    {
      "nav": "Worked example: login",
      "kicker": "Worked example",
      "title": "Worked example: logging in to a student portal",
      "blocks": [
        {
          "t": "sub",
          "html": "Login portal &amp; flowchart",
          "hint": "Pick a scenario and press Play to watch the live login screen and flowchart stay in sync step by step."
        },
        {
          "t": "flowsim",
          "mode": "portal"
        },
        {
          "t": "callout",
          "tone": "info",
          "icon": "🗣️",
          "title": "Describing the flowchart",
          "list": [
            "The algorithm <b>starts</b> when the user opens the login page.",
            "The number of attempts <b>is set to</b> 0.",
            "The user <b>enters</b> a username and password, and the counter <b>increases by 1</b>.",
            "<b>If</b> the password is correct, the dashboard <b>is opened</b>.",
            "<b>If not</b>, the algorithm <b>checks</b> the number of attempts.",
            "Input <b>is repeated until</b> the password is correct <b>or</b> there have been three attempts.",
            "After three wrong attempts, the account <b>is locked</b> for 15 minutes."
          ]
        }
      ]
    },
    {
      "nav": "Describing algorithms",
      "kicker": "Language focus",
      "title": "Language for describing algorithms",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Use",
            "Patterns",
            "Example"
          ],
          "rows": [
            [
              "<b>Sequence</b>",
              "<i>First, … Next, … Then, … After that, … Finally, …</i>",
              "<i>First, the user enters a password.</i>"
            ],
            [
              "<b>Selection</b>",
              "<i>If … , … ; otherwise, … · If not, … · depending on …</i>",
              "<i>If the card is valid, the PIN is checked; otherwise, the card is returned.</i>"
            ],
            [
              "<b>Iteration</b>",
              "<i>Repeat … until … · While … , … · for each … · … times</i>",
              "<i>The step is repeated until the password is correct.</i>"
            ],
            [
              "<b>Variables</b>",
              "<i>… is set to … · … increases by 1 · … is stored in …</i>",
              "<i>The counter is set to 0.</i>"
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "info",
          "icon": "✅",
          "title": "Grammar",
          "list": [
            "<b>Describe</b> with present simple and passive: <i>The total is calculated.</i>",
            "<b>Pseudocode</b> uses short commands: <span class='mono'>INPUT mark</span>.",
            "<b><i>until</i></b> + the condition that <b>ends</b> the loop.",
            "<b><i>while</i></b> + the condition that <b>keeps</b> the loop running."
          ]
        },
        {
          "t": "sub",
          "html": "Fix the description",
          "hint": "Each sentence breaks one rule from the table or grammar box. Tap the wrong word or words."
        },
        {
          "t": "surgery",
          "items": [
            {
              "text": "Input is repeated while the password is correct.",
              "wrong": "while",
              "fix": "until",
              "why": "Use <b>until</b> + the condition that <b>ends</b> the loop: <i>repeated <b>until</b> the password is correct</i>."
            },
            {
              "text": "The bell rings until the count is 3 or less.",
              "wrong": "until",
              "fix": "while",
              "why": "Use <b>while</b> + the condition that <b>keeps</b> the loop running: <i><b>while</b> the count is 3 or less</i>."
            },
            {
              "text": "If the card is valid, the PIN is checked; then, the card is returned.",
              "wrong": "then",
              "fix": "otherwise",
              "why": "For the alternative path in a decision, use <b>otherwise</b>: <i>If … , … ; <b>otherwise</b>, …</i>"
            },
            {
              "text": "First, the counter is set in 0.",
              "wrong": "in",
              "fix": "to",
              "why": "The pattern for initialising a variable is <b>is set to</b>: <i>The counter is set <b>to</b> 0.</i>"
            }
          ]
        }
      ]
    },
    {
      "nav": "Flowchart to pseudocode",
      "kicker": "Pseudocode",
      "title": "From flowchart to pseudocode",
      "blocks": [
        {
          "t": "flowpair",
          "id": "avg5",
          "title": "Average of five marks",
          "tag": "ITERATION (REPEAT … UNTIL)"
        },
        {
          "t": "p",
          "html": "Pick a preset, hit Random, or edit any of the five marks yourself — then press Play to watch the bars, variables and average line update live."
        },
        {
          "t": "pseudolab"
        },
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "icon": "🔤",
              "title": "Keywords",
              "tone": "blue",
              "html": "Keywords (<span class='mono'><b>SET, INPUT, OUTPUT, REPEAT … UNTIL</b></span>) are written in capitals."
            },
            {
              "icon": "⬅️",
              "title": "Assignment",
              "tone": "sun",
              "html": "<span class='mono'><b>←</b></span> means <i>becomes</i>: <i>total becomes total plus mark</i>."
            },
            {
              "icon": "🔁",
              "title": "Iteration",
              "tone": "mint",
              "html": "The loop runs <b>five times</b>, once for each mark, ending when <span class='mono'>count = 5</span>."
            },
            {
              "icon": "🗣️",
              "title": "Say it",
              "tone": "blue",
              "html": "<i>The algorithm reads five marks and outputs their average.</i>"
            }
          ]
        }
      ]
    },
    {
      "nav": "Guided practice",
      "kicker": "Guided practice",
      "title": "Guided practice: symbols and structures",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "For items <b>1–6</b>, write the <b>flowchart symbol</b>.",
            "For items <b>7–10</b>, name the <b>structure</b>: sequence, selection or iteration."
          ],
          "foot": "<b>Expected output:</b> ten short answers."
        },
        {
          "t": "sub",
          "html": "A. Which flowchart symbol? (Cash machine algorithm)",
          "hint": "Choose the symbol for each step, then check the official answer."
        },
        {
          "t": "pick",
          "items": [
            {
              "q": "1. <b>Start</b>",
              "options": [
                "Terminator (oval / rounded rectangle)",
                "Process (rectangle)",
                "Decision (diamond)",
                "Input / output (parallelogram)"
              ],
              "answer": 0,
              "why": "<b>Terminator:</b> marks the start or end of an algorithm."
            },
            {
              "q": "2. <b>Input the PIN</b>",
              "options": [
                "Process (rectangle)",
                "Input / output (parallelogram)",
                "Decision (diamond)",
                "Connector (circle)"
              ],
              "answer": 1,
              "why": "<b>Input / output (parallelogram):</b> data going into the algorithm."
            },
            {
              "q": "3. <b>Is the PIN correct?</b>",
              "options": [
                "Process (rectangle)",
                "Input / output (parallelogram)",
                "Decision (diamond)",
                "Terminator (oval)"
              ],
              "answer": 2,
              "why": "<b>Decision (diamond):</b> a yes/no question with two exits."
            },
            {
              "q": "4. <span class='mono'><b>balance ← balance − amount</b></span>",
              "options": [
                "Input / output (parallelogram)",
                "Decision (diamond)",
                "Document (wavy-bottom rectangle)",
                "Process (rectangle)"
              ],
              "answer": 3,
              "why": "<b>Process (rectangle):</b> a calculation or action."
            },
            {
              "q": "5. <b>Display the new balance</b>",
              "options": [
                "Input / output (parallelogram)",
                "Process (rectangle)",
                "Predefined process",
                "Connector (circle)"
              ],
              "answer": 0,
              "why": "<b>Input / output (parallelogram):</b> displays a result coming out."
            },
            {
              "q": "6. <b>Print a receipt</b>",
              "options": [
                "Process (rectangle)",
                "Document (wavy-bottom rectangle)",
                "Connector (circle)",
                "Decision (diamond)"
              ],
              "answer": 1,
              "why": "<b>Document</b> (a printed document or report; <i>output</i> is also accepted)."
            }
          ]
        },
        {
          "t": "sub",
          "html": "B. Which control structure?",
          "hint": "Drag each sentence to its structure, or tap it and then the group."
        },
        {
          "t": "sort",
          "groups": [
            "Sequence",
            "Selection",
            "Iteration"
          ],
          "items": [
            {
              "t": "7. If the card has expired, return it.",
              "g": 1,
              "why": "<b>Selection:</b> chooses a path depending on a condition (<i>If …</i>)."
            },
            {
              "t": "8. Repeat until the user selects Exit.",
              "g": 2,
              "why": "<b>Iteration:</b> repeats until a condition ends the loop."
            },
            {
              "t": "9. Insert the card, then enter the PIN.",
              "g": 0,
              "why": "<b>Sequence:</b> steps carried out in order, one after another."
            },
            {
              "t": "10. Check each item in the basket.",
              "g": 2,
              "why": "<b>Iteration (<i>for each</i>):</b> repeats the check for every item."
            }
          ]
        }
      ]
    },
    {
      "nav": "Reading: al-Khwarizmi",
      "kicker": "Reading · Individual",
      "title": "Reading: where does \"algorithm\" come from?",
      "blocks": [
        {
          "t": "reading",
          "label": "Reading text (original, written for this course) · about 170 words",
          "paras": [
            "<span class='pn'>1</span>The word <i>algorithm</i> comes from the name of Muhammad ibn Musa al-Khwarizmi, a ninth-century mathematician who worked at the House of Wisdom in Baghdad. His books explained how to calculate with the Hindu–Arabic numerals that we use today, and when they were translated into Latin, his name became <i>Algoritmi</i>.",
            "<span class='pn'>2</span>Today, an algorithm is a finite set of clear steps that solves a problem. A good algorithm has three properties. First, every step is unambiguous: it has only one possible meaning. Second, it ends after a limited number of steps. Third, it takes an input and produces an output.",
            "<span class='pn'>3</span>Algorithms are everywhere. A map app uses an algorithm to find the shortest route, a search engine uses algorithms to rank web pages, and a bank uses one to check whether a card payment is safe.",
            "<span class='pn'>4</span>Before writing code, developers often plan an algorithm with a flowchart or pseudocode. These tools help a team to discuss the logic, find errors early and explain the solution to people who do not read program code."
          ]
        },
        {
          "t": "sub",
          "html": "A. Answer the questions",
          "hint": "Answer from the text first, then tap to check."
        },
        {
          "t": "reveal",
          "cta": "Check",
          "items": [
            {
              "n": "1",
              "q": "Who was al-Khwarizmi?",
              "a": "Muhammad ibn Musa al-Khwarizmi was a <b>ninth-century mathematician</b> who worked at the <b>House of Wisdom in Baghdad</b> and wrote books explaining how to calculate with Hindu–Arabic numerals (paragraph 1)."
            },
            {
              "n": "2",
              "q": "What does <i>unambiguous</i> mean?",
              "a": "It means every step has <b>only one possible meaning</b> (paragraph 2)."
            },
            {
              "n": "3",
              "q": "Name the three properties of a good algorithm.",
              "a": "1) Every step is <b>unambiguous</b> (only one possible meaning); 2) it <b>ends after a limited number of steps</b>; 3) it <b>takes an input and produces an output</b> (paragraph 2)."
            },
            {
              "n": "4",
              "q": "Give two examples of algorithms from the text.",
              "a": "Any two of: a <b>map app</b> finding the shortest route, a <b>search engine</b> ranking web pages, or a <b>bank</b> checking whether a card payment is safe (paragraph 3)."
            }
          ]
        },
        {
          "t": "sub",
          "html": "B. True or false?"
        },
        {
          "t": "pick",
          "items": [
            {
              "q": "1. A good algorithm can run forever.",
              "options": [
                "True",
                "False"
              ],
              "answer": 1,
              "why": "<b>False:</b> a good algorithm ends after a limited number of steps (paragraph 2)."
            },
            {
              "q": "2. Flowcharts help people who do not read code.",
              "options": [
                "True",
                "False"
              ],
              "answer": 0,
              "why": "<b>True:</b> flowcharts and pseudocode help explain the solution to people who do not read program code (paragraph 4)."
            }
          ]
        },
        {
          "t": "p",
          "html": "<small><i>This deck has no answer slide for the reading; these answers come from the text itself.</i></small>"
        }
      ]
    },
    {
      "extra": true,
      "nav": "Group task",
      "kicker": "Group task",
      "title": "Draw and describe a flowchart",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Take <b>one</b> process card.",
            "Draw a flowchart with at least <b>one decision</b> and <b>one loop</b>.",
            "Use the <b>correct symbols</b>.",
            "One student <b>describes</b> it in <b>one minute</b>."
          ],
          "foot": "<b>Success checklist:</b> correct symbols · Yes / No on each decision · <i>If … otherwise · until</i>"
        },
        {
          "t": "cards",
          "cols": 3,
          "items": [
            {
              "icon": "💳",
              "title": "Process A · Cash withdrawal",
              "tone": "blue",
              "list": [
                "The user inserts a card and enters a <b>PIN</b>.",
                "After <b>three</b> wrong PINs, the card is kept.",
                "The user chooses an amount; the <b>balance</b> is checked."
              ]
            },
            {
              "icon": "🛒",
              "title": "Process B · Online checkout",
              "tone": "sun",
              "list": [
                "The user selects <b>Checkout</b>.",
                "For <b>each item</b>, the stock is checked.",
                "The payment is <b>accepted</b> or <b>refused</b>."
              ]
            },
            {
              "icon": "🔑",
              "title": "Process C · Password reset",
              "tone": "mint",
              "list": [
                "The user enters an <b>email address</b>.",
                "A <b>code</b> is sent; the user enters it.",
                "Wrong code: try again (max <b>3</b>)."
              ]
            }
          ]
        },
        {
          "t": "callout",
          "tone": "guide",
          "icon": "📋",
          "title": "Success checklist",
          "list": [
            "Correct symbols (terminator, process, decision, input/output, flowlines)",
            "Yes / No labelled on each decision",
            "Language: <i>If … otherwise · until</i>"
          ]
        }
      ]
    },
    {
      "nav": "Check your understanding",
      "kicker": "Individual",
      "title": "Check your understanding",
      "blocks": [
        {
          "t": "pick",
          "items": [
            {
              "q": "1. A yes/no question in a flowchart uses a…",
              "options": [
                "rectangle",
                "parallelogram",
                "diamond",
                "rounded rectangle"
              ],
              "answer": 2,
              "why": "A <b>diamond</b> shows a decision: a yes/no question with two exits."
            },
            {
              "q": "2. Which shape shows input or output?",
              "options": [
                "parallelogram",
                "diamond",
                "rectangle",
                "circle"
              ],
              "answer": 0,
              "why": "A <b>parallelogram</b> shows input or output (data in or out)."
            },
            {
              "q": "3. Repeating steps is called…",
              "options": [
                "sequence",
                "selection",
                "input",
                "iteration"
              ],
              "answer": 3,
              "why": "<b>Iteration</b> (a loop) repeats one or more steps."
            },
            {
              "q": "4. <i>If the password is correct, the dashboard opens; ____, an error is shown.</i>",
              "options": [
                "otherwise",
                "until",
                "repeat",
                "then"
              ],
              "answer": 0,
              "why": "Use <b>otherwise</b> for the alternative branch of an <i>If</i> statement."
            },
            {
              "q": "5. In pseudocode, <i>total ← total + mark</i> means…",
              "options": [
                "total is less than mark",
                "total becomes total plus mark",
                "print total",
                "total equals zero"
              ],
              "answer": 1,
              "why": "The arrow <span class='mono'>←</span> means <i>becomes</i>: <b>total becomes total plus mark</b>."
            },
            {
              "q": "6. The word <i>algorithm</i> comes from the name of…",
              "options": [
                "a Greek philosopher",
                "a ninth-century mathematician",
                "a computer company",
                "a programming language"
              ],
              "answer": 1,
              "why": "It comes from Muhammad ibn Musa al-Khwarizmi, <b>a ninth-century mathematician</b>."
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
            "An <b>algorithm</b> is a finite set of clear steps with input and output.",
            "Symbols: <b>terminator · process · decision · input/output · flowline</b>.",
            "Three structures: <b>sequence · selection (decision) · iteration (loop)</b>.",
            "Describe: <i>First, … If … , … ; otherwise, … · repeated until …</i>",
            "Pseudocode: structured English; <span class='mono'>←</span> = <i>becomes</i>."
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
              "html": "Think of an app you use. Describe <b>one decision</b> and <b>one loop</b> in its algorithm, in <b>two sentences</b>."
            },
            {
              "icon": "🏠",
              "title": "After class",
              "tone": "sun",
              "list": [
                "Revise Week 4.",
                "Next: Week 5, networks."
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
      "kicker": "Standard symbols · ISO 5807",
      "title": "Every shape has <em>one job</em>",
      "lead": "A flowchart draws an algorithm with standard shapes.",
      "items": [
        [
          "Oval / rounded rectangle",
          "Terminator: start or end"
        ],
        [
          "Rectangle",
          "Process: action or calculation"
        ],
        [
          "Diamond",
          "Decision: yes/no question with two exits"
        ],
        [
          "Parallelogram",
          "Input / output: data in or out"
        ],
        [
          "Arrow",
          "Flowline: shows the order of the steps"
        ],
        [
          "Circle",
          "Connector: joins two parts of a flowchart"
        ],
        [
          "Wavy-bottom rectangle",
          "Document: a printed document or report"
        ]
      ],
      "note": "A rectangle with side bars is a <b>predefined process</b>: a sub-process defined somewhere else."
    },
    {
      "t": "flip",
      "kicker": "Three control structures",
      "title": "Sequence, <em>selection</em> and <em>iteration</em>",
      "lead": "Think of what each structure does first, then turn the card.",
      "items": [
        [
          "Sequence",
          "Steps run in order, one after another",
          "First, … Then, … Finally, …"
        ],
        [
          "Selection (decision)",
          "Chooses a path depending on a condition",
          "If the mark ≥ 50, Pass; otherwise, Fail"
        ],
        [
          "Iteration (loop)",
          "Repeats one or more steps",
          "count ≤ 3: the bell rings three times"
        ],
        [
          "Pseudocode",
          "Algorithm steps in structured English",
          "Keywords in capitals; ← means becomes"
        ]
      ]
    },
    {
      "t": "steps",
      "kicker": "Worked example",
      "title": "Logging in to a <em>student portal</em>",
      "lead": "One algorithm combining sequence, selection and iteration.",
      "items": [
        "The algorithm starts when the user opens the login page.",
        "The number of attempts is set to 0.",
        "The user enters a username and password, and the counter increases by 1.",
        "If the password is correct, the dashboard is opened.",
        "If not, the algorithm checks the number of attempts.",
        "Input is repeated until the password is correct or there have been three attempts.",
        "After three wrong attempts, the account is locked for 15 minutes."
      ],
      "note": "Describe flowcharts with present simple and passive (<i>is set to, is opened, is repeated, is locked</i>)."
    },
    {
      "t": "pairs",
      "kicker": "Language focus",
      "title": "Key patterns for <em>describing</em> algorithms",
      "lead": "Match each use to its English pattern.",
      "items": [
        [
          "Sequence",
          "First, … Next, … Then, … After that, … Finally, …"
        ],
        [
          "Selection",
          "If … , … ; otherwise, … · If not, … · depending on …"
        ],
        [
          "Iteration",
          "Repeat … until … · While … , … · for each … · … times"
        ],
        [
          "Variables",
          "… is set to … · … increases by 1 · … is stored in …"
        ],
        [
          "until",
          "the condition that ends the loop"
        ],
        [
          "while",
          "the condition that keeps the loop running"
        ]
      ]
    },
    {
      "t": "exit",
      "kicker": "Exit question",
      "title": "Spot one <em>decision</em> and one <em>loop</em>",
      "q": "Which two-sentence description of a password reset app clearly includes <b>one decision</b> and <b>one loop</b>?",
      "options": [
        {
          "text": "If the code is right, the password is reset; otherwise, an error is shown. Input is repeated until the code is right or three attempts fail.",
          "right": true,
          "why": "It uses <i>If … otherwise</i> for the decision and <i>repeated until</i> for the loop."
        },
        {
          "text": "First, the user enters an email address and selects Send. Then a code is sent and the user opens the message.",
          "why": "That is a sequence of steps in order: there is no decision and no loop."
        },
        {
          "text": "If the email is valid, a code is sent; otherwise, an error appears. Depending on the device, the button changes colour.",
          "why": "That has two decisions (<i>If … otherwise</i> and <i>depending on</i>), but no repeated step."
        },
        {
          "text": "First, the counter is set to 0 and then increases by 1. Finally, the result is stored in the variable.",
          "why": "That updates a variable in sequence, without a yes/no condition or a loop."
        }
      ]
    }
  ],
  "quizSize": 12,
  "quiz": [
    {
      "topic": "terms",
      "q": "Which term names a test that can only be <b>true or false</b>?",
      "options": [
        "a variable",
        "a condition",
        "a flowline",
        "a sequence"
      ],
      "answer": 1,
      "why": "A <b>condition</b> is a test that is true or false, such as <i>Is the password correct?</i>"
    },
    {
      "topic": "terms",
      "q": "In an average-of-marks algorithm, <span class='mono'>total</span> and <span class='mono'>count</span> change as each mark is read. What are they?",
      "options": [
        "variables",
        "conditions",
        "connectors",
        "terminators"
      ],
      "answer": 0,
      "why": "A <b>variable</b> is a named value that can change, such as <i>total</i> and <i>count</i>."
    },
    {
      "topic": "terms",
      "q": "Which definition describes an <b>algorithm</b> accurately?",
      "options": [
        "a diagram drawn only with rectangles and arrows",
        "a finite set of clear steps that solves a problem",
        "a named value that changes inside a program",
        "a computer program written in machine code"
      ],
      "answer": 1,
      "why": "An <b>algorithm</b> is a finite set of clear steps that solves a problem."
    },
    {
      "topic": "symbols",
      "q": "In a cash-machine flowchart, the step <span class='mono'>balance ← balance − amount</span> belongs inside a…",
      "options": [
        "decision (diamond)",
        "process (rectangle)",
        "connector (circle)",
        "document (wavy-bottom rectangle)"
      ],
      "answer": 1,
      "why": "A <b>process (rectangle)</b> shows an action or a calculation."
    },
    {
      "topic": "symbols",
      "q": "A flowchart is too long for one page, so you join the bottom of page 1 to the top of page 2 using a…",
      "options": [
        "predefined process (rectangle with side bars)",
        "input / output (parallelogram)",
        "connector (circle)",
        "terminator (oval)"
      ],
      "answer": 2,
      "why": "A <b>connector (circle)</b> joins two parts of a flowchart, for example across pages."
    },
    {
      "topic": "symbols",
      "q": "A flowchart calls a separate sub-process that is already defined on another sheet. Which symbol represents it?",
      "options": [
        "predefined process (rectangle with side bars)",
        "document (wavy-bottom rectangle)",
        "terminator (oval / rounded rectangle)",
        "decision (diamond)"
      ],
      "answer": 0,
      "why": "A <b>predefined process</b> (rectangle with side bars) represents a sub-process defined somewhere else."
    },
    {
      "topic": "structures",
      "q": "In the student portal login flowchart, what happens right after a user enters a <b>second</b> wrong password?",
      "options": [
        "the account is locked immediately",
        "the dashboard is opened anyway",
        "the algorithm loops back to input",
        "the counter is reset to zero"
      ],
      "answer": 2,
      "why": "After the second wrong password, <i>attempts</i> is 2 (not 3), so <i>attempts = 3?</i> is No and <b>the algorithm loops back to input</b>."
    },
    {
      "topic": "structures",
      "q": "In the bell-ringing loop (<span class='mono'>count ← 1</span>; while <span class='mono'>count ≤ 3</span>, ring the bell and add 1), what is <span class='mono'>count</span> when the loop <b>ends</b>?",
      "options": [
        "2",
        "3",
        "4",
        "0"
      ],
      "answer": 2,
      "why": "The bell rings for count = 1, 2 and 3. After the third ring, count becomes <b>4</b>, so <i>4 ≤ 3?</i> is No and the loop ends."
    },
    {
      "topic": "structures",
      "q": "An online checkout runs <i>For each item in the basket, check the stock.</i> Which control structure is this?",
      "options": [
        "sequence (in order)",
        "selection (yes/no branch)",
        "iteration (for each)",
        "assignment (variable)"
      ],
      "answer": 2,
      "why": "<i>For each …</i> repeats the same check for every item: that is <b>iteration</b>."
    },
    {
      "topic": "language",
      "q": "Which sentence uses <b><i>until</i></b> correctly according to the grammar rule in this lecture?",
      "options": [
        "Repeat input until the PIN is right.",
        "The bell rings until the count is 3 or less.",
        "Until the card is valid, the PIN is checked.",
        "The account is locked until three wrong tries start."
      ],
      "answer": 0,
      "why": "Use <b><i>until</i></b> + the condition that <b>ends</b> the loop: <i>Repeat input until the PIN is right.</i>"
    },
    {
      "topic": "language",
      "q": "Which sentence uses the right English pattern to initialise a variable before a loop?",
      "options": [
        "The counter is setting at 0.",
        "The counter is set to 0.",
        "The counter sets into 0.",
        "The counter is stored on 0."
      ],
      "answer": 1,
      "why": "The pattern for variables is <b>… is set to …</b>: <i>The counter is set to 0.</i>"
    },
    {
      "topic": "language",
      "q": "How does <b>pseudocode</b> differ from a spoken or written <b>description</b> of an algorithm?",
      "options": [
        "pseudocode uses present simple; descriptions use capital keywords",
        "pseudocode uses only diagrams; descriptions use only numbers",
        "pseudocode uses short commands; descriptions use present simple and passive",
        "pseudocode avoids variables; descriptions avoid sequence words"
      ],
      "answer": 2,
      "why": "<b>Descriptions</b> use present simple and passive (<i>The total is calculated</i>); <b>pseudocode</b> uses short commands (<span class='mono'>INPUT mark</span>)."
    },
    {
      "topic": "pseudocode",
      "q": "In the five-mark average pseudocode, the five input marks are <b>60, 70, 80, 90, 100</b>. What value is stored in <span class='mono'>average</span>?",
      "options": [
        "75",
        "80",
        "85",
        "400"
      ],
      "answer": 1,
      "why": "Total is 60 + 70 + 80 + 90 + 100 = 400; <i>average ← total / 5</i> gives 400 ÷ 5 = <b>80</b>."
    },
    {
      "topic": "pseudocode",
      "q": "Starting from <span class='mono'>SET count TO 0</span>, the loop runs <span class='mono'>INPUT mark</span> and <span class='mono'>count ← count + 1</span> <span class='mono'>UNTIL count = 5</span>. How many marks does it read?",
      "options": [
        "four marks",
        "five marks",
        "six marks",
        "zero marks"
      ],
      "answer": 1,
      "why": "Count goes 0 → 1 → 2 → 3 → 4 → 5, so the loop runs <b>five times</b>, once for each mark."
    },
    {
      "topic": "pseudocode",
      "q": "In <span class='mono'>SET total TO 0</span>, why are <span class='mono'>SET</span> and <span class='mono'>TO</span> written in capital letters?",
      "options": [
        "variable names must always be in capitals",
        "pseudocode keywords are written in capitals",
        "capitals show that a line is a decision",
        "only the first line of pseudocode uses capitals"
      ],
      "answer": 1,
      "why": "In pseudocode, <b>keywords</b> (<span class='mono'>SET, INPUT, OUTPUT, REPEAT … UNTIL</span>) are written in capitals."
    },
    {
      "topic": "reading",
      "q": "According to the reading text, why can a good algorithm <b>never</b> run forever?",
      "options": [
        "it must end after a limited number of steps",
        "it can only contain sequence and selection",
        "it must be written in Latin or English",
        "it can only accept one input value"
      ],
      "answer": 0,
      "why": "Paragraph 2 lists three properties of a good algorithm; the second is that <b>it ends after a limited number of steps</b>."
    },
    {
      "topic": "reading",
      "q": "In the reading text, what does it mean when every step of an algorithm is <b>unambiguous</b>?",
      "options": [
        "it uses standard ISO flowchart shapes",
        "it has only one possible meaning",
        "it finishes in fewer than five steps",
        "it works without any input data"
      ],
      "answer": 1,
      "why": "Paragraph 2 explains: <i>every step is unambiguous: <b>it has only one possible meaning</b></i>."
    },
    {
      "topic": "reading",
      "q": "According to paragraph 4, why do developers plan with a flowchart or pseudocode <b>before</b> writing code?",
      "options": [
        "to replace the programming language completely",
        "to make the finished program run faster on the CPU",
        "to discuss the logic, find errors early and explain the solution to non-coders",
        "to translate Hindu–Arabic numerals into binary"
      ],
      "answer": 2,
      "why": "Paragraph 4 states that flowcharts and pseudocode help a team <b>discuss the logic, find errors early and explain the solution to people who do not read program code</b>."
    },
    {
      "topic": "symbols",
      "q": "Which flowchart element shows the order of the steps?",
      "options": [
        "a connector (circle)",
        "a flowline (arrow)",
        "a decision (diamond)",
        "a terminator (oval)"
      ],
      "answer": 1,
      "why": "The flowline (arrow) connects each box to the next step and shows the order."
    },
    {
      "topic": "language",
      "q": "“If the stock is available, the item is added; ___, a message is shown.”",
      "options": [
        "until then",
        "while",
        "otherwise",
        "then"
      ],
      "answer": 2,
      "why": "For the other path of a decision, use otherwise: If … , … ; otherwise, …"
    },
    {
      "topic": "structures",
      "q": "In the login flowchart, the password is correct on the second try. What is the value of attempts when the dashboard opens?",
      "options": [
        "0",
        "1",
        "2",
        "3"
      ],
      "answer": 2,
      "why": "attempts is set to 0 and increases by 1 each time the user enters a username and password: 1, then 2."
    },
    {
      "topic": "terms",
      "q": "In the tea algorithm, which structure is the step “Is the water boiling? If not, wait.”, which may be repeated?",
      "options": [
        "sequence (steps in order)",
        "iteration (a loop)",
        "a variable",
        "a connector"
      ],
      "answer": 1,
      "why": "You check and wait repeatedly until the water boils: the step is repeated (iteration)."
    },
    {
      "topic": "reading",
      "q": "Which is one of the three properties of a good algorithm in the reading?",
      "options": [
        "It is written in program code before it is planned.",
        "It is drawn as a flowchart.",
        "It takes an input and produces an output.",
        "It is shorter than ten steps."
      ],
      "answer": 2,
      "why": "Every step is unambiguous; it ends after a limited number of steps; it takes an input and produces an output."
    },
    {
      "topic": "pseudocode",
      "q": "Why does the five-mark loop (REPEAT … UNTIL count = 5) stop?",
      "options": [
        "count reaches 5",
        "total reaches 300",
        "the user types 0",
        "average is calculated"
      ],
      "answer": 0,
      "why": "count ← count + 1 runs once per mark, and the loop ends UNTIL count = 5."
    },
    {
      "q": "Trace these two worked loops:<br>• <b>Loop A (bell loop):</b> <code>count ← 1</code>; while <code>count ≤ 3</code>, ring the bell and set <code>count ← count + 1</code>.<br>• <b>Loop B (five-mark average):</b> <code>SET total TO 0</code>, <code>SET count TO 0</code>; repeat <code>INPUT mark</code>, <code>total ← total + mark</code>, <code>count ← count + 1</code> <code>UNTIL count = 5</code>; <code>average ← total / 5</code> with inputs <code>60, 70, 80, 90, 100</code>.<br>What is the value of <code>count</code> when Loop A ends, how many marks does Loop B read, and what value is stored in <code>average</code>?",
      "options": [
        "Loop A ends with count = 3 (after 3 rings); Loop B reads 4 marks and stores 75 in average (300 ÷ 4).",
        "Loop A ends with count = 2 (before the 3rd ring); Loop B reads 6 marks and stores 85 in average.",
        "Loop A ends with count = 0 (auto-reset); Loop B runs forever because total and count are constants.",
        "Loop A ends with count = 4 (when 4 ≤ 3 is false); Loop B reads 5 marks and stores 80 in average."
      ],
      "answer": 3,
      "why": "In Loop A, the bell rings for count = 1, 2, and 3; after the 3rd ring, count becomes 4, which makes count ≤ 3 false, so Loop A exits with count = 4. In Loop B, 5 marks (60+70+80+90+100 = 400) are summed and divided by 5, storing 80 in average.",
      "topic": "pseudocode"
    },
    {
      "q": "In the <b>student portal login flowchart</b>, <code>attempts</code> is set to <code>0</code> at the start. Each time the user enters a username and password, <code>attempts</code> increases by <code>1</code>. If the password is wrong, a decision diamond checks whether <code>attempts = 3</code>. What happens right after a user enters a <b>second</b> wrong password, and what happens if a student redraws the loop without the step <code>attempts ← attempts + 1</code>?",
      "options": [
        "It locks the account for 15 minutes right away; omitting the increment opens the dashboard on try 1.",
        "It loops back to the input parallelogram; omitting the increment causes an infinite loop that never ends.",
        "It resets the attempts counter to zero; omitting the increment turns the diamond into a connector circle.",
        "It jumps straight to the End terminator oval; omitting the increment skips the password input step."
      ],
      "answer": 1,
      "why": "After the 2nd wrong password, attempts = 2, so the test attempts = 3 is No/False and the flow Arrow loops back to “Input username and password” for a 3rd try. Omitting attempts ← attempts + 1 means attempts stays 0 forever, creating an infinite loop that violates finiteness.",
      "topic": "structures"
    },
    {
      "q": "Which mapping of five standard flowchart symbols to their exact purposes is 100% accurate?",
      "options": [
        "Parallelogram: calculation · Rectangle: input/output · Circle: decision · Diamond: page connector · Wavy box: start/end",
        "Oval: calculation · Diamond: input/output · Rectangle: decision · Side-bar box: page connector · Circle: printed document",
        "Rectangle: calculation · Parallelogram: input/output · Diamond: decision · Circle: connector · Side-bar box: sub-process",
        "Rectangle: start/end · Wavy box: input/output · Parallelogram: decision · Oval: sub-process · Diamond: calculation step"
      ],
      "answer": 2,
      "why": "Rectangle: a process (an action or a calculation); parallelogram: input / output; diamond: a decision; circle: a connector that joins two parts of a flowchart; rectangle with side bars: a predefined process (a sub-process defined somewhere else).",
      "topic": "symbols"
    },
    {
      "q": "Which statement accurately explains <b>while</b> versus <b>until</b>, and <b>pseudocode</b> versus a <b>written English description</b> of an algorithm?",
      "options": [
        "“While” keeps a loop running and “until” stops it; pseudocode uses CAPITAL keywords and ←, while descriptions use present simple and passive.",
        "“While” stops a loop and “until” keeps it running; pseudocode uses long passive paragraphs, while descriptions require CAPITAL variable names.",
        "“While” and “until” mean the exact same thing in loops; pseudocode only shows sequence, while descriptions only show selection and loops.",
        "“While” is only for selection diamonds and “until” is for rectangles; neither pseudocode nor prose descriptions can mention variables."
      ],
      "answer": 0,
      "why": "“while + condition” repeats as long as the condition is true, whereas “until + condition” repeats up to the moment the condition becomes true (and then stops). Pseudocode uses compact keywords (INPUT, IF, ELSE, OUTPUT), while a written English description uses complete sentences and sequence linkers (First, Next, If… otherwise…, Finally).",
      "topic": "language"
    },
    {
      "q": "Consider the properties of a valid algorithm and test this everyday instruction: <i>“Heat the soup for a while until it tastes nice.”</i> Why does that soup instruction fail the computer-science definition of an algorithm, and why do developers draw flowcharts or write pseudocode <b>before</b> writing program code?",
      "options": [
        "Algorithms only work on binary integers; compilers execute flowchart drawings directly without source code.",
        "It has fewer than ten steps; pseudocode makes the compiled machine code run at a higher GHz clock speed.",
        "Algorithms may run forever if drawn with ISO shapes; flowcharts translate Hindu–Arabic numerals into Latin.",
        "Its steps are ambiguous, not exact; planning first checks logic, catches errors early, and helps non-coders."
      ],
      "answer": 3,
      "why": "An algorithm must be unambiguous (every step exact, unlike “for a while” or “tastes nice”) and finite (guaranteed to stop). Flowcharts and pseudocode let developers test logic, spot missing branches or infinite loops, and agree on the design before writing language-specific syntax.",
      "topic": "reading"
    },
    {
      "q": "Match these three algorithm extracts to their control structures, and check the grammar of the variable sentence:<br>• <b>Extract 1:</b> <i>First, read the price. Next, add the tax. Finally, print the receipt.</i><br>• <b>Extract 2:</b> <i>If the mark ≥ 50, output ‘Pass’; otherwise, output ‘Fail’.</i><br>• <b>Extract 3:</b> <i>For each item in the basket, check the stock level.</i><br>• <b>Variable line:</b> <i>Before the loop begins, the counter ___ to 0 and the total ___ in memory.</i><br>Which option classifies Extracts 1, 2, and 3 and completes the variable line accurately?",
      "options": [
        "1: Iteration · 2: Sequence · 3: Selection (decision); complete with “is setting · stores”.",
        "1: Sequence · 2: Selection · 3: Iteration (for each); complete with “is set · is stored”.",
        "1: Selection · 2: Iteration · 3: Sequence; complete with “sets · is storing” in the active.",
        "1: Sequence · 2: Iteration · 3: Assignment; complete with “was setted · stored” in the past."
      ],
      "answer": 1,
      "why": "Extract 1 is sequence (steps in order), Extract 2 is selection (a branch with if/otherwise), and Extract 3 is iteration (a loop with “for each”); variables take singular present-simple passive forms (“is set to 0”, “is stored in memory”).",
      "topic": "terms"
    }
  ]
};
