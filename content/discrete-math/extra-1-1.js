window.EXTRA = {
  "code": "1.1",
  "chapter": 1,
  "part": 1,
  "rounds": [
    {
      "type": "choice",
      "mode": "sprint",
      "name": "Truth Table Sprint",
      "level": "Easy",
      "intro": "Fill the missing output in each truth-table row.",
      "items": [
        {
          "q": "P = T, Q = T. Find P ⊕ Q.",
          "inputs": [
            "T",
            "T"
          ],
          "formula": "P ⊕ Q",
          "options": [
            "T",
            "F"
          ],
          "answer": 1,
          "why": "XOR excludes the row where both inputs are true."
        },
        {
          "q": "P = T, Q = F. Find P → Q.",
          "inputs": [
            "T",
            "F"
          ],
          "formula": "P → Q",
          "options": [
            "T",
            "F"
          ],
          "answer": 1,
          "why": "A true hypothesis has a false conclusion."
        },
        {
          "q": "P = F, Q = F. Find P ↔ Q.",
          "inputs": [
            "F",
            "F"
          ],
          "formula": "P ↔ Q",
          "options": [
            "T",
            "F"
          ],
          "answer": 0,
          "why": "Both sides agree."
        },
        {
          "q": "P = F, Q = T. Find P ∨ Q.",
          "inputs": [
            "F",
            "T"
          ],
          "formula": "P ∨ Q",
          "options": [
            "T",
            "F"
          ],
          "answer": 0,
          "why": "The second input is true."
        },
        {
          "q": "P = T, Q = F. Find P ∧ Q.",
          "inputs": [
            "T",
            "F"
          ],
          "formula": "P ∧ Q",
          "options": [
            "T",
            "F"
          ],
          "answer": 1,
          "why": "AND needs two true inputs."
        },
        {
          "q": "P = F, Q = T. Find ¬P.",
          "inputs": [
            "F",
            "T"
          ],
          "formula": "¬P",
          "options": [
            "T",
            "F"
          ],
          "answer": 0,
          "why": "Negation flips the false first input."
        }
      ]
    },
    {
      "type": "choice",
      "name": "Practice 1",
      "level": "Review",
      "intro": "Choose the answer that fits each statement or expression.",
      "items": [
        {
          "topic": "Propositions",
          "q": "Is “1 + 1 = 4” a proposition?",
          "options": [
            "No",
            "Yes"
          ],
          "answer": 1,
          "why": "A declarative statement can be true or false."
        },
        {
          "topic": "Propositions",
          "q": "Is “Today is Thursday.” a proposition?",
          "options": [
            "Yes",
            "No"
          ],
          "answer": 0,
          "why": "A declarative statement can be true or false."
        },
        {
          "topic": "Propositions",
          "q": "Is “Water boils at 50°C.” a proposition?",
          "options": [
            "No",
            "Yes"
          ],
          "answer": 1,
          "why": "A declarative statement can be true or false."
        },
        {
          "topic": "Propositions",
          "q": "Is “1 + x = 4” a proposition?",
          "options": [
            "Yes",
            "No"
          ],
          "answer": 1,
          "why": "The expression cannot be assigned a truth value as written."
        },
        {
          "topic": "Propositions",
          "q": "Is “Close the door.” a proposition?",
          "options": [
            "Yes",
            "No"
          ],
          "answer": 1,
          "why": "The expression cannot be assigned a truth value as written."
        },
        {
          "topic": "Propositions",
          "q": "Is “What is your name?” a proposition?",
          "options": [
            "Yes",
            "No"
          ],
          "answer": 1,
          "why": "The expression cannot be assigned a truth value as written."
        },
        {
          "topic": "Negation",
          "q": "What is the negation of 3 + 3 &gt; 6?",
          "options": [
            "3 + 3 &lt; 6",
            "3 + 3 ≤ 6"
          ],
          "answer": 1,
          "why": "Negating greater-than includes equality."
        }
      ]
    },
    {
      "type": "choice",
      "name": "Practice 2",
      "level": "Review",
      "intro": "Choose the answer that fits each statement or expression.",
      "items": [
        {
          "topic": "Truth tables",
          "q": "Find the final column of (P ∧ Q) ∨ ¬P in the order TT, TF, FT, FF.",
          "options": [
            "T, F, T, T",
            "T, T, F, T"
          ],
          "answer": 0,
          "why": "If P is false, ¬P is true. If P is true, the formula equals Q."
        },
        {
          "topic": "Truth tables",
          "q": "Find the value of P ∨ Q ∧ ¬R ↔ P when P = T, Q = F and R = F.",
          "options": [
            "T",
            "F"
          ],
          "answer": 0,
          "why": "Negate first, then AND, then OR, and finally compare T ↔ T."
        },
        {
          "topic": "Translation",
          "q": "Translate: If you are a computer science major (P) or are not a freshman (¬Q), you can access the Internet in the lab (R).",
          "options": [
            "R → (P ∨ ¬Q)",
            "(P ∨ ¬Q) → R"
          ],
          "answer": 1,
          "why": "The connective and its direction give (P ∨ ¬Q) → R."
        },
        {
          "topic": "Translation",
          "q": "Translate: You watch television if and only if your mind decays.",
          "options": [
            "P ↔ Q",
            "P → Q"
          ],
          "answer": 0,
          "why": "The connective and its direction give P ↔ Q."
        },
        {
          "topic": "Translation",
          "q": "Translate: You got an A but did not do every exercise.",
          "options": [
            "P ∧ ¬Q",
            "P ∨ ¬Q"
          ],
          "answer": 0,
          "why": "The connective and its direction give P ∧ ¬Q."
        },
        {
          "topic": "Translation",
          "q": "Translate: It is hot if and only if you buy ice cream.",
          "options": [
            "P ↔ Q",
            "P → Q"
          ],
          "answer": 0,
          "why": "The connective and its direction give P ↔ Q."
        },
        {
          "topic": "Translation",
          "q": "Translate: You got an A only if you did every exercise.",
          "options": [
            "Q → P",
            "P → Q"
          ],
          "answer": 1,
          "why": "The connective and its direction give P → Q."
        }
      ]
    },
    {
      "type": "choice",
      "name": "Practice 3",
      "level": "Review",
      "intro": "Choose the answer that fits each statement or expression.",
      "items": [
        {
          "topic": "Translation",
          "q": "Translate: You do every exercise (Q) only if you got an A (P).",
          "options": [
            "Q → P",
            "P → Q"
          ],
          "answer": 0,
          "why": "The connective and its direction give Q → P."
        },
        {
          "topic": "Translation",
          "q": "Translate: You got an A if you did every exercise.",
          "options": [
            "P → Q",
            "Q → P"
          ],
          "answer": 1,
          "why": "The connective and its direction give Q → P."
        },
        {
          "topic": "Translation",
          "q": "Translate: If you got an A (P), you do every exercise (Q).",
          "options": [
            "P → Q",
            "Q → P"
          ],
          "answer": 0,
          "why": "The connective and its direction give P → Q."
        },
        {
          "topic": "Translation",
          "q": "Translate: Unless you did not get an A (¬P), you will do every exercise (Q).",
          "options": [
            "P → Q",
            "Q → P"
          ],
          "answer": 0,
          "why": "The connective and its direction give P → Q."
        },
        {
          "topic": "Bit operations",
          "q": "What is the length of the bit string 101010011?",
          "options": [
            "8",
            "9"
          ],
          "answer": 1,
          "why": "Count the individual bits."
        },
        {
          "topic": "Bit operations",
          "q": "Find 01 1011 0110 OR 11 0001 1101.",
          "options": [
            "11 1011 1111",
            "01 0001 0100"
          ],
          "answer": 0,
          "why": "Apply OR to each pair of aligned bits."
        },
        {
          "topic": "Bit operations",
          "q": "Find 01 1011 0110 AND 11 0001 1101.",
          "options": [
            "01 0001 0100",
            "11 1011 1111"
          ],
          "answer": 0,
          "why": "Apply AND to each pair of aligned bits."
        }
      ]
    },
    {
      "type": "choice",
      "name": "Practice 4",
      "level": "Review",
      "intro": "Choose the answer that fits each statement or expression.",
      "items": [
        {
          "topic": "Bit operations",
          "q": "Find 01 1011 0110 XOR 11 0001 1101.",
          "options": [
            "10 1010 1011",
            "11 1011 1111"
          ],
          "answer": 0,
          "why": "Apply XOR to each pair of aligned bits."
        },
        {
          "topic": "Bit operations",
          "q": "Find NOT (01 1011 0110).",
          "options": [
            "10 0100 1001",
            "10 1010 1011"
          ],
          "answer": 0,
          "why": "Flip every bit."
        }
      ]
    }
  ]
};
