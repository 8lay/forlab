window.EXTRA = {
  "code": "4.1",
  "rounds": [
    {
      "type": "choice",
      "name": "Warm-up",
      "level": "Easy",
      "intro": "Choose the best answer.",
      "items": [
        {
          "q": "Binary is base…",
          "options": [
            "8",
            "16",
            "10",
            "2"
          ],
          "answer": 3,
          "why": "Binary is base 2: only 0 and 1.",
          "topic": "four systems"
        },
        {
          "q": "bit is short for…",
          "options": [
            "byte item",
            "binary digit",
            "base unit",
            "basic integer"
          ],
          "answer": 1,
          "why": "bit = binary digit: one digit in binary, 0 or 1.",
          "topic": "key terms"
        },
        {
          "q": "#FF0000 is…",
          "options": [
            "decimal",
            "octal",
            "binary",
            "hex"
          ],
          "answer": 3,
          "why": "# in colour codes = hex: #FF0000 = red.",
          "topic": "four systems"
        },
        {
          "q": "Binary place values: 1, 2, 4, 8, ___",
          "options": [
            "16",
            "12",
            "10",
            "32"
          ],
          "answer": 0,
          "why": "Each place value is twice the one to its right: 16.",
          "topic": "place value"
        },
        {
          "q": "In binary, say 0 as…",
          "options": [
            "oh",
            "zero",
            "nil",
            "nought"
          ],
          "answer": 1,
          "why": "In binary, say zero, not oh.",
          "topic": "saying numbers"
        },
        {
          "q": "octet =",
          "options": [
            "4 bits",
            "16 bits",
            "8 bytes",
            "8 bits"
          ],
          "answer": 3,
          "why": "octet = 8 bits, in networking.",
          "topic": "word parts"
        },
        {
          "q": "Inside a processor, transistors act as…",
          "options": [
            "screens",
            "switches",
            "fuses",
            "drives"
          ],
          "answer": 1,
          "why": "Billions of tiny transistors act as switches: on or off.",
          "topic": "reading"
        }
      ],
      "draw": 5
    },
    {
      "type": "spot",
      "name": "Spot the error",
      "level": "Medium",
      "intro": "Each sentence has <b>one</b> error. Tap the wrong word. If the error is a group of words, tap each word in it.",
      "items": [
        {
          "text": "Binary uses only two digits: 0 and 2.",
          "wrong": "2",
          "fix": "1",
          "why": "Binary digits are 0 and 1."
        },
        {
          "text": "Octal uses the digits 0 to 9.",
          "wrong": "9",
          "fix": "7",
          "why": "Octal (base 8) uses only 0–7."
        },
        {
          "text": "One hex digit corresponds to eight bits.",
          "wrong": "eight",
          "accept": [
            "eight bits"
          ],
          "fix": "four",
          "why": "16 = 2⁴, so one hexadecimal digit represents exactly four bits."
        },
        {
          "text": "Each position in binary is worth twice as much as the position to its left.",
          "wrong": "left",
          "accept": [
            "its left"
          ],
          "fix": "right",
          "why": "Each place value is twice the one to its <b>right</b>: 1, 2, 4, 8, 16…"
        },
        {
          "text": "The leftmost bit is called the least significant bit.",
          "wrong": "least",
          "accept": [
            "least significant"
          ],
          "fix": "most",
          "why": "Leftmost = most significant bit (MSB); rightmost = least significant bit (LSB)."
        }
      ]
    },
    {
      "type": "crossword",
      "name": "Crossword",
      "level": "Hard",
      "intro": "Number-system terms from this lecture.",
      "words": [
        {
          "word": "binary",
          "clue": "Base 2"
        },
        {
          "word": "octal",
          "clue": "Base 8: used for Linux file permissions"
        },
        {
          "word": "hexadecimal",
          "clue": "Base 16"
        },
        {
          "word": "radix",
          "clue": "Another word for the base of a number system"
        },
        {
          "word": "exponent",
          "clue": "In 2³, the 3: how many times a number is multiplied by itself"
        },
        {
          "word": "transistor",
          "clue": "A tiny switch inside a processor with two states: on or off"
        },
        {
          "word": "octet",
          "clue": "8 bits, in networking"
        },
        {
          "word": "notation",
          "clue": "The way a number is written to show its base, e.g. 0x2F or 1011₂"
        },
        {
          "word": "reliable",
          "clue": "Able to be trusted to work well: detecting two states is easier and more ___"
        }
      ]
    },
    {
      "type": "sort",
      "name": "Which system?",
      "level": "Hard",
      "intro": "Sort each number by the system it is written in.",
      "groups": [
        "Decimal",
        "Binary",
        "Octal",
        "Hexadecimal"
      ],
      "items": [
        {
          "t": "250₁₀",
          "g": 0,
          "why": "The subscript 10."
        },
        {
          "t": "192.168.1.10",
          "g": 0,
          "why": "An address of four decimal numbers; only digits 0–9."
        },
        {
          "t": "0b1101",
          "g": 1,
          "why": "The prefix 0b."
        },
        {
          "t": "1010₂",
          "g": 1,
          "why": "The subscript 2."
        },
        {
          "t": "chmod 644",
          "g": 2,
          "why": "chmod permission codes are octal."
        },
        {
          "t": "17₈",
          "g": 2,
          "why": "The subscript 8."
        },
        {
          "t": "0x1A",
          "g": 3,
          "why": "The prefix 0x, and the letter A."
        },
        {
          "t": "#00FF00",
          "g": 3,
          "why": "A colour code with #."
        },
        {
          "t": "9F",
          "g": 3,
          "why": "The letter F can only be a hex digit."
        }
      ]
    },
    {
      "type": "choice",
      "name": "Final round",
      "level": "Extreme",
      "intro": "Precise questions. Read every option before you choose.",
      "items": [
        {
          "q": "Split 11001000 into two groups of four bits. In hex it is…",
          "options": [
            "C8",
            "B8",
            "C0",
            "8C"
          ],
          "answer": 0,
          "why": "1100 = 12 = C; 1000 = 8: C8 (= 12 × 16 + 8 = 200).",
          "topic": "place value"
        },
        {
          "q": "Place value = the base to the power of the position, counting from…",
          "options": [
            "0 on the right",
            "1 on the left",
            "1 on the right",
            "0 on the left"
          ],
          "answer": 0,
          "why": "Counting from 0 on the right: 2⁰ = 1, 2¹ = 2, 2² = 4…",
          "topic": "place value"
        },
        {
          "q": "192.168.1.10 on a router label is written in…",
          "options": [
            "decimal",
            "octal",
            "binary",
            "hexadecimal"
          ],
          "answer": 0,
          "why": "Decimal: four decimal numbers separated by dots, digits 0–9 only.",
          "topic": "four systems"
        },
        {
          "q": "Read <b>0x2F</b> aloud.",
          "options": [
            "two F times",
            "hex two-F",
            "oh ex two F",
            "zero two F"
          ],
          "answer": 1,
          "why": "0x2F: hex two-F (or “zero X two F”).",
          "topic": "saying numbers"
        },
        {
          "q": "Which is the right way to read <b>chmod 755</b> in class?",
          "options": [
            "change mode seventy-five",
            "chmod seven hundred fifty-five",
            "chmod seven-fifty-five",
            "C-H-mod seven-five-five"
          ],
          "answer": 3,
          "why": "C-H-mod seven-five-five: the digits are said one by one.",
          "topic": "saying numbers"
        },
        {
          "q": "hexa- + deci- = ?",
          "options": [
            "16 + 10 = 26",
            "2 + 10 = 12",
            "6 + 10 = 16",
            "6 + 8 = 14"
          ],
          "answer": 2,
          "why": "hexa- = six, deci- = ten: hexadecimal = base 16.",
          "topic": "word parts"
        },
        {
          "q": "Each binary digit is called…",
          "options": [
            "a byte",
            "a bit",
            "a hex",
            "a switch"
          ],
          "answer": 1,
          "why": "Each binary digit is called a bit.",
          "topic": "reading"
        },
        {
          "q": "17₈: what does the subscript 8 show?",
          "options": [
            "the place value",
            "the base (octal)",
            "the bit count",
            "the exponent"
          ],
          "answer": 1,
          "why": "Notation: the subscript shows the base; 17₈ is octal.",
          "topic": "key terms"
        }
      ],
      "draw": 6
    }
  ]
};
