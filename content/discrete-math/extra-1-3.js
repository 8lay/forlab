window.EXTRA = {
  "code": "1.3",
  "chapter": 1,
  "part": 3,
  "rounds": [
    {
      "type": "sort",
      "mode": "matcher",
      "name": "Quantifier & Logic Matcher",
      "level": "Medium",
      "intro": "Match each statement about students taking calculus to its formula. P(x) means x has taken calculus.",
      "groups": [
        "∀x P(x)",
        "∃x P(x)",
        "∃x ¬P(x)",
        "∀x ¬P(x)"
      ],
      "items": [
        {
          "t": "Every student has taken calculus.",
          "g": 0,
          "why": "Each student must satisfy P."
        },
        {
          "t": "Some student has taken calculus.",
          "g": 1,
          "why": "One witness is enough."
        },
        {
          "t": "Not every student has taken calculus.",
          "g": 2,
          "why": "A counterexample is a student who has not taken calculus."
        },
        {
          "t": "No student has taken calculus.",
          "g": 3,
          "why": "P fails for every student."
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
          "q": "Determine the truth value of ∃x(x² &gt; 10) over {1,2,3,4}.",
          "options": [
            "False",
            "True"
          ],
          "answer": 1,
          "why": "x = 4 is a witness."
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
          "topic": "Quantifiers",
          "q": "Determine the truth value of ∃x(x = 0.1) over the integers.",
          "options": [
            "True",
            "False"
          ],
          "answer": 1,
          "why": "0.1 is not an integer."
        },
        {
          "topic": "Scope",
          "q": "Which variable is free in ∃x Q(x,y)?",
          "options": [
            "y",
            "x"
          ],
          "answer": 0,
          "why": "The quantifier binds x only."
        },
        {
          "topic": "Negation",
          "q": "What is the negation of ∀x(x² &gt; x)?",
          "options": [
            "∃x(x² &lt; x)",
            "∃x(x² ≤ x)"
          ],
          "answer": 1,
          "why": "The negation of &gt; is ≤."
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
          "topic": "Quantifiers",
          "q": "Determine the truth value of ∃x∀y(x + y = 0) over the integers.",
          "options": [
            "True",
            "False"
          ],
          "answer": 1,
          "why": "No fixed x works for every y."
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
          "topic": "Quantifiers",
          "q": "Determine the truth value of ∀x∃y(x + y = 0) over the integers.",
          "options": [
            "False",
            "True"
          ],
          "answer": 1,
          "why": "Choose y = −x."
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
  ]
};
