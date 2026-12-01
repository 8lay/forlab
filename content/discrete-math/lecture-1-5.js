window.LECTURE = {
  "code": "1.5",
  "week": 1,
  "chapter": 1,
  "part": 5,
  "short": "Rules of Inference & Proofs",
  "title": "Rules of Inference & Proofs",
  "intro": "A proof is a sequence of justified moves. Start from what is given, choose a rule whose premises you actually have and check what it lets you conclude.",
  "outcomes": [
    "Apply inference rules and detect invalid arguments.",
    "Choose and carry out six types of proof."
  ],
  "words": [
    "Modus ponens",
    "Modus tollens",
    "Vacuous proof",
    "Trivial proof"
  ],
  "prev": {
    "href": "../lecture-1-4/",
    "label": "Chapter 1 · Part 4"
  },
  "next": {
    "href": "../lecture-2-1/",
    "label": "Chapter 2 · Part 1"
  },
  "scenes": [
    {
      "nav": "Rules of inference",
      "kicker": "Rules of Inference",
      "title": "Rules of inference",
      "blocks": [
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "title": "Premises",
              "html": "Start from the given propositions or quantified statements.",
              "tone": "mint"
            },
            {
              "title": "Conclusion",
              "html": "Use an inference rule to derive the result from those premises.",
              "tone": "blue"
            }
          ]
        },
        {
          "t": "p",
          "html": "An inference rule supplies a valid pattern for moving from premises to a conclusion. For propositional rules, the conditional (P₁ ∧ … ∧ Pₙ) → Q is a tautology when the rule derives Q from P₁, …, Pₙ."
        },
        {
          "t": "lawCards",
          "title": "Propositional inference",
          "items": [
            {
              "name": "Addition",
              "formula": "P ⟹ P ∨ Q",
              "example": "Below freezing entails below freezing or raining."
            },
            {
              "name": "Simplification",
              "formula": "P ∧ Q ⟹ P; P ∧ Q ⟹ Q",
              "example": "From “not sunny and colder” infer “not sunny” or separately infer “colder”."
            },
            {
              "name": "Conjunction",
              "formula": "P, Q ⟹ P ∧ Q",
              "example": "If both “not sunny” and “colder” are premises, join them with AND."
            },
            {
              "name": "Modus ponens",
              "formula": "P, P → Q ⟹ Q",
              "example": "Given canoeing and “canoeing implies home by sunset”, infer home by sunset."
            },
            {
              "name": "Modus tollens",
              "formula": "¬Q, P → Q ⟹ ¬P",
              "example": "Swimming requires sunshine. With no sunshine, rule out swimming."
            },
            {
              "name": "Hypothetical syllogism",
              "formula": "P → Q, Q → R ⟹ P → R",
              "example": "Rain leads to no barbecue today, which leads to a barbecue tomorrow. Link the two."
            },
            {
              "name": "Disjunctive syllogism",
              "formula": "P ∨ Q, ¬P ⟹ Q",
              "example": "From “below freezing or raining” and “not below freezing”, infer rain."
            },
            {
              "name": "Resolution",
              "formula": "P ∨ Q, ¬P ∨ R ⟹ Q ∨ R",
              "example": "From P ∨ Q and ¬P ∨ R, eliminate the complementary occurrences of P. If P holds, R must hold; otherwise Q must hold."
            }
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "Distinguish notation",
          "list": [
            "Use <b>⟹</b> to separate premises from a conclusion and <b>→</b> for implication inside a formula.",
            "The inference rule asserts that a conclusion follows when its premises hold."
          ]
        },
        {
          "t": "pick",
          "items": [
            {
              "topic": "Inference",
              "q": "Name the rule of inference: P ⟹ P ∨ Q.",
              "options": [
                "Addition",
                "Simplification"
              ],
              "answer": 0,
              "why": "The premise and conclusion match Addition as displayed."
            },
            {
              "topic": "Inference",
              "q": "Name the rule of inference: P ∨ Q, ¬P ⟹ Q.",
              "options": [
                "Disjunctive syllogism",
                "Hypothetical syllogism"
              ],
              "answer": 0,
              "why": "The premise and conclusion match Disjunctive syllogism as displayed."
            },
            {
              "topic": "Inference",
              "q": "Name the rule of inference: P, P → Q ⟹ Q.",
              "options": [
                "Modus ponens",
                "Modus tollens"
              ],
              "answer": 0,
              "why": "The premise and conclusion match Modus ponens as displayed."
            }
          ]
        }
      ],
      "visual": {
        "kind": "arrow",
        "nodes": [
          "P → Q",
          "P",
          "∴ Q"
        ],
        "caption": "Match the premise to the left side of the arrow. If that premise is true, modus ponens licenses the conclusion on the right.",
        "plot": {
          "type": "inference",
          "labels": [
            "P → Q",
            "P",
            "∴ Q"
          ]
        }
      },
      "section": "1.6"
    },
    {
      "nav": "Applying inference rules to arguments",
      "kicker": "Rules of Inference",
      "title": "Applying inference rules to arguments",
      "blocks": [
        {
          "t": "reveal",
          "items": [
            {
              "q": "It is below freezing. Therefore, it is below freezing or it is raining.",
              "a": "Addition: P ⟹ P ∨ Q."
            },
            {
              "q": "If it rains today, we will not have a barbecue today. If we do not have a barbecue today, we will have one tomorrow. What follows?",
              "a": "Hypothetical syllogism: rain → no barbecue today; no barbecue today → barbecue tomorrow; therefore rain → barbecue tomorrow."
            },
            {
              "q": "Show that the argument “If it rains today, then we will not have a barbecue today. If we do not have a barbecue today, then we will have a barbecue tomorrow. Therefore, if it rains today, then we will have a barbecue tomorrow” is valid.",
              "a": "With P, Q and R for rain, a barbecue today and a barbecue tomorrow, the premises are P → ¬Q and ¬Q → R. Hypothetical syllogism gives P → R."
            }
          ]
        },
        {
          "t": "p",
          "html": "An argument is <b>valid</b> when the truth of all premises guarantees the truth of the conclusion. Validity is about the inference pattern, not an unsupported claim that the premises actually describe today’s weather."
        },
        {
          "t": "guidedExample",
          "title": "Join two implications through their shared statement",
          "idea": "When one conditional leads to the hypothesis of another, connect the first hypothesis to the final conclusion.",
          "rule": "P → Q, Q → R ⟹ P → R.",
          "example": "P: it rains today. Q: we barbecue today. R: we barbecue tomorrow.",
          "steps": [
            {
              "formula": "P → ¬Q",
              "rule": "First premise",
              "why": "Rain today implies no barbecue today."
            },
            {
              "formula": "¬Q → R",
              "rule": "Second premise",
              "why": "No barbecue today implies a barbecue tomorrow."
            },
            {
              "formula": "P → R",
              "rule": "Hypothetical syllogism",
              "why": "The shared middle statement is ¬Q, so the two arrows form one chain."
            }
          ],
          "check": {
            "prompt": "Why can the two arrows be connected?",
            "answer": "The conclusion of the first conditional is exactly the hypothesis of the second."
          },
          "note": "Match the whole middle expression, including its negation."
        },
        {
          "t": "pick",
          "items": [
            {
              "topic": "Inference",
              "q": "Name the rule of inference: P ∧ Q ⟹ P.",
              "options": [
                "Simplification",
                "Addition"
              ],
              "answer": 0,
              "why": "The premise and conclusion match Simplification as displayed."
            },
            {
              "topic": "Inference",
              "q": "Name the rule of inference: P ∨ Q, ¬P ∨ R ⟹ Q ∨ R.",
              "options": [
                "Conjunction",
                "Resolution"
              ],
              "answer": 1,
              "why": "The premise and conclusion match Resolution as displayed."
            }
          ]
        }
      ],
      "visual": {
        "kind": "chain",
        "nodes": [
          "Rain",
          "No barbecue today",
          "Barbecue tomorrow"
        ],
        "caption": "The first conclusion supplies the second hypothesis. Linking the two arrows gives a direct route from rain to a barbecue tomorrow."
      },
      "section": "1.6"
    },
    {
      "nav": "A complete argument and two fallacies",
      "kicker": "Rules of Inference",
      "title": "A complete argument and two fallacies",
      "blocks": [
        {
          "t": "p",
          "html": "Let P mean it is sunny this afternoon, Q mean it is colder than yesterday, R mean we will go swimming, S mean we will take a canoe trip, and H mean we will be home by sunset. The premises are ¬P ∧ Q, R → P, ¬R → S and S → H."
        },
        {
          "t": "proofPlayer",
          "title": "From the afternoon weather to home by sunset",
          "steps": [
            {
              "formula": "¬P ∧ Q",
              "rule": "Premise",
              "why": "Start with the afternoon weather."
            },
            {
              "formula": "¬P",
              "rule": "Simplification of 1",
              "why": "Only the first conjunct is needed."
            },
            {
              "formula": "R → P",
              "rule": "Premise",
              "why": "Swimming requires sunshine."
            },
            {
              "formula": "¬R",
              "rule": "Modus tollens, 2 and 3",
              "why": "The necessary condition for swimming fails."
            },
            {
              "formula": "¬R → S",
              "rule": "Premise",
              "why": "The alternative to swimming is a canoe trip."
            },
            {
              "formula": "S",
              "rule": "Modus ponens, 4 and 5",
              "why": "Its hypothesis now holds."
            },
            {
              "formula": "S → H",
              "rule": "Premise",
              "why": "Taking the canoe guarantees the last claim."
            },
            {
              "formula": "H",
              "rule": "Modus ponens, 6 and 7",
              "why": "The canoe trip supplies the last missing premise."
            }
          ],
          "id": "summary-lab"
        },
        {
          "t": "table",
          "head": [
            "Invalid pattern",
            "Why it fails"
          ],
          "rows": [
            [
              "P → Q, Q; therefore P",
              "Affirming the consequent. Q could be true while P is false."
            ],
            [
              "P → Q, ¬P; therefore ¬Q",
              "Denying the antecedent. With P false, Q can still be true."
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "Exam trap",
          "list": [
            "Match the exact premises to a rule.",
            "A familiar-looking arrow is not enough to justify reversing it."
          ]
        },
        {
          "t": "pick",
          "items": [
            {
              "topic": "Inference",
              "q": "Name the rule of inference: P, Q ⟹ P ∧ Q.",
              "options": [
                "Conjunction",
                "Resolution"
              ],
              "answer": 0,
              "why": "The premise and conclusion match Conjunction as displayed."
            }
          ]
        }
      ],
      "visual": {
        "kind": "chain",
        "nodes": [
          "¬R",
          "S",
          "H"
        ],
        "caption": "Once swimming is ruled out, the canoe premise gives S. Apply the last conditional to S to reach home by sunset."
      },
      "section": "1.6"
    },
    {
      "nav": "Quantified inference",
      "kicker": "Rules of Inference",
      "title": "Quantified inference",
      "blocks": [
        {
          "t": "lawCards",
          "title": "Quantified inference",
          "items": [
            {
              "name": "Universal instantiation",
              "formula": "∀x P(x) ⟹ P(c) for an element c",
              "example": "Apply the rule for everyone in class to Marla."
            },
            {
              "name": "Universal generalization",
              "formula": "P(x) for arbitrary x ⟹ ∀x P(x)",
              "example": "After proving C(a) for an arbitrary student a, infer ∀x C(x)."
            },
            {
              "name": "Existential instantiation",
              "formula": "Given ∃x P(x), introduce a fresh witness c with P(c)",
              "example": "If someone is in class, call that student a. The argument may use D(a) for this witness, without assigning a to a particular student or treating a as arbitrary."
            },
            {
              "name": "Existential generalization",
              "formula": "P(c) ⟹ ∃x P(x)",
              "example": "From C(a), conclude that someone has taken computer science."
            }
          ]
        },
        {
          "t": "reveal",
          "items": [
            {
              "q": "Everyone in this class has taken computer science. Marla is in this class. What follows?",
              "a": "Use D(x) for membership in the class and C(x) for having taken computer science.<br /><b>1. Instantiate</b> ∀x(D(x) → C(x)) at Marla to get D(Marla) → C(Marla).<br /><b>2. Identify the premise</b> D(Marla), which is already given.<br /><b>3. Apply modus ponens</b> to those two statements to obtain C(Marla)."
            }
          ]
        },
        {
          "t": "table",
          "head": [
            "Someone in this class",
            "Reason"
          ],
          "rows": [
            [
              "∀x(D(x) → C(x))",
              "Premise"
            ],
            [
              "∃x D(x)",
              "Premise"
            ],
            [
              "D(a), for a fresh witness a",
              "Existential instantiation"
            ],
            [
              "D(a) → C(a)",
              "Universal instantiation"
            ],
            [
              "C(a)",
              "Modus ponens"
            ],
            [
              "∃x C(x)",
              "Existential generalization"
            ]
          ]
        },
        {
          "t": "table",
          "head": [
            "Everyone is in this class",
            "Reason"
          ],
          "rows": [
            [
              "∀x(D(x) → C(x)); ∀x D(x)",
              "Premises"
            ],
            [
              "D(a) → C(a); D(a), for arbitrary a",
              "Universal instantiation of both premises"
            ],
            [
              "C(a)",
              "Modus ponens"
            ],
            [
              "∀x C(x)",
              "Universal generalization, since a was arbitrary"
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "Witness versus arbitrary element",
          "list": [
            "An existential witness is not automatically an arbitrary element of the domain.",
            "Do not use one special witness to conclude “for all”."
          ]
        },
        {
          "t": "pick",
          "items": [
            {
              "topic": "Inference",
              "q": "Name the rule of inference: ∀x P(x) ⟹ P(c).",
              "options": [
                "Universal instantiation",
                "Existential generalization"
              ],
              "answer": 0,
              "why": "The premise and conclusion match Universal instantiation as displayed."
            },
            {
              "topic": "Inference",
              "q": "Name the rule of inference: P(c) ⟹ ∃x P(x).",
              "options": [
                "Universal instantiation",
                "Existential generalization"
              ],
              "answer": 1,
              "why": "The premise and conclusion match Existential generalization as displayed."
            }
          ]
        }
      ],
      "visual": {
        "kind": "domain",
        "nodes": [
          "∀x(D(x) → C(x))",
          "D(Marla)",
          "C(Marla)"
        ],
        "caption": "Instantiate the class rule for Marla first. Her class membership then supplies exactly the missing premise for modus ponens."
      },
      "section": "1.6"
    },
    {
      "nav": "Introduction to proofs",
      "kicker": "Introduction to Proofs",
      "title": "Introduction to proofs",
      "blocks": [
        {
          "t": "p",
          "html": "Define an even integer as n = 2K and an odd integer as n = 2K + 1 (or 2K − 1), where K is an integer. A direct proof of P → Q starts by assuming P and showing Q."
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "Direct proof: odd n implies odd n²",
          "steps": [
            "Assume n is odd: n = 2K + 1 for an integer K.",
            "n² = (2K + 1)² = 4K² + 4K + 1.",
            "n² = 2(2K² + 2K) + 1.",
            "W = 2K² + 2K is an integer, so n² = 2W + 1 is odd."
          ]
        },
        {
          "t": "guidedExample",
          "title": "Expose the form “twice an integer plus one”",
          "idea": "To prove a number is odd, express it as 2 times an integer plus 1.",
          "rule": "n is odd ⇔ n = 2k + 1 for some integer k.",
          "example": "Give a direct proof that an odd integer has an odd square.",
          "steps": [
            {
              "formula": "n = 2k + 1",
              "rule": "Assume the hypothesis",
              "why": "Because n is odd, such an integer k exists."
            },
            {
              "formula": "n² = (2k + 1)² = 4k² + 4k + 1",
              "rule": "Expand",
              "why": "Square the whole expression, including the middle term."
            },
            {
              "formula": "n² = 2(2k² + 2k) + 1",
              "rule": "Factor",
              "why": "The even terms share a factor of 2."
            },
            {
              "formula": "n² = 2w + 1, where w = 2k² + 2k",
              "rule": "Conclude",
              "why": "Since k is an integer, w is an integer. The square has the required odd form."
            }
          ],
          "check": {
            "prompt": "Why must w be an integer?",
            "answer": "The definition of odd requires twice an integer plus one. Integer sums and products make w an integer."
          },
          "note": "A direct proof begins with the hypothesis of the theorem."
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "Indirect proof: if 3n + 2 is odd, then n is odd",
          "steps": [
            "Prove the contrapositive: if n is even, then 3n + 2 is even.",
            "Let n = 2K. Then 3n + 2 = 6K + 2 = 2(3K + 1).",
            "Because 3K + 1 is an integer, 3n + 2 is even. The contrapositive, and therefore the original implication, holds."
          ]
        },
        {
          "t": "table",
          "head": [
            "Method",
            "example at n = 0"
          ],
          "rows": [
            [
              "Vacuous proof: false hypothesis",
              "If 0 &gt; 1 then 0² &gt; 0. The hypothesis is false, so the implication is true."
            ],
            [
              "Trivial proof: true conclusion",
              "If a ≥ b then a⁰ ≥ b⁰, for positive integers a,b. Both powers equal 1, so the conclusion is true."
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "Exam trap",
          "list": [
            "For a contrapositive proof, assume ¬Q and prove ¬P.",
            "A direct proof starts with P.",
            "A proof of the converse is not a proof of the original theorem."
          ]
        },
        {
          "t": "pick",
          "items": [
            {
              "topic": "Direct proof",
              "q": "Give a direct proof that if n is odd, then n² is odd. Which substitution represents the hypothesis?",
              "options": [
                "n = 2k",
                "n = 2k + 1"
              ],
              "answer": 1,
              "why": "An odd integer has the form 2k + 1."
            },
            {
              "topic": "Contrapositive",
              "q": "Prove indirectly: if 3n + 2 is odd, then n is odd. Which implication is its contrapositive?",
              "options": [
                "If n is even, then 3n + 2 is even.",
                "If 3n + 2 is even, then n is even."
              ],
              "answer": 0,
              "why": "Reverse and negate both clauses."
            },
            {
              "topic": "Vacuous proof",
              "q": "Show that P(0) is true for P(n): if n &gt; 1, then n² &gt; n. What makes the implication true?",
              "options": [
                "0² &gt; 0 is true.",
                "0 &gt; 1 is false."
              ],
              "answer": 1,
              "why": "A false hypothesis makes the implication true."
            },
            {
              "topic": "Trivial proof",
              "q": "Show that P(0) is true for P(n): if a ≥ b, then aⁿ ≥ bⁿ, with positive integers a and b.",
              "options": [
                "a⁰ &gt; b⁰",
                "a⁰ = b⁰ = 1"
              ],
              "answer": 1,
              "why": "The conclusion holds for all permitted a and b."
            }
          ]
        }
      ],
      "visual": {
        "kind": "stair",
        "nodes": [
          "n = 2k + 1",
          "Square",
          "2w + 1"
        ],
        "caption": "Write the odd number as twice an integer plus one. Expand its square, then collect the even terms so the remaining one is visible.",
        "plot": {
          "type": "stairs",
          "labels": [
            "n = 2k + 1",
            "(2k + 1)²",
            "2w + 1"
          ]
        }
      },
      "section": "1.7"
    },
    {
      "nav": "Contradiction and proof by cases",
      "kicker": "Introduction to Proofs",
      "title": "Contradiction and proof by cases",
      "blocks": [
        {
          "t": "proofPlayer",
          "title": "Prove an odd integer has an odd square",
          "steps": [
            {
              "formula": "n odd; n² even",
              "rule": "Contradiction hypothesis",
              "why": "Keep the hypothesis and temporarily deny the conclusion."
            },
            {
              "formula": "n = 2k + 1",
              "rule": "Definition of odd",
              "why": "An integer k exists because n is odd."
            },
            {
              "formula": "n² = 2(2k² + 2k) + 1",
              "rule": "Expansion",
              "why": "Twice an integer plus one is odd."
            },
            {
              "formula": "n² is odd",
              "rule": "Contradiction",
              "why": "The square cannot be both even and odd. Therefore there is no odd integer with an even square."
            }
          ]
        },
        {
          "t": "p",
          "html": "For <b>proof by cases</b>, cover every possibility P₁ ∨ P₂ ∨ … ∨ Pₙ and prove the desired Q in each case. Group the cases explicitly: (P₁ ∨ … ∨ Pₙ) → Q ≡ (P₁ → Q) ∧ … ∧ (Pₙ → Q)."
        },
        {
          "t": "table",
          "head": [
            "Case for |xy| = |x||y|",
            "Evaluate both sides"
          ],
          "rows": [
            [
              "x ≥ 0, y ≥ 0",
              "|xy| = xy; |x||y| = xy"
            ],
            [
              "x ≥ 0, y &lt; 0",
              "|xy| = −xy; |x||y| = x(−y) = −xy"
            ],
            [
              "x &lt; 0, y ≥ 0",
              "|xy| = −xy; |x||y| = (−x)y = −xy"
            ],
            [
              "x &lt; 0, y &lt; 0",
              "|xy| = xy; |x||y| = (−x)(−y) = xy"
            ]
          ]
        },
        {
          "t": "reveal",
          "items": [
            {
              "q": "if n is an even or odd integer, show that 2n + 3 is odd.",
              "a": "If n = 2K, then 2n + 3 = 2(2K + 1) + 1. If n = 2K + 1, then 2n + 3 = 2(2K + 2) + 1. In either case the result has the form 2W + 1."
            },
            {
              "q": "if integer n is not divisible by 3, show n² is not divisible by 3.",
              "a": "Use the two remaining integer remainder cases: n = 3K + 1 gives n² = 3(3K² + 2K) + 1; n = 3K + 2 gives n² = 3(3K² + 4K + 1) + 1. Each square has remainder 1."
            }
          ]
        },
        {
          "t": "proofPlayer",
          "title": "Carry the odd form through both parity cases",
          "steps": [
            {
              "formula": "n = 2k or n = 2k + 1",
              "rule": "Split all integers into two cases",
              "why": "An integer is even or odd. The same conclusion is required in both cases."
            },
            {
              "formula": "n = 2k ⇒ 2n + 3 = 4k + 3 = 2(2k + 1) + 1",
              "rule": "Even case",
              "why": "The expression is odd because 2k + 1 is an integer."
            },
            {
              "formula": "n = 2k + 1 ⇒ 2n + 3 = 4k + 5 = 2(2k + 2) + 1",
              "rule": "Odd case",
              "why": "The expression again has twice an integer plus one, so both cases prove the claim."
            }
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "Exam check",
          "list": [
            "For <b>P → Q</b>, the contradiction assumption is <b>P ∧ ¬Q</b>.",
            "In a proof by cases, the cases must <b>cover the domain</b>, including zero when using signs."
          ]
        }
      ],
      "visual": {
        "kind": "split",
        "nodes": [
          "n even",
          "n odd",
          "2n + 3 odd"
        ],
        "caption": "Split an integer into its two parity cases. Each substitution yields twice an integer plus one, so both branches reach the same conclusion."
      },
      "section": "1.7"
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
              "term": "contradiction",
              "ar": "تناقض منطقي",
              "def": "A compound proposition that is always false.",
              "ex": "P ∧ ¬P.",
              "cls": "logic term"
            },
            {
              "term": "contrapositive",
              "ar": "المقابل المعاكس",
              "def": "Reverse an implication and negate both parts.",
              "ex": "¬Q → ¬P.",
              "cls": "logic term"
            },
            {
              "term": "proof by cases",
              "ar": "برهان بالحالات",
              "def": "Prove the conclusion separately in every possible case.",
              "ex": "The four sign cases for |xy| = |x||y|.",
              "cls": "logic term"
            }
          ]
        }
      ],
      "extra": true,
      "visual": {
        "kind": "arrow",
        "nodes": [
          "¬Q",
          "P → Q",
          "∴ ¬P"
        ],
        "caption": "In modus tollens, the failed conclusion rules out the hypothesis of a true conditional."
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
            "A valid argument has no case with true premises and a false conclusion.",
            "A contrapositive reverses and negates the original implication.",
            "Proof by contradiction for P → Q starts with P ∧ ¬Q.",
            "A proof by cases covers all possibilities."
          ]
        },
        {
          "t": "cards",
          "items": [
            {
              "title": "Exit question",
              "html": "Which assumption starts each proof?"
            },
            {
              "title": "After class",
              "html": "Prove that an odd integer has an odd square using the direct and contradiction methods. Identify the first line in each proof."
            }
          ],
          "cols": 2
        }
      ],
      "extra": true,
      "visual": {
        "kind": "chain",
        "nodes": [
          "Premises",
          "Valid rule",
          "Conclusion"
        ],
        "caption": "Read the chain upward. Given ¬R → S and S → H, use ¬R to obtain S, then use S to obtain H. Both moves are modus ponens.",
        "plot": {
          "type": "stairs",
          "labels": [
            "¬R",
            "S",
            "H"
          ]
        },
        "interaction": {
          "type": "deduction",
          "caption": "D(x) means x is in this class. C(x) means x has taken computer science. Each deduction keeps Marla as the same student.",
          "steps": [
            [
              "Premises",
              "∀x(D(x) → C(x)); D(Marla)",
              "The class rule holds for every student in the domain, and Marla is in this class."
            ],
            [
              "Instantiate",
              "D(Marla) → C(Marla)",
              "Apply the universal premise to Marla."
            ],
            [
              "Modus ponens",
              "∴ C(Marla)",
              "Combine the conditional with D(Marla)."
            ]
          ]
        }
      }
    }
  ],
  "quizSize": 10,
  "quiz": [
    {
      "topic": "Inference",
      "q": "Name the rule of inference: P ⟹ P ∨ Q.",
      "options": [
        "Addition",
        "Simplification"
      ],
      "answer": 0,
      "why": "The premise and conclusion match Addition as displayed."
    },
    {
      "topic": "Inference",
      "q": "Name the rule of inference: P, Q ⟹ P ∧ Q.",
      "options": [
        "Conjunction",
        "Resolution"
      ],
      "answer": 0,
      "why": "The premise and conclusion match Conjunction as displayed."
    },
    {
      "topic": "Inference",
      "q": "Name the rule of inference: ¬Q, P → Q ⟹ ¬P.",
      "options": [
        "Modus ponens",
        "Modus tollens"
      ],
      "answer": 1,
      "why": "The premise and conclusion match Modus tollens as displayed."
    },
    {
      "topic": "Inference",
      "q": "Name the rule of inference: P ∨ Q, ¬P ⟹ Q.",
      "options": [
        "Disjunctive syllogism",
        "Hypothetical syllogism"
      ],
      "answer": 0,
      "why": "The premise and conclusion match Disjunctive syllogism as displayed."
    },
    {
      "topic": "Inference",
      "q": "Name the rule of inference: ∀x P(x) ⟹ P(c).",
      "options": [
        "Universal instantiation",
        "Existential generalization"
      ],
      "answer": 0,
      "why": "The premise and conclusion match Universal instantiation as displayed."
    },
    {
      "topic": "Fallacies",
      "q": "Is this argument valid? P → Q. Q. Therefore P.",
      "options": [
        "False",
        "True"
      ],
      "answer": 0,
      "why": "With P false and Q true the premises hold but P does not."
    },
    {
      "topic": "Direct proof",
      "q": "Give a direct proof that if n is odd, then n² is odd. Which substitution represents the hypothesis?",
      "options": [
        "n = 2k",
        "n = 2k + 1"
      ],
      "answer": 1,
      "why": "An odd integer has the form 2k + 1."
    },
    {
      "topic": "Vacuous proof",
      "q": "Show that P(0) is true for P(n): if n &gt; 1, then n² &gt; n. What makes the implication true?",
      "options": [
        "0² &gt; 0 is true.",
        "0 &gt; 1 is false."
      ],
      "answer": 1,
      "why": "A false hypothesis makes the implication true."
    },
    {
      "topic": "Contradiction",
      "q": "Prove by contradiction that if n is odd, then n² is odd. Which assumption gives a contradiction?",
      "options": [
        "n is even and n² is odd.",
        "n is odd and n² is even."
      ],
      "answer": 1,
      "why": "The negation of the target implication is P ∧ ¬Q."
    },
    {
      "topic": "Cases",
      "q": "Use proof by cases to show that 2n + 3 is odd. For n = 2k + 1, write 2n + 3 in the form 2m + 1.",
      "options": [
        "2(2k + 1) + 1",
        "2(2k + 2) + 1"
      ],
      "answer": 1,
      "why": "Substitute to obtain 4k + 5."
    }
  ],
  "summaryPage": "summary/",
  "summaryDeck": [
    {
      "t": "flip",
      "title": "Justify the next line",
      "kicker": "Review",
      "items": [
        [
          "Modus ponens",
          "P, P → Q ⟹ Q"
        ],
        [
          "Modus tollens",
          "¬Q, P → Q ⟹ ¬P"
        ],
        [
          "Vacuous proof",
          "The hypothesis is false"
        ],
        [
          "Trivial proof",
          "The conclusion is true"
        ]
      ],
      "activity": "summary-lab"
    }
  ],
  "cover": {
    "palette": "ember",
    "kind": "chain",
    "nodes": [
      "No sunshine",
      "No swimming",
      "Canoe trip"
    ],
    "caption": "A weather forecast can become a proof. Every link in the argument needs a premise and a rule.",
    "plot": {
      "type": "inference",
      "labels": [
        "R → P",
        "¬P",
        "∴ ¬R"
      ]
    }
  }
};
