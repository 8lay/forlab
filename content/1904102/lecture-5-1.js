window.LECTURE = {
  "code": "5.1",
  "week": 5,
  "short": "Number conversions, addition and subtraction",
  "title": "Worked examples: number conversions, addition and subtraction",
  "intro": "Turn the four number systems from Lecture 4.1 and 4.2 into confident step-by-step calculation. Convert between binary, octal, decimal and hexadecimal, add and subtract in any base using carries and borrows, and check every result in decimal.",
  "words": [
    "binary",
    "octal",
    "hexadecimal",
    "decimal",
    "carry",
    "borrow",
    "place value",
    "regroup"
  ],
  "outcomes": [
    "<b>Convert</b> binary numbers to decimal, octal and hexadecimal.",
    "<b>Convert</b> octal numbers to binary, decimal and hexadecimal.",
    "<b>Convert</b> hexadecimal numbers to binary, decimal and octal.",
    "<b>Add</b> and <b>subtract</b> in decimal, binary, octal and hexadecimal, using carries and borrows.",
    "<b>Explain</b> each step in clear English and <b>check</b> the answer in decimal."
  ],
  "prev": {
    "href": "../lecture-4-3/",
    "label": "Lecture 4.3"
  },
  "next": {
    "href": "../lecture-5-2/",
    "label": "Lecture 5.2"
  },
  "scenes": [
    {
      "extra": true,
      "nav": "Warm-up",
      "kicker": "Warm-up",
      "title": "One value, four systems",
      "blocks": [
        {
          "t": "p",
          "html": "In Lectures 4.1 and 4.2 you met the four number systems used in computing. This extension lecture puts them to work: every conversion method and every column-by-column addition or subtraction follows one clear rule that you can explain in English and verify in decimal."
        },
        {
          "t": "callout",
          "tone": "todo",
          "title": "Before we start",
          "steps": [
            "Look at the subscripts in <span class='mono'>101₂</span>, <span class='mono'>17₈</span> and <span class='mono'>1F₁₆</span> and name the base of each number.",
            "Recall how many bits stand for one <b>octal</b> digit and how many stand for one <b>hexadecimal</b> digit.",
            "Remember the golden habit: after every conversion or calculation, <b>check your answer in decimal</b>."
          ],
          "foot": "<b>Official ILO (B3):</b> Describe number representations and technical processes using appropriate English."
        }
      ]
    },
    {
      "nav": "Key facts 0–15",
      "kicker": "Reference",
      "title": "Key facts: digits 0–15 in four systems",
      "blocks": [
        {
          "t": "p",
          "html": "Every conversion in this lecture rests on one compact table: the values from 0 to 15 written in decimal, 4-bit binary, octal and hexadecimal. Notice how octal rolls over to <span class='mono'>10₈</span> at decimal 8, while hexadecimal uses the letters <b>A</b> to <b>F</b> for 10 to 15."
        },
        {
          "t": "table",
          "head": [
            "Decimal",
            "Binary (4 bits)",
            "Octal",
            "Hex"
          ],
          "rows": [
            ["0", "<span class='mono'>0000</span>", "0", "0"],
            ["1", "<span class='mono'>0001</span>", "1", "1"],
            ["2", "<span class='mono'>0010</span>", "2", "2"],
            ["3", "<span class='mono'>0011</span>", "3", "3"],
            ["4", "<span class='mono'>0100</span>", "4", "4"],
            ["5", "<span class='mono'>0101</span>", "5", "5"],
            ["6", "<span class='mono'>0110</span>", "6", "6"],
            ["7", "<span class='mono'>0111</span>", "7", "7"],
            ["8", "<span class='mono'>1000</span>", "10", "8"],
            ["9", "<span class='mono'>1001</span>", "11", "9"],
            ["10", "<span class='mono'>1010</span>", "12", "<b>A</b>"],
            ["11", "<span class='mono'>1011</span>", "13", "<b>B</b>"],
            ["12", "<span class='mono'>1100</span>", "14", "<b>C</b>"],
            ["13", "<span class='mono'>1101</span>", "15", "<b>D</b>"],
            ["14", "<span class='mono'>1110</span>", "16", "<b>E</b>"],
            ["15", "<span class='mono'>1111</span>", "17", "<b>F</b>"]
          ]
        },
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "icon": "📐",
              "title": "Place values",
              "tone": "cool",
              "list": [
                "<b>Base 2:</b> … 128 · 64 · 32 · 16 · 8 · 4 · 2 · 1",
                "<b>Base 8:</b> … 4,096 · 512 · 64 · 8 · 1",
                "<b>Base 16:</b> … 65,536 · 4,096 · 256 · 16 · 1"
              ]
            },
            {
              "icon": "🔗",
              "title": "Exact bit groups & subscripts",
              "tone": "sun",
              "list": [
                "<b>1 octal digit = 3 bits</b> (because 8 = 2³).",
                "<b>1 hex digit = 4 bits</b> (because 16 = 2⁴).",
                "Subscripts show the base clearly: <span class='mono'>101₂</span> · <span class='mono'>17₈</span> · <span class='mono'>1F₁₆</span>."
              ]
            }
          ]
        },
        {
          "t": "conceptsim",
          "kicker": "Interactive map",
          "title": "How binary bridges octal, hexadecimal and decimal",
          "nodes": [
            { "label": "Octal (Base 8)", "sub": "3 bits per digit" },
            { "label": "Binary (Base 2)", "sub": "The shared bridge" },
            { "label": "Hex (Base 16)", "sub": "4 bits per digit" },
            { "label": "Decimal (Base 10)", "sub": "Final check" }
          ],
          "scenarios": [
            {
              "label": "Octal → Hex (75₈)",
              "steps": [
                { "at": 0, "badge": "Start: 75₈", "tone": "ok", "say": "Start with octal <b>75₈</b>. Direct division by 16 is awkward, so we use binary as our bridge." },
                { "at": 1, "badge": "3 bits each", "tone": "ok", "say": "Expand each octal digit into 3 bits: <b>7 → 111</b> and <b>5 → 101</b>, giving <b>111101₂</b>." },
                { "at": 2, "badge": "Regroup in 4s", "tone": "ok", "say": "Regroup from the right in 4s with leading zeros: <b>0011 1101</b> → <b>3D₁₆</b>." },
                { "at": 3, "badge": "Check = 61", "tone": "ok", "say": "Check in decimal: 7×8 + 5 = <b>61</b>, and 3×16 + 13 = <b>61</b>. Both match." }
              ]
            },
            {
              "label": "Hex → Octal (B6₁₆)",
              "steps": [
                { "at": 2, "badge": "Start: B6₁₆", "tone": "ok", "say": "Start with hexadecimal <b>B6₁₆</b>. Each hex digit stands for exactly four bits." },
                { "at": 1, "badge": "4 bits each", "tone": "ok", "say": "Expand each hex digit into 4 bits: <b>B(11) → 1011</b> and <b>6 → 0110</b>, giving <b>10110110₂</b>." },
                { "at": 0, "badge": "Regroup in 3s", "tone": "ok", "say": "Regroup from the right in 3s with a leading zero: <b>010 110 110</b> → <b>266₈</b>." },
                { "at": 3, "badge": "Check = 182", "tone": "ok", "say": "Check in decimal: 11×16 + 6 = <b>182</b>, and 2×64 + 6×8 + 6 = <b>182</b>. Confirmed." }
              ]
            }
          ]
        }
      ]
    },
    {
      "nav": "Binary conversions",
      "kicker": "From base 2",
      "title": "Converting binary to decimal, octal and hexadecimal",
      "blocks": [
        {
          "t": "p",
          "html": "When you start with a binary number, the target base decides your method. For <b>decimal</b>, write powers of 2 from right to left and add the place values of the 1s. For <b>octal</b>, split the bits into groups of <b>3</b> from the right. For <b>hexadecimal</b>, split the bits into groups of <b>4</b> from the right."
        },
        {
          "t": "cards",
          "cols": 3,
          "items": [
            {
              "icon": "🔟",
              "title": "Binary → decimal",
              "tone": "cool",
              "list": [
                "<b>Ex 1:</b> <span class='mono'>1100101₂</span> → 64 + 32 + 4 + 1 = <b>101₁₀</b>.",
                "<b>Ex 2:</b> <span class='mono'>11011010₂</span> → 128 + 64 + 16 + 8 + 2 = <b>218₁₀</b>.",
                "Method: add the powers of 2 where the bit is <b>1</b>."
              ]
            },
            {
              "icon": "8️⃣",
              "title": "Binary → octal",
              "tone": "sun",
              "list": [
                "<b>Ex 1:</b> <span class='mono'>1011101₂</span> → <span class='mono'>001 011 101</span> = <b>135₈</b> (check: 93).",
                "<b>Ex 2:</b> <span class='mono'>11100110₂</span> → <span class='mono'>011 100 110</span> = <b>346₈</b> (check: 230).",
                "Method: <b>groups of 3 bits</b> from right (4-2-1)."
              ]
            },
            {
              "icon": "🔷",
              "title": "Binary → hexadecimal",
              "tone": "dark",
              "list": [
                "<b>Ex 1:</b> <span class='mono'>1011011₂</span> → <span class='mono'>0101 1011</span> = <b>5B₁₆</b> (check: 91).",
                "<b>Ex 2:</b> <span class='mono'>111010011₂</span> → <span class='mono'>0001 1101 0011</span> = <b>1D3₁₆</b> (check: 467).",
                "Method: <b>groups of 4 bits</b> from right (8-4-2-1; 10–15 = A–F)."
              ]
            }
          ]
        },
        {
          "t": "convlab",
          "modes": ["b2d", "b2o", "b2h"],
          "examples": {
            "b2d": ["1100101", "11011010"],
            "b2o": ["1011101", "11100110"],
            "b2h": ["1011011", "111010011"]
          }
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "Why grouping always starts from the right",
          "html": "Leading zeros on the <b>left</b> never change the value of a number (<span class='mono'>001</span> still equals 1), whereas adding zeros on the right would multiply the number by powers of 2. Always count groups of 3 or 4 from the rightmost bit."
        }
      ]
    },
    {
      "nav": "Octal conversions",
      "kicker": "From base 8",
      "title": "Converting octal to binary, decimal and hexadecimal",
      "blocks": [
        {
          "t": "p",
          "html": "Octal uses only the digits 0 to 7, and every octal digit maps cleanly to <b>3 binary bits</b>. To go from octal to decimal, multiply each digit by powers of 8 (1, 8, 64, 512) and add. To go from octal to hexadecimal, always pass <b>through binary</b> and regroup into fours from the right."
        },
        {
          "t": "cards",
          "cols": 3,
          "items": [
            {
              "icon": "💻",
              "title": "Octal → binary",
              "tone": "cool",
              "list": [
                "<b>Ex 1:</b> <span class='mono'>57₈</span> → <span class='mono'>101 111</span> = <b>101111₂</b> (check: 47).",
                "<b>Ex 2:</b> <span class='mono'>326₈</span> → <span class='mono'>011 010 110</span> = <b>11010110₂</b> (check: 214).",
                "Keep all <b>inner zeros</b> (2 → 010); drop only leading zeros."
              ]
            },
            {
              "icon": "🔟",
              "title": "Octal → decimal",
              "tone": "sun",
              "list": [
                "<b>Ex 1:</b> <span class='mono'>145₈</span> = 1×64 + 4×8 + 5×1 = <b>101₁₀</b>.",
                "<b>Ex 2:</b> <span class='mono'>2075₈</span> = 2×512 + 0×64 + 7×8 + 5×1 = <b>1,085₁₀</b>.",
                "Method: multiply by powers of 8 from right to left and add."
              ]
            },
            {
              "icon": "🔀",
              "title": "Octal → hex (via binary)",
              "tone": "dark",
              "list": [
                "<b>Ex 1:</b> <span class='mono'>75₈</span> → <span class='mono'>111 101</span> → <span class='mono'>0011 1101</span> = <b>3D₁₆</b> (check: 61).",
                "<b>Ex 2:</b> <span class='mono'>1534₈</span> → <span class='mono'>001 101 011 100</span> → <span class='mono'>0011 0101 1100</span> = <b>35C₁₆</b> (check: 860)."
              ]
            }
          ]
        },
        {
          "t": "convlab",
          "modes": ["o2b", "o2d", "o2h"],
          "examples": {
            "o2b": ["57", "326"],
            "o2d": ["145", "2075"],
            "o2h": ["75", "1534"]
          }
        }
      ]
    },
    {
      "nav": "Hex conversions",
      "kicker": "From base 16",
      "title": "Converting hexadecimal to binary, decimal and octal",
      "blocks": [
        {
          "t": "p",
          "html": "Hexadecimal is compact because every single hex digit (0–9, A–F) expands to <b>4 binary bits</b>. Remember to translate letters to numbers first (A = 10, B = 11, C = 12, D = 13, E = 14, F = 15) when calculating powers of 16, and go through binary to reach octal."
        },
        {
          "t": "cards",
          "cols": 3,
          "items": [
            {
              "icon": "💻",
              "title": "Hex → binary",
              "tone": "cool",
              "list": [
                "<b>Ex 1:</b> <span class='mono'>9E₁₆</span> → <span class='mono'>1001 1110</span> = <b>10011110₂</b> (check: 158).",
                "<b>Ex 2:</b> <span class='mono'>4A7₁₆</span> → <span class='mono'>0100 1010 0111</span> = <b>10010100111₂</b> (check: 1,191).",
                "Drop only leading zeros on the far left."
              ]
            },
            {
              "icon": "🔟",
              "title": "Hex → decimal",
              "tone": "sun",
              "list": [
                "<b>Ex 1:</b> <span class='mono'>3F₁₆</span> = 3×16 + 15×1 = 48 + 15 = <b>63₁₀</b>.",
                "<b>Ex 2:</b> <span class='mono'>2C9₁₆</span> = 2×256 + 12×16 + 9×1 = 512 + 192 + 9 = <b>713₁₀</b>.",
                "Method: letters → numbers, multiply by powers of 16, add."
              ]
            },
            {
              "icon": "🔀",
              "title": "Hex → octal (via binary)",
              "tone": "dark",
              "list": [
                "<b>Ex 1:</b> <span class='mono'>B6₁₆</span> → <span class='mono'>1011 0110</span> → <span class='mono'>010 110 110</span> = <b>266₈</b> (check: 182).",
                "<b>Ex 2:</b> <span class='mono'>7D2₁₆</span> → <span class='mono'>0111 1101 0010</span> → <span class='mono'>011 111 010 010</span> = <b>3722₈</b> (check: 2,002)."
              ]
            }
          ]
        },
        {
          "t": "convlab",
          "modes": ["h2b", "h2d", "h2o"],
          "examples": {
            "h2b": ["9E", "4A7"],
            "h2d": ["3F", "2C9"],
            "h2o": ["B6", "7D2"]
          }
        }
      ]
    },
    {
      "nav": "Arithmetic rules",
      "kicker": "Any base",
      "title": "The rules for adding and subtracting in any base",
      "blocks": [
        {
          "t": "p",
          "html": "You already know column addition and subtraction from base 10. Nothing about the method changes in binary, octal or hexadecimal — only the <b>size of one carry or one borrow</b> changes to match the base."
        },
        {
          "t": "table",
          "head": [
            "System (base)",
            "Digits",
            "Carry 1 when sum is …",
            "1 borrow is worth",
            "Example"
          ],
          "rows": [
            ["<b>decimal (10)</b>", "0–9", "10 or more: write sum − 10", "<b>10</b>", "<i>8 + 5 = 13 → 3, carry 1</i>"],
            ["<b>binary (2)</b>", "0, 1", "2 or more: write sum − 2", "<b>2</b>", "<i>1 + 1 = 10₂ · 1 + 1 + 1 = 11₂ · 10₂ − 1 = 1</i>"],
            ["<b>octal (8)</b>", "0–7", "8 or more: write sum − 8", "<b>8</b>", "<i>7 + 5 = 12 = 8 + 4 → 4, carry 1</i>"],
            ["<b>hexadecimal (16)</b>", "0–9, A–F", "16 or more: write sum − 16", "<b>16</b>", "<i>A + C = 22 = 16 + 6 → 6, carry 1</i>"]
          ]
        },
        {
          "t": "list",
          "items": [
            "<b>Work from right to left</b>, one column at a time, starting at the units column.",
            "<b>Carry 1</b> to the next column on the left whenever a column sum reaches the base.",
            "When the top digit is too small, <b>borrow 1</b> from the next column: it is worth <b>the base</b> (2, 8, 10 or 16).",
            "Do each column's small sum in decimal if it helps, then write the final digit in the target base.",
            "<b>Check every result in decimal</b> so you catch any carry or borrow slip immediately."
          ]
        },
        {
          "t": "comparelab",
          "mode": "transform",
          "kicker": "Same method, new base",
          "title": "Watch how one carry or borrow changes with the base",
          "toggleLabel": "Apply base rule ⇄",
          "cases": [
            {
              "label": "Binary (base 2)",
              "goLabel": "Carry / borrow in base 2 ⇄",
              "backLabel": "← Back to column",
              "before": {
                "tag": "Column reaches base 2",
                "tokens": [
                  { "text": "1 + 1 + 1", "note": "sum = 3", "role": "subj" },
                  { "text": "3 ≥ 2", "note": "carry triggered", "role": "aux" },
                  { "text": "0 − 1", "note": "top < bottom", "role": "obj" }
                ],
                "why": "In binary, the largest single digit is 1. Any sum of 2 or 3 carries 1; any 0 − 1 borrows 2."
              },
              "after": {
                "tag": "Result in base 2",
                "tokens": [
                  { "text": "write 1, carry 1", "note": "3 = 2 + 1", "role": "verb" },
                  { "text": "borrow 2 → 2 − 1 = 1", "note": "10₂ − 1 = 1", "role": "verb" },
                  { "text": "0 that lent → 1", "note": "base − 1", "role": "aux" }
                ],
                "why": "A 0 that has already lent 1 borrows 2 and keeps 2 − 1 = <b>1</b>."
              }
            },
            {
              "label": "Octal (base 8)",
              "goLabel": "Carry / borrow in base 8 ⇄",
              "backLabel": "← Back to column",
              "before": {
                "tag": "Column reaches base 8",
                "tokens": [
                  { "text": "7 + 5", "note": "sum = 12", "role": "subj" },
                  { "text": "12 ≥ 8", "note": "carry triggered", "role": "aux" },
                  { "text": "4 − 6", "note": "top < bottom", "role": "obj" }
                ],
                "why": "In octal, only digits 0–7 exist. A sum of 8 or more carries 1; borrowing adds 8."
              },
              "after": {
                "tag": "Result in base 8",
                "tokens": [
                  { "text": "write 4, carry 1", "note": "12 = 8 + 4", "role": "verb" },
                  { "text": "4 + 8 = 12 → 12 − 6 = 6", "note": "borrow 1 = 8", "role": "verb" },
                  { "text": "0 that lent → 7", "note": "base − 1", "role": "aux" }
                ],
                "why": "A 0 that has lent borrows 8 and becomes 8 − 1 = <b>7</b> (just as 0 becomes 9 in decimal)."
              }
            },
            {
              "label": "Hex (base 16)",
              "goLabel": "Carry / borrow in base 16 ⇄",
              "backLabel": "← Back to column",
              "before": {
                "tag": "Column reaches base 16",
                "tokens": [
                  { "text": "A(10) + C(12) + 1", "note": "sum = 23", "role": "subj" },
                  { "text": "23 ≥ 16", "note": "carry triggered", "role": "aux" },
                  { "text": "4 − 7", "note": "top < bottom", "role": "obj" }
                ],
                "why": "In hexadecimal, convert letters to 10–15 first. A sum of 16 or more carries 1; borrowing adds 16."
              },
              "after": {
                "tag": "Result in base 16",
                "tokens": [
                  { "text": "write 7, carry 1", "note": "23 = 16 + 7", "role": "verb" },
                  { "text": "4 + 16 = 20 → 20 − 7 = D(13)", "note": "borrow 1 = 16", "role": "verb" },
                  { "text": "0 that lent → F(15)", "note": "base − 1", "role": "aux" }
                ],
                "why": "A 0 that has lent borrows 16 and becomes 16 − 1 = 15, written as <b>F</b>."
              }
            }
          ]
        }
      ]
    },
    {
      "nav": "Binary + and −",
      "kicker": "Base 2 arithmetic",
      "title": "Binary addition and subtraction",
      "blocks": [
        {
          "t": "p",
          "html": "Binary addition has only three core facts to remember: <b>0 + 1 = 1</b>, <b>1 + 1 = 10₂</b> (write 0, carry 1) and <b>1 + 1 + 1 = 11₂</b> (write 1, carry 1). In binary subtraction, whenever you face <b>0 − 1</b>, borrow 1 from the next column (worth 2), so <span class='mono'>10₂ − 1 = 1</span>, and any zero that has lent becomes <b>1</b>."
        },
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "icon": "➕",
              "title": "Worked binary additions",
              "tone": "cool",
              "list": [
                "<b>Ex 1:</b> <span class='mono'>1011₂ + 0111₂ = 10010₂</span> (check: 11 + 7 = 18).",
                "<b>Ex 2:</b> <span class='mono'>110110₂ + 101101₂ = 1100011₂</span> (check: 54 + 45 = 99).",
                "If a carry remains past the leftmost column, write it as a new leftmost <b>1</b>."
              ]
            },
            {
              "icon": "➖",
              "title": "Worked binary subtractions",
              "tone": "sun",
              "list": [
                "<b>Ex 1:</b> <span class='mono'>11010₂ − 01101₂ = 1101₂</span> (check: 26 − 13 = 13).",
                "<b>Ex 2:</b> <span class='mono'>101000₂ − 010011₂ = 10101₂</span> (check: 40 − 19 = 21).",
                "Watch the borrow chain across zeros in Ex 2: every lending 0 becomes <b>1</b>."
              ]
            }
          ]
        },
        {
          "t": "arithlab",
          "modes": ["bin_add", "bin_sub"],
          "examples": {
            "bin_add": [["1011", "0111"], ["110110", "101101"]],
            "bin_sub": [["11010", "01101"], ["101000", "010011"]]
          }
        }
      ]
    },
    {
      "nav": "Octal + and −",
      "kicker": "Base 8 arithmetic",
      "title": "Octal addition and subtraction",
      "blocks": [
        {
          "t": "p",
          "html": "In octal arithmetic, digits stop at <b>7</b>. For addition, carry 1 whenever a column sum is <b>8 or more</b> and write <i>sum − 8</i> (for example, 7 + 5 = 12 = 8 + 4 → write 4, carry 1). For subtraction, borrowing 1 adds <b>8</b> to the column, and a <b>0 that has lent becomes 7</b>."
        },
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "icon": "➕",
              "title": "Worked octal additions",
              "tone": "cool",
              "list": [
                "<b>Ex 1:</b> <span class='mono'>467₈ + 235₈ = 724₈</span> (check: 311 + 157 = 468).",
                "<b>Ex 2:</b> <span class='mono'>3756₈ + 1427₈ = 5405₈</span> (check: 2,030 + 791 = 2,821).",
                "Notice Col 2 of Ex 2: 5 + 2 + 1 = 8 = 8 + 0 → write <b>0</b>, carry 1."
              ]
            },
            {
              "icon": "➖",
              "title": "Worked octal subtractions",
              "tone": "sun",
              "list": [
                "<b>Ex 1:</b> <span class='mono'>724₈ − 356₈ = 346₈</span> (check: 468 − 238 = 230).",
                "<b>Ex 2:</b> <span class='mono'>5020₈ − 1647₈ = 3151₈</span> (check: 2,576 − 935 = 1,641).",
                "In Ex 2, the middle 0 lends and borrows 8, becoming 0 + 8 − 1 = <b>7</b>."
              ]
            }
          ]
        },
        {
          "t": "arithlab",
          "modes": ["oct_add", "oct_sub"],
          "examples": {
            "oct_add": [["467", "235"], ["3756", "1427"]],
            "oct_sub": [["724", "356"], ["5020", "1647"]]
          }
        }
      ]
    },
    {
      "nav": "Hex + and −",
      "kicker": "Base 16 arithmetic",
      "title": "Hexadecimal addition and subtraction",
      "blocks": [
        {
          "t": "p",
          "html": "Hexadecimal arithmetic uses the exact same rhythm with base <b>16</b>. Convert letters to values first (A = 10 … F = 15): in addition, carry 1 when the sum is <b>16 or more</b> and write <i>sum − 16</i>. In subtraction, borrowing 1 adds <b>16</b>, and any <b>0 that has lent becomes F (15)</b>."
        },
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "icon": "➕",
              "title": "Worked hex additions",
              "tone": "cool",
              "list": [
                "<b>Ex 1:</b> <span class='mono'>3A7₁₆ + 1C9₁₆ = 570₁₆</span> (check: 935 + 457 = 1,392).",
                "<b>Ex 2:</b> <span class='mono'>B8F4₁₆ + 6C2D₁₆ = 12521₁₆</span> (check: 47,348 + 27,693 = 75,041).",
                "In Ex 2, the final carry past column 4 creates a new leftmost digit <b>1</b>."
              ]
            },
            {
              "icon": "➖",
              "title": "Worked hex subtractions",
              "tone": "sun",
              "list": [
                "<b>Ex 1:</b> <span class='mono'>9C4₁₆ − 3E7₁₆ = 5DD₁₆</span> (check: 2,500 − 999 = 1,501).",
                "<b>Ex 2:</b> <span class='mono'>A000₁₆ − 2B7F₁₆ = 7481₁₆</span> (check: 40,960 − 11,135 = 29,825).",
                "In Ex 2, borrowing through three zeros turns the inner zeros into <b>F (15)</b>."
              ]
            }
          ]
        },
        {
          "t": "arithlab",
          "modes": ["hex_add", "hex_sub", "dec_sub"],
          "examples": {
            "hex_add": [["3A7", "1C9"], ["B8F4", "6C2D"]],
            "hex_sub": [["9C4", "3E7"], ["A000", "2B7F"]],
            "dec_sub": [["4086", "1597"]]
          }
        }
      ]
    },
    {
      "nav": "Practice: 16 items",
      "kicker": "Individual & pair work",
      "title": "Practice: convert and calculate",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Work through all <b>16 items</b> below on paper and show every step clearly.",
            "<b>Check each answer in decimal</b> before tapping to reveal the official solution.",
            "Choose <b>two items</b> and explain your method aloud to a partner in clear English."
          ],
          "foot": "<b>Expected output:</b> 16 worked answers with decimal checks, plus two spoken explanations."
        },
        {
          "t": "reveal",
          "cta": "Show official answer",
          "items": [
            { "q": "1. <span class='mono'>1110011₂</span> → decimal", "a": "<b>115</b>. Place values 64 + 32 + 16 + 2 + 1 = 115." },
            { "q": "2. <span class='mono'>10101110₂</span> → octal", "a": "<b>256₈</b>. Groups of 3 from right: 010 101 110 → 2, 5, 6. Check in decimal: 174." },
            { "q": "3. <span class='mono'>11110101₂</span> → hexadecimal", "a": "<b>F5₁₆</b>. Groups of 4 from right: 1111 0101 → F(15), 5. Check in decimal: 245." },
            { "q": "4. <span class='mono'>64₈</span> → binary", "a": "<b>110100₂</b>. Replace each digit with 3 bits: 6 → 110, 4 → 100. Check in decimal: 52." },
            { "q": "5. <span class='mono'>317₈</span> → decimal", "a": "<b>207</b>. 3 × 64 + 1 × 8 + 7 × 1 = 192 + 8 + 7 = 207." },
            { "q": "6. <span class='mono'>247₈</span> → hexadecimal", "a": "<b>A7₁₆</b>. Through binary: 247₈ → 010 100 111₂ → regroup in 4s: 1010 0111 → A7₁₆. Check in decimal: 167." },
            { "q": "7. <span class='mono'>C5₁₆</span> → binary", "a": "<b>11000101₂</b>. Replace each digit with 4 bits: C(12) → 1100, 5 → 0101. Check in decimal: 197." },
            { "q": "8. <span class='mono'>1A4₁₆</span> → decimal", "a": "<b>420</b>. 1 × 256 + 10 × 16 + 4 × 1 = 256 + 160 + 4 = 420." },
            { "q": "9. <span class='mono'>E9₁₆</span> → octal", "a": "<b>351₈</b>. Through binary: E9₁₆ → 1110 1001₂ → regroup in 3s: 011 101 001 → 351₈. Check in decimal: 233." },
            { "q": "10. <span class='mono'>10111₂ + 1101₂</span>", "a": "<b>100100₂</b>. Column carries from right to left produce 100100₂. Check in decimal: 23 + 13 = 36." },
            { "q": "11. <span class='mono'>11001₂ − 1011₂</span>", "a": "<b>1110₂</b>. Borrow 2 across the inner zeros to get 01110₂ = 1110₂. Check in decimal: 25 − 11 = 14." },
            { "q": "12. <span class='mono'>356₈ + 147₈</span>", "a": "<b>525₈</b>. Col 1: 6+7=13=8+5 (carry 1); Col 2: 5+4+1=10=8+2 (carry 1); Col 3: 3+1+1=5. Check: 238 + 103 = 341." },
            { "q": "13. <span class='mono'>603₈ − 275₈</span>", "a": "<b>306₈</b>. Borrow 8: Col 1: 11−5=6; Col 2: 0 lent → 7−7=0; Col 3: 5−2=3. Check: 387 − 189 = 198." },
            { "q": "14. <span class='mono'>7C₁₆ + 9A₁₆</span>", "a": "<b>116₁₆</b>. Col 1: 12+10=22=16+6 (carry 1); Col 2: 7+9+1=17=16+1 (carry 1 → new leftmost 1). Check: 124 + 154 = 278." },
            { "q": "15. <span class='mono'>D02₁₆ − 4B7₁₆</span>", "a": "<b>84B₁₆</b>. Borrow 16: Col 1: 18−7=11(B); Col 2: 0 lent → 15−11=4; Col 3: 12−4=8. Check: 3,330 − 1,207 = 2,123." },
            { "q": "16. <span class='mono'>4086 − 1597</span> (decimal)", "a": "<b>2489</b>. Borrow 10 across the columns: 4,086 − 1,597 = 2,489." }
          ]
        },
        {
          "t": "pick",
          "items": [
            {
              "q": "When converting binary to octal, how do you group the bits?",
              "options": [
                "Groups of 3 from the right",
                "Groups of 3 from the left",
                "Groups of 4 from the right",
                "Groups of 8 from the right"
              ],
              "answer": 0,
              "why": "1 octal digit = <b>3 bits</b> (8 = 2³), grouped from the <b>right</b>."
            },
            {
              "q": "In octal subtraction, a <b>0</b> that has already lent to the column on its right becomes…",
              "options": [
                "9",
                "8",
                "7",
                "1"
              ],
              "answer": 2,
              "why": "Borrowing 1 in base 8 adds 8; after lending 1, 0 + 8 − 1 = <b>7</b>."
            },
            {
              "q": "In hexadecimal addition, what do you write and carry for <span class='mono'>A + C</span>?",
              "options": [
                "Write 2, carry 1",
                "Write 6, carry 1",
                "Write 6, carry 2",
                "Write F, carry 1"
              ],
              "answer": 1,
              "why": "A(10) + C(12) = 22 = 16 + 6 → write <b>6</b>, carry <b>1</b>."
            },
            {
              "q": "What is the fastest reliable route from hexadecimal directly to octal?",
              "options": [
                "Divide repeatedly by 8 in hex",
                "Expand each hex digit to 4 bits, then regroup in 3s from the right",
                "Replace each hex digit with 3 bits directly",
                "Drop the letters and keep only digits 0–7"
              ],
              "answer": 1,
              "why": "Hex ↔ octal goes cleanly <b>through binary</b>: 4 bits per hex digit, then regroup in 3s from the right."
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
            "<b>To decimal:</b> multiply each digit by its place value (powers of 2, 8 or 16) and add.",
            "<b>Binary → octal / hex:</b> split into groups of <b>3 / 4</b> bits from the right.",
            "<b>Octal / hex → binary:</b> replace each digit with <b>3 / 4</b> bits; keep inner zeros, drop only leading zeros.",
            "<b>Octal ↔ hex:</b> go <b>through binary</b> and regroup from the right.",
            "<b>Add / subtract:</b> work right to left; carry or borrow <b>one base</b> (2, 8, 10 or 16); <b>check in decimal</b>."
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
              "html": "Convert <b>2F₁₆</b> to octal, then explain your method in <b>two</b> sentences.<br><small><i>Check: 2F₁₆ = 0010 1111₂ → regroup in 3s: 101 111 → <b>57₈</b> (both equal 47 in decimal).</i></small>"
            },
            {
              "icon": "🏠",
              "title": "Next steps",
              "tone": "sun",
              "list": [
                "Complete all 16 practice items with full working and decimal checks.",
                "Make up two multi-digit numbers in octal or hex and test a partner.",
                "Take the final quiz and extra quiz to lock in carries, borrows and conversions."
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
      "t": "systems",
      "kicker": "Four systems",
      "title": "Same value across <em>four bases</em>",
      "lead": "Tap a preset value from the lecture or slide across 0–255 to see decimal, binary, octal and hexadecimal move together.",
      "values": [47, 91, 101, 182, 230],
      "rows": [
        { "name": "Decimal", "base": 10, "digits": "0–9", "use": "Use this to check every conversion and calculation." },
        { "name": "Binary", "base": 2, "digits": "0, 1", "use": "The shared bridge between octal (3 bits) and hex (4 bits)." },
        { "name": "Octal", "base": 8, "digits": "0–7", "use": "1 octal digit = 3 bits (8 = 2³)." },
        { "name": "Hexadecimal", "base": 16, "digits": "0–9, A–F", "use": "1 hex digit = 4 bits (16 = 2⁴)." }
      ],
      "note": "Notice 47 = <b>101111₂</b> = <b>57₈</b> = <b>2F₁₆</b> — the exact value from the exit question."
    },
    {
      "t": "place",
      "kicker": "To decimal",
      "title": "Multiply by <em>place values</em> and add",
      "lead": "The exact same expansion works for binary (powers of 2), octal (powers of 8) and hexadecimal (powers of 16).",
      "items": [
        { "label": "Binary 1100101₂", "base": 2, "digits": "1100101" },
        { "label": "Octal 145₈", "base": 8, "digits": "145" },
        { "label": "Hex 2C9₁₆", "base": 16, "digits": "2C9" }
      ],
      "note": "Remember: in hexadecimal, turn letters into numbers first (A = 10, B = 11, C = 12, D = 13, E = 14, F = 15)."
    },
    {
      "t": "groups",
      "kicker": "Binary ↔ octal & hex",
      "title": "Groups of <em>4 bits</em> or <em>3 bits</em> from the right",
      "lead": "Watch the exact same binary number 11100110₂ split into groups of 4 for hex and groups of 3 for octal.",
      "bits": "11100110",
      "rules": [
        { "title": "To hex: groups of 4", "html": "1110 0110 → <b>E6₁₆</b> (E = 14, 6 = 6). Check: 14×16 + 6 = 230." },
        { "title": "To octal: groups of 3", "html": "Add one leading zero on the left: 011 100 110 → <b>346₈</b>. Check: 3×64 + 4×8 + 6 = 230." }
      ]
    },
    {
      "t": "pairs",
      "kicker": "Carry & borrow rules",
      "title": "Same column method, <em>new base</em>",
      "lead": "Work right to left. Carry 1 when a sum reaches the base; borrow 1 worth the base when the top digit is too small.",
      "items": [
        ["Base 2 (binary)", "Carry at 2 (write sum − 2) · borrow = 2 · lending 0 → 1"],
        ["Base 8 (octal)", "Carry at 8 (write sum − 8) · borrow = 8 · lending 0 → 7"],
        ["Base 10 (decimal)", "Carry at 10 (write sum − 10) · borrow = 10 · lending 0 → 9"],
        ["Base 16 (hex)", "Carry at 16 (write sum − 16) · borrow = 16 · lending 0 → F"]
      ],
      "note": "Notice the pattern: in any base <i>b</i>, a zero that has lent always becomes <b>b − 1</b> (1, 7, 9 or F)."
    },
    {
      "t": "steps",
      "kicker": "Worked borrow example",
      "title": "Borrowing across zeros: <em>A000₁₆ − 2B7F₁₆</em>",
      "lead": "Step right to left in base 16, where every borrow adds 16 and every lending 0 becomes F (15).",
      "items": [
        "Col 1: 0 &lt; F(15), borrow 16: 16 − 15 = <b>1</b>",
        "Col 2: 0 has lent, borrow 16: 0 + 16 − 1 = 15; 15 − 7 = <b>8</b>",
        "Col 3: 0 has lent, borrow 16: 0 + 16 − 1 = 15; 15 − B(11) = <b>4</b>",
        "Col 4: A(10) − 1 (lent) = 9; 9 − 2 = <b>7</b>"
      ],
      "note": "Answer: <b>7481₁₆</b>. Decimal check: 40,960 − 11,135 = <b>29,825</b>."
    },
    {
      "t": "exit",
      "kicker": "Exit question",
      "title": "Convert <em>2F₁₆</em> to octal",
      "q": "Convert <b>2F₁₆</b> to octal (base 8).",
      "options": [
        {
          "text": "57₈",
          "right": true,
          "why": "2F₁₆ → 4 bits each: 0010 1111₂ → regroup in 3s from the right: 000 101 111 → <b>57₈</b>. Check: 2×16 + 15 = 47, and 5×8 + 7 = 47."
        },
        {
          "text": "27₈",
          "why": "That keeps the hex 2 unchanged instead of converting through binary. 27₈ is only 23 in decimal, not 47."
        },
        {
          "text": "47₈",
          "why": "47 is the decimal value of 2F₁₆, not its octal form. In base 8, 47 = 5×8 + 7 = 57₈."
        },
        {
          "text": "75₈",
          "why": "That reverses the two 3-bit groups (111 101). Read the regrouped triples from left to right: 101 = 5, 111 = 7."
        }
      ],
      "answer": "Replace each hex digit with 4 bits (2 → 0010, F → 1111), then regroup the bits in 3s from the right (101 111) to read <b>57₈</b>. Both 2F₁₆ and 57₈ equal 47 in decimal."
    }
  ],
  "quizSize": 12,
  "quiz": [
    {
      "topic": "key facts",
      "q": "In the 0–15 reference table, how is decimal <b>13</b> written in binary, octal and hexadecimal?",
      "options": [
        "1101₂ · 15₈ · D₁₆",
        "1100₂ · 14₈ · C₁₆",
        "1110₂ · 16₈ · E₁₆",
        "1101₂ · 13₈ · D₁₆"
      ],
      "answer": 0,
      "why": "13 = 8 + 4 + 1 = 1101₂, 1×8 + 5 = 15₈, and D in hex (A=10, B=11, C=12, D=13)."
    },
    {
      "topic": "binary conversions",
      "q": "What is <span class='mono'>1100101₂</span> in decimal?",
      "options": [
        "97",
        "101",
        "105",
        "117"
      ],
      "answer": 1,
      "why": "Keep the powers of 2 where the bit is 1: 64 + 32 + 4 + 1 = <b>101</b>."
    },
    {
      "topic": "binary conversions",
      "q": "Convert <span class='mono'>1011101₂</span> to octal.",
      "options": [
        "531₈",
        "135₈",
        "153₈",
        "271₈"
      ],
      "answer": 1,
      "why": "Group in 3s from the right with leading zeros: 001 011 101 → 1, 3, 5 = <b>135₈</b> (check: 93)."
    },
    {
      "topic": "binary conversions",
      "q": "Convert <span class='mono'>111010011₂</span> to hexadecimal.",
      "options": [
        "1D3₁₆",
        "1C3₁₆",
        "3A3₁₆",
        "E91₁₆"
      ],
      "answer": 0,
      "why": "Group in 4s from the right: 0001 1101 0011 → 1, D(13), 3 = <b>1D3₁₆</b> (check: 467)."
    },
    {
      "topic": "octal conversions",
      "q": "Convert <span class='mono'>326₈</span> to binary (dropping only leading zeros).",
      "options": [
        "11010110₂",
        "1110110₂",
        "101010110₂",
        "11011010₂"
      ],
      "answer": 0,
      "why": "Replace each octal digit with 3 bits: 3 → 011, 2 → 010, 6 → 110. Keep inner zeros and drop only the leading zero: <b>11010110₂</b> (check: 214)."
    },
    {
      "topic": "octal conversions",
      "q": "What is <span class='mono'>2075₈</span> in decimal?",
      "options": [
        "1,077",
        "1,085",
        "1,149",
        "2,075"
      ],
      "answer": 1,
      "why": "2×512 + 0×64 + 7×8 + 5×1 = 1,024 + 0 + 56 + 5 = <b>1,085</b>."
    },
    {
      "topic": "octal conversions",
      "q": "Convert <span class='mono'>1534₈</span> to hexadecimal through binary.",
      "options": [
        "35C₁₆",
        "6AC₁₆",
        "36C₁₆",
        "35B₁₆"
      ],
      "answer": 0,
      "why": "1534₈ → 001 101 011 100₂ → regroup in 4s: 0011 0101 1100 → <b>35C₁₆</b> (check: 860)."
    },
    {
      "topic": "hex conversions",
      "q": "What is <span class='mono'>2C9₁₆</span> in decimal?",
      "options": [
        "697",
        "713",
        "729",
        "521"
      ],
      "answer": 1,
      "why": "2×256 + 12×16 + 9×1 = 512 + 192 + 9 = <b>713</b>."
    },
    {
      "topic": "hex conversions",
      "q": "Convert <span class='mono'>B6₁₆</span> to octal through binary.",
      "options": [
        "266₈",
        "256₈",
        "366₈",
        "166₈"
      ],
      "answer": 0,
      "why": "B6₁₆ → 1011 0110₂ → regroup in 3s from right: 010 110 110 → <b>266₈</b> (check: 182)."
    },
    {
      "topic": "hex conversions",
      "q": "Convert <span class='mono'>4A7₁₆</span> to binary (dropping only leading zeros).",
      "options": [
        "10010100111₂",
        "1001010111₂",
        "10011000111₂",
        "10110100111₂"
      ],
      "answer": 0,
      "why": "4 → 0100, A(10) → 1010, 7 → 0111. Drop only the single leading zero: <b>10010100111₂</b> (check: 1,191)."
    },
    {
      "topic": "binary arithmetic",
      "q": "Calculate <span class='mono'>1011₂ + 0111₂</span>.",
      "options": [
        "10000₂",
        "10010₂",
        "10100₂",
        "11010₂"
      ],
      "answer": 1,
      "why": "1 + 1 = 10₂, 1 + 1 + 1 = 11₂, 0 + 1 + 1 = 10₂, 1 + 0 + 1 = 10₂ → <b>10010₂</b> (check: 11 + 7 = 18)."
    },
    {
      "topic": "binary arithmetic",
      "q": "Calculate <span class='mono'>101000₂ − 010011₂</span>.",
      "options": [
        "10001₂",
        "10111₂",
        "10101₂",
        "11101₂"
      ],
      "answer": 2,
      "why": "Borrowing 2 across the zeros gives 010101₂ = <b>10101₂</b> (check: 40 − 19 = 21)."
    },
    {
      "topic": "octal arithmetic",
      "q": "Calculate <span class='mono'>467₈ + 235₈</span>.",
      "options": [
        "692₈",
        "704₈",
        "724₈",
        "714₈"
      ],
      "answer": 2,
      "why": "Col 1: 7+5=12=8+4 (carry 1); Col 2: 6+3+1=10=8+2 (carry 1); Col 3: 4+2+1=7 → <b>724₈</b> (check: 311 + 157 = 468)."
    },
    {
      "topic": "octal arithmetic",
      "q": "Calculate <span class='mono'>5020₈ − 1647₈</span>.",
      "options": [
        "3151₈",
        "3251₈",
        "3371₈",
        "3161₈"
      ],
      "answer": 0,
      "why": "After borrows the top row becomes 4, 7, 9, 8; subtracting 1, 6, 4, 7 gives <b>3151₈</b> (check: 2,576 − 935 = 1,641)."
    },
    {
      "topic": "hex arithmetic",
      "q": "Calculate <span class='mono'>3A7₁₆ + 1C9₁₆</span>.",
      "options": [
        "470₁₆",
        "560₁₆",
        "570₁₆",
        "580₁₆"
      ],
      "answer": 2,
      "why": "Col 1: 7+9=16=16+0 (carry 1); Col 2: 10+12+1=23=16+7 (carry 1); Col 3: 3+1+1=5 → <b>570₁₆</b> (check: 935 + 457 = 1,392)."
    },
    {
      "topic": "hex arithmetic",
      "q": "Calculate <span class='mono'>9C4₁₆ − 3E7₁₆</span>.",
      "options": [
        "5DD₁₆",
        "6DD₁₆",
        "5CD₁₆",
        "5ED₁₆"
      ],
      "answer": 0,
      "why": "Col 1: 4+16−7 = 13(D); Col 2: 11+16−14 = 13(D); Col 3: 8−3 = 5 → <b>5DD₁₆</b> (check: 2,500 − 999 = 1,501)."
    },
    {
      "topic": "hex arithmetic",
      "q": "Calculate <span class='mono'>A000₁₆ − 2B7F₁₆</span>.",
      "options": [
        "7481₁₆",
        "8481₁₆",
        "7581₁₆",
        "7491₁₆"
      ],
      "answer": 0,
      "why": "After borrows the top values are 9, 15, 15, 16; subtracting 2, 11, 7, 15 gives <b>7481₁₆</b> (check: 40,960 − 11,135 = 29,825)."
    },
    {
      "topic": "decimal check",
      "q": "A student converts <span class='mono'>247₈</span> to hexadecimal and gets <span class='mono'>A7₁₆</span>. Which decimal check confirms both values match?",
      "options": [
        "2×64 + 4×8 + 7 = 167 and 10×16 + 7 = 167",
        "2×16 + 4×8 + 7 = 71 and 10×8 + 7 = 87",
        "2×64 + 4×8 + 7 = 167 and 11×16 + 7 = 183",
        "2×8 + 4×4 + 7 = 39 and 10×16 + 7 = 167"
      ],
      "answer": 0,
      "why": "In base 8, 247₈ = 128 + 32 + 7 = 167; in base 16, A(10)×16 + 7 = 167. Matching decimal values confirm the conversion."
    },
    {
      "topic": "binary conversions",
      "q": "A student converts <span class='mono'>1011101₂</span> to octal by splitting from the <b>left</b> into <span class='mono'>101 110 100</span> and writes <span class='mono'>564₈</span>. What caused the error?",
      "options": [
        "Grouping into three bits only works when converting to hex",
        "Padding on the right multiplies the binary value by four",
        "Leading zeros on the left double the value of every group",
        "Octal numbers cannot contain any digit larger than six here"
      ],
      "answer": 1,
      "why": "Grouping must start from the <b>right</b> so any padding zeros go on the left. Adding two zeros on the right shifted every bit left by two places (multiplying by 4)."
    },
    {
      "topic": "octal conversions",
      "q": "When converting <span class='mono'>326₈</span> to binary, a student writes <span class='mono'>11 10 110</span> and joins it as <span class='mono'>1110110₂</span>. Which rule did they break?",
      "options": [
        "Every octal digit must expand into four binary bits instead",
        "Leading zeros on the far left must never be dropped at all",
        "Every middle octal digit must still keep its full three bits",
        "The rightmost octal digit must be converted before the rest"
      ],
      "answer": 2,
      "why": "Each octal digit represents 3 bits: 2 must be written as <b>010</b> (not 10). Only leading zeros on the far left may be dropped; inner zeros preserve place value."
    },
    {
      "topic": "octal arithmetic",
      "q": "During <span class='mono'>356₈ + 147₈</span>, a student adds the units column (<span class='mono'>6 + 7 = 13</span>), writes <b>3</b>, and carries <b>1</b>. What mistake did they make?",
      "options": [
        "They subtracted base ten instead of subtracting base eight",
        "They added an extra carry from the column on the left side",
        "They treated six and seven as hexadecimal letter values now",
        "They forgot to borrow eight from the middle column first"
      ],
      "answer": 0,
      "why": "In base 8, 13 = 8 + <b>5</b>, not 10 + 3. Subtracting 8 gives <b>5</b> to write down and <b>1</b> to carry."
    },
    {
      "topic": "hex arithmetic",
      "q": "In <span class='mono'>D02₁₆ − 4B7₁₆</span>, the units column borrows from the middle <span class='mono'>0</span>. What value does that middle column hold before subtracting <span class='mono'>B</span>?",
      "options": [
        "Sixteen, because borrowing one from D adds a full sixteen",
        "Nine, because any zero that has lent always becomes a nine",
        "Seven, because any zero that has lent always becomes seven",
        "Fifteen, because borrowing sixteen minus one lent gives F"
      ],
      "answer": 3,
      "why": "The 0 borrows 16 from D and lends 1 to the units column, leaving 0 + 16 − 1 = <b>15 (F)</b>. Then 15 − B(11) = 4."
    },
    {
      "topic": "hex arithmetic",
      "q": "Why does <span class='mono'>B8F4₁₆ + 6C2D₁₆</span> produce a <b>five-digit</b> hex answer (<span class='mono'>12521₁₆</span>) even though both inputs have only four digits?",
      "options": [
        "Hexadecimal letters always expand into two separate columns",
        "The leftmost column reaches eighteen and carries a new one",
        "Adding two base-sixteen numbers always adds one extra digit",
        "The carry from column two jumps straight to the front digit"
      ],
      "answer": 1,
      "why": "In column 4, B(11) + 6 + 1 (carry) = 18 = 16 + 2 → write 2, and the carry of <b>1</b> becomes a new leftmost digit."
    },
    {
      "topic": "octal conversions",
      "q": "An exam asks you to convert <span class='mono'>E9₁₆</span> to octal quickly without a calculator. Which method is both fastest and least error-prone?",
      "options": [
        "Convert to decimal first, then multiply each digit by eight",
        "Replace each hex digit with three bits directly on paper",
        "Expand to four bits per digit, then regroup in threes right",
        "Subtract eight repeatedly from each hexadecimal digit alone"
      ],
      "answer": 2,
      "why": "Going through binary avoids long division: E9₁₆ → 1110 1001₂ → regroup in 3s from the right: 011 101 001 → <b>351₈</b> (check: 233)."
    }
  ]
};
