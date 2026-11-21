window.EXTRA = {
  code: "4.2",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy", intro: "Choose the best answer.", draw: 5,
      items: [
        { q: "Four bits make one…", options: ["byte", "nibble", "octet", "kilobyte"], answer: 1, why: "A nibble is 4 bits: one hex digit.", topic: "units" },
        { q: "In <b>50 MB</b>, the capital <b>B</b> stands for…", options: ["bit", "binary", "byte", "base"], answer: 2, why: "Capital B = byte; small b = bit.", topic: "units" },
        { q: "<b>1 KiB</b> is…", options: ["1,000 bytes", "1,024 bytes", "1,000 bits", "1,024 bits"], answer: 1, why: "KiB is the binary prefix: 1,024 bytes. KB is 1,000 bytes.", topic: "units" },
        { q: "The hex digit <b>D</b> is worth…", options: ["13", "14", "12", "4"], answer: 0, why: "A = 10, B = 11, C = 12, D = 13: 1101 = D.", topic: "binary and hex" },
        { q: "An IPv4 address such as 192.168.1.10 is made of…", options: ["two bytes", "four bits", "four bytes", "ten digits"], answer: 2, why: "Four bytes (octets); each part is 0–255.", topic: "one byte" },
        { q: "The largest number one byte can hold is…", options: ["256", "255", "128", "100"], answer: 1, why: "11111111 = 255; with 0, that makes 256 values.", topic: "one byte" },
        { q: "To read the remainders of a division by 2, you go…", options: ["from bottom to top", "from top to bottom", "from right to left", "in any order"], answer: 0, why: "Read the remainders from bottom to top.", topic: "decimal to binary" }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium", intro: "Each sentence has one mistake. Tap it, then check the fix.",
      items: [
        { text: "To convert 20 to binary, divide it by 2 and read the remainders from top to bottom.", wrong: "from top to bottom", fix: "from bottom to top", why: "The remainders are read from bottom to top." },
        { text: "Split the bits into groups of four, starting from the left.", wrong: "from the left", fix: "from the right", why: "Groups of four start from the right; leading zeros go on the left." },
        { text: "One byte can represent 255 different values.", wrong: "255", fix: "256", why: "2⁸ = 256 values: 0 to 255." },
        { text: "Twenty divided with two is ten, remainder zero.", wrong: "with", fix: "by", why: "We divide <b>by</b> a number." },
        { text: "In UTF-8, an Arabic letter normally takes four bytes.", wrong: "four", fix: "two", why: "UTF-8 uses one byte for ASCII and two to four for others; an Arabic letter normally takes two." },
        { text: "A download speed of 100 MBps means one hundred megabits per second.", wrong: "MBps", fix: "Mbps", why: "Megabits are written with a small b: Mbps." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard", intro: "Fill in the words from this lecture.",
      words: [
        { word: "NIBBLE", clue: "Four bits; one hex digit" },
        { word: "BYTE", clue: "Eight bits; one character, e.g. A" },
        { word: "REMAINDER", clue: "45 divided by 2 is 22, ___ 1" },
        { word: "QUOTIENT", clue: "Keep dividing by 2 until this is 0" },
        { word: "OCTET", clue: "One of the four bytes in an IPv4 address" },
        { word: "UNICODE", clue: "Gives every character a unique code point" },
        { word: "ASCII", clue: "A 7-bit standard from 1963 with 128 characters" }
      ]
    },
    {
      type: "sort", name: "Which method?", level: "Hard", intro: "Put each step under the conversion it belongs to.",
      groups: ["Binary → decimal", "Decimal → binary", "Binary ↔ hex"],
      items: [
        { t: "Write the place values above the bits.", g: 0, why: "Binary → decimal starts with the place values: 1, 2, 4, 8…" },
        { t: "Add the place values of the 1s.", g: 0, why: "Binary → decimal: add the place values of the positions with a 1." },
        { t: "Check: the answer is smaller than the next place value.", g: 0, why: "The last step of binary → decimal." },
        { t: "Divide by 2 until the quotient is 0.", g: 1, why: "Decimal → binary: divide by 2 repeatedly." },
        { t: "Write each remainder, 0 or 1.", g: 1, why: "Decimal → binary: each division gives one bit." },
        { t: "Read the remainders from bottom to top.", g: 1, why: "Decimal → binary: the last remainder is the leftmost bit." },
        { t: "Split the bits into groups of four.", g: 2, why: "Binary → hex: one hex digit = four bits." },
        { t: "Add leading zeros to make a full group.", g: 2, why: "Binary → hex: 101101 → 0010 1101." },
        { t: "Replace each hex digit with four bits.", g: 2, why: "Hex → binary: 3A → 0011 1010." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme", intro: "Precise questions. Work them out before you choose.", draw: 5,
      items: [
        { q: "Which binary number is the same value as <span class='mono'>0x2A</span>?", options: ["100010", "101000", "101010", "111010"], answer: 2, why: "2 = 0010, A = 1010 → 0010 1010 = 101010 = 42.", topic: "binary and hex" },
        { q: "A photo is <b>2 MB</b>. How many bits is that?", options: ["2,000,000", "16,000,000", "250,000", "16,384,000"], answer: 1, why: "2 MB = 2,000,000 bytes, and each byte is 8 bits: 16,000,000.", topic: "units" },
        { q: "Which colour has the <b>most blue</b>?", options: ["#2040A0", "#10FF80", "#9F0090", "#00A09F"], answer: 0, why: "Blue is the last byte: A0 = 160, 80 = 128, 90 = 144, 9F = 159.", topic: "one byte" },
        { q: "Which decimal number needs <b>exactly 7 bits</b> in binary?", options: ["63", "128", "100", "255"], answer: 2, why: "7 bits cover 64 to 127: 100 = 1100100. 63 needs 6 bits; 128 and 255 need 8.", topic: "decimal to binary" },
        { q: "Which division gives a <b>remainder of 1</b>?", options: ["38 ÷ 2", "77 ÷ 2", "56 ÷ 2", "90 ÷ 2"], answer: 1, why: "Only an odd number leaves 1 when divided by 2: 77 ÷ 2 = 38, remainder 1.", topic: "decimal to binary" },
        { q: "How many hex digits does the value <span class='mono'>1011 0010 0111</span> need?", options: ["12", "4", "3", "2"], answer: 2, why: "12 bits ÷ 4 bits per hex digit = 3 digits (B27).", topic: "binary and hex" },
        { q: "A UTF-8 text has <b>10 ASCII letters</b> and <b>5 Arabic letters</b>. How many bytes does it normally take?", options: ["15", "20", "30", "60"], answer: 1, why: "One byte per ASCII character and normally two per Arabic letter: 10 + 5 × 2 = 20.", topic: "text encoding" }
      ]
    }
  ]
};
