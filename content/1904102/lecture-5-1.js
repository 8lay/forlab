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
      "nav": "Warm-up",
      "kicker": "Warm-up",
      "title": "Spot the base before you calculate",
      "blocks": [
        {
          "t": "p",
          "html": "Subscripts tell you which number system you are working in (<span class='mono'>101₂</span>, <span class='mono'>17₈</span>, <span class='mono'>1F₁₆</span>). Warm up with two fast base checks before jumping into the live labs."
        },
        {
          "t": "pick",
          "items": [
            {
              "q": "Which of these numbers is <b>impossible</b> in octal (base 8)?",
              "options": ["75₈", "1534₈", "284₈", "5020₈"],
              "answer": 2,
              "why": "Octal only uses digits <b>0 to 7</b> — the digit 8 cannot appear in base 8."
            },
            {
              "q": "Why does 1 hexadecimal digit map to <b>4 bits</b> while 1 octal digit maps to <b>3 bits</b>?",
              "options": ["Because 16 = 2⁴ and 8 = 2³", "Because hex uses letters A–F", "Because decimal has 10 digits", "Because binary starts from the left"],
              "answer": 0,
              "why": "Every power of 2 creates an exact bit group: <b>8 = 2³</b> (3 bits) and <b>16 = 2⁴</b> (4 bits)."
            }
          ]
        }
      ]
    },
    {
      "nav": "Key facts 0–15",
      "kicker": "Number systems",
      "title": "Four number systems",
      "blocks": [
        {
          "t": "p",
          "html": "Flip any bit switch below (or tap any preset from 0 to 15) and watch decimal, binary, octal and hexadecimal update live."
        },
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "icon": "layers",
              "title": "Place values",
              "tone": "blue",
              "list": [
                "<b>Base 2:</b> <span class='mono'>… 128 · 64 · 32 · 16 · 8 · 4 · 2 · 1</span>",
                "<b>Base 8:</b> <span class='mono'>… 4,096 · 512 · 64 · 8 · 1</span>",
                "<b>Base 16:</b> <span class='mono'>… 65,536 · 4,096 · 256 · 16 · 1</span>"
              ]
            },
            {
              "icon": "hash",
              "title": "Grouping &amp; subscripts",
              "tone": "sun",
              "list": [
                "<b>1 octal digit = 3 bits</b> (<span class='mono'>8 = 2³</span>)",
                "<b>1 hex digit = 4 bits</b> (<span class='mono'>16 = 2⁴</span>)",
                "<b>Subscripts show the base:</b> <span class='mono'>101₂ · 17₈ · 1F₁₆</span>"
              ]
            }
          ]
        },
        {
          "t": "bitboard",
          "initial": [0, 0, 0, 0, 1, 1, 0, 1]
        }
      ]
    },
    {
      "nav": "Binary conversions",
      "kicker": "From base 2",
      "title": "Binary → decimal, octal and hexadecimal",
      "blocks": [
        {
          "t": "p",
          "html": "Starting from binary, pick the rule that matches your target base:"
        },
        {
          "t": "cards",
          "cols": 3,
          "items": [
            {
              "icon": "calc",
              "title": "Binary → Decimal",
              "tone": "blue",
              "html": "Add the place values of the <b>1</b>s.",
              "list": [
                "<span class='mono'>1100101₂ = 101</span>",
                "<span class='mono'>11011010₂ = 218</span>"
              ]
            },
            {
              "icon": "grid",
              "title": "Binary → Octal",
              "tone": "sun",
              "html": "Split into <b>groups of 3</b> from the right.",
              "list": [
                "<span class='mono'>1011101₂ = 135₈</span>",
                "<span class='mono'>11100110₂ = 346₈</span>"
              ]
            },
            {
              "icon": "hash",
              "title": "Binary → Hex",
              "tone": "mint",
              "html": "Split into <b>groups of 4</b> from the right.",
              "list": [
                "<span class='mono'>1011011₂ = 5B₁₆</span>",
                "<span class='mono'>111010011₂ = 1D3₁₆</span>"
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
          "html": "Leading zeros on the <b>left</b> never change a number's value (<span class='mono'>001</span> still equals 1), whereas adding zeros on the right would shift every bit and multiply the value by powers of 2."
        }
      ]
    },
    {
      "nav": "Octal & hex → binary",
      "kicker": "To base 2",
      "title": "Octal & hex → binary",
      "blocks": [
        {
          "t": "p",
          "html": "Expand each digit into its fixed-width bit group, then drop only the leading zeros:"
        },
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "icon": "grid",
              "title": "Octal → Binary",
              "tone": "sun",
              "html": "Replace each octal digit with <b>3 bits</b> (<span class='mono'>4-2-1</span>). Keep inner zeros.",
              "list": [
                "<span class='mono'>57₈ = 101 111 = 101111₂</span> (check: 47)",
                "<span class='mono'>326₈ = 011 010 110 = 11010110₂</span> (check: 214)"
              ]
            },
            {
              "icon": "hash",
              "title": "Hexadecimal → Binary",
              "tone": "blue",
              "html": "Replace each hex digit with <b>4 bits</b> (<span class='mono'>8-4-2-1</span>).",
              "list": [
                "<span class='mono'>9E₁₆ = 1001 1110 = 10011110₂</span> (check: 158)",
                "<span class='mono'>4A7₁₆ = 0100 1010 0111 = 10010100111₂</span> (check: 1,191)"
              ]
            }
          ]
        },
        {
          "t": "convlab",
          "modes": ["o2b", "h2b"],
          "examples": {
            "o2b": ["57", "326"],
            "h2b": ["9E", "4A7"]
          }
        }
      ]
    },
    {
      "nav": "Octal ↔ Hex bridge",
      "kicker": "Octal ↔ hexadecimal",
      "title": "Octal ↔ hexadecimal",
      "blocks": [
        {
          "t": "p",
          "html": "Never divide by 16 from octal or by 8 from hex. Expand each digit into bits (<b>3 bits</b> per octal digit, <b>4 bits</b> per hex digit), then slice the exact same bit string into new groups from the right. Try unfolding and slicing all four slide examples plus the exit question below."
        },
        {
          "t": "bitbridge",
          "items": [
            { "label": "75₈ → Hex", "from": 8, "val": "75", "to": 16 },
            { "label": "1534₈ → Hex", "from": 8, "val": "1534", "to": 16 },
            { "label": "B6₁₆ → Octal", "from": 16, "val": "B6", "to": 8 },
            { "label": "7D2₁₆ → Octal", "from": 16, "val": "7D2", "to": 8 },
            { "label": "2F₁₆ → Octal (Exit)", "from": 16, "val": "2F", "to": 8 }
          ]
        }
      ]
    },
    {
      "nav": "Octal & Hex → Decimal",
      "kicker": "Octal & hex to decimal",
      "title": "Octal & hex to decimal",
      "blocks": [
        {
          "t": "p",
          "html": "To reach decimal from octal or hexadecimal, multiply each digit by its power of 8 or 16 from right to left (changing hex letters A = 10 … F = 15 first) and add the products. Tap each digit column below to drop its weight into the total."
        },
        {
          "t": "placescale",
          "items": [
            { "label": "145₈ → Decimal", "base": 8, "val": "145" },
            { "label": "2075₈ → Decimal", "base": 8, "val": "2075" },
            { "label": "3F₁₆ → Decimal", "base": 16, "val": "3F" },
            { "label": "2C9₁₆ → Decimal", "base": 16, "val": "2C9" }
          ]
        },
        {
          "t": "sub",
          "text": "Quick hands-on drill: expand directly to binary (keep inner zeros, drop only leading zeros)"
        },
        {
          "t": "type",
          "placeholder": "Type the binary or decimal answer",
          "items": [
            { "q": "<span class='mono'>57₈</span> → binary", "answers": ["101111", "101111₂"], "why": "5 → 101, 7 → 111 → <b>101111₂</b> (check: 47)." },
            { "q": "<span class='mono'>326₈</span> → binary", "answers": ["11010110", "11010110₂"], "why": "3 → 011, 2 → 010, 6 → 110 → <b>11010110₂</b> (check: 214). Keep the inner zero in 010!" },
            { "q": "<span class='mono'>9E₁₆</span> → binary", "answers": ["10011110", "10011110₂"], "why": "9 → 1001, E(14) → 1110 → <b>10011110₂</b> (check: 158)." },
            { "q": "<span class='mono'>4A7₁₆</span> → binary", "answers": ["10010100111", "10010100111₂"], "why": "4 → 0100, A(10) → 1010, 7 → 0111 → <b>10010100111₂</b> (check: 1,191)." }
          ]
        }
      ]
    },
    {
      "nav": "Arithmetic rules",
      "kicker": "Any base",
      "title": "Same column method, new base",
      "blocks": [
        {
          "t": "p",
          "html": "Column addition and subtraction work from right to left in every base — only the carry threshold and the worth of one borrow change to match the base. Notice the universal shortcut: a <b>0</b> that has lent always becomes <b>base − 1</b> (1 in binary, 7 in octal, 9 in decimal, F in hex)."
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
            ["<b>decimal (10)</b>", "0–9", "<span style='white-space:nowrap'>10 or more: <span class='mono' style='background:var(--accent-soft);color:var(--accent-ink);padding:2px 7px;border-radius:6px;font-weight:700'>write sum − 10</span></span>", "<b>10</b>", "<i>8 + 5 = 13 → 3, carry 1</i>"],
            ["<b>binary (2)</b>", "0, 1", "<span style='white-space:nowrap'>2 or more: <span class='mono' style='background:var(--accent-soft);color:var(--accent-ink);padding:2px 7px;border-radius:6px;font-weight:700'>write sum − 2</span></span>", "<b>2</b>", "<i>1 + 1 = 10₂ · 1 + 1 + 1 = 11₂ · 10₂ − 1 = 1</i>"],
            ["<b>octal (8)</b>", "0–7", "<span style='white-space:nowrap'>8 or more: <span class='mono' style='background:var(--accent-soft);color:var(--accent-ink);padding:2px 7px;border-radius:6px;font-weight:700'>write sum − 8</span></span>", "<b>8</b>", "<i>7 + 5 = 12 = 8 + 4 → 4, carry 1</i>"],
            ["<b>hexadecimal (16)</b>", "<span style='white-space:nowrap'>0–9, A–F</span>", "<span style='white-space:nowrap'>16 or more: <span class='mono' style='background:var(--accent-soft);color:var(--accent-ink);padding:2px 7px;border-radius:6px;font-weight:700'>write sum − 16</span></span>", "<b>16</b>", "<i>A + C = 22 = 16 + 6 → 6, carry 1</i>"]
          ]
        },
        {
          "t": "callout",
          "tone": "warn",
          "icon": "compare",
          "title": "Same method, new base",
          "list": [
            "Work from the <b>right-hand column</b> to the left.",
            "<b>Carry 1</b> to the next column when the sum reaches the base.",
            "When the top digit is too small, <b>borrow 1</b> from the next column: it is worth <b>the base</b>.",
            "Do the column sums in decimal if it helps, then write the digit in the new base.",
            "<b>Check</b> in decimal."
          ]
        },
        {
          "t": "comparelab",
          "mode": "transform",
          "kicker": "Column rules",
          "title": "Carry and borrow rules",
          "toggleLabel": "Apply base rule ⇄",
          "cases": [
            {
              "label": "Binary (base 2)",
              "goLabel": "Show base-2 results ⇄",
              "backLabel": "← Back to column setup",
              "before": {
                "tag": "Column triggers in base 2",
                "lanes": [
                  {
                    "label": "Addition · Carry (sum ≥ 2)",
                    "tone": "blue",
                    "join": "→",
                    "tokens": [
                      { "text": "1 + 1 + 1", "note": "column sum = 3", "role": "subj" },
                      { "text": "3 ≥ 2", "note": "carry triggered", "role": "aux" }
                    ]
                  },
                  {
                    "label": "Subtraction · Borrow (top < bottom)",
                    "tone": "rose",
                    "join": "→",
                    "tokens": [
                      { "text": "0 − 1", "note": "top < bottom", "role": "obj" },
                      { "text": "borrow 1", "note": "adds +2 in base 2", "role": "aux" }
                    ]
                  }
                ],
                "why": "In binary, the largest single digit is 1. Any sum of 2 or 3 carries 1; any 0 − 1 borrows 2."
              },
              "after": {
                "tag": "Result in base 2",
                "lanes": [
                  {
                    "label": "Addition · Carry result",
                    "tone": "blue",
                    "join": "→",
                    "tokens": [
                      { "text": "3 = 2 + 1", "note": "split by base 2", "role": "subj" },
                      { "text": "write 1", "note": "column digit", "role": "verb" },
                      { "text": "carry 1", "note": "to next column", "role": "aux" }
                    ]
                  },
                  {
                    "label": "Subtraction · Borrow result",
                    "tone": "rose",
                    "join": "→",
                    "tokens": [
                      { "text": "0 + 2 = 2", "note": "borrowed 2", "role": "obj" },
                      { "text": "2 − 1 = 1", "note": "write 1", "role": "verb" },
                      { "text": "neighbor − 1", "note": "lent 1 to us", "role": "aux" }
                    ]
                  }
                ],
                "why": "A 0 that has already lent 1 borrows 2 and keeps 2 − 1 = <b>1</b>."
              }
            },
            {
              "label": "Octal (base 8)",
              "goLabel": "Show base-8 results ⇄",
              "backLabel": "← Back to column setup",
              "before": {
                "tag": "Column triggers in base 8",
                "lanes": [
                  {
                    "label": "Addition · Carry (sum ≥ 8)",
                    "tone": "blue",
                    "join": "→",
                    "tokens": [
                      { "text": "7 + 5", "note": "column sum = 12", "role": "subj" },
                      { "text": "12 ≥ 8", "note": "carry triggered", "role": "aux" }
                    ]
                  },
                  {
                    "label": "Subtraction · Borrow (top < bottom)",
                    "tone": "rose",
                    "join": "→",
                    "tokens": [
                      { "text": "4 − 6", "note": "top < bottom", "role": "obj" },
                      { "text": "borrow 1", "note": "adds +8 in base 8", "role": "aux" }
                    ]
                  }
                ],
                "why": "In octal, only digits 0–7 exist. A sum of 8 or more carries 1; borrowing adds 8."
              },
              "after": {
                "tag": "Result in base 8",
                "lanes": [
                  {
                    "label": "Addition · Carry result",
                    "tone": "blue",
                    "join": "→",
                    "tokens": [
                      { "text": "12 = 8 + 4", "note": "split by base 8", "role": "subj" },
                      { "text": "write 4", "note": "column digit", "role": "verb" },
                      { "text": "carry 1", "note": "to next column", "role": "aux" }
                    ]
                  },
                  {
                    "label": "Subtraction · Borrow result",
                    "tone": "rose",
                    "join": "→",
                    "tokens": [
                      { "text": "4 + 8 = 12", "note": "borrowed 8", "role": "obj" },
                      { "text": "12 − 6 = 6", "note": "write 6", "role": "verb" },
                      { "text": "neighbor − 1", "note": "lent 1 to us", "role": "aux" }
                    ]
                  }
                ],
                "why": "A 0 that has lent borrows 8 and becomes 8 − 1 = <b>7</b> (just as 0 becomes 9 in decimal)."
              }
            },
            {
              "label": "Hex (base 16)",
              "goLabel": "Show base-16 results ⇄",
              "backLabel": "← Back to column setup",
              "before": {
                "tag": "Column triggers in base 16",
                "lanes": [
                  {
                    "label": "Addition · Carry (sum ≥ 16)",
                    "tone": "blue",
                    "join": "→",
                    "tokens": [
                      { "text": "A(10) + C(12) + 1", "note": "column sum = 23", "role": "subj" },
                      { "text": "23 ≥ 16", "note": "carry triggered", "role": "aux" }
                    ]
                  },
                  {
                    "label": "Subtraction · Borrow (top < bottom)",
                    "tone": "rose",
                    "join": "→",
                    "tokens": [
                      { "text": "4 − 7", "note": "top < bottom", "role": "obj" },
                      { "text": "borrow 1", "note": "adds +16 in base 16", "role": "aux" }
                    ]
                  }
                ],
                "why": "In hexadecimal, convert letters to 10–15 first. A sum of 16 or more carries 1; borrowing adds 16."
              },
              "after": {
                "tag": "Result in base 16",
                "lanes": [
                  {
                    "label": "Addition · Carry result",
                    "tone": "blue",
                    "join": "→",
                    "tokens": [
                      { "text": "23 = 16 + 7", "note": "split by base 16", "role": "subj" },
                      { "text": "write 7", "note": "column digit", "role": "verb" },
                      { "text": "carry 1", "note": "to next column", "role": "aux" }
                    ]
                  },
                  {
                    "label": "Subtraction · Borrow result",
                    "tone": "rose",
                    "join": "→",
                    "tokens": [
                      { "text": "4 + 16 = 20", "note": "borrowed 16", "role": "obj" },
                      { "text": "20 − 7 = D(13)", "note": "write D", "role": "verb" },
                      { "text": "neighbor − 1", "note": "lent 1 to us", "role": "aux" }
                    ]
                  }
                ],
                "why": "A 0 that has lent borrows 16 and becomes 16 − 1 = 15, written as <b>F</b>."
              }
            }
          ]
        },
        {
          "t": "sub",
          "html": "Try it: carry and borrow, one column at a time",
          "hint": "Choose a base and + or −, load one of the lecture examples (or your own numbers), then step from right to left. Turn on Practice to work out each column yourself."
        },
        {
          "t": "colstep",
          "presets": [
            { "base": 2, "op": "+", "a": "1011", "b": "0111" },
            { "base": 2, "op": "−", "a": "101000", "b": "010011" },
            { "base": 8, "op": "+", "a": "467", "b": "235" },
            { "base": 8, "op": "−", "a": "724", "b": "356" },
            { "base": 8, "op": "−", "a": "5020", "b": "1647" },
            { "base": 16, "op": "+", "a": "3A7", "b": "1C9" },
            { "base": 16, "op": "−", "a": "9C4", "b": "3E7" },
            { "base": 16, "op": "−", "a": "A000", "b": "2B7F" },
            { "base": 10, "op": "−", "a": "4086", "b": "1597" }
          ]
        }
      ]
    },
    {
      "nav": "Binary & Octal Challenge",
      "kicker": "Binary & octal arithmetic",
      "title": "Base 2 & Base 8 arithmetic",
      "blocks": [
        {
          "t": "p",
          "html": "Instead of passively watching every column, take control and solve five worked slide problems yourself from right to left. Tap to borrow 2 or 8 when needed and watch every answer verify in decimal (also note <span class='mono'>110110₂ + 101101₂ = 1100011₂</span>, <span class='mono'>11010₂ − 01101₂ = 1101₂</span>, and <span class='mono'>3756₈ + 1427₈ = 5405₈</span>)."
        },
        {
          "t": "carrygame",
          "tasks": [
            { "label": "1011₂ + 0111₂", "base": 2, "op": "+", "a": "1011", "b": "0111" },
            { "label": "101000₂ − 010011₂", "base": 2, "op": "−", "a": "101000", "b": "010011" },
            { "label": "467₈ + 235₈", "base": 8, "op": "+", "a": "467", "b": "235" },
            { "label": "724₈ − 356₈", "base": 8, "op": "−", "a": "724", "b": "356" },
            { "label": "5020₈ − 1647₈", "base": 8, "op": "−", "a": "5020", "b": "1647" }
          ]
        }
      ]
    },
    {
      "nav": "Hex + and −",
      "kicker": "Base 16",
      "title": "Hexadecimal addition & subtraction",
      "blocks": [
        {
          "t": "p",
          "html": "In hexadecimal, convert letters to values first (A = 10 … F = 15). Carry 1 at 16 or more (writing sum − 16), and when borrowing 1, add <b>16</b> — turning any lending 0 into <b>F (15)</b>. Step through the worked slide examples (or type your own pair) below."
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
      "nav": "Speak the steps",
      "kicker": "English precision",
      "title": "Fix the spoken mistake",
      "blocks": [
        {
          "t": "p",
          "html": "Official ILO B3 requires explaining every conversion, carry and borrow in clear English. Each technical sentence below has one slip — tap the wrong word to fix it."
        },
        {
          "t": "surgery",
          "items": [
            { "text": "To convert binary to octal, split the bits into groups of four from the right.", "wrong": "four", "fix": "three", "why": "Octal is base 8 (2³), so one octal digit equals <b>three</b> bits." },
            { "text": "When converting octal to binary, drop all inner zeros to keep the answer short.", "wrong": "inner", "fix": "leading", "why": "Keep all inner zeros so each digit retains its 3 bits; drop only <b>leading</b> zeros." },
            { "text": "In octal subtraction, borrowing one from the next column adds ten to the top digit.", "wrong": "ten", "fix": "eight", "why": "Borrowing 1 always adds the base: in octal, one borrow is worth <b>eight</b>." },
            { "text": "In hexadecimal subtraction, a zero that has already lent becomes seven.", "wrong": "seven", "fix": "F", "why": "In base 16, 0 borrows 16 and lends 1, leaving 15, written as <b>F</b>." }
          ]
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
            "Work through all <b>16 official items</b> on paper and show every step clearly.",
            "<b>Check each answer in decimal</b> before tapping to reveal the worked solution.",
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
      "q": "Convert <span class='mono'>326₈</span> to binary.",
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
      "q": "Convert <span class='mono'>4A7₁₆</span> to binary.",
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
      "q": "Convert 1011011₂ to hexadecimal.",
      "options": [
        "B3₁₆",
        "5B₁₆",
        "133₁₆",
        "91₁₆"
      ],
      "answer": 1,
      "why": "Group in fours from the right: 0101 1011 → 5B (= 91). Grouping from the left gives the wrong B3."
    },
    {
      "topic": "octal conversions",
      "q": "What is 64₈ in decimal?",
      "options": [
        "52",
        "48",
        "64",
        "34"
      ],
      "answer": 0,
      "why": "6 × 8 + 4 × 1 = 52."
    },
    {
      "topic": "hex conversions",
      "q": "What is 1A4₁₆ in decimal?",
      "options": [
        "436",
        "164",
        "420",
        "260"
      ],
      "answer": 2,
      "why": "1 × 256 + 10 × 16 + 4 = 256 + 160 + 4 = 420."
    },
    {
      "topic": "binary arithmetic",
      "q": "Calculate 110110₂ + 101101₂.",
      "options": [
        "1100001₂",
        "1011011₂",
        "11100011₂",
        "1100011₂"
      ],
      "answer": 3,
      "why": "54 + 45 = 99 = 64 + 32 + 2 + 1 = 1100011₂."
    },
    {
      "topic": "octal arithmetic",
      "q": "Calculate 724₈ − 356₈.",
      "options": [
        "446₈",
        "346₈",
        "436₈",
        "326₈"
      ],
      "answer": 1,
      "why": "Borrowing adds 8: 724₈ − 356₈ = 346₈ (468 − 238 = 230 in decimal)."
    },
    {
      "topic": "hex arithmetic",
      "q": "In a hex subtraction column, the top digit is 4 and the bottom digit is 7. After borrowing, what digit is written?",
      "options": [
        "D",
        "3",
        "13",
        "B"
      ],
      "answer": 0,
      "why": "Borrowing adds 16: 4 + 16 = 20, and 20 − 7 = 13, written as D."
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
