window.LECTURE = {
  "code": "1.2",
  "week": 1,
  "chapter": 1,
  "part": 2,
  "short": "Logical Equivalence",
  "title": "Logical Equivalence",
  "intro": "Two expressions may look different and still agree on every input. Compare their columns, then learn to replace one expression with the other a law at a time.",
  "outcomes": [
    "Classify propositions by their truth-table columns.",
    "Prove equivalence using truth tables and logical laws."
  ],
  "words": [
    "Tautology",
    "Contradiction",
    "Contingency",
    "De Morgan"
  ],
  "prev": {
    "href": "../lecture-1-1/",
    "label": "Chapter 1 · Part 1"
  },
  "next": {
    "href": "../lecture-1-3/",
    "label": "Chapter 1 · Part 3"
  },
  "scenes": [
    {
      "nav": "Logical equivalence",
      "kicker": "Logical Equivalence",
      "title": "Logical equivalence",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Term",
            "Definition",
            "example"
          ],
          "rows": [
            [
              "Tautology",
              "A compound proposition that is always true",
              "P ∨ ¬P"
            ],
            [
              "Contradiction",
              "A compound proposition that is always false",
              "P ∧ ¬P"
            ],
            [
              "Contingency",
              "A compound proposition that is true on some assignments and false on others",
              "P → Q"
            ]
          ]
        },
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "title": "Tautology",
              "html": "<b>P ∨ ¬P</b> is true under every assignment.",
              "tone": "mint"
            },
            {
              "title": "Contradiction",
              "html": "<b>P ∧ ¬P</b> is false under every assignment.",
              "tone": "blue"
            },
            {
              "title": "Contingency",
              "html": "<b>P → Q</b> is true under some assignments and false under others.",
              "tone": "sun"
            }
          ]
        },
        {
          "t": "p",
          "html": "P and Q are <b>logically equivalent</b>, written P ≡ Q or P ⇔ Q, if and only if P ↔ Q is a tautology. Compare the two expression columns on every row, not on one convenient assignment."
        },
        {
          "t": "table",
          "head": [
            "P",
            "Q",
            "P → Q",
            "¬P ∨ Q",
            "Agreement"
          ],
          "rows": [
            [
              "T",
              "T",
              "T",
              "T",
              "T"
            ],
            [
              "T",
              "F",
              "F",
              "F",
              "T"
            ],
            [
              "F",
              "T",
              "T",
              "T",
              "T"
            ],
            [
              "F",
              "F",
              "T",
              "T",
              "T"
            ]
          ]
        },
        {
          "t": "table",
          "head": [
            "P",
            "Q",
            "¬(P ∨ Q)",
            "¬P ∧ ¬Q"
          ],
          "rows": [
            [
              "T",
              "T",
              "F",
              "F"
            ],
            [
              "T",
              "F",
              "F",
              "F"
            ],
            [
              "F",
              "T",
              "F",
              "F"
            ],
            [
              "F",
              "F",
              "T",
              "T"
            ]
          ]
        },
        {
          "t": "p",
          "html": "For a truth-table proof, compute each side independently under the same inputs. In the biconditional column, every matching pair produces T. One F in that final column would disprove the equivalence."
        },
        {
          "t": "guidedExample",
          "title": "Compare whole output columns",
          "idea": "Logical equivalence requires agreement for every input assignment. One matching row is only one part of the check.",
          "rule": "P → Q ≡ ¬P ∨ Q.",
          "example": "Compare the two formulas in row order TT, TF, FT, FF.",
          "steps": [
            {
              "formula": "T, F, T, T",
              "rule": "Evaluate P → Q",
              "why": "Only the row P = T, Q = F makes an implication false."
            },
            {
              "formula": "F, F, T, T",
              "rule": "Evaluate ¬P",
              "why": "Negate P on each row before joining it to Q."
            },
            {
              "formula": "T, F, T, T",
              "rule": "Evaluate ¬P ∨ Q",
              "why": "OR is true wherever either of its inputs is true."
            },
            {
              "formula": "P → Q ≡ ¬P ∨ Q",
              "rule": "Compare",
              "why": "The two final columns match in all four rows."
            }
          ],
          "check": {
            "prompt": "What happens to both formulas when P = T and Q = F?",
            "answer": "Both are false. Equivalent expressions may share a false value as well as a true value."
          },
          "note": "Compare corresponding rows under the same assignments."
        }
      ],
      "visual": {
        "kind": "column",
        "nodes": [
          "P ∨ ¬P: T,T",
          "P ∧ ¬P: F,F",
          "P → Q: mixed"
        ],
        "caption": "A single row evaluates a proposition once. Its whole output column tells you whether it is always true, always false, or sometimes each.",
        "plot": {
          "type": "matrix",
          "rows": [
            [
              "P",
              [
                "T",
                "T",
                "F",
                "F"
              ]
            ],
            [
              "Q",
              [
                "T",
                "F",
                "T",
                "F"
              ]
            ],
            [
              "P → Q",
              [
                "T",
                "F",
                "T",
                "T"
              ]
            ],
            [
              "¬P ∨ Q",
              [
                "T",
                "F",
                "T",
                "T"
              ]
            ]
          ]
        }
      },
      "section": "1.3"
    },
    {
      "nav": "Equivalence laws and worked derivations",
      "kicker": "Logical Equivalence",
      "title": "Equivalence laws and worked derivations",
      "blocks": [
        {
          "t": "lawCards",
          "title": "Logical equivalence rules",
          "items": [
            {
              "name": "Identity",
              "formula": "P ∧ T ≡ P; P ∨ F ≡ P",
              "example": "With P false, F ∧ T stays F."
            },
            {
              "name": "Domination",
              "formula": "P ∨ T ≡ T; P ∧ F ≡ F",
              "example": "With P false, F ∨ T is still T."
            },
            {
              "name": "Idempotent",
              "formula": "P ∨ P ≡ P; P ∧ P ≡ P",
              "example": "With P true, T ∨ T stays T."
            },
            {
              "name": "Negation",
              "formula": "¬P ∨ P ≡ T; ¬P ∧ P ≡ F",
              "example": "With P false, ¬P ∨ P reads T ∨ F, which is T."
            },
            {
              "name": "Double negation",
              "formula": "¬(¬P) ≡ P",
              "example": "With P false, negating twice gives ¬T = F."
            },
            {
              "name": "Commutative",
              "formula": "P ∨ Q ≡ Q ∨ P; P ∧ Q ≡ Q ∧ P",
              "example": "Set P true and Q false: T ∨ F and F ∨ T both give T."
            },
            {
              "name": "Associative",
              "formula": "(P ∨ Q) ∨ R ≡ P ∨ (Q ∨ R); (P ∧ Q) ∧ R ≡ P ∧ (Q ∧ R)",
              "example": "With F, T, F, either grouping of OR gives T."
            },
            {
              "name": "Distributive",
              "formula": "P ∨ (Q ∧ R) ≡ (P ∨ Q) ∧ (P ∨ R); P ∧ (Q ∨ R) ≡ (P ∧ Q) ∨ (P ∧ R)",
              "example": "Set P false and Q,R true: F ∨ (T ∧ T) and (F ∨ T) ∧ (F ∨ T) both give T."
            },
            {
              "name": "De Morgan’s",
              "formula": "¬(P ∨ Q) ≡ ¬P ∧ ¬Q; ¬(P ∧ Q) ≡ ¬P ∨ ¬Q",
              "example": "When P and Q are false, ¬(F ∨ F) and ¬F ∧ ¬F both give T."
            },
            {
              "name": "Absorption",
              "formula": "P ∨ (P ∧ Q) ≡ P; P ∧ (P ∨ Q) ≡ P",
              "example": "With P true, P ∨ (P ∧ Q) stays true for either value of Q."
            }
          ],
          "id": "summary-lab"
        },
        {
          "t": "lawCards",
          "title": "Implication rules",
          "items": [
            {
              "name": "Eliminate the arrow",
              "formula": "P → Q ≡ ¬P ∨ Q",
              "example": "With P true and Q false, both forms are false."
            },
            {
              "name": "Contrapositive",
              "formula": "P → Q ≡ ¬Q → ¬P",
              "example": "If rain implies clouds, no clouds implies no rain."
            },
            {
              "name": "Rewrite OR",
              "formula": "P ∨ Q ≡ ¬P → Q",
              "example": "With P and Q false, F ∨ F and T → F are both false."
            },
            {
              "name": "Rewrite AND",
              "formula": "P ∧ Q ≡ ¬(P → ¬Q)",
              "example": "When P and Q are true, P → ¬Q is false; negating it gives true."
            },
            {
              "name": "Negate an implication",
              "formula": "¬(P → Q) ≡ P ∧ ¬Q",
              "example": "A rainy day without the promised coat is exactly the failing row."
            },
            {
              "name": "Shared hypothesis · AND",
              "formula": "(P → Q) ∧ (P → R) ≡ P → (Q ∧ R)",
              "example": "With P true, both conclusions must hold: Q ∧ R."
            },
            {
              "name": "Shared conclusion · AND",
              "formula": "(Q → R) ∧ (P → R) ≡ (Q ∨ P) → R",
              "example": "When R is false, both Q → R and P → R hold exactly when both P and Q are false. That is also when (Q ∨ P) → R holds."
            },
            {
              "name": "Shared hypothesis · OR",
              "formula": "(P → Q) ∨ (P → R) ≡ P → (Q ∨ R)",
              "example": "With P true, at least one of Q and R must hold for the disjunction to succeed."
            },
            {
              "name": "Shared conclusion · OR",
              "formula": "(Q → R) ∨ (P → R) ≡ (Q ∧ P) → R",
              "example": "With R false, both sides are false exactly when P and Q are both true."
            }
          ]
        },
        {
          "t": "lawCards",
          "title": "Biconditional rules",
          "items": [
            {
              "name": "Two directions",
              "formula": "P ↔ Q ≡ (P → Q) ∧ (Q → P)",
              "example": "If both inputs are false, both arrows are true."
            },
            {
              "name": "Negate both inputs",
              "formula": "P ↔ Q ≡ ¬P ↔ ¬Q",
              "example": "T ↔ F and F ↔ T are both false."
            },
            {
              "name": "Two matching cases",
              "formula": "P ↔ Q ≡ (P ∧ Q) ∨ (¬P ∧ ¬Q)",
              "example": "When both inputs are false, ¬P ∧ ¬Q makes the right side true."
            },
            {
              "name": "Negate one input",
              "formula": "¬(P ↔ Q) ≡ P ↔ ¬Q",
              "example": "Set P true and Q false: ¬(T ↔ F) and T ↔ T both give T."
            }
          ]
        },
        {
          "t": "proofPlayer",
          "title": "Why (P ∧ Q) → (P ∨ Q) is always true",
          "steps": [
            {
              "formula": "¬(P ∧ Q) ∨ (P ∨ Q)",
              "rule": "Implication",
              "why": "Replace A → B by ¬A ∨ B."
            },
            {
              "formula": "(¬P ∨ ¬Q) ∨ (P ∨ Q)",
              "rule": "De Morgan’s law",
              "why": "The negated conjunction becomes a disjunction of negations."
            },
            {
              "formula": "(¬P ∨ P) ∨ (¬Q ∨ Q)",
              "rule": "Associativity and commutativity",
              "why": "Bring each proposition next to its negation."
            },
            {
              "formula": "T ∨ T ≡ T",
              "rule": "Negation and idempotence",
              "why": "Each complementary pair is true, whatever inputs you chose."
            }
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "Worked proof: ¬(P ∨ (¬P ∧ Q)) ≡ ¬P ∧ ¬Q",
          "steps": [
            "¬P ∧ ¬(¬P ∧ Q) — De Morgan’s law.",
            "¬P ∧ (¬(¬P) ∨ ¬Q) — De Morgan’s law.",
            "¬P ∧ (P ∨ ¬Q) — double negation.",
            "(¬P ∧ P) ∨ (¬P ∧ ¬Q) — distributivity.",
            "F ∨ (¬P ∧ ¬Q) — negation.",
            "¬P ∧ ¬Q — identity."
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "Exam check",
          "list": [
            "Test the rewrite <b>¬(P ∨ Q) ≡ ¬P ∧ ¬Q</b> in the FF row. First, P ∨ Q is false, so its negation is true. On the right, each negated operand is true, so their conjunction is also true. In every other row at least one operand is true, so both expressions are false.",
            "A single differing row disproves equivalence.",
            "In an algebraic proof, <b>name the law</b> that justifies each step."
          ]
        },
        {
          "t": "guidedExample",
          "title": "Move a negation inward with a reason for every rewrite",
          "idea": "An equivalence law replaces one expression with another that has the same truth values.",
          "rule": "¬(P ∨ Q) ≡ ¬P ∧ ¬Q and ¬(P ∧ Q) ≡ ¬P ∨ ¬Q.",
          "example": "Simplify ¬(P ∨ (¬P ∧ Q)).",
          "steps": [
            {
              "formula": "¬P ∧ ¬(¬P ∧ Q)",
              "rule": "De Morgan’s law",
              "why": "Negating the outer OR gives AND between the two negated terms."
            },
            {
              "formula": "¬P ∧ (¬(¬P) ∨ ¬Q)",
              "rule": "De Morgan’s law",
              "why": "Apply the conjunction form of the law inside the second term."
            },
            {
              "formula": "¬P ∧ (P ∨ ¬Q)",
              "rule": "Double negation",
              "why": "The two negations on P cancel."
            },
            {
              "formula": "(¬P ∧ P) ∨ (¬P ∧ ¬Q)",
              "rule": "Distributive law",
              "why": "Distribute ¬P across the two alternatives."
            },
            {
              "formula": "F ∨ (¬P ∧ ¬Q)",
              "rule": "Negation law",
              "why": "A proposition and its negation cannot both be true."
            },
            {
              "formula": "¬P ∧ ¬Q",
              "rule": "Identity law",
              "why": "OR with F leaves the other expression."
            }
          ],
          "check": {
            "prompt": "Which law changes ¬(¬P) to P?",
            "answer": "Double negation. The surrounding expression stays in place."
          },
          "note": "De Morgan’s law changes the connective and negates each operand."
        },
        {
          "t": "pick",
          "items": [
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
              "q": "Use the logical equivalence rules to simplify P ∨ T.",
              "options": [
                "P",
                "T"
              ],
              "answer": 1,
              "why": "The expression and T agree on every input assignment."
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
            }
          ]
        }
      ],
      "visual": {
        "kind": "balance",
        "nodes": [
          "¬(P ∨ Q)",
          "≡",
          "¬P ∧ ¬Q"
        ],
        "caption": "To deny an OR, both alternatives must fail. De Morgan’s law changes the connective and negates each operand, giving exactly the same truth values."
      },
      "section": "1.3"
    },
    {
      "nav": "Worked practice",
      "title": "Worked practice",
      "kicker": "Logical Equivalence",
      "blocks": [
        {
          "t": "reveal",
          "cta": "Show solution",
          "items": [
            {
              "q": "Use a truth table to verify the distributive law P ∧ (Q ∨ R) ≡ (P ∧ Q) ∨ (P ∧ R).",
              "a": "In row order TTT, TTF, TFT, TFF, FTT, FTF, FFT, FFF, P ∧ (Q ∨ R) and (P ∧ Q) ∨ (P ∧ R) both yield T, T, T, F, F, F, F, F."
            },
            {
              "q": "Show that ¬(¬P) and P are logically equivalent.",
              "a": "At P = T, ¬P = F and ¬(¬P) = T. At P = F, ¬P = T and ¬(¬P) = F. The columns match."
            },
            {
              "q": "Use truth tables to verify the absorption laws.",
              "a": "For (P,Q) = (T,T), (T,F), (F,T), (F,F), each of P ∨ (P ∧ Q), P ∧ (P ∨ Q), and P yields T, T, F, F. Both absorption laws hold because their output columns match P."
            }
          ]
        },
        {
          "t": "pick",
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
      ],
      "visual": {
        "kind": "fork",
        "nodes": [
          "P = F",
          "P = T",
          "P ∧ (Q ∨ R)"
        ],
        "caption": "Split the distributive law by the value of P. If P is false both sides vanish; if P is true both sides reduce to Q ∨ R. Those two cases exhaust the table."
      },
      "section": "1.3"
    },
    {
      "nav": "Key terms",
      "title": "Key terms",
      "kicker": "Bilingual glossary",
      "blocks": [
        {
          "t": "glossary",
          "items": [
            {
              "term": "tautology",
              "ar": "تحصيل حاصل",
              "def": "A compound proposition that is always true.",
              "ex": "P ∨ ¬P.",
              "cls": "logic term"
            },
            {
              "term": "contradiction",
              "ar": "تناقض منطقي",
              "def": "A compound proposition that is always false.",
              "ex": "P ∧ ¬P.",
              "cls": "logic term"
            }
          ]
        }
      ],
      "extra": true,
      "visual": {
        "kind": "chain",
        "nodes": [
          "All T",
          "All F",
          "Mixed"
        ],
        "caption": "Scan an entire output column before naming its class. Both “always” claims require every row."
      }
    },
    {
      "nav": "Summary",
      "title": "Summary",
      "kicker": "Review",
      "blocks": [
        {
          "t": "list",
          "items": [
            "An always-true formula is a tautology.",
            "An always-false formula is a contradiction.",
            "Compare corresponding rows or use equivalence laws to prove two formulas equivalent."
          ]
        },
        {
          "t": "cards",
          "items": [
            {
              "title": "Exit question",
              "html": "Which law justifies the first move?"
            },
            {
              "title": "After class",
              "html": "Simplify ¬(P ∨ (¬P ∧ Q)) again. Write the law beside each equality and verify both final columns."
            }
          ],
          "cols": 2
        }
      ],
      "extra": true,
      "visual": {
        "kind": "balance",
        "nodes": [
          "P → Q",
          "≡",
          "¬P ∨ Q"
        ],
        "caption": "Both sides fail on exactly one input pair: P true and Q false. Agreement on every other row completes the equivalence.",
        "plot": {
          "type": "matrix",
          "rows": [
            [
              "P",
              [
                "T",
                "T",
                "F",
                "F"
              ]
            ],
            [
              "Q",
              [
                "T",
                "F",
                "T",
                "F"
              ]
            ],
            [
              "P → Q",
              [
                "T",
                "F",
                "T",
                "T"
              ]
            ],
            [
              "¬P ∨ Q",
              [
                "T",
                "F",
                "T",
                "T"
              ]
            ]
          ]
        },
        "interaction": {
          "type": "equivalence",
          "caption": "Compare both expressions in row order TT, TF, FT, FF. Every rewrite leaves the output column unchanged.",
          "rhs": "¬P ∧ ¬Q",
          "steps": [
            [
              "Negate the OR",
              "¬(P ∨ Q)",
              "The whole OR is false only when neither input is true."
            ],
            [
              "Apply De Morgan’s law",
              "(¬P) ∧ (¬Q)",
              "Negate each operand and change OR to AND."
            ],
            [
              "Compare outputs",
              "¬P ∧ ¬Q",
              "Both sides are true only when P and Q are false."
            ]
          ]
        }
      }
    }
  ],
  "quizSize": 10,
  "quiz": [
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
      "q": "Use the logical equivalence rules to simplify ¬(P ∨ Q).",
      "options": [
        "¬P ∨ ¬Q",
        "¬P ∧ ¬Q"
      ],
      "answer": 1,
      "why": "The expression and ¬P ∧ ¬Q agree on every input assignment."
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
      "q": "Determine whether (¬Q ∧ (P → Q)) → ¬P is a tautology.",
      "options": [
        "Yes",
        "No"
      ],
      "answer": 0,
      "why": "If Q is false but P → Q is true, P must be false."
    }
  ],
  "summaryPage": "summary/",
  "summaryDeck": [
    {
      "t": "flip",
      "title": "Recall an equivalence",
      "kicker": "Review",
      "items": [
        [
          "Tautology",
          "Always true"
        ],
        [
          "Contradiction",
          "Always false"
        ],
        [
          "Contingency",
          "True for some, false for others"
        ],
        [
          "De Morgan",
          "¬(P ∨ Q) ≡ ¬P ∧ ¬Q"
        ]
      ],
      "activity": "summary-lab"
    }
  ],
  "cover": {
    "palette": "prism",
    "kind": "balance",
    "nodes": [
      "P → Q",
      "Same outputs",
      "¬P ∨ Q"
    ],
    "caption": "One promise, two ways to write it. Follow each input through both expressions and compare the results.",
    "plot": {
      "type": "matrix",
      "rows": [
        [
          "P",
          [
            "T",
            "T",
            "F",
            "F"
          ]
        ],
        [
          "Q",
          [
            "T",
            "F",
            "T",
            "F"
          ]
        ],
        [
          "P → Q",
          [
            "T",
            "F",
            "T",
            "T"
          ]
        ],
        [
          "¬P ∨ Q",
          [
            "T",
            "F",
            "T",
            "T"
          ]
        ]
      ]
    }
  }
};
