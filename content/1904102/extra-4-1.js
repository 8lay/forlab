window.EXTRA = {
  code: "4.1",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy",
      intro: "Choose the best answer.",
      items: [
        { q: "What is the <b>base</b> of hexadecimal?", options: ["2", "8", "10", "16"], answer: 3,
          why: "Hexadecimal uses 16 digits: 0–9 and A–F." },
        { q: "In hex, the letter <b>C</b> represents ___.", options: ["11", "12", "13", "14"], answer: 1,
          why: "A = 10, B = 11, C = 12, D = 13, E = 14, F = 15." },
        { q: "Which notation shows a <b>binary</b> number?", options: ["0x1A", "0b1101", "#00FF00", "17₈"], answer: 1,
          why: "The prefix 0b means binary; 0x and # mean hex; the subscript 8 means octal." },
        { q: "A <b>bit</b> is ___.", options: ["eight binary digits", "one binary digit: 0 or 1", "one hex digit", "a decimal digit from 0 to 9"], answer: 1,
          why: "bit = binary digit, with only two values: 0 or 1." },
        { q: "How do you say <b>2⁸</b>?", options: ["two eight", "two to the power of eight", "two times eight", "two squared eight"], answer: 1,
          why: "two to the power of eight, or two to the eighth." }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium",
      intro: "Each sentence has <b>one</b> error. Tap the wrong word. If the error is a group of words, tap each word in it.",
      items: [
        { text: "Binary uses only two digits: 0 and 2.", wrong: "2", fix: "1",
          why: "Binary digits are 0 and 1." },
        { text: "Octal uses the digits 0 to 9.", wrong: "9", fix: "7",
          why: "Octal (base 8) uses only 0–7." },
        { text: "One hex digit corresponds to eight bits.", wrong: "eight", accept: ["eight bits"], fix: "four",
          why: "16 = 2⁴, so one hexadecimal digit represents exactly four bits." },
        { text: "Each position in binary is worth twice as much as the position to its left.", wrong: "left", accept: ["its left"], fix: "right",
          why: "Each place value is twice the one to its <b>right</b>: 1, 2, 4, 8, 16…" },
        { text: "The leftmost bit is called the least significant bit.", wrong: "least", accept: ["least significant"], fix: "most",
          why: "Leftmost = most significant bit (MSB); rightmost = least significant bit (LSB)." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard",
      intro: "Number-system terms from this lecture.",
      words: [
        { word: "binary", clue: "Base 2" },
        { word: "octal", clue: "Base 8: used for Linux file permissions" },
        { word: "hexadecimal", clue: "Base 16" },
        { word: "radix", clue: "Another word for the base of a number system" },
        { word: "exponent", clue: "In 2³, the 3: how many times a number is multiplied by itself" },
        { word: "transistor", clue: "A tiny switch inside a processor with two states: on or off" },
        { word: "octet", clue: "8 bits, in networking" },
        { word: "notation", clue: "The way a number is written to show its base, e.g. 0x2F or 1011₂" },
        { word: "reliable", clue: "Able to be trusted to work well: detecting two states is easier and more ___" }
      ]
    },
    {
      type: "sort", name: "Which system?", level: "Hard",
      intro: "Sort each number by the system it is written in.",
      groups: ["Decimal", "Binary", "Octal", "Hexadecimal"],
      items: [
        { t: "250₁₀", g: 0, why: "The subscript 10." },
        { t: "192.168.1.10", g: 0, why: "An address of four decimal numbers; only digits 0–9." },
        { t: "0b1101", g: 1, why: "The prefix 0b." },
        { t: "1010₂", g: 1, why: "The subscript 2." },
        { t: "chmod 644", g: 2, why: "chmod permission codes are octal." },
        { t: "17₈", g: 2, why: "The subscript 8." },
        { t: "0x1A", g: 3, why: "The prefix 0x, and the letter A." },
        { t: "#00FF00", g: 3, why: "A colour code with #." },
        { t: "9F", g: 3, why: "The letter F can only be a hex digit." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme",
      intro: "Precise questions. Read every option before you choose.",
      items: [
        { q: "What is binary <b>1011</b> in decimal?", options: ["3", "11", "13", "1011"], answer: 1,
          why: "1 × 8 + 0 × 4 + 1 × 2 + 1 × 1 = 11." },
        { q: "What is hex <b>2F</b> in decimal?", options: ["32", "47", "215", "31"], answer: 1,
          why: "2 × 16 + 15 = 47 (F = 15)." },
        { q: "Binary <b>11001000</b> written in hex is ___.", options: ["C8", "8C", "200", "E8"], answer: 0,
          why: "Split into four-bit groups: 1100 = 12 = C, 1000 = 8 → C8 (= 12 × 16 + 8 = 200)." },
        { q: "Why do computers use binary rather than decimal?", options: ["Binary numbers are shorter than decimal numbers.", "Transistors act as switches with two states, and two states are easier and more reliable to detect than ten voltage levels.", "Programmers prefer it to hex.", "Octal was too slow."], answer: 1,
          why: "The reason is physical: two states (on/off) are easier and more reliable to detect." },
        { q: "Why do programmers often write binary numbers in hexadecimal?", options: ["Because computers cannot process binary.", "Because hex is a short form of binary: one hex digit corresponds to four bits, so long binary numbers become easy to read.", "Because hex uses fewer digits than binary.", "Because hex is used for Linux file permissions."], answer: 1,
          why: "Computers work in binary; hex makes it readable for people (16 = 2⁴)." },
        { q: "How should <b>1011₂</b> be read aloud?", options: ["one thousand and eleven", "one-zero-one-one, base two", "eleven, base two", "one-oh-one-one"], answer: 1,
          why: "Say binary digit by digit, and say <i>zero</i>, not <i>oh</i>." }
      ]
    }
  ]
};
