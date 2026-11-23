window.EXTRA = {
  code: "5.1",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy", intro: "Choose the best answer.", draw: 5,
      items: [
        { q: "How many binary bits equal <b>one octal digit</b>?", options: ["2 bits", "3 bits", "4 bits", "8 bits"], answer: 1, why: "8 = 2³, so 1 octal digit = <b>3 bits</b>.", topic: "key facts" },
        { q: "In base 8, what is the third place value from the right (<span class='mono'>8²</span>)?", options: ["16", "32", "64", "512"], answer: 2, why: "Base-8 place values from right to left are 1, 8, <b>64</b>, 512, 4,096.", topic: "key facts" },
        { q: "What is the hexadecimal digit <b>E</b> worth in decimal?", options: ["12", "13", "14", "15"], answer: 2, why: "A = 10, B = 11, C = 12, D = 13, <b>E = 14</b>, F = 15.", topic: "key facts" },
        { q: "In binary subtraction, borrowing 1 from the next column adds how much?", options: ["1", "2", "8", "10"], answer: 1, why: "Borrowing 1 always adds the <b>base</b>: in binary, 1 borrow = <b>2</b>.", topic: "arithmetic rules" },
        { q: "In hexadecimal subtraction, a <b>0</b> that has already lent becomes…", options: ["9", "7", "F", "E"], answer: 2, why: "0 borrows 16 and lends 1, leaving 15 = <b>F</b>.", topic: "hex arithmetic" },
        { q: "What is <span class='mono'>3F₁₆</span> in decimal?", options: ["53", "63", "49", "79"], answer: 1, why: "3 × 16 + 15 × 1 = 48 + 15 = <b>63</b>.", topic: "hex conversions" },
        { q: "What is <span class='mono'>1110011₂</span> in decimal?", options: ["113", "115", "119", "123"], answer: 1, why: "64 + 32 + 16 + 2 + 1 = <b>115</b>.", topic: "binary conversions" }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium", intro: "Each sentence has one mistake. Tap it, then check the fix.",
      items: [
        { text: "To convert binary to octal, split the bits into groups of four from the right.", wrong: "four", fix: "three", why: "Octal is base 8 (2³), so one octal digit equals <b>three</b> bits." },
        { text: "In octal addition, carry 1 whenever a column sum reaches ten or more.", wrong: "ten", fix: "eight", why: "In octal (base 8), carry 1 when a column sum is <b>eight</b> or more and write sum − 8." },
        { text: "In hexadecimal subtraction, borrowing 1 from the next column adds ten to the digit.", wrong: "ten", fix: "sixteen", why: "Borrowing 1 always adds the base: in hexadecimal, 1 borrow is worth <b>sixteen</b>." },
        { text: "When converting octal to binary, drop all inner zeros to keep the answer short.", wrong: "inner", fix: "leading", why: "Keep all inner zeros so every digit keeps its 3 bits; drop only <b>leading</b> zeros." },
        { text: "In binary subtraction, a zero that has lent to its neighbour becomes nine.", wrong: "nine", fix: "one", why: "In base 2, a lending 0 borrows 2 and keeps 2 − 1 = <b>one</b>." },
        { text: "Always check a base-8 or base-16 calculation by converting the final answer to octal.", wrong: "octal", fix: "decimal", why: "Check every conversion and base calculation in <b>decimal</b>." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard", intro: "Fill in the words from this lecture.",
      words: [
        { word: "CARRY", clue: "Send 1 to the next column when a sum reaches the base" },
        { word: "BORROW", clue: "Take 1 worth the base from the next column when subtracting" },
        { word: "OCTAL", clue: "Base-8 number system where each digit equals 3 bits" },
        { word: "REGROUP", clue: "Split binary bits into new group sizes for octal ↔ hex" },
        { word: "SUBSCRIPT", clue: "Small number like ₂, ₈ or ₁₆ that shows the base" },
        { word: "COLUMN", clue: "Add and subtract one ___ at a time from right to left" },
        { word: "CHECK", clue: "Verify every answer in decimal at the end" }
      ]
    },
    {
      type: "sort", name: "Which method?", level: "Hard", intro: "Put each step under the method it belongs to.",
      groups: ["To decimal", "Octal ↔ hex (via binary)", "Add & subtract"],
      items: [
        { t: "Multiply each digit by powers of 2, 8 or 16.", g: 0, why: "To decimal: multiply every digit by its place value and add." },
        { t: "Change hex letters A–F to 10–15 before multiplying.", g: 0, why: "Hex → decimal turns letters into numbers first (e.g. C = 12)." },
        { t: "Keep the powers of 2 where the bit is 1.", g: 0, why: "Binary → decimal adds the place values of the 1-bits." },
        { t: "Expand each octal digit into 3 bits first.", g: 1, why: "Octal → hex starts by writing 3 bits per octal digit." },
        { t: "Expand each hex digit into 4 bits first.", g: 1, why: "Hex → octal starts by writing 4 bits per hex digit." },
        { t: "Regroup the binary string from the right with leading zeros.", g: 1, why: "Regrouping in 4s (for hex) or 3s (for octal) completes the bridge." },
        { t: "Work from the right-hand column to the left.", g: 2, why: "Column addition and subtraction always start at the units column." },
        { t: "Carry 1 when a column sum reaches the base.", g: 2, why: "Write sum − base and carry 1 to the next column left." },
        { t: "A 0 that has lent becomes base − 1 (1, 7, 9 or F).", g: 2, why: "Borrowing across zeros leaves base − 1 in every lending zero." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme", intro: "Precise worked questions. Calculate and check in decimal before choosing.", draw: 5,
      items: [
        { q: "Convert <span class='mono'>2F₁₆</span> to octal (the exit question).", options: ["27₈", "47₈", "57₈", "75₈"], answer: 2, why: "2F₁₆ → 0010 1111₂ → regroup in 3s: 101 111 → <b>57₈</b> (check: 47).", topic: "hex conversions" },
        { q: "Calculate <span class='mono'>10111₂ + 1101₂</span>.", options: ["100010₂", "100100₂", "101100₂", "110100₂"], answer: 1, why: "23 + 13 = 36 = 32 + 4 = <b>100100₂</b>.", topic: "binary arithmetic" },
        { q: "Calculate <span class='mono'>603₈ − 275₈</span>.", options: ["306₈", "316₈", "406₈", "326₈"], answer: 0, why: "Borrow 8: 11−5=6, 7−7=0, 5−2=3 → <b>306₈</b> (check: 387 − 189 = 198).", topic: "octal arithmetic" },
        { q: "Calculate <span class='mono'>7C₁₆ + 9A₁₆</span>.", options: ["106₁₆", "116₁₆", "126₁₆", "F6₁₆"], answer: 1, why: "C(12)+A(10)=22=16+6 (carry 1); 7+9+1=17=16+1 (carry 1) → <b>116₁₆</b> (check: 124 + 154 = 278).", topic: "hex arithmetic" },
        { q: "Calculate <span class='mono'>D02₁₆ − 4B7₁₆</span>.", options: ["84B₁₆", "85B₁₆", "94B₁₆", "83B₁₆"], answer: 0, why: "Col 1: 18−7=11(B); Col 2: 15−11=4; Col 3: 12−4=8 → <b>84B₁₆</b> (check: 3,330 − 1,207 = 2,123).", topic: "hex arithmetic" },
        { q: "Convert <span class='mono'>7D2₁₆</span> to octal through binary.", options: ["3722₈", "3622₈", "7322₈", "3712₈"], answer: 0, why: "0111 1101 0010₂ → regroup in 3s: 011 111 010 010 → <b>3722₈</b> (check: 2,002).", topic: "hex conversions" },
        { q: "Calculate <span class='mono'>3756₈ + 1427₈</span>.", options: ["5305₈", "5405₈", "5415₈", "4405₈"], answer: 1, why: "6+7=13(5 c1), 5+2+1=8(0 c1), 7+4+1=12(4 c1), 3+1+1=5 → <b>5405₈</b> (check: 2,030 + 791 = 2,821).", topic: "octal arithmetic" }
      ]
    }
  ]
};
