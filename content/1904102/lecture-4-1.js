window.LECTURE = {
  "code": "4.1",
  "week": 4,
  "short": "Number systems terminology",
  "title": "Number systems terminology: decimal, binary, octal, and hexadecimal",
  "intro": "Colour codes, IP addresses, file permissions, memory addresses: computing is full of numbers that are not written in ordinary decimal. Learn the words to name, read and explain them.",
  "words": [
    "0x2F",
    "1011₂",
    "base 16",
    "bit",
    "#FF0000",
    "place value",
    "chmod 755",
    "2⁸"
  ],
  "outcomes": [
    "<b>Define</b> key terms: number system, base, digit, bit, place value, power.",
    "<b>Compare</b> decimal, binary, octal and hexadecimal: base, digits and uses.",
    "<b>Explain</b> place value in decimal and binary.",
    "<b>Say</b> numbers, powers and notations aloud correctly.",
    "<b>Use</b> word parts and sentence patterns to describe number systems."
  ],
  "prev": {
    "href": "../lecture-3-3/",
    "label": "Lecture 3.3"
  },
  "next": {
    "href": "../lecture-4-2/",
    "label": "Lecture 4.2"
  },
  "scenes": [
    {
      "nav": "Key terms",
      "kicker": "Vocabulary",
      "title": "Key terms for number systems",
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
              "number system",
              "a way of writing numbers with a fixed set of digits",
              "decimal, binary"
            ],
            [
              "base (radix)",
              "how many different digits a system uses",
              "binary is base 2"
            ],
            [
              "digit",
              "one symbol in a number",
              "7 in 375"
            ],
            [
              "bit (binary digit)",
              "one digit in binary: 0 or 1",
              "1011 has 4 bits"
            ],
            [
              "place value",
              "the value of a position in a number",
              "the 5 in 352 means 50"
            ],
            [
              "power (exponent)",
              "how many times a number is multiplied by itself",
              "2³ = 2 × 2 × 2 = 8"
            ],
            [
              "notation",
              "the way a number is written to show its base",
              "1011₂ · 0b1011 · 0x2F · 17₈"
            ]
          ]
        },
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "icon": "🔢",
              "title": "Note: 0x2F",
              "tone": "sun",
              "html": "Say <i>“zero X two F”</i> (or <i>“hexadecimal two F”</i>). <b>0x</b> means the number is written in hexadecimal (base 16)."
            },
            {
              "icon": "🔢",
              "title": "Note: 0b1011",
              "tone": "mint",
              "html": "<b>0b</b> means the number is written in binary (base 2). <b>1011</b> is the binary number."
            }
          ]
        }
      ]
    },
    {
      "nav": "Four number systems",
      "kicker": "Compare",
      "title": "Four number systems",
      "blocks": [
        {
          "t": "table",
          "head": [
            "System",
            "Base",
            "Digits",
            "255 is written…",
            "Where we see it"
          ],
          "rows": [
            [
              "Decimal",
              "10",
              "0–9",
              "255",
              "everyday numbers: prices, marks, dates"
            ],
            [
              "Binary",
              "2",
              "0, 1",
              "11111111",
              "inside the computer: all data is stored and processed as bits"
            ],
            [
              "Octal",
              "8",
              "0–7",
              "377",
              "file permissions in Linux (<span class='mono'>chmod 755</span>)"
            ],
            [
              "Hexadecimal (hex)",
              "16",
              "0–9, A–F",
              "FF",
              "colour codes (#FF0000), memory addresses, error codes"
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "icon": "🔠",
          "title": "Hex digits",
          "list": [
            "A = 10 · B = 11 · C = 12 · D = 13 · E = 14 · F = 15",
            "<b>0x</b> in code = hex: <span class='mono'>0xFF</span>",
            "<b>#</b> in colour codes = hex: <span class='mono'>#FF0000</span> = red"
          ]
        },
        {
          "t": "comparelab",
          "mode": "tradeoff",
          "kicker": "Radix compactness comparator",
          "title": "Why programmers love Hexadecimal: compare digit length for the exact same value",
          "profiles": [
            {
              "label": "1 Byte max (255)",
              "brief": "Compare how many digits each base needs to write the exact same number: decimal <b>255</b>.",
              "items": [
                {
                  "name": "Hexadecimal (Base 16 · 0xFF)",
                  "val": "2 digits",
                  "pct": 25,
                  "win": true,
                  "note": "Each hex digit maps cleanly to exactly 4 bits (1 nibble)!"
                },
                {
                  "name": "Decimal (Base 10 · 255)",
                  "val": "3 digits",
                  "pct": 38,
                  "note": "Human-friendly, but 10 is not a power of 2 — messy bit alignment."
                },
                {
                  "name": "Octal (Base 8 · 377₈)",
                  "val": "3 digits",
                  "pct": 38,
                  "note": "Groups 3 bits per digit (doesn't divide 8-bit bytes evenly)."
                },
                {
                  "name": "Binary (Base 2 · 11111111₂)",
                  "val": "8 digits",
                  "pct": 100,
                  "note": "Native to hardware switches, but long and error-prone for humans."
                }
              ],
              "verdict": "<b>Key insight:</b> Hexadecimal is <b>4× shorter</b> than binary because 16 = 2⁴ — every 4 bits become one crisp hex symbol (0–9, A–F)."
            },
            {
              "label": "24-bit RGB Color (#FF4F1F)",
              "brief": "Compare writing ForLab's signature spark color across number systems.",
              "items": [
                {
                  "name": "Hexadecimal (#FF4F1F)",
                  "val": "6 hex digits",
                  "pct": 25,
                  "win": true,
                  "note": "2 digits for Red (FF), 2 for Green (4F), 2 for Blue (1F)."
                },
                {
                  "name": "Decimal (rgb(255, 79, 31))",
                  "val": "3 numbers",
                  "pct": 45,
                  "note": "Easy to read channels, longer to type in code."
                },
                {
                  "name": "Binary (11111111 01001111 00011111)",
                  "val": "24 bits",
                  "pct": 100,
                  "note": "Exact hardware representation, impossible to eyeball quickly."
                }
              ],
              "verdict": "Because 24 bits = 6 nibbles, CSS colors and memory addresses almost always use hexadecimal."
            }
          ]
        }
      ]
    },
    {
      "nav": "Numbers in computing",
      "kicker": "Real examples",
      "title": "Numbers you see in computing",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Look at the five examples.",
            "Where would you see each one?",
            "Which ones are <b>not</b> normal decimal numbers? How do you know?"
          ],
          "foot": "<b>Expected output:</b> a place and a guess for each example. Guess first, then tap to check."
        },
        {
          "t": "p",
          "html": "Each number below appears just as it would on the screen or on paper. Guess the system first, then check: the answer shows the digits that give it away, and a live tool to try."
        },
        {
          "t": "wild",
          "items": [
            {
              "kind": "css",
              "value": "#1F4E79",
              "where": "In a web page's style sheet",
              "answer": "hex",
              "a": "<b>Hexadecimal</b> — a colour code. The # sign and the letters (F, E) show that it is hex."
            },
            {
              "kind": "router",
              "value": "192.168.1.10",
              "where": "On a Wi-Fi router label",
              "answer": "dec",
              "a": "<b>Decimal</b> — an address made of four decimal numbers separated by dots. It uses only the digits 0–9."
            },
            {
              "kind": "terminal",
              "value": "chmod 755",
              "where": "In a Linux terminal",
              "answer": "oct",
              "a": "<b>Octal</b> — a file-permission code in Linux. Octal uses only the digits 0–7."
            },
            {
              "kind": "book",
              "value": "01001000 01101001",
              "where": "In a textbook",
              "answer": "bin",
              "a": "<b>Binary</b> — only the digits 0 and 1, in groups of eight bits."
            },
            {
              "kind": "code",
              "value": "0x7FFF",
              "where": "In C or Python code",
              "answer": "hex",
              "a": "<b>Hexadecimal</b> — the prefix 0x in code means hex."
            }
          ]
        },
        {
          "t": "p",
          "html": "<small><i>The slide gives the examples only; the answers follow the rules taught in this lecture.</i></small>"
        }
      ]
    },
    {
      "nav": "Place value",
      "kicker": "What each position is worth",
      "title": "Place value",
      "blocks": [
        {
          "t": "p",
          "html": "Press <b>Play</b> (or <b>Next step</b>) to see how each digit gets its value: count the positions, find the place values, multiply, then add."
        },
        {
          "t": "placewalk",
          "items": [
            {
              "base": 10,
              "value": "352",
              "label": "Decimal (base 10)"
            },
            {
              "base": 2,
              "value": "1011",
              "label": "Binary (base 2)"
            },
            {
              "base": 16,
              "value": "2F",
              "label": "Hex (base 16)"
            }
          ]
        },
        {
          "t": "table",
          "plain": true,
          "head": [
            "Number",
            "Digit × place value",
            "Value"
          ],
          "rows": [
            [
              "352 (decimal)",
              "3 × 100 + 5 × 10 + 2 × 1",
              "<b>352</b>"
            ],
            [
              "1011 (binary)",
              "1 × 8 + 0 × 4 + 1 × 2 + 1 × 1",
              "<b>11</b> in decimal"
            ],
            [
              "2F (hex)",
              "2 × 16 + 15 × 1",
              "<b>47</b> in decimal"
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "info",
          "title": "How it works",
          "list": [
            "Each position has a <b>place value</b>.",
            "Place value = the base to the power of the position, counting from 0 on the right.",
            "In binary, each place value is twice the one to its right: 1, 2, 4, 8, 16…",
            "Hex: 2F = 2 × 16 + 15 = 47.",
            "The rightmost bit is the <b>least significant bit (LSB)</b>; the leftmost is the <b>most significant bit (MSB)</b>."
          ]
        },
        {
          "t": "sub",
          "html": "Try it: flip the bits",
          "hint": "Tap a bit to switch it between 0 and 1 and watch the value change."
        },
        {
          "t": "bits",
          "start": "00001011"
        }
      ]
    },
    {
      "nav": "Saying numbers aloud",
      "kicker": "Pronunciation",
      "title": "Saying numbers aloud",
      "blocks": [
        {
          "t": "p",
          "html": "Say each one aloud first, then tap to check."
        },
        {
          "t": "reveal",
          "cta": "Say it",
          "items": [
            {
              "n": "🔊",
              "q": "1011₂",
              "a": "<b>one-zero-one-one, base two</b> (not <span class='bad'>one thousand and eleven</span>)"
            },
            {
              "n": "🔊",
              "q": "0x2F",
              "a": "<b>hex two-F</b>"
            },
            {
              "n": "🔊",
              "q": "#FF0000",
              "a": "<b>hash F-F-zero-zero-zero-zero</b>"
            },
            {
              "n": "🔊",
              "q": "chmod 755",
              "a": "<b>C-H-mod seven-five-five</b>"
            },
            {
              "n": "🔊",
              "q": "2⁸",
              "a": "<b>two to the power of eight</b> / <b>two to the eighth</b>"
            },
            {
              "n": "🔊",
              "q": "10² · 10³",
              "a": "<b>ten squared</b> · <b>ten cubed</b>"
            },
            {
              "n": "🔊",
              "q": "1,024",
              "a": "<b>one thousand and twenty-four</b>"
            }
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "icon": "🗣️",
          "title": "Pronunciation",
          "list": [
            "<b>BI</b>nary /ˈbaɪnəri/",
            "<b>OC</b>tal /ˈɒktl/",
            "hexa<b>DE</b>cimal /ˌheksəˈdesɪml/",
            "<b>DE</b>cimal /ˈdesɪml/",
            "In binary, say <i>zero</i>, not <i>oh</i>."
          ]
        }
      ]
    },
    {
      "nav": "Word parts",
      "kicker": "Language focus",
      "title": "Word parts and useful sentences",
      "blocks": [
        {
          "t": "builder",
          "key": [
            [
              "word part",
              "prefix"
            ],
            [
              "word",
              "root"
            ],
            [
              "suffix",
              "suffix"
            ]
          ],
          "items": [
            {
              "parts": [
                [
                  "bi-",
                  "prefix"
                ]
              ],
              "result": "two",
              "meaning": "→ <i>binary, bit</i>"
            },
            {
              "parts": [
                [
                  "oct-",
                  "prefix"
                ]
              ],
              "result": "eight",
              "meaning": "→ <i>octal, octet</i>"
            },
            {
              "parts": [
                [
                  "deci-",
                  "prefix"
                ]
              ],
              "result": "ten",
              "meaning": "→ <i>decimal</i>"
            },
            {
              "parts": [
                [
                  "hexa-",
                  "prefix"
                ]
              ],
              "result": "six",
              "meaning": "→ hexa + deci = 6 + 10 = <b>16</b>"
            },
            {
              "parts": [
                [
                  "octet",
                  "root"
                ]
              ],
              "result": "8 bits",
              "meaning": "(networking)"
            },
            {
              "parts": [
                [
                  "-ary / -al",
                  "suffix"
                ]
              ],
              "result": "adjectives",
              "meaning": "→ <i>binary, octal</i>"
            }
          ]
        },
        {
          "t": "explode",
          "items": [
            {
              "word": "binary",
              "parts": [
                [
                  "bin",
                  "root",
                  "two at a time (Latin <i>bini</i>, from <i>bi-</i>)"
                ],
                [
                  "ary",
                  "suffix",
                  "makes an adjective"
                ]
              ],
              "meaning": "base 2: two digits, 0 and 1"
            },
            {
              "word": "octal",
              "parts": [
                [
                  "oct",
                  "root",
                  "eight (Latin <i>octo</i>; the same root as <i>oct-</i>)"
                ],
                [
                  "al",
                  "suffix",
                  "makes an adjective"
                ]
              ],
              "meaning": "base 8: the digits 0–7"
            },
            {
              "word": "hexadecimal",
              "parts": [
                [
                  "hexa",
                  "prefix",
                  "six"
                ],
                [
                  "decimal",
                  "root",
                  "base 10"
                ]
              ],
              "meaning": "6 + 10: base 16, digits 0–9 and A–F"
            }
          ]
        },
        {
          "t": "callout",
          "tone": "info",
          "icon": "💬",
          "title": "Useful sentences",
          "list": [
            "Binary <b>uses</b> only two digits: 0 and 1.",
            "In hex, A–F <b>represent</b> the values 10 to 15.",
            "Each position <b>is worth</b> twice as much as the position to its right.",
            "One hex digit <b>corresponds to</b> four bits.",
            "Hex <b>is often used as a short form of</b> binary."
          ]
        },
        {
          "t": "callout",
          "tone": "warn",
          "title": "number vs digit",
          "html": "352 is a three-<b>digit number</b>. A <i>figure</i> is a written number in a text (<i>sales figures</i>)."
        }
      ]
    },
    {
      "nav": "Identify and complete",
      "kicker": "Guided practice",
      "title": "Practice: identify and complete",
      "blocks": [
        {
          "t": "sub",
          "html": "A. Which system?",
          "hint": "Decide, and say how you know."
        },
        {
          "t": "pick",
          "items": [
            {
              "q": "<span class='mono'>0x1A</span>",
              "options": [
                "decimal",
                "binary",
                "octal",
                "hex"
              ],
              "answer": 3,
              "why": "<b>hex</b>: the prefix 0x, and the letter A."
            },
            {
              "q": "<span class='mono'>0b1101</span>",
              "options": [
                "decimal",
                "binary",
                "octal",
                "hex"
              ],
              "answer": 1,
              "why": "<b>binary</b>: the prefix 0b."
            },
            {
              "q": "<span class='mono'>#00FF00</span>",
              "options": [
                "decimal",
                "binary",
                "octal",
                "hex"
              ],
              "answer": 3,
              "why": "<b>hex</b>: a colour code with #."
            },
            {
              "q": "<span class='mono'>1010₂</span>",
              "options": [
                "decimal",
                "binary",
                "octal",
                "hex"
              ],
              "answer": 1,
              "why": "<b>binary</b>: the subscript 2."
            },
            {
              "q": "<span class='mono'>644</span> in <span class='mono'>chmod 644</span>",
              "options": [
                "decimal",
                "binary",
                "octal",
                "hex"
              ],
              "answer": 2,
              "why": "<b>octal</b>: chmod permission codes are octal."
            },
            {
              "q": "<span class='mono'>9F</span>",
              "options": [
                "decimal",
                "binary",
                "octal",
                "hex"
              ],
              "answer": 3,
              "why": "<b>hex</b>: the letter F."
            },
            {
              "q": "<span class='mono'>250₁₀</span>",
              "options": [
                "decimal",
                "binary",
                "octal",
                "hex"
              ],
              "answer": 0,
              "why": "<b>decimal</b>: the subscript 10."
            },
            {
              "q": "<span class='mono'>17₈</span>",
              "options": [
                "decimal",
                "binary",
                "octal",
                "hex"
              ],
              "answer": 2,
              "why": "<b>octal</b>: the subscript 8."
            }
          ]
        },
        {
          "t": "sub",
          "html": "B. Complete the sentences"
        },
        {
          "t": "type",
          "placeholder": "Your answer",
          "items": [
            {
              "q": "Binary is base ___ .",
              "answers": [
                "2",
                "two"
              ],
              "why": "Binary is base <b>2</b>."
            },
            {
              "q": "In hex, the letter ___ represents 12.",
              "answers": [
                "c"
              ],
              "why": "<b>C</b> = 12 (A = 10, B = 11, C = 12)."
            },
            {
              "q": "One hex digit corresponds to ___ bits.",
              "answers": [
                "four",
                "4"
              ],
              "why": "<b>four</b> bits."
            },
            {
              "q": "Binary place values: 1, 2, 4, 8, ___ .",
              "answers": [
                "16",
                "sixteen"
              ],
              "why": "<b>16</b>: each place value is twice the one before."
            }
          ]
        }
      ]
    },
    {
      "nav": "Reading: why binary?",
      "kicker": "Reading · Individual",
      "title": "Reading: why do computers use binary?",
      "blocks": [
        {
          "t": "reading",
          "label": "Reading text (original, written for this course) · about 190 words",
          "paras": [
            "<span class='pn'>1</span>Humans normally count in decimal, a base-10 system that uses ten digits, 0 to 9. Computers, however, work in binary, a base-2 system with only two digits: 0 and 1. Each binary digit is called a bit.",
            "<span class='pn'>2</span>The reason is physical. Inside a processor, billions of tiny transistors act as switches, and a switch has two states: on or off. It is much easier and more reliable to detect two states than ten different voltage levels, so electronic circuits use binary to represent all data, from numbers and text to images and sound.",
            "<span class='pn'>3</span>Binary numbers quickly become long and difficult for people to read. For example, the decimal number 200 is 11001000 in binary. For this reason, programmers often use hexadecimal, a base-16 system. Because 16 is 2 to the power of 4, one hexadecimal digit represents exactly four bits, so 11001000 can be written as C8.",
            "<span class='pn'>4</span>Octal, a base-8 system, was common in early computers. Today it is used mainly for file permissions in Linux and other Unix-like systems, where a code such as 755 shows who can read, write or run a file."
          ]
        },
        {
          "t": "video",
          "src": "https://pub-798a288241234a42babe6126dd768134.r2.dev/numer-systems.mp4",
          "title": "Explaining numeric systems",
          "cover": {
            "title": "Why do computers <em>use binary?</em>",
            "tag": "Explaining numeric systems",
            "chip": ["ON", "1", "OFF", "0"],
            "vs": [
              { "name": "Decimal", "big": "10 digits", "small": "(0–9)" },
              { "name": "Binary", "big": "2 digits", "small": "(0–1)" }
            ]
          }
        },
        {
          "t": "p",
          "plus": true,
          "html": "Try it: paragraph 3 says that 200 is <b>11001000</b> in binary, which is <b>C8</b> in hex. Type 200, then any number up to 255."
        },
        {
          "t": "convert",
          "start": 200
        },
        {
          "t": "sub",
          "html": "A. True or false?"
        },
        {
          "t": "pick",
          "items": [
            {
              "q": "A bit can have ten different values.",
              "options": [
                "True",
                "False"
              ],
              "answer": 1,
              "why": "<b>False:</b> a bit is a binary digit, so it has only two values: 0 or 1 (paragraph 1)."
            },
            {
              "q": "Transistors work like switches.",
              "options": [
                "True",
                "False"
              ],
              "answer": 0,
              "why": "<b>True:</b> <i>billions of tiny transistors act as switches</i> (paragraph 2)."
            },
            {
              "q": "Programmers use hex because computers cannot process binary.",
              "options": [
                "True",
                "False"
              ],
              "answer": 1,
              "why": "<b>False:</b> computers work in binary. Programmers use hex because binary numbers are long and difficult for <b>people</b> to read (paragraph 3)."
            },
            {
              "q": "One hex digit represents four bits.",
              "options": [
                "True",
                "False"
              ],
              "answer": 0,
              "why": "<b>True:</b> <i>one hexadecimal digit represents exactly four bits</i> (paragraph 3)."
            },
            {
              "q": "Octal is used by most modern processors.",
              "options": [
                "True",
                "False"
              ],
              "answer": 1,
              "why": "<b>False.</b> Processors work in binary: their circuits represent all data with two states (paragraphs 1 and 2). Octal was common in early computers, and today it is used mainly for file permissions in Linux (paragraph 4)."
            }
          ]
        },
        {
          "t": "sub",
          "html": "B. Vocabulary and numbers"
        },
        {
          "t": "type",
          "placeholder": "One word from paragraph 2",
          "items": [
            {
              "q": "Find a word meaning <i>able to be trusted to work well</i> (para. 2).",
              "answers": [
                "reliable"
              ],
              "why": "<b>reliable</b>: <i>much easier and more reliable to detect two states</i>."
            },
            {
              "q": "Find a word meaning <i>conditions, e.g. on or off</i> (para. 2).",
              "answers": [
                "states",
                "state"
              ],
              "why": "<b>states</b>: <i>a switch has two states: on or off</i>."
            }
          ]
        },
        {
          "t": "reveal",
          "items": [
            {
              "n": "3",
              "q": "Split 11001000 into two groups of four bits. Which hex digits are they?",
              "a": "<b>1100</b> and <b>1000</b>. 1100 = 8 + 4 = 12 = <b>C</b>; 1000 = <b>8</b>. So 11001000 = <b>C8</b> (and C8 = 12 × 16 + 8 = 200)."
            }
          ]
        },
        {
          "t": "p",
          "html": "<small><i>This deck has no answer slide for the reading; these answers are worked out from the text itself.</i></small>"
        }
      ]
    },
    {
      "nav": "Mini-explanations",
      "kicker": "Speaking",
      "title": "Speaking: mini-explanations",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Choose two questions.",
            "Answer each in 30–45 seconds, with an example.",
            "Your partner asks one follow-up question. Then swap."
          ],
          "foot": "<b>Expected output:</b> two short explanations each."
        },
        {
          "t": "reveal",
          "cta": "Key points",
          "items": [
            {
              "q": "What is a bit?",
              "a": "A binary digit: one digit in binary, 0 or 1. For example, 1011 has 4 bits."
            },
            {
              "q": "What is place value?",
              "a": "<b>Place value:</b> the value of a position in a number, equal to the base raised to the power of that position, counting from 0 at the rightmost digit.<br><br><b>Example:</b> in 352 (base 10), the 3 is in position 2, so its place value is 10² = 100."
            },
            {
              "q": "Why do computers use binary?",
              "a": "Transistors act as switches with two states, on or off. It is easier and more reliable to detect two states than ten voltage levels."
            },
            {
              "q": "Where is octal used today?",
              "a": "Mainly for file permissions in Linux and other Unix-like systems, e.g. <span class='mono'>chmod 755</span>."
            },
            {
              "q": "What does base 16 mean?",
              "a": "The system uses 16 different digits: 0–9 and A–F, where A–F represent the values 10 to 15."
            },
            {
              "q": "What do MSB and LSB mean?",
              "a": "Most significant bit (the leftmost bit) and least significant bit (the rightmost bit)."
            },
            {
              "q": "Why are colour codes written in hex?",
              "a": "Hex is a short form of binary: one hex digit corresponds to four bits, so a code such as #FF0000 is much shorter than the same value in binary."
            },
            {
              "q": "How do you say 0x2F and 2⁸?",
              "a": "<i>hex two-F</i> (or <i>zero X two F</i>) and <i>two to the power of eight</i> (or <i>two to the eighth</i>)."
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
            "Base = number of digits: decimal 10, binary 2, octal 8, hex 16.",
            "Hex digits A–F = 10–15; <span class='mono'>0x</span> and <span class='mono'>#</span> show hex.",
            "Place value = base to the power of the position: binary 1, 2, 4, 8…",
            "Say binary digit by digit: <i>one-zero-one-one, base two</i>.",
            "One hex digit corresponds to four bits."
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
              "html": "In two sentences, explain why programmers often write binary numbers in hexadecimal."
            },
            {
              "icon": "🏠",
              "title": "After class",
              "tone": "sun",
              "list": [
                "Revise the key terms and the four systems table.",
                "Next: 4.2 Bits, bytes and simple conversions."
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
      "kicker": "One value, four systems",
      "title": "Same number, <em>four ways</em>",
      "lead": "A number system is a way of writing numbers with a fixed set of digits. Its base is how many different digits it uses. Pick a value and watch it in all four.",
      "values": [
        255,
        200,
        47,
        11
      ],
      "rows": [
        {
          "name": "Decimal",
          "base": 10,
          "digits": "0–9",
          "use": "everyday numbers: prices, marks, dates"
        },
        {
          "name": "Binary",
          "base": 2,
          "digits": "0, 1",
          "use": "inside the computer: all data is stored and processed as bits"
        },
        {
          "name": "Octal",
          "base": 8,
          "digits": "0–7",
          "use": "file permissions in Linux (chmod 755)"
        },
        {
          "name": "Hexadecimal",
          "base": 16,
          "digits": "0–9, A–F",
          "use": "colour codes (#FF0000), memory addresses, error codes"
        }
      ],
      "note": "Hex digits: A = 10 · B = 11 · C = 12 · D = 13 · E = 14 · F = 15. In code, <b>0x</b> means hex (0xFF); in colour codes, <b>#</b> means hex (#FF0000 = red)."
    },
    {
      "t": "place",
      "kicker": "Place value",
      "title": "What each <em>position</em> is worth",
      "lead": "Place value = the base to the power of the position, counting from 0 on the right: 3 × 100 + 5 × 10 + 2 × 1 = 352.",
      "items": [
        {
          "label": "Decimal 352",
          "base": 10,
          "digits": "352"
        },
        {
          "label": "Binary 1011",
          "base": 2,
          "digits": "1011"
        },
        {
          "label": "Hex 2F",
          "base": 16,
          "digits": "2F"
        }
      ],
      "note": "In binary, each place value is twice the one to its right: 1, 2, 4, 8, 16… The leftmost bit is the <b>most significant bit (MSB)</b>; the rightmost is the <b>least significant bit (LSB)</b>."
    },
    {
      "t": "groups",
      "kicker": "Short forms of binary",
      "title": "Group the bits: <em>fours</em> for hex, <em>threes</em> for octal",
      "lead": "Binary numbers quickly become long and difficult for people to read: the decimal number 200 is 11001000 in binary. One hexadecimal digit represents exactly four bits, so 11001000 can be written as C8.",
      "bits": "11001000",
      "rules": [
        {
          "title": "1 hex digit = 4 bits",
          "html": "16 is 2 to the power of 4 (2⁴), so one hexadecimal digit represents exactly four bits."
        },
        {
          "title": "1 octal digit = 3 bits",
          "html": "8 is 2 to the power of 3 (2³), so one octal digit represents exactly three bits."
        }
      ]
    },
    {
      "t": "switches",
      "kicker": "Why binary?",
      "title": "Two states: <em>on</em> or <em>off</em>",
      "lead": "Inside a processor, billions of tiny transistors act as switches, and a switch has two states: on or off. It is much easier and more reliable to detect two states than ten different voltage levels.",
      "bits": "11001000"
    },
    {
      "t": "say",
      "kicker": "Saying numbers aloud",
      "title": "Read it the <em>right</em> way",
      "lead": "Say each one aloud first, then tap to check.",
      "items": [
        [
          "1011₂",
          "one-zero-one-one, base two",
          "not “one thousand and eleven”"
        ],
        [
          "0x2F",
          "hex two-F",
          "or “zero X two F”"
        ],
        [
          "#FF0000",
          "hash F-F-zero-zero-zero-zero",
          ""
        ],
        [
          "chmod 755",
          "C-H-mod seven-five-five",
          ""
        ],
        [
          "2⁸",
          "two to the power of eight",
          "or “two to the eighth”"
        ],
        [
          "10² · 10³",
          "ten squared · ten cubed",
          ""
        ],
        [
          "1,024",
          "one thousand and twenty-four",
          ""
        ]
      ],
      "note": "In binary, say <i>zero</i>, not <i>oh</i>. Stress: <b>BI</b>nary · <b>OC</b>tal · <b>DE</b>cimal · hexa<b>DE</b>cimal."
    },
    {
      "t": "parts",
      "kicker": "Word parts",
      "title": "The names <em>count</em> for you",
      "items": [
        {
          "part": "bi-",
          "value": "2",
          "words": "binary, bit"
        },
        {
          "part": "oct-",
          "value": "8",
          "words": "octal, octet (8 bits, in networking)"
        },
        {
          "part": "deci-",
          "value": "10",
          "words": "decimal"
        },
        {
          "part": "hexa- + deci-",
          "value": "6 + 10 = 16",
          "words": "hexadecimal"
        }
      ],
      "note": "<b>-ary / -al</b> make adjectives: <i>binary, octal</i>. 352 is a three-<b>digit</b> <b>number</b>; a <b>figure</b> is a written number in a text."
    },
    {
      "t": "exit",
      "kicker": "Exit question",
      "title": "Eight bits: <em>FF</em> or <em>255</em>?",
      "q": "A programmer reads the 8-bit value <b>11111111</b> and writes it as <b>FF</b>, not <b>255</b>. Why is FF the better short form?",
      "bits": "11111111",
      "options": [
        {
          "text": "Each hex digit stands for exactly four bits, so FF can be read straight from the bits.",
          "right": true,
          "why": "Split the bits into fours: 1111 → F, 1111 → F. No adding up: hex is a short form of binary."
        },
        {
          "text": "Hexadecimal is the number system that the computer itself stores numbers in.",
          "why": "Computers store and process everything in binary, as bits. Hex is a short form for people to read."
        },
        {
          "text": "255 is not a value that eight bits can show, so decimal cannot be used here.",
          "why": "It can: 11111111 is 255 in decimal. Both are correct; FF is simply quicker to get from the bits."
        },
        {
          "text": "Decimal numbers always need more digits than the same value written in hex.",
          "why": "Not always: 9 is one digit in both. The reason is how hex digits line up with groups of four bits."
        }
      ]
    }
  ],
  "quizSize": 10,
  "quiz": [
    {
      "q": "How many bits are in <b>0b1011</b>?",
      "options": [
        "11",
        "2",
        "6",
        "4"
      ],
      "answer": 3,
      "why": "0b is only the prefix that says “binary”; the number 1011 has four binary digits (bits).",
      "topic": "key terms"
    },
    {
      "q": "The base (radix) of a number system tells you…",
      "options": [
        "the value of the leftmost digit",
        "how many different digits it uses",
        "the largest number it can show",
        "how many bits there are in a byte"
      ],
      "answer": 1,
      "why": "Base = how many different digits: decimal 10, binary 2, octal 8, hex 16.",
      "topic": "key terms"
    },
    {
      "q": "In 2⁵, which number is the exponent, and what does it mean?",
      "options": [
        "2: the system has base 5",
        "2: multiply 5 by itself 2 times",
        "5: add 2 to itself 5 times",
        "5: multiply 2 by itself 5 times"
      ],
      "answer": 3,
      "why": "power (exponent) = how many times a number is multiplied by itself: 2⁵ = 2 × 2 × 2 × 2 × 2 = 32.",
      "topic": "key terms"
    },
    {
      "q": "Which number <b>cannot</b> be octal?",
      "options": [
        "147",
        "620",
        "739",
        "305"
      ],
      "answer": 2,
      "why": "Octal uses only the digits 0–7, so a 9 is impossible.",
      "topic": "four systems"
    },
    {
      "q": "One value is written FF in one system and 377 in another. Which two systems?",
      "options": [
        "octal and decimal",
        "hexadecimal and octal",
        "decimal and hexadecimal",
        "binary and octal"
      ],
      "answer": 1,
      "why": "255 = 11111111 (binary) = 377 (octal) = FF (hex).",
      "topic": "four systems"
    },
    {
      "q": "Where are you most likely to meet octal today?",
      "options": [
        "prices and dates",
        "memory addresses",
        "web colour codes",
        "Linux file permissions"
      ],
      "answer": 3,
      "why": "Octal: file permissions in Linux (chmod 755). Colour codes and memory addresses are hex; prices are decimal.",
      "topic": "four systems"
    },
    {
      "q": "What is binary 11010 in decimal?",
      "options": [
        "26",
        "13",
        "11,010",
        "52"
      ],
      "answer": 0,
      "why": "16 + 8 + 0 + 2 + 0 = 26.",
      "topic": "place value"
    },
    {
      "q": "What is hex 3C in decimal?",
      "options": [
        "60",
        "36",
        "312",
        "48"
      ],
      "answer": 0,
      "why": "3 × 16 + C (12) = 48 + 12 = 60. 48 forgets the C.",
      "topic": "place value"
    },
    {
      "q": "What is the MSB value of 0xF15, given that it has a fixed data width (4 bits for each hex digit)?",
      "options": [
        "1, with place value 2¹¹ = 2048",
        "0, because 0x starts with a zero",
        "F, with place value 16² = 256",
        "1, with place value 2⁸ = 256"
      ],
      "answer": 0,
      "why": "Fixed width: 3 hex digits × 4 bits = 12 bits. F15 = 1111 0001 0101, so the MSB (the leftmost bit) is 1. Counting positions from 0 on the right, it is position 11: 2¹¹ = 2048. The 0x prefix only says “hex”; it is not a digit.",
      "topic": "place value"
    },
    {
      "q": "In 10110, which bit is the most significant (MSB), and what is its place value?",
      "options": [
        "the rightmost 0: 1",
        "the rightmost 0: 16",
        "the leftmost 1: 16",
        "the leftmost 1: 1"
      ],
      "answer": 2,
      "why": "The MSB is the leftmost bit; counting positions from 0 on the right, it is position 4: 2⁴ = 16.",
      "topic": "place value"
    },
    {
      "q": "A teacher says “ten cubed”. What did she write?",
      "options": [
        "10 × 3",
        "3¹⁰",
        "10³",
        "10²"
      ],
      "answer": 2,
      "why": "squared = ², cubed = ³: 10³ = 1,000.",
      "topic": "saying numbers"
    },
    {
      "q": "How do you read 0b101 aloud?",
      "options": [
        "oh-one-oh-one",
        "zero b one hundred one",
        "binary one-zero-one",
        "one hundred and one"
      ],
      "answer": 2,
      "why": "Say binary digit by digit, and say zero, not oh.",
      "topic": "saying numbers"
    },
    {
      "q": "hexa- + decimal → hexadecimal. Which base does it name, and why?",
      "options": [
        "16, from 6 + 10",
        "60, from 6 × 10",
        "4, from 10 − 6",
        "8, from 6 + 2"
      ],
      "answer": 0,
      "why": "hexa- = six, deci- = ten: 6 + 10 = 16.",
      "topic": "word parts"
    },
    {
      "q": "In networking, an <b>octet</b> is…",
      "options": [
        "8 bytes",
        "8 hex digits",
        "8 bits",
        "8 digits"
      ],
      "answer": 2,
      "why": "oct- = eight: an octet is 8 bits.",
      "topic": "word parts"
    },
    {
      "q": "Why do computers use binary rather than decimal?",
      "options": [
        "Humans designed computers to count in twos.",
        "Binary numbers are shorter than decimal ones.",
        "Two states are easier and more reliable to detect than ten.",
        "Decimal digits cannot be stored on a chip."
      ],
      "answer": 2,
      "why": "Transistors are switches with two states, on or off; two states are easier and more reliable to tell apart than ten voltage levels. Binary numbers are actually longer.",
      "topic": "why binary"
    },
    {
      "q": "A value is 8 bits long. How many hex digits are needed to write it?",
      "options": [
        "16",
        "8",
        "4",
        "2"
      ],
      "answer": 3,
      "why": "8 bits ÷ 4 bits per hex digit = 2 hex digits (e.g. 11001000 = C8).",
      "topic": "why binary"
    },
    {
      "q": "“352 is a three-___ number.”",
      "options": [
        "digit",
        "figure",
        "digits",
        "number"
      ],
      "answer": 0,
      "why": "A compound adjective before a noun takes no -s: a three-digit number.",
      "topic": "number vs digit"
    },
    {
      "topic": "place value",
      "q": "What is 0x1A in decimal?",
      "options": [
        "17",
        "26",
        "110",
        "20"
      ],
      "answer": 1,
      "why": "1 × 16 + A (10) × 1 = 26."
    },
    {
      "topic": "four systems",
      "q": "#1F4E79 is in a style sheet. What shows that it is hexadecimal?",
      "options": [
        "the # sign and the letters F and E",
        "it has exactly six digits, like every colour code",
        "it uses only the digits 0–7",
        "it starts with the digit 1"
      ],
      "answer": 0,
      "why": "The # in colour codes means hex, and only hex has the letters A–F."
    },
    {
      "topic": "saying numbers",
      "q": "How do you say the colour code #FF0000?",
      "options": [
        "hash F-F-oh-oh-oh-oh",
        "hash F-F-zero-zero-zero-zero",
        "hash two hundred fifty-five, zero, zero",
        "hash FF million"
      ],
      "answer": 1,
      "why": "Say each character: hash F-F-zero-zero-zero-zero (zero, not oh)."
    },
    {
      "topic": "key terms",
      "q": "Which notation shows that the number is binary?",
      "options": [
        "0x1011",
        "0b1011",
        "1011₈",
        "1011₁₀"
      ],
      "answer": 1,
      "why": "0b means binary; 0x means hex; the subscripts 8 and 10 mean octal and decimal."
    },
    {
      "topic": "place value",
      "q": "Place value is the base to the power of the position. In 352 (base 10), what is the place value of the position that holds the 3?",
      "options": [
        "3",
        "1,000",
        "100",
        "10"
      ],
      "answer": 2,
      "why": "The 3 is in position 2, so its place value is 10² = 100."
    },
    {
      "topic": "why binary",
      "q": "Why is 11001000 written C8 in hexadecimal?",
      "options": [
        "1100 = 12 = C, and 1000 = 8",
        "1100 = 8, and 1000 = 12 = C",
        "110 = 6, then 01000 = 8",
        "1100 = C because C is the 12th letter"
      ],
      "answer": 0,
      "why": "Split into groups of four bits: 1100 = 8 + 4 = 12 = C; 1000 = 8."
    },
    {
      "q": "A student sees four notations during a Linux and web development lab:<br>(1) <code>chmod 755</code> · (2) <code>#FF0000</code> · (3) <code>0b10110</code> · (4) <code>0x3C</code><br>Which number systems do (1) and (2) use, what are (3) and (4) in decimal, and how is <code>0b10110</code> read aloud?",
      "options": [
        "(1) decimal, (2) binary; 0b10110 = 10,110 and 0x3C = 312; read “ten thousand one hundred and ten”.",
        "(1) octal, (2) hexadecimal; 0b10110 = 22 and 0x3C = 60; read “binary one-zero-one-one-zero”.",
        "(1) hexadecimal, (2) octal; 0b10110 = 11 and 0x3C = 48; read “zero B one hundred and ten”.",
        "(1) binary, (2) decimal; 0b10110 = 44 and 0x3C = 36; read “base two eleven thousand and ten”."
      ],
      "answer": 1,
      "why": "Linux file permissions (chmod 755) use octal (base 8); CSS colour codes (#FF0000) use hexadecimal (base 16); 0b10110 = 16 + 4 + 2 = 22 (read digit by digit: “one-zero-one-one-zero base two”); 0x3C = (3 × 16) + 12 = 60.",
      "topic": "four systems"
    },
    {
      "q": "A lab worksheet lists four candidate numbers and asks which one is invalid in its stated base:<br>• <b>A:</b> <code>10110₂</code> · <b>B:</b> <code>739₈</code> · <b>C:</b> <code>352₁₀</code> · <b>D:</b> <code>2F₁₆</code><br>Which number cannot exist in its stated base, why, and what is the MSB's place value in <code>10110₂</code>?",
      "options": [
        "2F₁₆ is invalid because letters cannot be digits in base 16; in 10110₂, the rightmost 0 is the MSB worth 1.",
        "10110₂ is invalid because binary numbers allow at most 4 bits; in 10110₂, the leftmost 1 is the LSB worth 32.",
        "739₈ is invalid because base 8 uses only digits 0–7; in 10110₂, the leftmost 1 is the MSB with place value 16.",
        "352₁₀ is invalid because decimal forbids mixing odd and even digits; in 10110₂, every bit has place value 2."
      ],
      "answer": 2,
      "why": "In base b, valid digits only run from 0 to b − 1. Octal (base 8) only allows digits 0–7, so 739₈ is invalid because 9 ≥ 8. In the 5-bit binary number 10110₂, the leftmost bit (MSB) is in the 2⁴ = 16s place.",
      "topic": "key terms"
    },
    {
      "q": "How is the 8-bit value <code>11111111₂</code> written across decimal, hexadecimal, and octal, and how do bits group into hex and octal?",
      "options": [
        "11111111₂ = 256₁₀ = 99₁₆ = 888₈; 1 hex digit groups 8 bits and 1 octal digit groups 4 bits.",
        "11111111₂ = 128₁₀ = F0₁₆ = 777₈; 1 hex digit groups 2 bits and 1 octal digit groups 6 bits.",
        "11111111₂ = 512₁₀ = EE₁₆ = 177₈; bits cannot be grouped into hex or octal without decimal.",
        "11111111₂ = 255₁₀ = FF₁₆ = 377₈; 1 hex digit groups 4 bits and 1 octal digit groups 3 bits."
      ],
      "answer": 3,
      "why": "Eight 1s equal 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255₁₀. Grouping into 4-bit nibbles (1111 1111) gives FF₁₆ (since 2⁴ = 16); grouping from the right into 3-bit groups (011 111 111) gives 377₈ (since 2³ = 8).",
      "topic": "four systems"
    },
    {
      "q": "Why does internal computer hardware use <b>binary</b> while programmers and engineers frequently read <b>hexadecimal</b>?",
      "options": [
        "Two physical states (on/off) are reliable for hardware to detect, while hex compresses each 4 bits into 1 digit.",
        "CPUs actually calculate in hexadecimal natively, while monitors convert hex into binary so human users can count.",
        "Binary numbers take fewer digits on paper than decimal ones, while hexadecimal quadruples an SSD's byte capacity.",
        "Decimal digits cannot represent values above 255 on a chip, while hexadecimal removes the need for place values."
      ],
      "answer": 0,
      "why": "Transistors and logic gates reliably distinguish two physical voltage states (on/off = 1/0), making binary ideal for hardware; hexadecimal packs every 4 bits into a single character (so 1 byte is just 2 hex digits), making binary data compact and easy for humans to read.",
      "topic": "why binary"
    },
    {
      "q": "Review these word-part and spoken-notation rules:<br>• Prefix pair: <code>hexa-</code> + <code>deci-</code> → <code>hexadecimal</code>, and <code>oct-</code> → <code>octet</code><br>• Notations: <code>2⁵</code>, <code>10³</code>, and <i>“352 is a three-___ number”</i><br>Which option explains the word parts, exponents, and compound noun form with zero errors?",
      "options": [
        "hexa- (6) + deci- (10) = 16; octet = 8 bits; 5 is the exponent (32); 10³ is “ten cubed”; write “three-digit”.",
        "hexa- (6) × deci- (10) = 60; octet = 8 bytes; 5 is the base (10); 10³ is “ten tripled”; write “three-digits”.",
        "hexa- (16) − deci- (10) = 6; octet = 8 hex digits; 2 is the exponent (25); 10³ is “three tenth”; write “three-figure”.",
        "hexa- (8) + deci- (8) = 16; octet = 8 KB; 5 means 2 ÷ 5; 10³ is “ten squared”; write “an three-digit number”."
      ],
      "answer": 0,
      "why": "“hexa-” (6) + “deci-” (10) = 16; “oct-” (8) gives “octal” and “octet” (an 8-bit group); 2⁵ is read “two to the power of five” and 10³ is “ten cubed” (or “ten to the power of three”); a hyphenated number modifier before a noun stays singular (“a three-digit number”).",
      "topic": "word parts"
    },
    {
      "q": "What are the decimal values of the leftmost digit <code>1</code> in <code>100₂</code>, <code>100₈</code>, <code>100₁₀</code>, and <code>100₁₆</code>, and how does <code>10110₂</code> (22) change if you append one <code>0</code> on the right (<code>101100₂</code>) versus on the left (<code>010110₂</code>)?",
      "options": [
        "Values: 2, 8, 10, 16; a right 0 multiplies 10110₂ by ten to 220, while a left 0 halves it to 11.",
        "Values: 8, 512, 1,000, 4,096; a 0 on either side leaves the decimal value of 10110₂ unchanged at 26.",
        "Values: 4, 64, 100, 256; a right 0 doubles 10110₂ from 22 to 44, while a left 0 leaves 22 unchanged.",
        "Values: 1 in all four bases; a right 0 adds 1 to the value, while a left 0 converts it into octal."
      ],
      "answer": 2,
      "why": "In 100_b, the leftmost 1 is in the b² column: 2² = 4, 8² = 64, 10² = 100, and 16² = 256. Appending a 0 on the right of a binary number shifts every bit one column left and multiplies the value by the base 2 (22 → 44), whereas a leading 0 on the left adds 0 and leaves the value unchanged (22).",
      "topic": "place value"
    }
  ]
};
