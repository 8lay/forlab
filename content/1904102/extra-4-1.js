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
          "q": "In hex, A stands for…",
          "options": [
            "1",
            "16",
            "11",
            "10"
          ],
          "answer": 3,
          "why": "A = 10, B = 11 … F = 15.",
          "topic": "four systems"
        },
        {
          "q": "Binary place values: 1, 2, 4, 8, 16, ___",
          "options": [
            "24",
            "32",
            "64",
            "20"
          ],
          "answer": 1,
          "why": "Each place value is twice the one to its right.",
          "topic": "place value"
        },
        {
          "q": "One binary digit is a…",
          "options": [
            "bit",
            "base",
            "byte",
            "hex"
          ],
          "answer": 0,
          "why": "bit = binary digit.",
          "topic": "key terms"
        },
        {
          "q": "10² is read as…",
          "options": [
            "twenty",
            "ten two",
            "ten squared",
            "ten double"
          ],
          "answer": 2,
          "why": "² = squared, ³ = cubed.",
          "topic": "saying numbers"
        },
        {
          "q": "Everyday prices and dates are written in…",
          "options": [
            "decimal",
            "binary",
            "hexadecimal",
            "octal"
          ],
          "answer": 0,
          "why": "Decimal (base 10) is for everyday numbers.",
          "topic": "four systems"
        },
        {
          "q": "The prefix bi- means…",
          "options": [
            "six",
            "ten",
            "eight",
            "two"
          ],
          "answer": 3,
          "why": "bi- = two: binary, bit.",
          "topic": "word parts"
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
          "q": "MSB stands for…",
          "options": [
            "main storage byte",
            "most significant bit",
            "maximum speed bit",
            "memory size base"
          ],
          "answer": 1,
          "why": "The most significant bit is the leftmost one; the rightmost is the LSB.",
          "topic": "place value"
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
          "q": "Convert decimal 45 to binary.",
          "options": [
            "101101",
            "100101",
            "101011",
            "110101"
          ],
          "answer": 0,
          "why": "45 = 32 + 8 + 4 + 1 → 1 0 1 1 0 1.",
          "topic": "place value"
        },
        {
          "q": "Convert binary 10111110 to hex, four bits at a time.",
          "options": [
            "EB",
            "BE",
            "B6",
            "BF"
          ],
          "answer": 1,
          "why": "1011 = 11 = B; 1110 = 14 = E → BE. EB swaps the groups.",
          "topic": "place value"
        },
        {
          "q": "Which of these equals thirty-one?",
          "options": [
            "35₈",
            "0b11110",
            "0x1F",
            "0x31"
          ],
          "answer": 2,
          "why": "0x1F = 16 + 15 = 31; 0b11110 = 30; 35₈ = 3 × 8 + 5 = 29; 0x31 = 49.",
          "topic": "four systems"
        },
        {
          "q": "In a hex number, what is the place value of the third digit from the right?",
          "options": [
            "512",
            "128",
            "256",
            "16"
          ],
          "answer": 2,
          "why": "Positions count from 0 on the right: the third digit is position 2, so 16² = 256.",
          "topic": "place value"
        },
        {
          "q": "A student reads 110₂ as “one hundred and ten”. What is the problem?",
          "options": [
            "Binary numbers are never read aloud in class.",
            "Binary is read digit by digit: one-one-zero.",
            "It should be one hundred ten, without and.",
            "It should be read as its decimal value: six."
          ],
          "answer": 1,
          "why": "Read binary digit by digit with the base; one hundred and ten is a decimal number.",
          "topic": "saying numbers"
        },
        {
          "q": "One byte's top value is written FF in hex. Why?",
          "options": [
            "Hex digits stop at F because keyboards stop there.",
            "FF is the first byte value that needs three digits.",
            "Two hex digits = 8 bits; FF = 255, the top value.",
            "F is the 16th letter, so FF means 16 × 16 = 256."
          ],
          "answer": 2,
          "why": "One hex digit = 4 bits, so two digits = 8 bits = one byte; the largest is 11111111 = 255 = FF.",
          "topic": "four systems"
        },
        {
          "q": "A sales report says “the figures rose”. What is a figure here?",
          "options": [
            "a written number in a text",
            "one digit inside a number",
            "a binary digit, 0 or 1",
            "a hex letter from A to F"
          ],
          "answer": 0,
          "why": "A figure is a written number in a text (sales figures). A digit is one symbol in a number.",
          "topic": "number vs digit"
        },
        {
          "q": "An engineer proposes a chip that stores decimal directly, with ten voltage levels. Based on the reading, what is the main risk?",
          "options": [
            "Ten levels would make all numbers shorter.",
            "Decimal would need far too few transistors.",
            "Ten levels are harder to tell apart reliably.",
            "The chip could no longer use any hex codes."
          ],
          "answer": 2,
          "why": "The reason for binary is physical: two states (on/off) are easier and more reliable to detect than ten levels.",
          "topic": "why binary"
        }
      ],
      "draw": 6
    }
  ]
};
