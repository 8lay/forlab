window.LECTURE = {
  "code": "1.3",
  "week": 1,
  "chapter": 1,
  "part": 3,
  "short": "Predicates & Nested Quantifiers",
  "title": "Predicates & Nested Quantifiers",
  "intro": "A sentence with a variable leaves a choice open. Decide which values are allowed, who makes the choice and whether a single witness is enough.",
  "outcomes": [
    "Evaluate predicates over a domain.",
    "Identify free and bound variables.",
    "Negate and interpret nested quantifiers."
  ],
  "words": [
    "∀x P(x)",
    "∃x P(x)",
    "¬∀x P(x)",
    "¬∃x P(x)"
  ],
  "prev": {
    "href": "../lecture-1-2/",
    "label": "Chapter 1 · Part 2"
  },
  "next": {
    "href": "../lecture-1-4/",
    "label": "Chapter 1 · Part 4"
  },
  "scenes": [
    {
      "nav": "Predicates and universal quantification",
      "kicker": "Predicates and Quantifiers",
      "title": "Predicates and universal quantification",
      "blocks": [
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "title": "Universal · ∀x",
              "html": "Every value in the domain must satisfy the predicate.",
              "tone": "mint"
            },
            {
              "title": "Existential · ∃x",
              "html": "One value satisfying the predicate is enough.",
              "tone": "blue"
            }
          ]
        },
        {
          "t": "p",
          "html": "A <b>predicate</b> (propositional function) contains unspecified variables. Substitution can turn it into a proposition. The <b>domain</b> or universe of discourse specifies the possible values."
        },
        {
          "t": "table",
          "head": [
            "Expression",
            "Result"
          ],
          "rows": [
            [
              "P(x): x &gt; 3",
              "A predicate until x is specified"
            ],
            [
              "P(2): 2 &gt; 3",
              "F"
            ],
            [
              "P(4): 4 &gt; 3",
              "T"
            ],
            [
              "Q(x,y): x = y + 3; Q(3,0)",
              "3 = 0 + 3: T"
            ],
            [
              "R(x,y,z): x + y = z; R(2,3,4)",
              "2 + 3 = 4: F"
            ],
            [
              "R(1,3,z)",
              "Still a predicate: z remains free"
            ]
          ]
        },
        {
          "t": "p",
          "html": "<b>∀x P(x)</b> means “for all x, P(x)” or “for every x, P(x)”. On the finite domain {e₁, e₂, …, eₙ}, it is P(e₁) ∧ P(e₂) ∧ … ∧ P(eₙ). Every instance must be true."
        },
        {
          "t": "reveal",
          "items": [
            {
              "q": "Evaluate ∀x(x + 1 &gt; x) over the real numbers.",
              "a": "True: adding 1 always increases a real number."
            },
            {
              "q": "Evaluate ∀x(x × x &lt; 10) on {1,2,3,4}.",
              "a": "P(1) ∧ P(2) ∧ P(3) ∧ P(4) = T ∧ T ∧ T ∧ F = F. The value 4 is a counterexample."
            }
          ]
        },
        {
          "t": "proofPlayer",
          "title": "Test every member of {1, 2, 3, 4}",
          "steps": [
            {
              "formula": "∀x (x² &lt; 10)",
              "rule": "Universal quantification",
              "why": "A universal statement must pass every test in the domain."
            },
            {
              "formula": "1, 4, 9 &lt; 10",
              "rule": "Substitution",
              "why": "The squares of the first three integers pass."
            },
            {
              "formula": "4² = 16",
              "rule": "Counterexample",
              "why": "The last square fails. One failed test makes the universal claim false."
            }
          ],
          "id": "summary-lab"
        },
        {
          "t": "guidedExample",
          "title": "One counterexample settles a universal claim",
          "idea": "A universal quantifier requires the predicate to hold at every value in the stated domain.",
          "rule": "∀x P(x) ≡ P(1) ∧ P(2) ∧ P(3) ∧ P(4), on {1, 2, 3, 4}.",
          "example": "Evaluate ∀x(x² &lt; 10) on {1, 2, 3, 4}.",
          "steps": [
            {
              "formula": "1² = 1; 2² = 4; 3² = 9",
              "rule": "Substitute",
              "why": "The first three squares are each less than 10."
            },
            {
              "formula": "4² = 16",
              "rule": "Test the remaining value",
              "why": "The domain includes 4, whose square is not less than 10."
            },
            {
              "formula": "T ∧ T ∧ T ∧ F = F",
              "rule": "Universal quantification",
              "why": "One false instance makes the conjunction false."
            }
          ],
          "check": {
            "prompt": "Does the truth of the first three instances prove the universal statement?",
            "answer": "No. Every value in the domain must pass. Here 4 is a counterexample."
          },
          "note": "State the domain before choosing a witness or counterexample."
        },
        {
          "t": "pick",
          "items": [
            {
              "topic": "Quantifiers",
              "q": "What is the truth value of P(2) for P(x): x &gt; 3?",
              "options": [
                "True",
                "False"
              ],
              "answer": 1,
              "why": "2 is not greater than 3."
            },
            {
              "topic": "Quantifiers",
              "q": "Determine the truth value of ∀x(x² &lt; 10) over {1,2,3,4}.",
              "options": [
                "True",
                "False"
              ],
              "answer": 1,
              "why": "x = 4 gives 16."
            },
            {
              "topic": "Quantifiers",
              "q": "What is the truth value of P(4) for P(x): x &gt; 3?",
              "options": [
                "True",
                "False"
              ],
              "answer": 0,
              "why": "4 is greater than 3."
            },
            {
              "topic": "Quantifiers",
              "q": "What is the truth value of Q(3,0) if Q(x,y) means x = y + 3?",
              "options": [
                "False",
                "True"
              ],
              "answer": 1,
              "why": "3 = 0 + 3."
            },
            {
              "topic": "Quantifiers",
              "q": "What is the truth value of R(2,3,4) if R(x,y,z) means x + y = z?",
              "options": [
                "False",
                "True"
              ],
              "answer": 0,
              "why": "2 + 3 ≠ 4."
            }
          ]
        }
      ],
      "visual": {
        "kind": "domain",
        "nodes": [
          "x > 3",
          "P(2) = F",
          "P(4) = T"
        ],
        "caption": "Think of a predicate as a sentence with a blank. Filling x with 2 gives a false statement; filling it with 4 makes the same predicate true. Now try x² &lt; 10 on the four integers shown. The value 4 alone makes the universal claim false.",
        "plot": {
          "type": "witness",
          "title": "x² &lt; 10",
          "values": [
            "1",
            "2",
            "3",
            "4"
          ],
          "selected": 3,
          "note": "16 ≥ 10"
        }
      },
      "section": "1.4"
    },
    {
      "nav": "Existential quantification",
      "kicker": "Predicates and Quantifiers",
      "title": "Existential quantification",
      "blocks": [
        {
          "t": "p",
          "html": "<b>∃x P(x)</b> means “there exists an x such that P(x)” or “there is at least one x such that P(x)”. On {e₁, …, eₙ}, it is P(e₁) ∨ … ∨ P(eₙ). One true instance suffices."
        },
        {
          "t": "table",
          "head": [
            "statement and domain",
            "Truth value",
            "Reason"
          ],
          "rows": [
            [
              "∀x(x × x ≥ x), integers",
              "T",
              "For any integer x, x² − x = x(x − 1) ≥ 0 because the two consecutive factors have the same weak sign."
            ],
            [
              "∀x Q(x), Q(x): x has two parents; domain people",
              "Translation",
              "Every person has two parents."
            ],
            [
              "∃x(x × x &gt; 10), {1,2,3,4}",
              "T",
              "x = 4 is a witness."
            ],
            [
              "∃x(x &gt; 1), reals",
              "T",
              "There are real values greater than 1."
            ],
            [
              "∃x(x = 0.1), integers",
              "F",
              "0.1 is not an integer."
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "Domain first",
          "list": [
            "The same predicate can have a different quantified truth value on a different domain.",
            "Write the domain next to your answer."
          ]
        },
        {
          "t": "pick",
          "items": [
            {
              "topic": "Quantifiers",
              "q": "Determine the truth value of ∃x(x² &gt; 10) over {1,2,3,4}.",
              "options": [
                "False",
                "True"
              ],
              "answer": 1,
              "why": "x = 4 is a witness."
            },
            {
              "topic": "Quantifiers",
              "q": "Determine the truth value of ∃x(x = 0.1) over the integers.",
              "options": [
                "True",
                "False"
              ],
              "answer": 1,
              "why": "0.1 is not an integer."
            }
          ]
        }
      ],
      "visual": {
        "kind": "domain",
        "nodes": [
          "∃x P(x)",
          "One witness",
          "True"
        ],
        "caption": "To establish existence, choose an allowed value and check the predicate at that value. A failed candidate only rules out that candidate."
      },
      "section": "1.4"
    },
    {
      "nav": "Free variables, scope and negating quantifiers",
      "kicker": "Predicates and Quantifiers",
      "title": "Free variables, scope and negating quantifiers",
      "blocks": [
        {
          "t": "p",
          "html": "A <b>free variable</b> has no binding quantifier at that occurrence. In ∃x Q(x,y), x is bound and y is free. In ∀x∃y Like(x,y), both occurrences are bound. Assigning a value to a free variable is different from binding it with a quantifier."
        },
        {
          "t": "reveal",
          "items": [
            {
              "q": "Compare like(Ali,y) and like(Ali,Ahmad).",
              "a": "The first still has the free variable y; the second specifies both arguments."
            },
            {
              "q": "Why can ∃x(P(x) ∧ Q(x)) ∨ ∀x R(x) be renamed with ∀y R(y)?",
              "a": "The two quantifiers have separate scopes. Rename the bound variable and all occurrences bound by it together. Replacing ∀x R(x) with R(y) would leave y free."
            }
          ]
        },
        {
          "t": "table",
          "head": [
            "Negation law",
            "Reading"
          ],
          "rows": [
            [
              "¬∀x P(x) ≡ ∃x ¬P(x)",
              "Not everyone has P means someone does not have P."
            ],
            [
              "¬∃x P(x) ≡ ∀x ¬P(x)",
              "There is no x with P means every x fails P."
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "Scope",
          "list": [
            "Use parentheses around the <b>scope</b> of a quantifier.",
            "Without grouping parentheses, the quantifier binds the predicate immediately after it. In (∃x P(x)) ∧ Q(z), its scope is P(x) and the occurrence of <b>z</b> is free."
          ]
        },
        {
          "t": "table",
          "head": [
            "Original",
            "Negation"
          ],
          "rows": [
            [
              "∀x(x × x &gt; x), integers",
              "∃x(x × x ≤ x)"
            ],
            [
              "∃x(x × x = 2), integers",
              "∀x(x × x ≠ 2)"
            ]
          ]
        },
        {
          "t": "reveal",
          "items": [
            {
              "q": "What refutes ∀x(x × x &gt; x) over the integers?",
              "a": "x = 0 or x = 1: equality holds rather than strict inequality."
            }
          ]
        }
      ],
      "visual": {
        "kind": "fork",
        "nodes": [
          "like(Ali,y)",
          "y is free",
          "y = Ahmad"
        ],
        "caption": "The first argument already names someone. The second still has a blank; fill it with Ahmad to obtain a statement about two named people."
      },
      "section": "1.4"
    },
    {
      "nav": "Nested quantifiers and their negation",
      "kicker": "Nested Quantifiers",
      "title": "Nested quantifiers and their negation",
      "blocks": [
        {
          "t": "p",
          "html": "Read <b>∀x∀y P(x,y)</b> from the outside in. Fix a value of x, then test the predicate for every y. Repeat for every x. A single pair for which the predicate fails is enough to make the statement false."
        },
        {
          "t": "reveal",
          "items": [
            {
              "q": "Evaluate ∀x∀y(x + y = y + x) over the reals.",
              "a": "True. In contrast, ∀x∀y(x − y = y − x) is false; x = 3 and y = 4 are a counterexample."
            }
          ]
        },
        {
          "t": "reveal",
          "items": [
            {
              "q": "Why is ∀x∀y(x + y = 0) false over real numbers?",
              "a": "x = 1 and y = 1 give 2, not 0."
            }
          ]
        },
        {
          "t": "p",
          "html": "To move a negation through a prefix of nested quantifiers, swap each ∀ with ∃ and each ∃ with ∀, in the same order. Then negate the formula inside their scope. If that formula is a conjunction, use De Morgan’s law to negate each component and join them with OR."
        },
        {
          "t": "table",
          "head": [
            "Original",
            "Negation"
          ],
          "rows": [
            [
              "∀x∃y(xy = 1)",
              "∃x∀y(xy ≠ 1)"
            ],
            [
              "∀x∀y∃z(P(x,y) ∧ Q(y,z))",
              "∃x∃y∀z(¬P(x,y) ∨ ¬Q(y,z))"
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "Order matters",
          "list": [
            "Adjacent universal quantifiers commute with each other; adjacent existential quantifiers commute with each other.",
            "A mixed pair generally cannot be swapped: ∀x∃y permits y to depend on x, while ∃y∀x asks for one y that works for every x.",
            "To refute <b>∀x∃y P(x,y)</b>, find one x for which <b>every</b> y fails.",
            "To refute <b>∃x∀y P(x,y)</b>, show that <b>each</b> candidate x fails for at least one y."
          ]
        },
        {
          "t": "guidedExample",
          "title": "Negate nested quantifiers from the outside inward",
          "idea": "To deny that every x has a suitable y, find one x for which every y fails.",
          "rule": "¬∀x P(x) ≡ ∃x ¬P(x); ¬∃y Q(y) ≡ ∀y ¬Q(y).",
          "example": "Negate ∀x∃y(xy = 1).",
          "steps": [
            {
              "formula": "¬∀x∃y(xy = 1)",
              "rule": "Negate the whole claim",
              "why": "The initial negation applies to the complete quantified formula."
            },
            {
              "formula": "∃x¬∃y(xy = 1)",
              "rule": "Negate the universal quantifier",
              "why": "There is an x for which the existential statement fails."
            },
            {
              "formula": "∃x∀y¬(xy = 1)",
              "rule": "Negate the existential quantifier",
              "why": "For that x, no y satisfies the equality."
            },
            {
              "formula": "∃x∀y(xy ≠ 1)",
              "rule": "Negate the predicate",
              "why": "The order of x and y is preserved."
            }
          ],
          "check": {
            "prompt": "Can the final ∃x and ∀y simply be swapped?",
            "answer": "No. A mixed pair generally changes meaning when reversed."
          },
          "note": "Move the negation through each quantifier in order, then negate its scope."
        }
      ],
      "visual": {
        "kind": "chain",
        "nodes": [
          "¬∀x∃y",
          "∃x¬∃y",
          "∃x∀y¬"
        ],
        "caption": "Move the negation inward one quantifier at a time. “Not every x has a witness” picks an x for which every attempted y fails. In the diagram, every integer shown has its own partner that makes their sum zero.",
        "plot": {
          "type": "mapping",
          "labels": [
            "x",
            "y = −x"
          ],
          "pairs": [
            [
              "−1",
              "1"
            ],
            [
              "0",
              "0"
            ],
            [
              "1",
              "−1"
            ]
          ],
          "order": [
            2,
            1,
            0
          ]
        }
      },
      "section": "1.5"
    },
    {
      "nav": "Worked examples of quantifier order",
      "kicker": "Nested Quantifiers",
      "title": "Worked examples of quantifier order",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Integer statement",
            "Truth value",
            "Witness or obstruction"
          ],
          "rows": [
            [
              "∃x∀y(x + y = 0)",
              "F",
              "One fixed x cannot cancel every integer y."
            ],
            [
              "∀x∃y(x + y = 0)",
              "T",
              "For each x choose y = −x."
            ],
            [
              "∃y∀x(x + y = x)",
              "T",
              "The single witness y = 0 works for every x."
            ],
            [
              "∀x∃y(x + y = x)",
              "T",
              "Choose y = 0 for each x."
            ],
            [
              "∃y∀x(x + y = y + x)",
              "T",
              "Any integer y works because addition is commutative."
            ],
            [
              "∀x∀y(x + y = y + x)",
              "T",
              "Integer addition is commutative."
            ],
            [
              "∃x∃y(x + y = 5)",
              "T",
              "For example, 0 and 5."
            ],
            [
              "∀x∀y(x + y = 5)",
              "F",
              "For example, 0 + 0 ≠ 5."
            ],
            [
              "∃x∃y(x + y = 0.5)",
              "F",
              "The sum of two integers is an integer."
            ],
            [
              "∀x∀y(x + y = 0.5)",
              "F",
              "Already fails at x = y = 0."
            ]
          ]
        },
        {
          "t": "proofPlayer",
          "title": "Which choice can depend on the other?",
          "steps": [
            {
              "formula": "∀x∃y(x + y = 0)",
              "rule": "Choose x first",
              "why": "After x is given, choose its opposite y = −x. That makes the sum zero for each x."
            },
            {
              "formula": "∃x∀y(x + y = 0)",
              "rule": "Choose one fixed x",
              "why": "Keep x fixed. Test y = 0 first, which forces x = 0. Now test y = 1 with that same x: 0 + 1 = 1, so this choice fails. In fact y = 1 would require x = −1."
            },
            {
              "formula": "∀x∃y(x + y = 0) is true; ∃x∀y(x + y = 0) is false",
              "rule": "Compare the order",
              "why": "The two prefixes allow different choices, even though their predicates are identical."
            }
          ]
        },
        {
          "t": "pick",
          "items": [
            {
              "topic": "Quantifiers",
              "q": "Determine the truth value of ∃y∀x(x + y = x) over the integers.",
              "options": [
                "False",
                "True"
              ],
              "answer": 1,
              "why": "y = 0 works for all x."
            },
            {
              "topic": "Quantifiers",
              "q": "Determine the truth value of ∃x∃y(x + y = 5) over the integers.",
              "options": [
                "True",
                "False"
              ],
              "answer": 0,
              "why": "x = 0 and y = 5 work."
            },
            {
              "topic": "Quantifiers",
              "q": "Determine the truth value of ∀x∀y(x + y = 5) over the integers.",
              "options": [
                "True",
                "False"
              ],
              "answer": 1,
              "why": "x = y = 0 is a counterexample."
            },
            {
              "topic": "Quantifiers",
              "q": "Determine the truth value of ∃x∀y(x + y = 0) over the integers.",
              "options": [
                "True",
                "False"
              ],
              "answer": 1,
              "why": "No fixed x works for every y."
            },
            {
              "topic": "Quantifiers",
              "q": "Determine the truth value of ∃x∃y(x + y = 0.5) over the integers.",
              "options": [
                "False",
                "True"
              ],
              "answer": 0,
              "why": "The sum is always an integer."
            }
          ]
        }
      ],
      "visual": {
        "kind": "arrow",
        "nodes": [
          "Choose x",
          "Take y = −x",
          "x + y = 0"
        ],
        "caption": "Over the integers, a witness chosen after x can depend on x. A witness chosen first has to work for everyone."
      },
      "section": "1.5"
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
              "term": "predicate",
              "ar": "محمول",
              "def": "A propositional function with variable arguments.",
              "ex": "P(x): x &gt; 3.",
              "cls": "logic term"
            },
            {
              "term": "domain",
              "ar": "مجال المتغير",
              "def": "The possible values of the variables.",
              "ex": "The integers or the real numbers.",
              "cls": "logic term"
            },
            {
              "term": "universal quantifier",
              "ar": "مكمِّم كلّي",
              "def": "States that every element satisfies the predicate.",
              "ex": "∀x P(x).",
              "cls": "logic term"
            },
            {
              "term": "existential quantifier",
              "ar": "مكمِّم وجودي",
              "def": "States that at least one element satisfies the predicate.",
              "ex": "∃x P(x).",
              "cls": "logic term"
            }
          ]
        }
      ],
      "extra": true,
      "visual": {
        "kind": "balance",
        "nodes": [
          "∀",
          "Every value",
          "∃: some value"
        ],
        "caption": "When you negate “every”, look for a counterexample. To negate “some”, rule out every possible witness."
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
            "A domain specifies which values a variable can take.",
            "∀x∃y allows y to depend on x.",
            "To negate a quantified formula, exchange the quantifier and negate its scope."
          ]
        },
        {
          "t": "cards",
          "items": [
            {
              "title": "Exit question",
              "html": "Can a single witness serve every input?"
            },
            {
              "title": "After class",
              "html": "Compare both quantifier orders for x + y = 0. Write the witness or counterexample that justifies each result."
            }
          ],
          "cols": 2
        }
      ],
      "extra": true,
      "visual": {
        "kind": "domain",
        "nodes": [
          "∀x∃y",
          "y = −x",
          "x + y = 0"
        ],
        "caption": "For each integer x, its opposite is a witness. Moving the existential quantifier outside would require one fixed witness for all integers.",
        "plot": {
          "type": "mapping",
          "labels": [
            "x",
            "y = −x"
          ],
          "pairs": [
            [
              "−1",
              "1"
            ],
            [
              "0",
              "0"
            ],
            [
              "1",
              "−1"
            ]
          ],
          "order": [
            2,
            1,
            0
          ]
        },
        "interaction": {
          "type": "scope",
          "caption": "These three integers illustrate the scope of Q(x,y): x + y = 0. Over all integers, y = −x supplies a witness for each x. No fixed x works for both y = 0 and y = 1.",
          "domain": [
            -1,
            0,
            1
          ]
        }
      }
    }
  ],
  "quizSize": 10,
  "quiz": [
    {
      "topic": "Quantifiers",
      "q": "What is the truth value of P(2) for P(x): x &gt; 3?",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "why": "2 is not greater than 3."
    },
    {
      "topic": "Quantifiers",
      "q": "What is the truth value of Q(3,0) if Q(x,y) means x = y + 3?",
      "options": [
        "False",
        "True"
      ],
      "answer": 1,
      "why": "3 = 0 + 3."
    },
    {
      "topic": "Quantifiers",
      "q": "Determine the truth value of ∀x(x + 1 &gt; x) over the reals.",
      "options": [
        "True",
        "False"
      ],
      "answer": 0,
      "why": "Adding 1 strictly increases any real number."
    },
    {
      "topic": "Quantifiers",
      "q": "Determine the truth value of ∃x(x² &gt; 10) over {1,2,3,4}.",
      "options": [
        "False",
        "True"
      ],
      "answer": 1,
      "why": "x = 4 is a witness."
    },
    {
      "topic": "Quantifiers",
      "q": "Determine the truth value of ∃x∀y(x + y = 0) over the integers.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "why": "No fixed x works for every y."
    },
    {
      "topic": "Quantifiers",
      "q": "Determine the truth value of ∃y∀x(x + y = x) over the integers.",
      "options": [
        "False",
        "True"
      ],
      "answer": 1,
      "why": "y = 0 works for all x."
    },
    {
      "topic": "Quantifiers",
      "q": "Determine the truth value of ∀x∀y(x + y = 5) over the integers.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "why": "x = y = 0 is a counterexample."
    },
    {
      "topic": "Quantifiers",
      "q": "Determine the truth value of ∀x∀y(x − y = y − x) over the reals.",
      "options": [
        "True",
        "False"
      ],
      "answer": 1,
      "why": "Use x = 3 and y = 4."
    },
    {
      "topic": "Negation",
      "q": "What is the negation of ∀x∃y(xy = 1)?",
      "options": [
        "∀x∃y(xy ≠ 1)",
        "∃x∀y(xy ≠ 1)"
      ],
      "answer": 1,
      "why": "Switch both quantifiers while keeping their order."
    },
    {
      "topic": "Negation",
      "q": "What is the negation of ∃x(x² = 2)?",
      "options": [
        "∃x(x² ≠ 2)",
        "∀x(x² ≠ 2)"
      ],
      "answer": 1,
      "why": "Negate the equality and exchange ∃ with ∀."
    }
  ],
  "summaryPage": "summary/",
  "summaryDeck": [
    {
      "t": "flip",
      "title": "Choose a witness",
      "kicker": "Review",
      "items": [
        [
          "∀x P(x)",
          "P holds for every x"
        ],
        [
          "∃x P(x)",
          "P holds for at least one x"
        ],
        [
          "¬∀x P(x)",
          "∃x ¬P(x)"
        ],
        [
          "¬∃x P(x)",
          "∀x ¬P(x)"
        ]
      ],
      "activity": "summary-lab"
    }
  ],
  "cover": {
    "palette": "field",
    "kind": "domain",
    "nodes": [
      "{1, 2, 3, 4}",
      "x² &lt; 10",
      "Counterexample: 4"
    ],
    "caption": "Three values pass. Does the fourth undo the whole claim? That depends on the quantifier.",
    "plot": {
      "type": "witness",
      "title": "x² &lt; 10",
      "values": [
        "1",
        "2",
        "3",
        "4"
      ],
      "selected": 3,
      "note": "16 ≥ 10"
    }
  }
};
