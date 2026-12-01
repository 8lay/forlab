window.EXTRA = {
  "code": "1.2",
  "chapter": 1,
  "part": 2,
  "rounds": [
    {
      "type": "choice",
      "mode": "sprint",
      "name": "Truth Table Sprint",
      "level": "Easy",
      "intro": "Fill the missing output in each truth-table row.",
      "items": [
        {
          "q": "P = T, Q = F. Find P ∨ ¬P.",
          "inputs": [
            "T",
            "F"
          ],
          "formula": "P ∨ ¬P",
          "options": [
            "T",
            "F"
          ],
          "answer": 0,
          "why": "One of P and its negation is always true."
        },
        {
          "q": "P = F, Q = T. Find P ∧ ¬P.",
          "inputs": [
            "F",
            "T"
          ],
          "formula": "P ∧ ¬P",
          "options": [
            "T",
            "F"
          ],
          "answer": 1,
          "why": "P and its negation cannot both hold."
        },
        {
          "q": "P = T, Q = F. Find ¬P ∨ Q.",
          "inputs": [
            "T",
            "F"
          ],
          "formula": "¬P ∨ Q",
          "options": [
            "T",
            "F"
          ],
          "answer": 1,
          "why": "Both disjuncts are false."
        },
        {
          "q": "P = F, Q = F. Find ¬(P ∨ Q).",
          "inputs": [
            "F",
            "F"
          ],
          "formula": "¬(P ∨ Q)",
          "options": [
            "T",
            "F"
          ],
          "answer": 0,
          "why": "Negating the false disjunction gives true."
        }
      ]
    },
    {
      "type": "sort",
      "mode": "builder",
      "name": "Proof & Inference Builder",
      "level": "Medium",
      "intro": "Rebuild the equivalence proof for (P ∧ Q) → (P ∨ Q).",
      "groups": [
        "1 · Eliminate the implication",
        "2 · De Morgan’s law",
        "3 · Regroup",
        "4 · Complement",
        "5 · Idempotence"
      ],
      "items": [
        {
          "t": "¬(P ∧ Q) ∨ (P ∨ Q)",
          "g": 0,
          "why": "Replace the outer arrow."
        },
        {
          "t": "(¬P ∨ ¬Q) ∨ (P ∨ Q)",
          "g": 1,
          "why": "Distribute the negation."
        },
        {
          "t": "(¬P ∨ P) ∨ (¬Q ∨ Q)",
          "g": 2,
          "why": "Bring complementary terms together."
        },
        {
          "t": "T ∨ T",
          "g": 3,
          "why": "Each complementary pair is true."
        },
        {
          "t": "T",
          "g": 4,
          "why": "True OR true is true."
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
          "topic": "Classification",
          "q": "Classify P ∨ ¬P.",
          "options": [
            "Tautology",
            "Contingency"
          ],
          "answer": 0,
          "why": "Every row is true."
        },
        {
          "topic": "Classification",
          "q": "Classify P ∧ ¬P.",
          "options": [
            "Contradiction",
            "Contingency"
          ],
          "answer": 0,
          "why": "Every row is false."
        },
        {
          "topic": "Classification",
          "q": "Classify P → Q.",
          "options": [
            "Contingency",
            "Tautology"
          ],
          "answer": 0,
          "why": "TF makes the conditional false and TT makes it true."
        },
        {
          "topic": "Logical equivalence",
          "q": "Use the logical equivalence rules to simplify P ∧ T.",
          "options": [
            "P",
            "T"
          ],
          "answer": 0,
          "why": "The expression and P agree on every input assignment."
        },
        {
          "topic": "Logical equivalence",
          "q": "Use the logical equivalence rules to simplify P ∨ F.",
          "options": [
            "F",
            "P"
          ],
          "answer": 1,
          "why": "The expression and P agree on every input assignment."
        },
        {
          "topic": "Logical equivalence",
          "q": "Use the logical equivalence rules to simplify P ∧ F.",
          "options": [
            "F",
            "P"
          ],
          "answer": 0,
          "why": "The expression and F agree on every input assignment."
        },
        {
          "topic": "Logical equivalence",
          "q": "Use the logical equivalence rules to simplify P ∨ T.",
          "options": [
            "P",
            "T"
          ],
          "answer": 1,
          "why": "The expression and T agree on every input assignment."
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
          "topic": "Logical equivalence",
          "q": "Use the logical equivalence rules to simplify P ∨ P.",
          "options": [
            "P",
            "T"
          ],
          "answer": 0,
          "why": "The expression and P agree on every input assignment."
        },
        {
          "topic": "Logical equivalence",
          "q": "Use the logical equivalence rules to simplify P ∧ P.",
          "options": [
            "P",
            "F"
          ],
          "answer": 0,
          "why": "The expression and P agree on every input assignment."
        },
        {
          "topic": "Logical equivalence",
          "q": "Use the logical equivalence rules to simplify ¬(¬P).",
          "options": [
            "P",
            "¬P"
          ],
          "answer": 0,
          "why": "The expression and P agree on every input assignment."
        },
        {
          "topic": "Logical equivalence",
          "q": "Use the logical equivalence rules to simplify P ∨ (P ∧ Q).",
          "options": [
            "P",
            "Q"
          ],
          "answer": 0,
          "why": "The expression and P agree on every input assignment."
        },
        {
          "topic": "Logical equivalence",
          "q": "Use the logical equivalence rules to simplify P ∧ (P ∨ Q).",
          "options": [
            "Q",
            "P"
          ],
          "answer": 1,
          "why": "The expression and P agree on every input assignment."
        },
        {
          "topic": "Logical equivalence",
          "q": "Use the logical equivalence rules to simplify ¬(P ∧ Q).",
          "options": [
            "¬P ∧ ¬Q",
            "¬P ∨ ¬Q"
          ],
          "answer": 1,
          "why": "The expression and ¬P ∨ ¬Q agree on every input assignment."
        },
        {
          "topic": "Logical equivalence",
          "q": "Use the logical equivalence rules to simplify ¬(P ∨ Q).",
          "options": [
            "¬P ∨ ¬Q",
            "¬P ∧ ¬Q"
          ],
          "answer": 1,
          "why": "The expression and ¬P ∧ ¬Q agree on every input assignment."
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
          "topic": "Logical equivalence",
          "q": "Use the logical equivalence rules to simplify P ∧ (Q ∨ R).",
          "options": [
            "(P ∧ Q) ∨ (P ∧ R)",
            "(P ∧ Q) ∧ (P ∧ R)"
          ],
          "answer": 0,
          "why": "The expression and (P ∧ Q) ∨ (P ∧ R) agree on every input assignment."
        },
        {
          "topic": "Logical equivalence",
          "q": "Use the logical equivalence rules to simplify P → Q.",
          "options": [
            "P ∨ ¬Q",
            "¬P ∨ Q"
          ],
          "answer": 1,
          "why": "The expression and ¬P ∨ Q agree on every input assignment."
        },
        {
          "topic": "Logical equivalence",
          "q": "Use the logical equivalence rules to simplify P ↔ Q.",
          "options": [
            "(P ∧ ¬Q) ∨ (¬P ∧ Q)",
            "(P ∧ Q) ∨ (¬P ∧ ¬Q)"
          ],
          "answer": 1,
          "why": "The expression and (P ∧ Q) ∨ (¬P ∧ ¬Q) agree on every input assignment."
        },
        {
          "topic": "Logical equivalence",
          "q": "Use the logical equivalence rules to simplify ¬(P ∨ (¬P ∧ Q)).",
          "options": [
            "¬P ∧ ¬Q",
            "¬P ∨ ¬Q"
          ],
          "answer": 0,
          "why": "The expression and ¬P ∧ ¬Q agree on every input assignment."
        },
        {
          "topic": "Classification",
          "q": "Classify (P ∧ Q) → (P ∨ Q).",
          "options": [
            "Contingency",
            "Tautology"
          ],
          "answer": 1,
          "why": "If both are true, at least one is true."
        },
        {
          "topic": "Tautology",
          "q": "Determine whether (¬P ∧ (P → Q)) → ¬Q is a tautology.",
          "options": [
            "Yes",
            "No"
          ],
          "answer": 1,
          "why": "P = F and Q = T makes its antecedent true and its conclusion false."
        },
        {
          "topic": "Tautology",
          "q": "Determine whether (¬Q ∧ (P → Q)) → ¬P is a tautology.",
          "options": [
            "Yes",
            "No"
          ],
          "answer": 0,
          "why": "If Q is false but P → Q is true, P must be false."
        }
      ]
    }
  ]
};
