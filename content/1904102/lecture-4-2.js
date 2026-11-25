window.LECTURE = {
  "code": "4.2",
  "week": 4,
  "short": "Bits, bytes and simple conversions",
  "title": "Reading and explaining number representations, bits, bytes, and simple conversions",
  "intro": "One byte can hold a number, a letter or a colour. Learn the units from a bit to a terabyte, convert numbers between binary, decimal and hex, and explain every step in clear English.",
  "words": [
    "bit",
    "nibble",
    "byte",
    "0x41",
    "100 Mbps",
    "KiB",
    "UTF-8",
    "U+0627"
  ],
  "outcomes": [
    "<b>Explain</b> bits, nibbles, bytes and larger units, including <i>b</i> vs <i>B</i>.",
    "<b>Describe</b> what one byte can represent: a number, a character, a colour value.",
    "<b>Convert</b> small numbers between binary, decimal and hex.",
    "<b>Explain</b> a conversion step by step in clear English.",
    "<b>Read</b> a technical text about character encoding (ASCII, Unicode, UTF-8)."
  ],
  "prev": {
    "href": "../lecture-4-1/",
    "label": "Lecture 4.1"
  },
  "next": {
    "href": "../lecture-4-3/",
    "label": "Lecture 4.3"
  },
  "scenes": [
    {
      "nav": "Warm-up",
      "kicker": "Warm-up",
      "title": "From smallest to largest",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Put the units in order, from <b>smallest</b> to <b>largest</b>.",
            "Then answer: a phone has <b>128 GB</b>. Is that more or less than <b>1 TB</b>?"
          ],
          "foot": "<b>Expected output:</b> seven units in order and one answer."
        },
        {
          "t": "order",
          "label": "Tap the units from smallest to largest",
          "items": [
            { "k": "1 bit", "size": "one binary digit: 0 or 1" },
            { "k": "1 nibble", "size": "4 bits = one hex digit" },
            { "k": "1 byte", "size": "8 bits" },
            { "k": "1 KB", "size": "1,000 bytes" },
            { "k": "1 MB", "size": "1,000,000 bytes (10⁶)" },
            { "k": "1 GB", "size": "10⁹ bytes" },
            { "k": "1 TB", "size": "10¹² bytes" }
          ],
          "tray": [5, 0, 6, 2, 3, 4, 1],
          "by": ["× 4", "× 2", "× 1,000", "× 1,000", "× 1,000", "× 1,000"]
        },
        {
          "t": "pick",
          "items": [
            {
              "q": "A phone has <b>128 GB</b>. Is that more or less than <b>1 TB</b>?",
              "options": ["Less than 1 TB", "More than 1 TB"],
              "answer": 0,
              "why": "1 TB is 10¹² bytes and 1 GB is 10⁹ bytes, so 1 TB = 1,000 GB, and 128 GB is less."
            }
          ]
        },
        {
          "t": "p",
          "html": "<small><i>The slide gives the units only; these answers come from the units in the next section.</i></small>"
        }
      ]
    },
    {
      "nav": "Bits, bytes, bigger units",
      "kicker": "Units",
      "title": "Bits, bytes and bigger units",
      "blocks": [
        {
          "t": "sub",
          "html": "From a bit to a terabyte",
          "hint": "Each step is a bigger unit. Tap a step to see its size and an example."
        },
        {
          "t": "units",
          "by": [
            "× 4",
            "× 2",
            "× 1,000",
            "× 1,000",
            "× 1,000",
            "× 1,000"
          ],
          "items": [
            {
              "name": "bit (b)",
              "sym": "b",
              "icon": "bit",
              "size": "one binary digit: 0 or 1",
              "ex": "one on/off value"
            },
            {
              "name": "nibble",
              "sym": "nibble",
              "icon": "nibble",
              "size": "4 bits = one hex digit",
              "ex": "<span class='mono'>1011</span> = B"
            },
            {
              "name": "byte (B)",
              "sym": "B",
              "icon": "byte",
              "size": "8 bits",
              "ex": "one character, e.g. <i>A</i>"
            },
            {
              "name": "kilobyte (KB)",
              "sym": "KB",
              "icon": "doc",
              "size": "1,000 bytes",
              "ex": "a short text file"
            },
            {
              "name": "megabyte (MB)",
              "sym": "MB",
              "icon": "photo",
              "size": "1,000,000 bytes (10⁶)",
              "ex": "a phone photo: a few MB"
            },
            {
              "name": "gigabyte (GB)",
              "sym": "GB",
              "icon": "film",
              "size": "10⁹ bytes",
              "ex": "an HD film: a few GB"
            },
            {
              "name": "terabyte (TB)",
              "sym": "TB",
              "icon": "drive",
              "size": "10¹² bytes",
              "ex": "an external drive"
            }
          ]
        },
        {
          "t": "comparelab",
          "mode": "tradeoff",
          "kicker": "Unit trap exposer",
          "title": "Expose the two classic exam traps: Bits vs Bytes (8×) and GB vs GiB (1000³ vs 1024³)",
          "profiles": [
            {
              "label": "100 Mbps internet → MB/s",
              "winLabel": "Answer",
              "brief": "Your ISP advertises <b>100 Mbps</b> (megabits per second). How fast does a file actually download in <b>MB/s</b> (megabytes per second)?",
              "items": [
                {
                  "name": "Advertised line rate (lowercase b = bits)",
                  "val": "100 Mbps",
                  "pct": 100,
                  "note": "Network speeds are quoted in bits per second."
                },
                {
                  "name": "Actual file download speed (uppercase B = Bytes)",
                  "val": "12.5 MB/s",
                  "pct": 12.5,
                  "win": true,
                  "note": "Divide by 8! 100 ÷ 8 = 12.5 MB/s (so a 100 MB file takes 8 seconds, not 1)."
                }
              ],
              "verdict": "<b>Never forget the case rule:</b> lowercase <code>b</code> = bit, uppercase <code>B</code> = Byte (8 bits). Dividing Mbps by 8 converts to MB/s."
            },
            {
              "label": "16 KB vs 16 KiB (1000 vs 1024)",
              "winLabel": "Larger",
              "brief": "Compare a decimal <b>16 KB</b> file size (16 × 1,000 bytes) with a binary <b>16 KiB</b> memory chip (16 × 1,024 bytes).",
              "items": [
                {
                  "name": "16 KB decimal prefix (16 × 10³ = 16 × 1,000)",
                  "val": "16,000 bytes",
                  "pct": 97.6,
                  "note": "1 KB (kilobyte) = 1,000 bytes (10³), so 16 KB = 16,000 bytes."
                },
                {
                  "name": "16 KiB binary prefix (16 × 2¹⁰ = 16 × 1,024)",
                  "val": "16,384 bytes",
                  "pct": 100,
                  "win": true,
                  "note": "1 KiB (kibibyte) = 1,024 bytes (2¹⁰), so 16 KiB = 16,384 bytes."
                }
              ],
              "verdict": "<b>Exam classic:</b> <b>1 KiB</b> (1,024 bytes) is larger than <b>1 KB</b> (1,000 bytes) because binary prefixes use powers of 2 (2¹⁰ = 1,024)."
            }
          ]
        },
        {
          "t": "callout",
          "tone": "warn",
          "title": "Watch out",
          "list": [
            "<b>b</b> = bit, <b>B</b> = byte: <i>100 Mbps</i> = 100 mega<b>bits</b> per second.",
            "<b>KB</b> = 1,000 bytes; <b>KiB</b> = 1,024 bytes (binary prefix, NIST).",
            "A <b>64-bit</b> processor handles 64 bits at a time."
          ]
        },
        {
          "t": "sub",
          "html": "Try it: the download race",
          "hint": "Choose a plan and a file, then start the download. Watch why the time is 8 times longer than a quick guess."
        },
        {
          "t": "race",
          "plan": 100,
          "file": 100
        },
        {
          "t": "sub",
          "html": "Quick check",
          "hint": "Small or capital: the letter changes the unit."
        },
        {
          "t": "pick",
          "items": [
            {
              "q": "An internet plan says <b>50 Mbps</b>. The <b>b</b> means…",
              "options": [
                "bytes",
                "bits",
                "bandwidth"
              ],
              "answer": 1,
              "why": "Small <b>b</b> = bit: 50 mega<b>bits</b> per second."
            },
            {
              "q": "A USB stick says <b>32 GB</b>. The <b>B</b> means…",
              "options": [
                "bits",
                "bytes",
                "binary"
              ],
              "answer": 1,
              "why": "Capital <b>B</b> = byte: 32 giga<b>bytes</b>."
            },
            {
              "q": "Which is bigger: <b>1 KB</b> or <b>1 KiB</b>?",
              "options": [
                "1 KB",
                "1 KiB",
                "They are the same"
              ],
              "answer": 1,
              "why": "<b>1 KiB</b>: 1,024 bytes; 1 KB is 1,000 bytes."
            }
          ]
        }
      ]
    },
    {
      "nav": "What one byte can represent",
      "kicker": "One byte, many meanings",
      "title": "What can one byte represent?",
      "blocks": [
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "icon": "🔢",
              "title": "A number from 0 to 255",
              "tone": "blue",
              "html": "8 bits give 2⁸ = <b>256</b> different values: <span class='mono'><b>00000000</b></span> = 0 … <span class='mono'><b>11111111</b></span> = 255."
            },
            {
              "icon": "🔤",
              "title": "A character",
              "tone": "blue",
              "html": "In ASCII, <b>A</b> = 65 = 0x41 = <span class='mono'><b>01000001</b></span>. <i>Hi</i> = <span class='mono'>01001000 01101001</span>."
            },
            {
              "icon": "🎨",
              "title": "A colour value",
              "tone": "sun",
              "html": "<span class='mono'><b>#FF0000</b></span>: red = 255, green = 0, blue = 0. Three bytes = one colour: 2²⁴ ≈ <b>16.7 million</b> colours."
            },
            {
              "icon": "🖧",
              "title": "Part of an address",
              "tone": "sun",
              "html": "An IPv4 address has <b>four bytes</b> (octets): <span class='mono'><b>192.168.1.10</b></span>. Each part is 0–255."
            }
          ]
        },
        {
          "t": "sub",
          "html": "Try it: one byte, four meanings",
          "hint": "The same eight bits can be a number, a character, a colour value or part of an address. Tap a bit, or try a ready-made byte, and watch all four change."
        },
        {
          "t": "bytelens",
          "start": "01000001",
          "ip": [
            192,
            168,
            1
          ],
          "presets": [
            {
              "label": "A",
              "bits": "01000001"
            },
            {
              "label": "H",
              "bits": "01001000"
            },
            {
              "label": "i",
              "bits": "01101001"
            },
            {
              "label": "10",
              "bits": "00001010"
            },
            {
              "label": "255",
              "bits": "11111111"
            },
            {
              "label": "0",
              "bits": "00000000"
            }
          ]
        }
      ]
    },
    {
      "nav": "Binary to decimal",
      "kicker": "Conversion 1",
      "title": "Binary to decimal",
      "blocks": [
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "icon": "📝",
              "title": "Method",
              "tone": "blue",
              "list": [
                "<b>1.</b> Write the place values above the bits, from right to left: 1, 2, 4, 8, 16…",
                "<b>2.</b> Find the positions with a <b>1</b>.",
                "<b>3.</b> <b>Add</b> their place values.",
                "<b>4.</b> Check: the answer is smaller than the next place value."
              ]
            },
            {
              "icon": "🧮",
              "title": "Worked example: 10110₂",
              "tone": "sun",
              "html": "Place values: 16 · 8 · 4 · 2 · 1<br>Bits: 1 · 0 · 1 · 1 · 0<br>16 + 4 + 2 = <b>22</b><br><i>Say:</i> There are ones in the sixteens, fours and twos positions, so the value is sixteen plus four plus two, which <b>equals twenty-two</b>."
            }
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "icon": "💡",
          "html": "Key language: <i>is worth · add · plus · equals · so the value is</i>"
        },
        {
          "t": "sub",
          "html": "Watch it step by step",
          "hint": "Press Play, or use Next. Type your own binary number, up to 8 bits."
        },
        {
          "t": "convlab",
          "modes": [
            "b2d"
          ],
          "examples": {
            "b2d": [
              "10110",
              "1111",
              "10000000"
            ]
          }
        }
      ]
    },
    {
      "nav": "Decimal to binary",
      "kicker": "Conversion 2",
      "title": "Decimal to binary: divide by 2",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Step",
            "Calculation",
            "Quotient",
            "Remainder"
          ],
          "rows": [
            [
              "1",
              "45 ÷ 2",
              "22",
              "<b>1</b>"
            ],
            [
              "2",
              "22 ÷ 2",
              "11",
              "<b>0</b>"
            ],
            [
              "3",
              "11 ÷ 2",
              "5",
              "<b>1</b>"
            ],
            [
              "4",
              "5 ÷ 2",
              "2",
              "<b>1</b>"
            ],
            [
              "5",
              "2 ÷ 2",
              "1",
              "<b>0</b>"
            ],
            [
              "6",
              "1 ÷ 2",
              "0",
              "<b>1</b>"
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "info",
          "title": "Method",
          "list": [
            "<b>Divide</b> by 2 <b>repeatedly</b> until the quotient is 0.",
            "Write each <b>remainder</b> (0 or 1).",
            "Read the remainders <b>from bottom to top</b>: <span class='mono'><b>101101</b></span>.",
            "Check: 32 + 8 + 4 + 1 = <b>45</b>."
          ]
        },
        {
          "t": "sub",
          "html": "Watch it step by step",
          "hint": "The remainders drop into place; at the end they are read from the bottom up. Try any number from 1 to 255."
        },
        {
          "t": "convlab",
          "modes": [
            "d2b"
          ],
          "examples": {
            "d2b": [
              45,
              100,
              255
            ]
          }
        }
      ]
    },
    {
      "nav": "Binary and hexadecimal",
      "kicker": "Conversion 3",
      "title": "Binary and hexadecimal",
      "blocks": [
        {
          "t": "nibmap",
          "start": "00101101",
          "examples": [
            { "label": "101101 → hex", "bits": "101101" },
            { "label": "0x3A → binary", "hex": "3A" },
            { "label": "1000 = 8", "bits": "1000" },
            { "label": "1010 = A", "bits": "1010" },
            { "label": "1111 = F", "bits": "1111" }
          ],
          "steps": {
            "b2h": [
              "Split the bits into <b>groups of four</b>, starting from the <b>right</b>.",
              "Add <b>leading zeros</b> if needed: <span class='mono'>101101 → <b>0010 1101</b></span>.",
              "Convert each group: <span class='mono'>0010</span> = <b>2</b>, <span class='mono'>1101</span> = <b>D</b>. Answer: <b>2D</b> (= 45)."
            ],
            "h2b": [
              "Replace <b>each</b> hex digit with <b>four bits</b>.",
              "<span class='mono'>0x3A</span> → 3 = <span class='mono'><b>0011</b></span>, A = <span class='mono'><b>1010</b></span>. Answer: <span class='mono'><b>0011 1010</b></span>.",
              "Useful: <span class='mono'>1000</span> = 8 · <span class='mono'>1010</span> = A · <span class='mono'>1111</span> = F"
            ]
          }
        },
        {
          "t": "callout",
          "tone": "tip",
          "icon": "💡",
          "html": "Why it works: 16 = 2⁴, so <b>one hex digit = four bits</b> (one nibble)."
        },
        {
          "t": "sub",
          "html": "Watch it step by step",
          "hint": "Choose a direction. Binary → hex takes up to 12 bits; hex → binary takes up to three hex digits."
        },
        {
          "t": "convlab",
          "modes": [
            "b2h",
            "h2b"
          ],
          "examples": {
            "b2h": [
              "101101",
              "11111111",
              "1010"
            ],
            "h2b": [
              "3A",
              "FF",
              "7"
            ]
          }
        }
      ]
    },
    {
      "nav": "Explaining a conversion",
      "kicker": "Language focus",
      "title": "Language for explaining a conversion",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Purpose",
            "Language"
          ],
          "rows": [
            [
              "Operations",
              "<i>add · plus · multiply by · times · divide by · equals / is equal to</i>"
            ],
            [
              "Results",
              "<i>45 divided by 2 is 22, remainder 1.</i>"
            ],
            [
              "Powers",
              "<i>Two to the power of five (2⁵) is thirty-two.</i>"
            ],
            [
              "Order",
              "<i>First, … Next, … Then, … Finally, … · starting from the right · from bottom to top</i>"
            ],
            [
              "Grouping",
              "<i>Split the bits into groups of four. · Add leading zeros.</i>"
            ],
            [
              "Checking",
              "<i>To check the answer, convert it back to decimal.</i>"
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "info",
          "icon": "✅",
          "title": "Grammar",
          "list": [
            "Method steps often use the imperative: <i>Divide 45 by 2.</i>",
            "Results use the present simple: <i>The remainder is 1.</i>",
            "Prepositions: divide <b>by</b>, multiply <b>by</b>, add <b>to</b>.",
            "Plural: <i>one bit, four bits, zero bits</i>."
          ]
        },
        {
          "t": "sub",
          "html": "Fix the explanation",
          "hint": "Each sentence breaks one rule from the grammar box. Tap the wrong word or words."
        },
        {
          "t": "surgery",
          "items": [
            {
              "text": "Next, add 4 with 16 to get 20.",
              "wrong": "with",
              "fix": "to",
              "why": "We <b>add</b> one number <b>to</b> another: <i>add 4 to 16</i>."
            },
            {
              "text": "Two to the power of five are thirty-two.",
              "wrong": "are",
              "fix": "is",
              "why": "One result, present simple, singular: <i>two to the power of five <b>is</b> thirty-two</i>."
            },
            {
              "text": "This value uses eight bit, so it is one byte.",
              "wrong": "bit",
              "fix": "bits",
              "why": "Plural after a number above one: <i>eight <b>bits</b></i>."
            },
            {
              "text": "First, you are dividing 26 by 2.",
              "wrong": "you are dividing",
              "fix": "divide",
              "why": "Method steps use the imperative: <i><b>Divide</b> 26 by 2.</i>"
            }
          ]
        }
      ]
    },
    {
      "nav": "Convert and explain",
      "kicker": "Guided practice",
      "title": "Guided practice: convert and explain",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Do items 1–7. Show your working.",
            "For item 8, write <b>two</b> sentences."
          ],
          "foot": "<b>Expected output:</b> seven answers and a two-sentence explanation."
        },
        {
          "t": "type",
          "placeholder": "Your answer",
          "items": [
            {
              "q": "1. <span class='mono'>1101₂</span> → decimal",
              "answers": [
                "13"
              ],
              "why": "<b>13</b> (8 + 4 + 1)."
            },
            {
              "q": "2. <span class='mono'>100110₂</span> → decimal",
              "answers": [
                "38"
              ],
              "why": "<b>38</b> (32 + 4 + 2)."
            },
            {
              "q": "3. 13 → binary",
              "answers": [
                "1101"
              ],
              "why": "<b>1101</b> (13 = 8 + 4 + 1)."
            },
            {
              "q": "4. 40 → binary",
              "answers": [
                "101000"
              ],
              "why": "<b>101000</b> (32 + 8)."
            },
            {
              "q": "5. <span class='mono'>1011 1110₂</span> → hex",
              "answers": [
                "be",
                "0xbe"
              ],
              "why": "<b>BE</b> (1011 = B, 1110 = E)."
            },
            {
              "q": "6. <span class='mono'>0x7C</span> → binary",
              "answers": [
                "01111100",
                "0111 1100",
                "1111100"
              ],
              "why": "<b>0111 1100</b> (7 = 0111, C = 1100)."
            },
            {
              "q": "7. <span class='mono'>0x1F</span> → decimal",
              "answers": [
                "31"
              ],
              "why": "<b>31</b> (1 × 16 + 15)."
            }
          ]
        },
        {
          "t": "reveal",
          "cta": "Model answer",
          "items": [
            {
              "n": "8",
              "q": "Explain how you did item 1.",
              "a": "<i>Ones in the 8s, 4s and 1s positions, so 8 + 4 + 1 = 13.</i>"
            }
          ]
        }
      ]
    },
    {
      "nav": "Reading: how text is stored",
      "kicker": "Reading · Individual",
      "title": "Reading: how text is stored",
      "blocks": [
        {
          "t": "reading",
          "label": "Reading text (original, written for this course) · about 180 words",
          "paras": [
            "<span class='pn'>1</span>Computers can store only numbers, so every character of text must be given a number. This is called character encoding.",
            "<span class='pn'>2</span>One of the first standards was ASCII (American Standard Code for Information Interchange), published in 1963. ASCII uses 7 bits per character, so it can represent 128 different characters: the English letters, the digits 0 to 9, punctuation marks and some control codes. For example, the capital letter A is 65 in decimal, 41 in hexadecimal and 1000001 in binary.",
            "<span class='pn'>3</span>However, 128 characters are not enough for the world's languages. Arabic, Chinese and many other scripts need many more characters. Unicode solves this problem by giving every character a unique number, called a code point, which is usually written in hexadecimal with the prefix U+. The Arabic letter alif, for example, is U+0627.",
            "<span class='pn'>4</span>The most common way to store Unicode text is UTF-8. It uses one byte for ASCII characters and two to four bytes for other characters, so an Arabic letter normally takes two bytes. Today, UTF-8 is used by about 99% of websites."
          ]
        },
        {
          "t": "video",
          "src": "https://pub-798a288241234a42babe6126dd768134.r2.dev/char_encoding.mp4",
          "title": "Character encoding",
          "cover": {
            "title": "How is text <em>stored?</em>",
            "tag": "Character encoding",
            "chip": ["Letter", "A", "Decimal", "65"],
            "vs": [
              { "name": "ASCII", "big": "7 bits", "small": "(128 characters)" },
              { "name": "Unicode", "big": "U+0627", "small": "(a code point)" }
            ]
          }
        },
        {
          "t": "sub",
          "html": "Try it: pack text into UTF-8 bytes",
          "hint": "Paragraph 4: one byte for ASCII characters, two to four bytes for other characters. Type English, Arabic or emoji and count the bytes."
        },
        {
          "t": "utf8",
          "start": "Hi بيت 🚀",
          "quick": [
            "A",
            "z",
            "ب",
            "ي",
            "ت",
            "🚀",
            "💻"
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
              "q": "Why do computers need character encoding?",
              "a": "Because computers can store <b>only numbers</b>, so every character must be given a number (paragraph 1)."
            },
            {
              "n": "2",
              "q": "How many characters can ASCII represent? Why?",
              "a": "<b>128</b>, because ASCII uses <b>7 bits</b> per character (paragraph 2)."
            },
            {
              "n": "3",
              "q": "What is a <i>code point</i>?",
              "a": "The <b>unique number</b> that Unicode gives every character, usually written in hexadecimal with the prefix U+ (paragraph 3)."
            },
            {
              "n": "4",
              "q": "How many bytes does UTF-8 use for an Arabic letter?",
              "a": "Normally <b>two bytes</b> (paragraph 4)."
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
              "q": "UTF-8 uses four bytes for every character.",
              "options": [
                "True",
                "False"
              ],
              "answer": 1,
              "why": "<b>False:</b> one byte for ASCII characters and two to four bytes for other characters (paragraph 4)."
            },
            {
              "q": "U+0627 is written in hexadecimal.",
              "options": [
                "True",
                "False"
              ],
              "answer": 0,
              "why": "<b>True:</b> a code point is usually written in hexadecimal with the prefix U+ (paragraph 3)."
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
      "nav": "Explain a conversion",
      "kicker": "Individual + pairs",
      "title": "Explain a conversion",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Choose <b>one</b>: <b>29 → binary</b>, <b>52 → binary</b> or <b>0xB7 → decimal</b>.",
            "Write <b>60–80 words</b> explaining your method, step by step.",
            "Read it to your partner. Your partner checks the answer."
          ],
          "foot": "<b>Expected output:</b> a 60–80-word explanation."
        },
        {
          "t": "callout",
          "tone": "guide",
          "icon": "📋",
          "title": "Checklist",
          "list": [
            "Sequence words: <i>First, Next, Then, Finally</i>",
            "Maths language: <i>divided by, remainder, plus, equals</i>",
            "Place values or groups of four bits",
            "A final answer and a check",
            "60–80 words"
          ]
        },
        {
          "t": "reveal",
          "cta": "Check your answer",
          "items": [
            {
              "q": "29 → binary",
              "a": "<b>11101</b>. 29 ÷ 2 = 14 r 1 · 14 ÷ 2 = 7 r 0 · 7 ÷ 2 = 3 r 1 · 3 ÷ 2 = 1 r 1 · 1 ÷ 2 = 0 r 1; read from bottom to top. Check: 16 + 8 + 4 + 1 = 29."
            },
            {
              "q": "52 → binary",
              "a": "<b>110100</b>. 52 ÷ 2 = 26 r 0 · 26 ÷ 2 = 13 r 0 · 13 ÷ 2 = 6 r 1 · 6 ÷ 2 = 3 r 0 · 3 ÷ 2 = 1 r 1 · 1 ÷ 2 = 0 r 1; read from bottom to top. Check: 32 + 16 + 4 = 52."
            },
            {
              "q": "0xB7 → decimal",
              "a": "<b>183</b>. B is 11, so 11 × 16 = 176; then 176 plus 7 equals 183. Check in binary: B = 1011, 7 = 0111 → 1011 0111 = 128 + 32 + 16 + 4 + 2 + 1 = 183."
            }
          ]
        },
        {
          "t": "p",
          "html": "<small><i>The slide asks for a written explanation; these answers are worked out with the methods in this lecture.</i></small>"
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
              "q": "How many bits are in one byte?",
              "options": [
                "4",
                "8",
                "16",
                "1,024"
              ],
              "answer": 1,
              "why": "A byte is <b>8 bits</b>."
            },
            {
              "q": "How many different values can one byte represent?",
              "options": [
                "255",
                "128",
                "256",
                "8"
              ],
              "answer": 2,
              "why": "2⁸ = <b>256</b> values: 0 to 255."
            },
            {
              "q": "<span class='mono'>110₂</span> in decimal is…",
              "options": [
                "6",
                "3",
                "110",
                "12"
              ],
              "answer": 0,
              "why": "4 + 2 = <b>6</b>."
            },
            {
              "q": "9 in binary is…",
              "options": [
                "1100",
                "0110",
                "1010",
                "1001"
              ],
              "answer": 3,
              "why": "9 = 8 + 1 = <b>1001</b>."
            },
            {
              "q": "<i>100 Mbps</i> measures…",
              "options": [
                "storage in megabytes",
                "speed in megabits per second",
                "memory in megabytes",
                "screen resolution"
              ],
              "answer": 1,
              "why": "Small b = bit; ps = per second: a <b>speed</b>."
            },
            {
              "q": "To convert decimal to binary, read the remainders…",
              "options": [
                "from top to bottom",
                "from left to right",
                "from bottom to top",
                "in any order"
              ],
              "answer": 2,
              "why": "Read the remainders <b>from bottom to top</b>."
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
            "<b>bit → nibble (4) → byte (8) → KB → MB → GB → TB</b>; <i>b</i> = bit, <i>B</i> = byte.",
            "One byte = <b>256</b> values: a number, a character (<i>A</i> = 65) or a colour value.",
            "Binary → decimal: <b>add the place values</b> of the 1s.",
            "Decimal → binary: <b>divide by 2</b>, read the remainders <b>from bottom to top</b>.",
            "Binary ↔ hex: <b>groups of four bits</b>."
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
              "html": "Convert <b>10010₂</b> to decimal. Then explain your method in <b>one</b> sentence."
            },
            {
              "icon": "🏠",
              "title": "After class",
              "tone": "sun",
              "list": [
                "Practise: convert your age and your student number's last two digits to binary.",
                "Next: 4.3 Algorithms and flowcharting."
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
      "t": "steps",
      "up": true,
      "kicker": "From smallest to largest",
      "title": "From a <em>bit</em> to a <em>terabyte</em>",
      "lead": "Each unit is bigger than the one below it. b = bit, B = byte: 100 Mbps = 100 megabits per second.",
      "items": [
        "bit (b): one binary digit, 0 or 1",
        "nibble: 4 bits = one hex digit",
        "byte (B): 8 bits, one character",
        "kilobyte (KB): 1,000 bytes",
        "megabyte (MB): 1,000,000 bytes (10⁶)",
        "gigabyte (GB): 10⁹ bytes",
        "terabyte (TB): 10¹² bytes"
      ],
      "note": "KB = 1,000 bytes; <b>KiB</b> = 1,024 bytes (binary prefix, NIST). A 64-bit processor handles 64 bits at a time."
    },
    {
      "t": "flip",
      "kicker": "One byte",
      "title": "What can <em>one byte</em> represent?",
      "lead": "Think of the answer first, then turn the card.",
      "items": [
        [
          "A number",
          "0 to 255: 2⁸ = 256 values",
          "00000000 = 0 … 11111111 = 255"
        ],
        [
          "A character",
          "In ASCII, A = 65 = 0x41 = 01000001",
          "Hi = 01001000 01101001"
        ],
        [
          "A colour value",
          "#FF0000: red 255, green 0, blue 0",
          "three bytes = one colour: 2²⁴ ≈ 16.7 million colours"
        ],
        [
          "Part of an address",
          "An IPv4 address has four bytes (octets)",
          "192.168.1.10: each part is 0–255"
        ]
      ]
    },
    {
      "t": "place",
      "kicker": "Binary → decimal",
      "title": "Add the <em>place values</em> of the 1s",
      "lead": "Write the place values above the bits, from right to left: 1, 2, 4, 8, 16… Find the positions with a 1 and add their place values.",
      "items": [
        {
          "label": "Binary 10110",
          "base": 2,
          "digits": "10110"
        },
        {
          "label": "Binary 101101",
          "base": 2,
          "digits": "101101"
        },
        {
          "label": "Hex 2D",
          "base": 16,
          "digits": "2D"
        }
      ],
      "note": "Check: the answer is smaller than the next place value. 10110₂ = 16 + 4 + 2 = 22, and 22 is smaller than 32."
    },
    {
      "t": "steps",
      "kicker": "Decimal → binary",
      "title": "Divide by 2, read <em>from bottom to top</em>",
      "lead": "Divide by 2 repeatedly until the quotient is 0. Write each remainder (0 or 1).",
      "items": [
        "45 ÷ 2 = 22, remainder 1",
        "22 ÷ 2 = 11, remainder 0",
        "11 ÷ 2 = 5, remainder 1",
        "5 ÷ 2 = 2, remainder 1",
        "2 ÷ 2 = 1, remainder 0",
        "1 ÷ 2 = 0, remainder 1"
      ],
      "note": "Read the remainders from bottom to top: <b>101101</b>. Check: 32 + 8 + 4 + 1 = 45."
    },
    {
      "t": "pairs",
      "kicker": "Binary ↔ hex",
      "title": "One hex digit = <em>four bits</em>",
      "lead": "Split the bits into groups of four, starting from the right, and add leading zeros if needed: 101101 → 0010 1101 = 2D. Hex → binary: replace each hex digit with four bits.",
      "items": [
        [
          "0010",
          "2"
        ],
        [
          "1101",
          "D"
        ],
        [
          "0011 1010",
          "0x3A"
        ],
        [
          "1000",
          "8"
        ],
        [
          "1010",
          "A"
        ],
        [
          "1111",
          "F"
        ]
      ],
      "note": "Why it works: 16 = 2⁴, so one hex digit = four bits (one nibble)."
    },
    {
      "t": "exit",
      "kicker": "Exit question",
      "title": "What is <em>10010₂</em>?",
      "q": "Convert <b>10010₂</b> to decimal.",
      "options": [
        {
          "text": "18",
          "right": true,
          "why": "Place values 16 · 8 · 4 · 2 · 1: there are ones in the sixteens and twos positions, so 16 + 2 = 18."
        },
        {
          "text": "10,010",
          "why": "That reads the bits as a decimal number. In binary, each position is worth a power of 2."
        },
        {
          "text": "9",
          "why": "That reads the bits from the wrong end (01001). Place values are written from right to left: 1, 2, 4, 8, 16."
        },
        {
          "text": "20",
          "why": "That gives the 1 on the right the place value 4. The positions with a 1 are the 16s and the 2s."
        }
      ]
    }
  ],
  "quizSize": 12,
  "quiz": [
    {
      "topic": "units",
      "q": "A router moves data at <b>400 Mbps</b>. At full speed, how long does it take to download a <b>400 MB</b> file, at the least?",
      "options": [
        "1 second",
        "8 seconds",
        "50 seconds",
        "an eighth of a second"
      ],
      "answer": 1,
      "why": "MB is megabytes and Mbps is mega<b>bits</b> per second. One byte is 8 bits, so 400 MB = 3,200 megabits, and 3,200 ÷ 400 = 8 seconds."
    },
    {
      "topic": "units",
      "q": "Which of these is the <b>largest</b>?",
      "options": [
        "3,000 KB",
        "2 MB",
        "0.004 GB",
        "20,000,000 bits"
      ],
      "answer": 2,
      "why": "In bytes: 3,000 KB = 3,000,000; 2 MB = 2,000,000; 0.004 GB = 4,000,000; 20,000,000 bits ÷ 8 = 2,500,000."
    },
    {
      "topic": "units",
      "q": "A memory chip is listed as <b>16 KiB</b>. How many bytes is that?",
      "options": [
        "16,000",
        "128,000",
        "16,384",
        "16,024"
      ],
      "answer": 2,
      "why": "KiB uses the binary prefix: 1 KiB = 1,024 bytes, so 16 × 1,024 = 16,384. 16,000 would be 16 KB."
    },
    {
      "topic": "units",
      "q": "A <b>64-bit</b> processor handles 64 bits at a time. How much is that in bytes?",
      "options": [
        "8 bytes",
        "64 bytes",
        "16 bytes",
        "512 bytes"
      ],
      "answer": 0,
      "why": "One byte is 8 bits: 64 ÷ 8 = 8 bytes."
    },
    {
      "topic": "one byte",
      "q": "A web colour is <span class='mono'>#00FF80</span>. What is its <b>blue</b> value in decimal?",
      "options": [
        "80",
        "255",
        "0",
        "128"
      ],
      "answer": 3,
      "why": "The three bytes are red, green and blue: blue is 80 in hex, and 8 × 16 + 0 = 128."
    },
    {
      "topic": "one byte",
      "q": "<i>Hi</i> is stored as <span class='mono'>01001000 01101001</span>. How much memory does the word take?",
      "options": [
        "16 bytes: one for each bit in it",
        "2 bytes: one for each character",
        "1 byte: one for the whole word",
        "8 bytes: one for each of the bits"
      ],
      "answer": 1,
      "why": "Each group is 8 bits, one byte, and each byte is one character: H and i."
    },
    {
      "topic": "one byte",
      "q": "One byte gives 2⁸ = 256 values. How many different values do <b>two</b> bytes give?",
      "options": [
        "512",
        "131,072",
        "65,536",
        "65,025"
      ],
      "answer": 2,
      "why": "Two bytes are 16 bits: 2¹⁶ = 256 × 256 = 65,536. 512 adds the two bytes instead of combining them; 65,025 uses 255 instead of 256 values. In the same way, three bytes give 2²⁴ ≈ 16.7 million colours."
    },
    {
      "topic": "binary to decimal",
      "q": "Which binary number equals <b>50</b>?",
      "options": [
        "110011",
        "101100",
        "110010",
        "110001"
      ],
      "answer": 2,
      "why": "110010: ones in the 32s, 16s and 2s positions, so 32 + 16 + 2 = 50. The others are 51, 44 and 49."
    },
    {
      "topic": "binary to decimal",
      "q": "What is <span class='mono'>1111000₂</span> in decimal?",
      "options": [
        "15",
        "120",
        "1,111,000",
        "112"
      ],
      "answer": 1,
      "why": "Place values 64 · 32 · 16 · 8 · 4 · 2 · 1: 64 + 32 + 16 + 8 = 120. 112 forgets the 8; 15 reads only the four ones."
    },
    {
      "topic": "decimal to binary",
      "q": "You convert <b>90</b> by dividing by 2. What is the remainder in the <b>first</b> step, and where does it go in the answer?",
      "options": [
        "0, as the leftmost bit",
        "1, as the rightmost bit",
        "1, as the leftmost bit",
        "0, as the rightmost bit"
      ],
      "answer": 3,
      "why": "90 ÷ 2 = 45, remainder 0. The remainders are read from bottom to top, so the first one is the last bit read: the rightmost."
    },
    {
      "topic": "decimal to binary",
      "q": "How many divisions by 2 does it take to convert <b>100</b> to binary?",
      "options": [
        "6",
        "7",
        "8",
        "10"
      ],
      "answer": 1,
      "why": "100 → 50 → 25 → 12 → 6 → 3 → 1 → 0: seven divisions, one for each bit of 1100100."
    },
    {
      "topic": "decimal to binary",
      "q": "Converting <b>37</b>, a student writes the remainders in the order 1, 0, 1, 0, 0, 1. What is 37 in binary?",
      "options": [
        "101001",
        "100111",
        "110101",
        "100101"
      ],
      "answer": 3,
      "why": "Read the remainders from bottom to top: 100101. Check: 32 + 4 + 1 = 37. 101001 is the same list read from top to bottom (41)."
    },
    {
      "topic": "binary and hex",
      "q": "What is <span class='mono'>0x5E</span> in binary?",
      "options": [
        "0101 1110",
        "0101 1101",
        "1010 1110",
        "0110 1110"
      ],
      "answer": 0,
      "why": "Replace each hex digit with four bits: 5 = 0101, E = 14 = 1110."
    },
    {
      "topic": "binary and hex",
      "q": "You are converting <span class='mono'>1110010₂</span> to hex. What must you do with the bits first?",
      "options": [
        "Add a zero on the right: 1110 0100",
        "Add one leading zero: 0111 0010",
        "Group from the left: 1110 010",
        "Nothing: seven bits are already full groups"
      ],
      "answer": 1,
      "why": "Groups of four start from the right; the last group needs one leading zero: 0111 0010 = 72 in hex."
    },
    {
      "topic": "binary and hex",
      "q": "What is <span class='mono'>0x9A</span> in decimal?",
      "options": [
        "910",
        "144",
        "169",
        "154"
      ],
      "answer": 3,
      "why": "9 × 16 = 144, plus A (10) = 154. 144 forgets the A; 169 swaps the digits (0xA9)."
    },
    {
      "topic": "explaining",
      "q": "Which sentence explains the first step of <b>30 → binary</b> correctly?",
      "options": [
        "30 divided with 2 is 15, remainder 0.",
        "2 divided by 30 is 15, remainder 0.",
        "30 divided by 2 is 15, remainder 0.",
        "30 divides by 2 is 15, rest 0."
      ],
      "answer": 2,
      "why": "We divide <b>by</b> 2, the number being divided comes first, and the result is said with <i>remainder</i>: <i>45 divided by 2 is 22, remainder 1</i>."
    },
    {
      "topic": "text encoding",
      "q": "In UTF-8, about how many bytes does the Arabic word <span lang='ar'>بيت</span> (three letters) normally take?",
      "options": [
        "3",
        "6",
        "12",
        "24"
      ],
      "answer": 1,
      "why": "UTF-8 normally uses two bytes for an Arabic letter: 3 × 2 = 6."
    },
    {
      "topic": "text encoding",
      "q": "In <b>U+0627</b>, what is <b>0627</b>?",
      "options": [
        "the character's code point, in hexadecimal",
        "the number of bytes that the character takes up",
        "the character's UTF-8 bytes, written in binary",
        "the year the character was added to Unicode"
      ],
      "answer": 0,
      "why": "Unicode gives every character a unique number, a code point, usually written in hexadecimal with the prefix U+."
    },
    {
      "topic": "units",
      "q": "An internet plan offers 50 Mbps. About how many megabytes can it move each second?",
      "options": [
        "50",
        "400",
        "6.25",
        "62.5"
      ],
      "answer": 2,
      "why": "Small b = bits: 50 ÷ 8 = 6.25 MB per second."
    },
    {
      "topic": "one byte",
      "q": "In ASCII, A = 65. How is A written in hexadecimal?",
      "options": [
        "0x41",
        "0x65",
        "0x14",
        "0xA"
      ],
      "answer": 0,
      "why": "65 = 4 × 16 + 1 = 0x41 (01000001)."
    },
    {
      "topic": "one byte",
      "q": "Why can 192.168.1.300 not be a valid IPv4 address?",
      "options": [
        "Each part is one byte, so it must be 0–255.",
        "An IPv4 address can have only three parts, not four.",
        "IPv4 parts must be written in hexadecimal.",
        "Each part is one bit, so it must be 0 or 1."
      ],
      "answer": 0,
      "why": "An IPv4 address has four bytes (octets), and each part is 0–255."
    },
    {
      "topic": "binary and hex",
      "q": "What is 0101 1100₂ in hexadecimal?",
      "options": [
        "C5",
        "5C",
        "92",
        "512"
      ],
      "answer": 1,
      "why": "0101 = 5 and 1100 = C, so 5C (92 is its decimal value)."
    },
    {
      "topic": "text encoding",
      "q": "Why can ASCII represent only 128 characters?",
      "options": [
        "It uses 8 bits: 2⁸ = 128.",
        "It uses 7 bits: 2⁷ = 128.",
        "It uses one hex digit for each letter.",
        "It stores only the digits 0 to 127."
      ],
      "answer": 1,
      "why": "ASCII uses 7 bits per character, and 2⁷ = 128."
    },
    {
      "topic": "explaining",
      "q": "Which sentence has a grammar mistake?",
      "options": [
        "Multiply 4 by 3.",
        "Add 4 to 16 to get 20.",
        "Two to the power of three are eight.",
        "This value uses eight bits, so it is exactly one byte."
      ],
      "answer": 2,
      "why": "One result, present simple, singular: two to the power of three is eight."
    },
    {
      "q": "A student downloads a <b>400 MB</b> software archive over a steady <b>400 Mbps</b> connection, and inside the archive finds a chip specification listed as <b>16 KiB</b> and a <b>64-bit</b> CPU binary. What is the minimum download time, how many bytes are in <b>16 KiB</b>, and how many bytes does a <b>64-bit</b> register hold?",
      "options": [
        "1 second (400 ÷ 400); 16 KiB = 16,000 bytes (16 × 1,000); 64 bits = 64 bytes (1 bit = 1 byte).",
        "8 seconds (400 Mbps = 50 MB/s); 16 KiB = 16,384 bytes (16 × 1,024); 64 bits = 8 bytes (64 ÷ 8).",
        "50 seconds (400 × 8 ÷ 64); 16 KiB = 128,000 bytes (16 × 8,000); 64 bits = 16 bytes (64 ÷ 4).",
        "80 seconds (400 ÷ 5 MB/s); 16 KiB = 1,024 bytes (2¹⁰); 64 bits = 512 bytes (64 × 8 bits/byte)."
      ],
      "answer": 1,
      "why": "400 Mbps ÷ 8 = 50 MB/s, so 400 MB ÷ 50 MB/s = 8 seconds. One kibibyte (1 KiB) is 2¹⁰ = 1,024 bytes, so 16 KiB = 16 × 1,024 = 16,384 bytes. Finally, 64 bits ÷ 8 bits per byte = 8 bytes.",
      "topic": "units"
    },
    {
      "q": "Converting decimal <b>37</b> to binary by repeated division by 2, a student calculates the six remainders from first step to last step as: <code>1, 0, 1, 0, 0, 1</code>. Next, she wants to convert the 7-bit binary number <code>1110010₂</code> into hexadecimal. If she mistakenly writes the remainders of 37 top-to-bottom instead of bottom-to-top, what wrong decimal value does she get, what is the true binary for 37, and how must she prepare <code>1110010₂</code> for hex?",
      "options": [
        "Both orders give 100101₂ (37); for 1110010₂, add a trailing zero on the right to get 1110 0100 (0xE4).",
        "Top-to-bottom gives 110101₂ (53) instead of 101001₂ (37); for 1110010₂, group from the left as 1110 010.",
        "Top-to-bottom gives 010011₂ (19) instead of 100111₂ (37); for 1110010₂, divide the 7 bits by 16 for 0x5E.",
        "Top-to-bottom gives 101001₂ (41), not 100101₂ (37); for 1110010₂, pad one left zero: 0111 0010 (0x72)."
      ],
      "answer": 3,
      "why": "Remainders must be read bottom-to-top (last to first) to give 100101₂ (32 + 4 + 1 = 37); reading them top-to-bottom gives 101001₂ (32 + 8 + 1 = 41). To convert 7-bit 1110010₂ to hex, pad with one leading zero on the left to make two 4-bit nibbles: 0111 0010₂ = 72₁₆.",
      "topic": "decimal to binary"
    },
    {
      "q": "What can <b>one byte (8 bits)</b> represent, and how many distinct values do <b>4 bits</b>, <b>8 bits</b>, and <b>16 bits (2 bytes)</b> provide?",
      "options": [
        "0–255, one ASCII char ('A' = 65 = 0x41), one RGB channel, or one IPv4 octet; 16, 256, and 65,536 values.",
        "A full 24-bit RGB colour, a full 4-byte IPv4 address, or a 3-letter Arabic word; 8, 128, and 512 values.",
        "Integers 1–256, any Unicode emoji in 1 byte, or 8 hexadecimal digits; 4, 64, and 1,024 distinct values.",
        "Only a single binary 0 or 1 while a nibble holds 8 bits; 15, 255, and 131,072 distinct unsigned values."
      ],
      "answer": 0,
      "why": "An n-bit group holds 2ⁿ distinct values: 4 bits (1 nibble) = 2⁴ = 16 values (0–15, one hex digit); 8 bits (1 byte) = 2⁸ = 256 values (0–255, one RGB colour channel, one ASCII character, or one IPv4 octet); 16 bits (2 bytes) = 2¹⁶ = 65,536 values.",
      "topic": "one byte"
    },
    {
      "q": "Which option converts all three binary, hexadecimal, and decimal values accurately?",
      "options": [
        "50₁₀ = 110011₂ · 1111000₂ = 112₁₀ · 0x5E = 0101 1101₂ · 0x9A = 144₁₀",
        "50₁₀ = 101100₂ · 1111000₂ = 15₁₀ · 0x5E = 1010 1110₂ · 0x9A = 910₁₀",
        "50₁₀ = 110010₂ · 1111000₂ = 120₁₀ · 0x5E = 0101 1110₂ · 0x9A = 154₁₀",
        "50₁₀ = 110001₂ · 1111000₂ = 240₁₀ · 0x5E = 0110 1110₂ · 0x9A = 169₁₀"
      ],
      "answer": 2,
      "why": "50 = 32 + 16 + 2 = 110010₂; 1111000₂ = 64 + 32 + 16 + 8 = 120; 0x5E: 5 = 0101 and E = 1110, so 0101 1110₂; 0x9A = 9 × 16 + 10 = 154.",
      "topic": "binary and hex"
    },
    {
      "q": "Examine how text is stored in memory:<br>• The English word <code>Hi</code> is stored as <code>01001000 01101001</code>.<br>• The Arabic letter <span lang='ar'>ا</span> has the Unicode notation <code>U+0627</code>, and the three-letter Arabic word <span lang='ar'>بيت</span> is saved in <b>UTF-8</b>.<br>How many bytes does <code>Hi</code> take, what does <code>0627</code> in <code>U+0627</code> represent, and how many bytes does <span lang='ar'>بيت</span> normally take in UTF-8?",
      "options": [
        "“Hi” takes 16 bytes (1 per bit); 0627 is the year added to ASCII; the 3-letter Arabic word takes 3 bytes.",
        "“Hi” takes 1 byte in total; 0627 is the font file size in KB; the 3-letter Arabic word takes 12 bytes.",
        "“Hi” takes 2 bytes (1 per char); 0627 is the hex code point; the 3-letter Arabic word takes 6 bytes.",
        "“Hi” takes 8 bytes (4 per char); 0627 is the decimal ASCII code; the 3-letter Arabic word takes 24 bytes."
      ],
      "answer": 2,
      "why": "In UTF-8/ASCII, each basic English character takes 1 byte (so “Hi” = 2 bytes: 0x48 = 72 and 0x69 = 105). In U+0627, 0627 is the hexadecimal Unicode code point. In UTF-8, each Arabic letter takes 2 bytes, so the 3-letter word بيت takes 3 × 2 = 6 bytes.",
      "topic": "text encoding"
    },
    {
      "q": "A student is asked to explain the first step of converting <b>90 → binary</b> aloud in clear English, and to identify the largest of four storage sizes: <code>3,000 KB</code>, <code>2 MB</code>, <code>0.004 GB</code>, and <code>20,000,000 bits</code>. Which option states the first step of 90 → binary with accurate grammar and identifies the largest size?",
      "options": [
        "“90 divided by 2 is 45, remainder 0 (rightmost bit)”; 0.004 GB is largest (4 MB vs 3, 2, and 2.5 MB).",
        "“90 divided with 2 is 45, rest 0 (leftmost bit)”; 20,000,000 bits is largest (equals 20 MB on disk).",
        "“2 divided by 90 is 45, remainder 1 (rightmost bit)”; 3,000 KB is largest (equals 30 MB of storage).",
        "“90 divides by 2 is 45, remainder 0 (leftmost bit)”; 2 MB is largest (MB is always bigger than GB)."
      ],
      "answer": 0,
      "why": "Divide by 2: 90 divided by 2 is 45, remainder 0, and the first remainder is the rightmost bit. Converting all four sizes to megabytes gives: 3,000 KB = 3 MB, 2 MB = 2 MB, 0.004 GB = 4 MB, and 20,000,000 bits ÷ 8 = 2.5 MB — so 0.004 GB (4 MB) is the largest.",
      "topic": "explaining"
    }
  ]
};
