window.LECTURE = {
  "code": "1.1",
  "week": 1,
  "chapter": 1,
  "part": 1,
  "short": "Propositional Logic & Applications",
  "title": "Propositional Logic & Applications",
  "intro": "A truth table lets you test a sentence without guessing. Start with one claim about Ali, combine it with another, then use the same rules on bits.",
  "outcomes": [
    "Evaluate the six logical connectives.",
    "Build truth tables and apply precedence.",
    "Translate English statements and perform bit operations."
  ],
  "words": [
    "P ∧ Q",
    "P ∨ Q",
    "P ⊕ Q",
    "P → Q"
  ],
  "prev": null,
  "next": {
    "href": "../lecture-1-2/",
    "label": "Chapter 1 · Part 2"
  },
  "scenes": [
    {
      "nav": "Propositional logic",
      "kicker": "Propositional Logic",
      "title": "Propositional logic",
      "blocks": [
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "title": "Proposition",
              "html": "A statement that is either <b>true</b> or <b>false</b>, but not both.",
              "tone": "mint"
            },
            {
              "title": "Atomic and compound",
              "html": "An atomic proposition has no logical connective connecting it to another proposition or negating it. A compound proposition uses at least one connective. For example, ¬P is compound even though it uses only P.",
              "tone": "blue"
            }
          ]
        },
        {
          "t": "table",
          "head": [
            "Sentence",
            "Classification",
            "Reason"
          ],
          "rows": [
            [
              "1 + 1 = 4",
              "Proposition · F",
              "It makes a definite claim; the claim is false."
            ],
            [
              "1 + x = 4",
              "Not a proposition as written",
              "The variable x has not been specified."
            ],
            [
              "Close the door",
              "Not a proposition",
              "An order has no truth value."
            ],
            [
              "What is your name? / Wow!",
              "Not propositions",
              "A question or an exclamation is not a declarative claim."
            ]
          ]
        },
        {
          "t": "table",
          "head": [
            "More examples",
            "Truth value"
          ],
          "rows": [
            [
              "Water boils at 50°C at standard atmospheric pressure",
              "F"
            ],
            [
              "Q: Ali has a cat",
              "T, in the example story"
            ],
            [
              "Ali has a dog",
              "F, in the example story"
            ],
            [
              "P: Ali has a cat; Q: 1 + 1 = 4; R: P AND Q",
              "P: T, Q: F, R: F"
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "Exam check",
          "list": [
            "A false statement such as <b>1 + 1 = 4</b> still has a truth value.",
            "A question, instruction or unassigned open sentence does not have a truth value."
          ]
        },
        {
          "t": "p",
          "html": "A <b>truth table</b> lists every possible input assignment and gives the result of the formula for each one."
        },
        {
          "t": "guidedExample",
          "title": "Decide whether a sentence is a proposition",
          "idea": "A proposition makes a claim with a definite truth value. Deciding whether it is a proposition comes before deciding whether it is true.",
          "rule": "Proposition → either T or F, but not both.",
          "example": "Compare “1 + 1 = 4” with “1 + x = 4”.",
          "steps": [
            {
              "formula": "1 + 1 = 4",
              "rule": "A definite claim",
              "why": "Both numbers are fixed, so the statement has a truth value."
            },
            {
              "formula": "F",
              "rule": "Evaluate the claim",
              "why": "The equality is false because 1 + 1 = 2. A false claim is still a proposition."
            },
            {
              "formula": "1 + x = 4",
              "rule": "An unspecified variable",
              "why": "The equality depends on x. As written, it is an open sentence rather than a proposition."
            }
          ],
          "check": {
            "prompt": "Does “Close the door” have a truth value?",
            "answer": "No. It is a command, so it does not assert a claim that is true or false."
          },
          "note": "Keep “false” separate from “has no truth value”."
        },
        {
          "t": "pick",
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
            }
          ]
        }
      ],
      "visual": {
        "kind": "fork",
        "nodes": [
          "1 + 1 = 4",
          "Claim",
          "False"
        ],
        "caption": "A false claim is still a proposition. Ask whether the sentence has a truth value before deciding what that value is."
      },
      "section": "1.1"
    },
    {
      "nav": "Negation and conjunction",
      "kicker": "Propositional Logic",
      "title": "Negation and conjunction",
      "blocks": [
        {
          "t": "p",
          "html": "<b>Negation</b> (NOT), written ~P or ¬P, reverses the truth value of P. <b>Conjunction</b> (AND), P ∧ Q, is true only when both P and Q are true."
        },
        {
          "t": "table",
          "head": [
            "P",
            "¬P"
          ],
          "rows": [
            [
              "T",
              "F"
            ],
            [
              "F",
              "T"
            ]
          ]
        },
        {
          "t": "table",
          "head": [
            "P",
            "Q",
            "P ∧ Q"
          ],
          "rows": [
            [
              "T",
              "T",
              "T"
            ],
            [
              "T",
              "F",
              "F"
            ],
            [
              "F",
              "T",
              "F"
            ],
            [
              "F",
              "F",
              "F"
            ]
          ]
        },
        {
          "t": "reveal",
          "items": [
            {
              "q": "P: 3 + 3 &gt; 6. What is ¬P?",
              "a": "3 + 3 ≤ 6. P is false and ¬P is true. Negation must include equality, because “not greater than” means “less than or equal to”."
            },
            {
              "q": "P: Ali has a cat; Q: Ali has a dog. Read P ∧ Q.",
              "a": "Ali has a cat and Ali has a dog. One true component alone is insufficient."
            }
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "Exam trap",
          "list": [
            "Negate the whole claim.",
            "“Not sunny” reverses “sunny”; it does not introduce a different weather condition such as rain."
          ]
        }
      ],
      "visual": {
        "kind": "gate",
        "nodes": [
          "P = T",
          "Q = F",
          "P ∧ Q = F"
        ],
        "caption": "Ali has a cat but no dog. AND requires both claims to hold, so the second input settles this row.",
        "plot": {
          "type": "gate",
          "labels": [
            "P = T",
            "Q = F",
            "P ∧ Q = F"
          ]
        }
      },
      "section": "1.1"
    },
    {
      "nav": "Inclusive OR and exclusive OR",
      "kicker": "Propositional Logic",
      "title": "Inclusive OR and exclusive OR",
      "blocks": [
        {
          "t": "p",
          "html": "<b>Disjunction</b> (inclusive OR), P ∨ Q, is true when P or Q is true, including when both are true. <b>Exclusive OR</b>, P ⊕ Q, is true when exactly one of P and Q is true."
        },
        {
          "t": "table",
          "head": [
            "P",
            "Q",
            "P ∨ Q",
            "P ⊕ Q"
          ],
          "rows": [
            [
              "T",
              "T",
              "T",
              "F"
            ],
            [
              "T",
              "F",
              "T",
              "T"
            ],
            [
              "F",
              "T",
              "T",
              "T"
            ],
            [
              "F",
              "F",
              "F",
              "F"
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "Read “or” carefully",
          "list": [
            "In the pet example, having both a cat and a dog makes the inclusive disjunction true and the exclusive disjunction false."
          ]
        }
      ],
      "visual": {
        "kind": "split",
        "nodes": [
          "T, T",
          "OR = T",
          "XOR = F"
        ],
        "caption": "Imagine that Ali has both pets. Inclusive OR allows both; exclusive OR requires exactly one. This is the row that separates the two operations."
      },
      "section": "1.1"
    },
    {
      "nav": "Implication: hypothesis and conclusion",
      "kicker": "Propositional Logic",
      "title": "Implication: hypothesis and conclusion",
      "blocks": [
        {
          "t": "p",
          "html": "The conditional <b>P → Q</b> means “If P, then Q”. P is the hypothesis (premise) and Q is the conclusion (consequence). It is false only when the hypothesis is true and the conclusion is false."
        },
        {
          "t": "table",
          "head": [
            "P",
            "Q",
            "P → Q"
          ],
          "rows": [
            [
              "T",
              "T",
              "T"
            ],
            [
              "T",
              "F",
              "F"
            ],
            [
              "F",
              "T",
              "T"
            ],
            [
              "F",
              "F",
              "T"
            ]
          ]
        },
        {
          "t": "table",
          "head": [
            "Reading",
            "Symbolic form"
          ],
          "rows": [
            [
              "If P then Q / Q if P",
              "P → Q"
            ],
            [
              "P only if Q",
              "P → Q"
            ],
            [
              "P is sufficient for Q",
              "P → Q"
            ],
            [
              "Q is necessary for P",
              "P → Q"
            ],
            [
              "Q unless ¬P",
              "P → Q"
            ],
            [
              "P implies Q / When P, then Q / Whenever P, Q",
              "P → Q"
            ],
            [
              "Only if it rains do I wear my coat",
              "Q → P, where P means it rains and Q means I wear my coat"
            ]
          ]
        },
        {
          "t": "table",
          "head": [
            "P",
            "Q",
            "Q → P"
          ],
          "rows": [
            [
              "T",
              "T",
              "T"
            ],
            [
              "T",
              "F",
              "T"
            ],
            [
              "F",
              "T",
              "F"
            ],
            [
              "F",
              "F",
              "T"
            ]
          ]
        },
        {
          "t": "reveal",
          "items": [
            {
              "q": "P: It rains. Q: I wear a coat. When is P → Q false?",
              "a": "Only when it rains and I do not wear a coat: P = T and Q = F."
            },
            {
              "q": "Does P → Q mean Q → P?",
              "a": "No. The direction matters. Wearing a coat need not imply that it rains."
            }
          ]
        }
      ],
      "visual": {
        "kind": "arrow",
        "nodes": [
          "Rain",
          "Coat",
          "T → F = F"
        ],
        "caption": "Read the arrow as a promise. Rain triggers the promise; leaving the coat behind on a rainy day breaks it. Start with the hypothesis, even when it appears last in English."
      },
      "section": "1.1"
    },
    {
      "nav": "Biconditional",
      "kicker": "Propositional Logic",
      "title": "Biconditional",
      "blocks": [
        {
          "t": "p",
          "html": "The <b>biconditional</b> P ↔ Q is read “P if and only if Q”. It is true when P and Q have the same truth value. It is also read “P is necessary and sufficient for Q”."
        },
        {
          "t": "table",
          "head": [
            "P",
            "Q",
            "P ↔ Q"
          ],
          "rows": [
            [
              "T",
              "T",
              "T"
            ],
            [
              "T",
              "F",
              "F"
            ],
            [
              "F",
              "T",
              "F"
            ],
            [
              "F",
              "F",
              "T"
            ]
          ]
        },
        {
          "t": "p",
          "html": "<b>P ↔ Q ≡ (P → Q) ∧ (Q → P).</b> Both directions are required. An integer is even if and only if it is divisible by 2."
        }
      ],
      "visual": {
        "kind": "balance",
        "nodes": [
          "P → Q",
          "P ↔ Q",
          "Q → P"
        ],
        "caption": "“If and only if” makes two promises. When the truth values agree, neither direction takes you from true to false."
      },
      "section": "1.1"
    },
    {
      "nav": "Connectives and symbolic translation",
      "kicker": "Propositional Logic",
      "title": "Connectives and symbolic translation",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Operation",
            "Notation",
            "True exactly when"
          ],
          "rows": [
            [
              "NOT",
              "¬P or ~P",
              "P is false"
            ],
            [
              "AND",
              "P ∧ Q",
              "Both inputs are true"
            ],
            [
              "OR",
              "P ∨ Q",
              "At least one input is true"
            ],
            [
              "XOR",
              "P ⊕ Q",
              "Exactly one input is true"
            ],
            [
              "IMPLIES",
              "P → Q",
              "It is not the case that P is true and Q is false"
            ],
            [
              "IFF",
              "P ↔ Q",
              "The inputs agree"
            ]
          ]
        },
        {
          "t": "p",
          "html": "Let P: Samer has a car. Q: Samer has a bicycle. R: Today is sunny. S: It rains. W: I wear my umbrella."
        },
        {
          "t": "table",
          "head": [
            "Formula",
            "example"
          ],
          "rows": [
            [
              "~R",
              "Today is not sunny."
            ],
            [
              "P ∧ Q",
              "Samer has a car and a bicycle."
            ],
            [
              "P ∨ Q",
              "Samer has a car or a bicycle."
            ],
            [
              "P ⊕ Q",
              "Samer has either a car or a bicycle, but not both."
            ],
            [
              "S → W",
              "If it rains, I will wear my umbrella."
            ],
            [
              "S ↔ W",
              "If it rains, I will wear my umbrella, and conversely."
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "A useful check",
          "list": [
            "Read your formula back into words and compare the direction of every arrow with the original sentence."
          ]
        },
        {
          "t": "truthLab",
          "title": "Compare the six connectives",
          "id": "summary-lab"
        }
      ],
      "visual": {
        "kind": "fork",
        "nodes": [
          "Samer’s car",
          "∧",
          "Bicycle"
        ],
        "caption": "Give each simple claim a letter. “Samer has a car and a bicycle” joins two claims, so its outer connective is AND."
      },
      "section": "1.1"
    },
    {
      "nav": "Building truth tables step by step",
      "kicker": "Propositional Logic",
      "title": "Building truth tables step by step",
      "blocks": [
        {
          "t": "p",
          "html": "A formula with n distinct proposition variables needs <b>2ⁿ rows</b>. List all combinations once, add columns for the smaller expressions, then compute the final column."
        },
        {
          "t": "table",
          "head": [
            "P",
            "Q",
            "P ∧ Q",
            "¬P",
            "(P ∧ Q) ∨ ¬P"
          ],
          "rows": [
            [
              "T",
              "T",
              "T",
              "F",
              "T"
            ],
            [
              "T",
              "F",
              "F",
              "F",
              "F"
            ],
            [
              "F",
              "T",
              "F",
              "T",
              "T"
            ],
            [
              "F",
              "F",
              "F",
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
            "R",
            "P ∧ Q",
            "¬R",
            "(P ∧ Q) ∨ ¬R"
          ],
          "rows": [
            [
              "T",
              "T",
              "T",
              "T",
              "F",
              "T"
            ],
            [
              "T",
              "T",
              "F",
              "T",
              "T",
              "T"
            ],
            [
              "T",
              "F",
              "T",
              "F",
              "F",
              "F"
            ],
            [
              "T",
              "F",
              "F",
              "F",
              "T",
              "T"
            ],
            [
              "F",
              "T",
              "T",
              "F",
              "F",
              "F"
            ],
            [
              "F",
              "T",
              "F",
              "F",
              "T",
              "T"
            ],
            [
              "F",
              "F",
              "T",
              "F",
              "F",
              "F"
            ],
            [
              "F",
              "F",
              "F",
              "F",
              "T",
              "T"
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "Do not lose a row",
          "list": [
            "For three variables, P changes after four rows, Q after two, and R after one.",
            "Check that all eight input combinations appear."
          ]
        },
        {
          "t": "pick",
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
            }
          ]
        }
      ],
      "visual": {
        "kind": "chain",
        "nodes": [
          "T ∧ F = F",
          "¬T = F",
          "F ∨ F = F"
        ],
        "caption": "Work across one row at a time. For (P ∧ Q) ∨ ¬P with P true and Q false, finish the two inner expressions before applying OR."
      },
      "section": "1.1"
    },
    {
      "nav": "Converse, inverse, contrapositive and precedence",
      "kicker": "Propositional Logic",
      "title": "Converse, inverse, contrapositive and precedence",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Name",
            "For P → Q",
            "Equivalent to the original?"
          ],
          "rows": [
            [
              "Converse",
              "Q → P",
              "Not in general"
            ],
            [
              "Inverse",
              "¬P → ¬Q",
              "Not in general"
            ],
            [
              "Contrapositive",
              "¬Q → ¬P",
              "Yes"
            ]
          ]
        },
        {
          "t": "table",
          "head": [
            "weather example",
            "Reading"
          ],
          "rows": [
            [
              "P → Q",
              "If it is raining, then it is cloudy."
            ],
            [
              "Q → P",
              "If it is cloudy, then it is raining."
            ],
            [
              "¬P → ¬Q",
              "If it is not raining, then it is not cloudy."
            ],
            [
              "¬Q → ¬P",
              "If it is not cloudy, then it is not raining."
            ]
          ]
        },
        {
          "t": "table",
          "head": [
            "Priority",
            "Operator"
          ],
          "rows": [
            [
              "1",
              "¬"
            ],
            [
              "2",
              "∧"
            ],
            [
              "3",
              "∨"
            ],
            [
              "4",
              "⊕"
            ],
            [
              "5",
              "→"
            ],
            [
              "6",
              "↔"
            ]
          ]
        },
        {
          "t": "reveal",
          "items": [
            {
              "q": "Evaluate P ∨ Q ∧ ¬R ↔ P when P = T, Q = F, R = F.",
              "a": "First ¬R = T. Then Q ∧ ¬R = F. Next P ∨ F = T. Finally T ↔ P is T ↔ T = T."
            }
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "Exam check",
          "list": [
            "The <b>converse</b> reverses the arrow.",
            "The <b>contrapositive</b> reverses the arrow and negates both ends.",
            "For expressions with repeated operators of equal precedence, read left to right. Add parentheses when a grouping matters."
          ]
        },
        {
          "t": "guidedExample",
          "title": "Evaluate one connective at a time",
          "idea": "Resolve the smaller expressions first. Keep the remaining symbols in place so the outer structure stays visible.",
          "rule": "Precedence: ¬, ∧, ∨, ⊕, →, ↔.",
          "example": "Find P ∨ Q ∧ ¬R ↔ P for P = T, Q = F and R = F.",
          "steps": [
            {
              "formula": "T ∨ F ∧ ¬F ↔ T",
              "rule": "Substitute",
              "why": "Replace every occurrence of P, Q and R with its assigned value."
            },
            {
              "formula": "T ∨ F ∧ T ↔ T",
              "rule": "Negation",
              "why": "Evaluate ¬F first because NOT has the highest precedence."
            },
            {
              "formula": "T ∨ F ↔ T",
              "rule": "Conjunction",
              "why": "The AND term is F ∧ T = F."
            },
            {
              "formula": "T ↔ T",
              "rule": "Disjunction",
              "why": "T ∨ F = T, so only the final biconditional remains."
            },
            {
              "formula": "T",
              "rule": "Biconditional",
              "why": "The two truth values agree."
            }
          ],
          "check": {
            "prompt": "Why is OR evaluated after AND here?",
            "answer": "AND has higher precedence than OR, so the term Q ∧ ¬R is resolved first."
          },
          "note": "Parentheses override precedence. With repeated operators of the same precedence, work from left to right."
        },
        {
          "t": "pick",
          "items": [
            {
              "topic": "Truth tables",
              "q": "Find the value of P ∨ Q ∧ ¬R ↔ P when P = T, Q = F and R = F.",
              "options": [
                "T",
                "F"
              ],
              "answer": 0,
              "why": "Negate first, then AND, then OR, and finally compare T ↔ T."
            }
          ]
        }
      ],
      "visual": {
        "kind": "arrow",
        "nodes": [
          "P → Q",
          "Reverse + negate",
          "¬Q → ¬P"
        ],
        "caption": "If rain guarantees clouds, a cloudless sky rules out rain. Swapping the two claims only preserves the meaning when you also negate both."
      },
      "section": "1.1"
    },
    {
      "nav": "Applications: translate English into logic",
      "kicker": "Applications of Propositional Logic",
      "title": "Applications: translate English into logic",
      "blocks": [
        {
          "t": "p",
          "html": "Assign meanings to P and Q before translating. “But” has the logical effect of conjunction; it adds contrast in English without changing the truth table."
        },
        {
          "t": "table",
          "head": [
            "Statement pattern",
            "Translation"
          ],
          "rows": [
            [
              "If you are a computer science major (P) or are not a freshman (¬Q), you can access the Internet in the lab (R)",
              "(P ∨ ¬Q) → R"
            ],
            [
              "If you watch television frequently (P), your mind will decay (Q), and conversely",
              "P ↔ Q"
            ],
            [
              "You got an A but did not do every exercise",
              "P ∧ ¬Q"
            ],
            [
              "If it is hot outside (P), you buy ice cream (Q), and if you buy ice cream, it is hot outside",
              "(P → Q) ∧ (Q → P) ≡ P ↔ Q"
            ],
            [
              "You got an A only if you did every exercise",
              "P → Q"
            ],
            [
              "You got an A if you did every exercise",
              "Q → P"
            ],
            [
              "If you got an A (P), you do every exercise (Q)",
              "P → Q"
            ],
            [
              "You will not get an A (¬P), unless you do every exercise (Q)",
              "¬Q → ¬P ≡ P → Q"
            ],
            [
              "Unless you did not get an A (¬P), you will do every exercise (Q)",
              "P → Q"
            ],
            [
              "Only if you got an A (P) do you do every exercise (Q).",
              "Q → P"
            ]
          ]
        },
        {
          "t": "proofPlayer",
          "title": "Put the enabling condition on the left",
          "steps": [
            {
              "formula": "P: computer science major · Q: freshman · R: can access the lab Internet",
              "rule": "Name the claims",
              "why": "Keep Q positive in its definition so the word “not” remains visible in the formula."
            },
            {
              "formula": "P ∨ ¬Q",
              "rule": "Group the two alternatives",
              "why": "The sentence allows either being a computer science major or not being a freshman."
            },
            {
              "formula": "(P ∨ ¬Q) → R",
              "rule": "Point from condition to result",
              "why": "The two alternatives together are the hypothesis. Access is the conclusion."
            }
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "Translation workflow",
          "list": [
            "Write the atomic sentences, identify the outermost connective, then translate the parts.",
            "Read <b>“If you got an A, you do every exercise”</b> in two steps. Identify what the sentence assumes: getting an A is P. Identify what follows: doing every exercise is Q. The arrow follows that order, so the translation is P → Q. The opposite arrow would start by assuming that you do every exercise.",
            "<b>Only if</b> introduces the necessary condition. “Only if you got an A do you do every exercise” makes getting an A necessary for doing every exercise, so the arrow is Q → P."
          ]
        },
        {
          "t": "pick",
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
            }
          ]
        }
      ],
      "visual": {
        "kind": "gate",
        "nodes": [
          "P ∨ ¬Q",
          "→",
          "Lab access"
        ],
        "caption": "First collect the two alternatives that allow access. Either one is enough, so put their OR in parentheses and point the arrow toward access.",
        "plot": {
          "type": "inference",
          "labels": [
            "P ∨ ¬Q",
            "(P ∨ ¬Q) → R",
            "∴ R"
          ]
        }
      },
      "section": "1.2"
    },
    {
      "nav": "Bits, Boolean values and bitwise operations",
      "kicker": "Applications of Propositional Logic",
      "title": "Bits, Boolean values and bitwise operations",
      "blocks": [
        {
          "t": "p",
          "html": "A <b>Boolean variable</b> takes one of two truth values, T or F. Represent T by <b>1</b> and F by <b>0</b>. A bit is a binary digit. A bit string is a sequence of zero or more bits. Its length counts those bits. For example, 101010011 contains 9 bits, and a byte contains 8 bits. Apply AND, OR and XOR to corresponding positions of two equal-length strings. Apply NOT to each position of one string."
        },
        {
          "t": "table",
          "head": [
            "Inputs / operation",
            "Bit string"
          ],
          "rows": [
            [
              "A",
              "01 1011 0110"
            ],
            [
              "B",
              "11 0001 1101"
            ],
            [
              "A OR B",
              "11 1011 1111"
            ],
            [
              "A AND B",
              "01 0001 0100"
            ],
            [
              "A XOR B",
              "10 1010 1011"
            ],
            [
              "NOT A",
              "10 0100 1001"
            ]
          ]
        },
        {
          "t": "reveal",
          "items": [
            {
              "q": "Why is the first OR bit 1 while the first AND bit is 0?",
              "a": "The first inputs are 0 and 1. Their OR is 1 and their AND is 0. Use this same one-column rule across all ten positions."
            }
          ]
        },
        {
          "t": "bitLab",
          "title": "Compare the bits by column",
          "left": "0110110110",
          "right": "1100011101"
        },
        {
          "t": "proofPlayer",
          "title": "Flip each bit of 01 1011 0110",
          "steps": [
            {
              "formula": "01 | 1011 | 0110",
              "rule": "Keep the column positions",
              "why": "The spaces group the digits for reading. They do not count as bits."
            },
            {
              "formula": "01 → 10 · 1011 → 0100 · 0110 → 1001",
              "rule": "Apply NOT separately",
              "why": "Each 0 becomes 1, and each 1 becomes 0. No column depends on its neighbor."
            },
            {
              "formula": "10 0100 1001",
              "rule": "Read left to right",
              "why": "Rejoin the ten output bits in their original positions."
            }
          ]
        },
        {
          "t": "pick",
          "items": [
            {
              "topic": "Bit operations",
              "q": "Find NOT (01 1011 0110).",
              "options": [
                "10 0100 1001",
                "10 1010 1011"
              ],
              "answer": 0,
              "why": "Flip every bit."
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
            }
          ]
        }
      ],
      "visual": {
        "kind": "bits",
        "nodes": [
          "0 OR 1",
          "0 AND 1",
          "0 XOR 1"
        ],
        "caption": "Line the two strings up. In the first column the bits differ, so OR and XOR give 1 while AND gives 0. Move one place right and apply the same rule.",
        "plot": {
          "type": "tape",
          "rows": [
            [
              "A",
              [
                "0",
                "1",
                "1",
                "0",
                "1",
                "1",
                "0",
                "1",
                "1",
                "0"
              ]
            ],
            [
              "B",
              [
                "1",
                "1",
                "0",
                "0",
                "0",
                "1",
                "1",
                "1",
                "0",
                "1"
              ]
            ],
            [
              "XOR",
              [
                "1",
                "0",
                "1",
                "0",
                "1",
                "0",
                "1",
                "0",
                "1",
                "1"
              ]
            ]
          ]
        }
      },
      "section": "1.2"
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
              "term": "proposition",
              "ar": "قضية منطقية",
              "def": "A declarative sentence that is true or false, but not both.",
              "ex": "1 + 1 = 4 is a false proposition.",
              "cls": "logic term"
            },
            {
              "term": "negation",
              "ar": "نفي",
              "def": "The operator that reverses a truth value.",
              "ex": "¬T = F.",
              "cls": "logic term"
            },
            {
              "term": "conjunction",
              "ar": "اقتران",
              "def": "True only when both components are true.",
              "ex": "T ∧ F = F.",
              "cls": "logic term"
            },
            {
              "term": "disjunction",
              "ar": "فصل منطقي",
              "def": "Inclusive OR: true when at least one component is true.",
              "ex": "T ∨ T = T.",
              "cls": "logic term"
            },
            {
              "term": "implication",
              "ar": "استلزام",
              "def": "A conditional that is false only in the true–false case.",
              "ex": "P → Q.",
              "cls": "logic term"
            },
            {
              "term": "biconditional",
              "ar": "شرط ثنائي",
              "def": "True when the two components agree.",
              "ex": "F ↔ F = T.",
              "cls": "logic term"
            },
            {
              "term": "contrapositive",
              "ar": "المقابل المعاكس",
              "def": "Reverse an implication and negate both parts.",
              "ex": "¬Q → ¬P.",
              "cls": "logic term"
            }
          ]
        }
      ],
      "extra": true,
      "visual": {
        "kind": "balance",
        "nodes": [
          "AND",
          "Both",
          "∧"
        ],
        "caption": "Read each symbol aloud, then recall the condition under which it is true."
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
            "Negation flips a truth value.",
            "Inclusive OR permits both inputs; XOR requires exactly one.",
            "A conditional is false only when its hypothesis is true and its conclusion is false.",
            "Apply bit operations position by position."
          ]
        },
        {
          "t": "cards",
          "items": [
            {
              "title": "Exit question",
              "html": "Can you rebuild the TF row?"
            },
            {
              "title": "After class",
              "html": "Rebuild the four rows of (P ∧ Q) ∨ ¬P. Label the two intermediate columns before comparing the outputs."
            }
          ],
          "cols": 2
        }
      ],
      "extra": true,
      "visual": {
        "kind": "split",
        "nodes": [
          "F, T",
          "→ gives T",
          "↔ gives F"
        ],
        "caption": "Read both off-diagonal rows. With P false and Q true, the implication holds but the biconditional fails because its inputs differ.",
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
              "P ↔ Q",
              [
                "T",
                "F",
                "F",
                "T"
              ]
            ]
          ]
        },
        "interaction": {
          "type": "logic",
          "caption": "Follow the two inputs through a connective. With the same inputs, inclusive OR and exclusive OR disagree only when both inputs are true."
        }
      }
    }
  ],
  "quizSize": 10,
  "quiz": [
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
      "q": "Is “Close the door.” a proposition?",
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
    },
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
      "q": "Translate: You got an A only if you did every exercise.",
      "options": [
        "Q → P",
        "P → Q"
      ],
      "answer": 1,
      "why": "The connective and its direction give P → Q."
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
      "q": "Translate: You do every exercise (Q) only if you got an A (P).",
      "options": [
        "Q → P",
        "P → Q"
      ],
      "answer": 0,
      "why": "The connective and its direction give Q → P."
    }
  ],
  "summaryPage": "summary/",
  "summaryDeck": [
    {
      "t": "flip",
      "title": "Test a pair of truth values",
      "kicker": "Review",
      "items": [
        [
          "P ∧ Q",
          "True when both inputs are true"
        ],
        [
          "P ∨ Q",
          "True when at least one input is true"
        ],
        [
          "P ⊕ Q",
          "True when exactly one input is true"
        ],
        [
          "P → Q",
          "False at T → F"
        ]
      ],
      "activity": "summary-lab"
    }
  ],
  "cover": {
    "palette": "circuit",
    "kind": "gate",
    "nodes": [
      "Ali has a cat",
      "Ali has a dog",
      "P ∧ Q"
    ],
    "caption": "Can one false input settle a whole statement? Start with AND, then change the connective and see which conclusions survive.",
    "plot": {
      "type": "gate",
      "labels": [
        "P = T",
        "Q = F",
        "P ∧ Q = F"
      ]
    }
  }
};
