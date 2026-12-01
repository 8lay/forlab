window.EXTRA = {
  "code": "1.5",
  "chapter": 1,
  "part": 5,
  "rounds": [
    {
      "type": "sort",
      "mode": "builder",
      "name": "Proof & Inference Builder",
      "level": "Medium",
      "intro": "Use the weather premises to reach home by sunset. P: sunny; Q: colder; R: swimming; S: canoe trip; H: home by sunset. Given ¬P ∧ Q, R → P, ¬R → S and S → H, place each conclusion by its reason.",
      "groups": [
        "1 · Simplification",
        "2 · Modus tollens",
        "3 · Modus ponens with ¬R → S",
        "4 · Modus ponens with S → H"
      ],
      "items": [
        {
          "t": "¬P",
          "g": 0,
          "why": "Take the first conjunct of the weather premise."
        },
        {
          "t": "¬R",
          "g": 1,
          "why": "Swimming requires sunshine, which has been ruled out."
        },
        {
          "t": "S",
          "g": 2,
          "why": "Not swimming leads to the canoe trip."
        },
        {
          "t": "H",
          "g": 3,
          "why": "Taking the canoe gives the final conclusion."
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
          "q": "Name the rule of inference: P, P → Q ⟹ Q.",
          "options": [
            "Modus ponens",
            "Modus tollens"
          ],
          "answer": 0,
          "why": "The premise and conclusion match Modus ponens as displayed."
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
          "q": "Name the rule of inference: P → Q, Q → R ⟹ P → R.",
          "options": [
            "Disjunctive syllogism",
            "Hypothetical syllogism"
          ],
          "answer": 1,
          "why": "The premise and conclusion match Hypothetical syllogism as displayed."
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
          "topic": "Inference",
          "q": "Name the rule of inference: P ∨ Q, ¬P ∨ R ⟹ Q ∨ R.",
          "options": [
            "Conjunction",
            "Resolution"
          ],
          "answer": 1,
          "why": "The premise and conclusion match Resolution as displayed."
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
          "topic": "Fallacies",
          "q": "Is this argument valid? P → Q. ¬P. Therefore ¬Q.",
          "options": [
            "True",
            "False"
          ],
          "answer": 1,
          "why": "P can be false while Q is true."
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
          "topic": "Inference",
          "q": "Name the rule of inference: P(c) ⟹ ∃x P(x).",
          "options": [
            "Universal instantiation",
            "Existential generalization"
          ],
          "answer": 1,
          "why": "The premise and conclusion match Existential generalization as displayed."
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
          "topic": "Contrapositive",
          "q": "Prove indirectly: if 3n + 2 is odd, then n is odd. Which implication is its contrapositive?",
          "options": [
            "If n is even, then 3n + 2 is even.",
            "If 3n + 2 is even, then n is even."
          ],
          "answer": 0,
          "why": "Reverse and negate both clauses."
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
          "q": "Use proof by cases to show that |xy| = |x||y|. What are both sides when x &lt; 0 and y ≥ 0?",
          "options": [
            "−xy",
            "xy"
          ],
          "answer": 0,
          "why": "xy ≤ 0 and |x||y| = (−x)y."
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
        },
        {
          "topic": "Cases",
          "q": "Prove that if n is not divisible by 3, then n² is not divisible by 3. What is the remainder of n² in the two cases?",
          "options": [
            "1 in both cases",
            "2 in one case"
          ],
          "answer": 0,
          "why": "The nonzero remainders 1 and 2 produce square remainders 1 and 1."
        }
      ]
    }
  ]
};
