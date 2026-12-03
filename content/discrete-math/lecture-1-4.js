window.LECTURE = {
  "code": "1.4",
  "week": 1,
  "chapter": 1,
  "part": 4,
  "short": "Translation into Logical Expressions",
  "title": "Translation into Logical Expressions",
  "intro": "Read a sentence as a set of roles. Decide who acts on whom, choose the domain and then put the quantifiers in the order those choices are made.",
  "outcomes": [
    "Translate statements with explicit domains.",
    "Express unique existence with predicates and quantifiers.",
    "Compare models for visits, animals, and relations."
  ],
  "words": [
    "All dogs have legs",
    "Some cats are black",
    "Nobody visited Ali",
    "Exactly one"
  ],
  "prev": {
    "href": "../lecture-1-3/",
    "label": "Chapter 1 · Part 3"
  },
  "next": {
    "href": "../lecture-1-5/",
    "label": "Chapter 1 · Part 5"
  },
  "scenes": [
    {
      "nav": "Translating predicates with an explicit domain",
      "kicker": "Nested Quantifiers",
      "title": "Translating predicates with an explicit domain",
      "blocks": [
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "title": "Domain",
              "html": "Decide what each variable ranges over.",
              "tone": "mint"
            },
            {
              "title": "Predicates",
              "html": "Define the properties and keep the argument order explicit.",
              "tone": "blue"
            },
            {
              "title": "Quantifiers",
              "html": "Use ∀ for every and ∃ for at least one.",
              "tone": "sun"
            },
            {
              "title": "Scope",
              "html": "Group the clauses and check which witness depends on which variable.",
              "tone": "mint"
            }
          ]
        },
        {
          "t": "table",
          "head": [
            "Domain / statement",
            "Translation"
          ],
          "rows": [
            [
              "All people; S(x): in this class, C(x): studied calculus",
              "∀x(S(x) → C(x))"
            ],
            [
              "Only this class; everyone studied calculus",
              "∀x C(x)"
            ],
            [
              "All students; S(x): in this class, C(x): studied calculus",
              "∀x(S(x) → C(x))"
            ],
            [
              "All people; no one is perfect",
              "∀x ¬P(x)"
            ],
            [
              "All people; all your friends are perfect",
              "∀x(F(x) → P(x))"
            ],
            [
              "Students; nobody speaks French or knows C++",
              "∀x ¬(P(x) ∨ Q(x))"
            ],
            [
              "Students; someone speaks French but does not know C++",
              "∃x(P(x) ∧ ¬Q(x))"
            ]
          ]
        },
        {
          "t": "p",
          "html": "Let F(x) mean x is female, P(x) mean x is a parent and M(x,y) mean x is the mother of y. Express “If a person is female and is a parent, then this person is someone’s mother” as <b>∀x((F(x) ∧ P(x)) → ∃y M(x,y))</b>."
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "Exam trap",
          "list": [
            "With a domain of all people, use an implication to restrict a universal claim to students or friends.",
            "A conjunction would instead assert that every person belongs to the restricted group."
          ]
        },
        {
          "t": "proofPlayer",
          "title": "Translate “Everyone in this class has taken calculus”",
          "steps": [
            {
              "formula": "x ranges over people",
              "rule": "Domain",
              "why": "Some people may be outside the class."
            },
            {
              "formula": "S(x) → C(x)",
              "rule": "Restriction",
              "why": "Class membership triggers the requirement to have taken calculus."
            },
            {
              "formula": "∀x(S(x) → C(x))",
              "rule": "Universal quantification",
              "why": "Apply that conditional to every person."
            }
          ],
          "id": "summary-lab"
        },
        {
          "t": "guidedExample",
          "title": "Let the domain decide whether a restriction is needed",
          "idea": "When variables range over all people, membership in the class is a condition inside the formula.",
          "rule": "∀x(S(x) → C(x)), with S(x): x is in this class and C(x): x has taken calculus.",
          "example": "Translate “Everyone in this class has taken calculus”.",
          "steps": [
            {
              "formula": "Domain: all people",
              "rule": "Choose the domain",
              "why": "The variable can name a person outside the class as well as one inside it."
            },
            {
              "formula": "S(x) → C(x)",
              "rule": "Restrict the claim",
              "why": "If the person is in the class, the calculus requirement applies."
            },
            {
              "formula": "∀x(S(x) → C(x))",
              "rule": "Quantify",
              "why": "Place ∀x outside the entire conditional. It applies to both S(x) and C(x), so the condition and conclusion refer to the same person."
            },
            {
              "formula": "∀x C(x)",
              "rule": "Restrict the domain instead",
              "why": "If the domain consists only of this class, class membership is already guaranteed."
            }
          ],
          "check": {
            "prompt": "What would ∀x(S(x) ∧ C(x)) assert over all people?",
            "answer": "It would assert that every person is in this class and has taken calculus."
          },
          "note": "Use the same domain when comparing two translations."
        }
      ],
      "visual": {
        "kind": "fork",
        "nodes": [
          "All people",
          "In class?",
          "Took calculus"
        ],
        "caption": "When x ranges over all people, class membership is the hypothesis. If x is in the class, x must have taken calculus. If x is outside the class, the conditional holds whether or not x took calculus."
      },
      "section": "1.5"
    },
    {
      "nav": "Best friends and computer ownership",
      "kicker": "Nested Quantifiers",
      "title": "Best friends and computer ownership",
      "blocks": [
        {
          "t": "p",
          "html": "Let <b>B(x,y)</b> mean “x is the best friend of y,” with all variables ranging over people."
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "Everyone has exactly one best friend",
          "steps": [
            "Fix an arbitrary person <b>y</b>.",
            "Choose a person <b>x</b> such that B(x,y).",
            "For every person <b>z</b>, if B(z,y), then z = x. The best friend of y is unique.",
            "Combine existence and uniqueness: <b>∀y∃x(B(x,y) ∧ ∀z(B(z,y) → z = x))</b>."
          ]
        },
        {
          "t": "p",
          "html": "For students in your school, let C(x) mean x has a computer, and F(x,y) mean x and y are friends. <b>∀x(C(x) ∨ ∃y(C(y) ∧ F(x,y)))</b> means that every student has a computer or has a friend who has a computer."
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "Exam check",
          "list": [
            "The existential clause picks a friend with a computer for each student who needs one.",
            "For <b>exactly one</b>, show both existence and uniqueness."
          ]
        }
      ],
      "visual": {
        "kind": "domain",
        "nodes": [
          "Fix y",
          "Choose x",
          "B(z,y) ⇒ z = x"
        ],
        "caption": "Choosing a best friend establishes existence. Uniqueness requires every best friend of that same person to equal the one chosen."
      },
      "section": "1.5"
    },
    {
      "nav": "Exercise 1 · Visits",
      "kicker": "Nested Quantifiers",
      "title": "Exercise 1 · Visits",
      "blocks": [
        {
          "t": "p",
          "html": "Domain: people. Teacher(x) means x is a teacher; Student(x) means x is a student; Visit(x,y) means x visited y."
        },
        {
          "t": "reveal",
          "cta": "Show solution",
          "items": [
            {
              "q": "A. Ali visited Sami.",
              "a": "<b>Visit(Ali,Sami)</b><br />Both people are named."
            },
            {
              "q": "B. Ali visited everyone.",
              "a": "<b>∀y Visit(Ali,y)</b><br />Only the visitor is fixed."
            },
            {
              "q": "C. Ali visited someone.",
              "a": "<b>∃y Visit(Ali,y)</b><br />One visited person is enough."
            },
            {
              "q": "D. Ali visited some teachers.",
              "a": "<b>∃y(Teacher(y) ∧ Visit(Ali,y))</b><br />A witness must be a teacher and have been visited."
            },
            {
              "q": "E. Ali visited all teachers.",
              "a": "<b>∀y(Teacher(y) → Visit(Ali,y))</b><br />The implication restricts the universal claim to teachers."
            },
            {
              "q": "F. Someone visited someone.",
              "a": "<b>∃x∃y Visit(x,y)</b><br />Choose a visitor and a person visited."
            },
            {
              "q": "G. Everyone visited someone.",
              "a": "<b>∀x∃y Visit(x,y)</b><br />The visited person may depend on the visitor."
            },
            {
              "q": "H. Someone visited everyone.",
              "a": "<b>∃x∀y Visit(x,y)</b><br />One visitor visits everyone."
            },
            {
              "q": "I. Everyone visited everyone.",
              "a": "<b>∀x∀y Visit(x,y)</b><br />Every pair satisfies Visit."
            },
            {
              "q": "J. Everyone has been visited by someone.",
              "a": "<b>∀y∃x Visit(x,y)</b><br />Each visited person has a visitor."
            },
            {
              "q": "K. Ali did not visit anyone ⇔ Ali visited nobody.",
              "a": "<b>¬∃y Visit(Ali,y) ≡ ∀y ¬Visit(Ali,y)</b><br />Nobody is a witness."
            },
            {
              "q": "L. Ali did not visit everyone.",
              "a": "<b>¬∀y Visit(Ali,y) ≡ ∃y ¬Visit(Ali,y)</b><br />At least one person was not visited."
            },
            {
              "q": "M. All students visited Ali and some teacher too.",
              "a": "<b>∀x(Student(x) → (Visit(x,Ali) ∧ ∃y(Teacher(y) ∧ Visit(x,y))))</b><br />Each student visits Ali and a teacher. If the same teacher is intended, put ∃y outside ∀x: ∃y(Teacher(y) ∧ ∀x(Student(x) → (Visit(x,Ali) ∧ Visit(x,y))))."
            },
            {
              "q": "N. All students visited Ali and some teacher did.",
              "a": "<b>(∀x(Student(x) → Visit(x,Ali))) ∧ ∃y(Teacher(y) ∧ Visit(y,Ali))</b><br />The teacher is an additional visitor of Ali."
            },
            {
              "q": "O. Ali visited everyone but nobody visited him.",
              "a": "<b>(∀y Visit(Ali,y)) ∧ (∀y ¬Visit(y,Ali))</b><br />The two claims together are inconsistent over all people: instantiating both with Ali yields Visit(Ali,Ali) ∧ ¬Visit(Ali,Ali)."
            }
          ]
        },
        {
          "t": "guidedExample",
          "title": "Read the relation in its original direction",
          "idea": "The first argument is the visitor. The second argument is the person visited. Quantifiers choose values for those roles.",
          "rule": "Visit(x,y): x visited y. Domain: people.",
          "example": "Compare “Everyone visited someone” and “Someone visited everyone”.",
          "steps": [
            {
              "formula": "∀x∃y Visit(x,y)",
              "rule": "Everyone visited someone",
              "why": "Choose each visitor x, then allow a visited person y for that visitor."
            },
            {
              "formula": "∃x∀y Visit(x,y)",
              "rule": "Someone visited everyone",
              "why": "Choose one visitor x first. That same visitor must visit every y."
            },
            {
              "formula": "∀y∃x Visit(x,y)",
              "rule": "Everyone has been visited by someone",
              "why": "Choose each person visited y, then require a visitor x for that person."
            }
          ],
          "check": {
            "prompt": "Which argument stays fixed in “Ali visited everyone”?",
            "answer": "The first argument. The translation is ∀y Visit(Ali,y)."
          },
          "note": "Changing the quantifier order can change who depends on whom."
        },
        {
          "t": "pick",
          "items": [
            {
              "topic": "Translation",
              "q": "Translate the following into logic: Ali visited Sami.",
              "options": [
                "∀y Visit(Ali,y)",
                "Visit(Ali,Sami)"
              ],
              "answer": 1,
              "why": "Both people are named."
            },
            {
              "topic": "Translation",
              "q": "Translate the following into logic: Ali visited everyone.",
              "options": [
                "∀y Visit(Ali,y)",
                "∃y Visit(Ali,y)"
              ],
              "answer": 0,
              "why": "Only the visitor is fixed."
            },
            {
              "topic": "Translation",
              "q": "Translate the following into logic: Ali visited someone.",
              "options": [
                "∃y Visit(Ali,y)",
                "∃y(Teacher(y) ∧ Visit(Ali,y))"
              ],
              "answer": 0,
              "why": "One visited person is enough."
            },
            {
              "topic": "Translation",
              "q": "Translate the following into logic: Ali visited some teachers.",
              "options": [
                "∀y(Teacher(y) → Visit(Ali,y))",
                "∃y(Teacher(y) ∧ Visit(Ali,y))"
              ],
              "answer": 1,
              "why": "A witness must be a teacher and have been visited."
            },
            {
              "topic": "Translation",
              "q": "Translate the following into logic: Someone visited someone.",
              "options": [
                "∃x∃y Visit(x,y)",
                "∀x∃y Visit(x,y)"
              ],
              "answer": 0,
              "why": "Choose a visitor and a person visited."
            },
            {
              "topic": "Translation",
              "q": "Translate the following into logic: Everyone visited someone.",
              "options": [
                "∃x∀y Visit(x,y)",
                "∀x∃y Visit(x,y)"
              ],
              "answer": 1,
              "why": "The visited person may depend on the visitor."
            },
            {
              "topic": "Translation",
              "q": "Translate the following into logic: Someone visited everyone.",
              "options": [
                "∃x∀y Visit(x,y)",
                "∀x∀y Visit(x,y)"
              ],
              "answer": 0,
              "why": "One visitor visits everyone."
            },
            {
              "topic": "Translation",
              "q": "Translate the following into logic: Everyone visited everyone.",
              "options": [
                "∀x∀y Visit(x,y)",
                "∀y∃x Visit(x,y)"
              ],
              "answer": 0,
              "why": "Every pair satisfies Visit."
            },
            {
              "topic": "Translation",
              "q": "Translate the following into logic: Ali did not visit anyone ⇔ Ali visited nobody.",
              "options": [
                "¬∀y Visit(Ali,y) ≡ ∃y ¬Visit(Ali,y)",
                "¬∃y Visit(Ali,y) ≡ ∀y ¬Visit(Ali,y)"
              ],
              "answer": 1,
              "why": "Nobody is a witness."
            },
            {
              "topic": "Translation",
              "q": "Translate the following into logic: Ali did not visit everyone.",
              "options": [
                "∀x(Student(x) → (Visit(x,Ali) ∧ ∃y(Teacher(y) ∧ Visit(x,y))))",
                "¬∀y Visit(Ali,y) ≡ ∃y ¬Visit(Ali,y)"
              ],
              "answer": 1,
              "why": "At least one person was not visited."
            },
            {
              "topic": "Translation",
              "q": "Translate the following into logic: All students visited Ali and some teacher did.",
              "options": [
                "(∀x(Student(x) → Visit(x,Ali))) ∧ ∃y(Teacher(y) ∧ Visit(y,Ali))",
                "(∀y Visit(Ali,y)) ∧ (∀y ¬Visit(y,Ali))"
              ],
              "answer": 0,
              "why": "The teacher is an additional visitor of Ali."
            },
            {
              "topic": "Translation",
              "q": "Translate the following into logic: Ali visited everyone but nobody visited him.",
              "options": [
                "Visit(Ali,Sami)",
                "(∀y Visit(Ali,y)) ∧ (∀y ¬Visit(y,Ali))"
              ],
              "answer": 1,
              "why": "The two claims together are inconsistent over all people: instantiating both with Ali yields Visit(Ali,Ali) ∧ ¬Visit(Ali,Ali)."
            }
          ]
        }
      ],
      "visual": {
        "kind": "arrow",
        "nodes": [
          "Ali",
          "Visit(Ali,Sami)",
          "Sami"
        ],
        "caption": "Keep the visitor in the first argument. A named person stays a constant; replace “someone” with a variable and bind it with ∃.",
        "plot": {
          "type": "relation",
          "labels": [
            "Ali",
            "Visit(x,y)",
            "Sami"
          ],
          "edges": [
            "visitor · x",
            "visited · y"
          ]
        }
      },
      "section": "1.5"
    },
    {
      "nav": "Exercise 2 · Animals",
      "title": "Exercise 2 · Animals",
      "kicker": "Nested Quantifiers",
      "blocks": [
        {
          "t": "p",
          "html": "Domain: animals. Skin, Dog, Legs, Cat, Black, White and English mean has skin, is a dog, has legs, is a cat, is black, is white and can speak English, respectively."
        },
        {
          "t": "reveal",
          "cta": "Show solution",
          "items": [
            {
              "q": "A. All animals have skin.",
              "a": "<b>∀x Skin(x)</b><br />The domain already consists of animals."
            },
            {
              "q": "B. All dogs have legs.",
              "a": "<b>∀x(Dog(x) → Legs(x))</b><br />The claim is restricted to dogs."
            },
            {
              "q": "C. Some cats are black.",
              "a": "<b>∃x(Cat(x) ∧ Black(x))</b><br />One animal must satisfy both predicates."
            },
            {
              "q": "D. Some cats are black or white.",
              "a": "<b>∃x(Cat(x) ∧ (Black(x) ∨ White(x)))</b><br />The animal must be a cat and satisfy at least one color predicate."
            },
            {
              "q": "E. No cat can speak English.",
              "a": "<b>∀x(Cat(x) → ¬English(x))</b><br />Equivalently, ¬∃x(Cat(x) ∧ English(x))."
            }
          ]
        },
        {
          "t": "proofPlayer",
          "title": "Translate “some cats are black or white”",
          "steps": [
            {
              "formula": "x ranges over animals",
              "rule": "Fix the domain",
              "why": "A candidate can be any animal, so add a predicate for being a cat."
            },
            {
              "formula": "Cat(x) ∧ (Black(x) ∨ White(x))",
              "rule": "Group the color choices",
              "why": "The same candidate must be a cat and satisfy at least one of the color predicates."
            },
            {
              "formula": "∃x(Cat(x) ∧ (Black(x) ∨ White(x)))",
              "rule": "Choose one witness",
              "why": "The existential quantifier binds the entire condition for that animal."
            }
          ]
        }
      ],
      "visual": {
        "kind": "fork",
        "nodes": [
          "Animals",
          "Dogs",
          "Have legs"
        ],
        "caption": "If the domain already consists of animals, every variable is an animal. Inside that domain, restrict “all dogs” with a condition on being a dog."
      },
      "section": "1.5"
    },
    {
      "nav": "Exercise 3 · People and fruits",
      "kicker": "Nested Quantifiers",
      "title": "Exercise 3 · People and fruits",
      "blocks": [
        {
          "t": "p",
          "html": "Use people for x and y, and fruits for f. L(x,y) means person x likes person y, and L(x,f) means person x likes fruit f; Friend(x,y) means x and y are friends; Student(x) and Teacher(x) identify the groups; Teach(x,y) means x teaches y. Use apples and oranges as fruit constants."
        },
        {
          "t": "reveal",
          "cta": "Show solution",
          "items": [
            {
              "q": "A. Everybody likes apples.",
              "a": "<b>∀x L(x,apples)</b><br />Every person likes apples."
            },
            {
              "q": "B. Somebody likes apples but not oranges.",
              "a": "<b>∃x(L(x,apples) ∧ ¬L(x,oranges))</b><br />The same person satisfies both conditions."
            },
            {
              "q": "C. Everybody likes apples or oranges.",
              "a": "<b>∀x(L(x,apples) ∨ L(x,oranges))</b><br />People can choose different fruits."
            },
            {
              "q": "D. Everybody likes some fruits.",
              "a": "<b>∀x∃f L(x,f)</b><br />Here f ranges over fruits."
            },
            {
              "q": "E. Everybody likes somebody.",
              "a": "<b>∀x∃y L(x,y)</b><br />Here x and y range over people."
            },
            {
              "q": "F. Everyone likes Ali.",
              "a": "<b>∀x L(x,Ali)</b><br />Ali is the object of liking."
            },
            {
              "q": "G. Ahmad likes Ali.",
              "a": "<b>L(Ahmad,Ali)</b><br />No quantifier is needed."
            },
            {
              "q": "H. Someone likes everyone.",
              "a": "<b>∃x∀y L(x,y)</b><br />One person likes every person."
            },
            {
              "q": "I. No one likes everyone.",
              "a": "<b>¬∃x∀y L(x,y) ≡ ∀x∃y ¬L(x,y)</b><br />Each person has someone they do not like."
            },
            {
              "q": "J. Everyone likes himself/herself.",
              "a": "<b>∀x L(x,x)</b><br />Both arguments are the same person."
            },
            {
              "q": "K. There is someone whom everybody likes.",
              "a": "<b>∃y∀x L(x,y)</b><br />One person is liked by all."
            }
          ]
        },
        {
          "t": "reveal",
          "cta": "Show solution",
          "items": [
            {
              "q": "L. Some students like some teachers.",
              "a": "<b>∃x∃y(Student(x) ∧ Teacher(y) ∧ L(x,y))</b><br />The student is the first argument of L."
            },
            {
              "q": "M. Ali and Ahmad are friends.",
              "a": "<b>Friend(Ali,Ahmad)</b><br />Friend means the two people are friends."
            },
            {
              "q": "N. Some students are friends.",
              "a": "<b>∃x∃y(Student(x) ∧ Student(y) ∧ x ≠ y ∧ Friend(x,y))</b><br />Two distinct students form the pair."
            },
            {
              "q": "O. Every teacher has taught Ali.",
              "a": "<b>∀x(Teacher(x) → Teach(x,Ali))</b><br />Ali is the person taught."
            },
            {
              "q": "P. Some teachers have taught Ali and all his friends.",
              "a": "<b>∃x(Teacher(x) ∧ Teach(x,Ali) ∧ ∀y(Friend(Ali,y) → Teach(x,y)))</b><br />The same teacher teaches Ali and each of Ali’s friends."
            },
            {
              "q": "Q. Ali has a friend who has been taught by all teachers.",
              "a": "<b>∃y(Friend(Ali,y) ∧ ∀x(Teacher(x) → Teach(x,y)))</b><br />One of Ali’s friends is taught by every teacher."
            },
            {
              "q": "R. Some teachers have taught all students.",
              "a": "<b>∃x(Teacher(x) ∧ ∀y(Student(y) → Teach(x,y)))</b><br />One teacher teaches all students."
            },
            {
              "q": "S. Some students and some teachers are friends.",
              "a": "<b>∃x∃y(Student(x) ∧ Teacher(y) ∧ Friend(x,y))</b><br />Choose a student and a teacher who are friends."
            },
            {
              "q": "T. If someone is a teacher, then Ali likes him.",
              "a": "<b>∀x(Teacher(x) → L(Ali,x))</b><br />Ali is the first argument of L."
            },
            {
              "q": "U. If a person is a teacher, then he taught some students.",
              "a": "<b>∀x(Teacher(x) → ∃y(Student(y) ∧ Teach(x,y)))</b><br />The chosen student may differ for each teacher."
            }
          ]
        },
        {
          "t": "proofPlayer",
          "title": "Keep the same teacher throughout the claim",
          "steps": [
            {
              "formula": "Teacher(x) ∧ Teach(x,Ali)",
              "rule": "Choose the teacher",
              "why": "The candidate x must be a teacher and must have taught Ali."
            },
            {
              "formula": "∀y(Friend(Ali,y) → Teach(x,y))",
              "rule": "Apply the restriction to friends",
              "why": "Hold x fixed. For each person y who is Ali’s friend, the same teacher must have taught y."
            },
            {
              "formula": "∃x(Teacher(x) ∧ Teach(x,Ali) ∧ ∀y(Friend(Ali,y) → Teach(x,y)))",
              "rule": "Combine the requirements",
              "why": "One existential choice of x covers Ali and all of his friends."
            }
          ]
        }
      ],
      "visual": {
        "kind": "chain",
        "nodes": [
          "Choose student",
          "Choose teacher",
          "L(x,y)"
        ],
        "caption": "Separate the roles before adding quantifiers. “Some students like some teachers” needs a student and a teacher, with the student in the first slot of likes."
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
        "kind": "arrow",
        "nodes": [
          "Visitor",
          "Visit(x,y)",
          "Visited person"
        ],
        "caption": "Read the arguments back in their original order to catch accidental reversals."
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
            "Use implication to restrict a universal statement and conjunction for an existential witness.",
            "Track the order of the predicate arguments.",
            "Exactly one requires existence and uniqueness."
          ]
        },
        {
          "t": "cards",
          "items": [
            {
              "title": "Exit question",
              "html": "Who acts and who is acted on?"
            },
            {
              "title": "After class",
              "html": "Translate “Everyone visited someone” and “Someone visited everyone” side by side. Mark which person stays fixed."
            }
          ],
          "cols": 2
        }
      ],
      "extra": true,
      "visual": {
        "kind": "fork",
        "nodes": [
          "Domain",
          "Restriction",
          "Quantifier"
        ],
        "caption": "On the domain of people, “Ali visited Sami” is Visit(Ali,Sami). Make Ali the visitor and Sami the person visited. Both are named, so there is no variable to bind.",
        "plot": {
          "type": "relation",
          "labels": [
            "Ali",
            "Visit(x,y)",
            "Sami"
          ],
          "edges": [
            "visitor · x",
            "visited · y"
          ]
        },
        "interaction": {
          "type": "translation",
          "caption": "The domain is all students. Class membership is the hypothesis. The conclusion concerns the same student x.",
          "phrases": [
            [
              "Every student",
              "∀x",
              "Range over every student in the domain."
            ],
            [
              "if in this class",
              "S(x) →",
              "Class membership is the condition."
            ],
            [
              "has studied calculus",
              "C(x)",
              "This is the conclusion for that student."
            ]
          ]
        }
      }
    }
  ],
  "quizSize": 10,
  "quiz": [
    {
      "topic": "Translation",
      "q": "Translate the following into logic: Ali visited Sami.",
      "options": [
        "∀y Visit(Ali,y)",
        "Visit(Ali,Sami)"
      ],
      "answer": 1,
      "why": "Both people are named."
    },
    {
      "topic": "Translation",
      "q": "Translate the following into logic: Ali visited someone.",
      "options": [
        "∃y Visit(Ali,y)",
        "∃y(Teacher(y) ∧ Visit(Ali,y))"
      ],
      "answer": 0,
      "why": "One visited person is enough."
    },
    {
      "topic": "Translation",
      "q": "Translate the following into logic: Ali visited all teachers.",
      "options": [
        "∃x∃y Visit(x,y)",
        "∀y(Teacher(y) → Visit(Ali,y))"
      ],
      "answer": 1,
      "why": "The implication restricts the universal claim to teachers."
    },
    {
      "topic": "Translation",
      "q": "Translate the following into logic: Everyone visited someone.",
      "options": [
        "∃x∀y Visit(x,y)",
        "∀x∃y Visit(x,y)"
      ],
      "answer": 1,
      "why": "The visited person may depend on the visitor."
    },
    {
      "topic": "Translation",
      "q": "Translate the following into logic: Everyone visited everyone.",
      "options": [
        "∀x∀y Visit(x,y)",
        "∀y∃x Visit(x,y)"
      ],
      "answer": 0,
      "why": "Every pair satisfies Visit."
    },
    {
      "topic": "Translation",
      "q": "Translate the following into logic: Ali did not visit everyone.",
      "options": [
        "∀x(Student(x) → (Visit(x,Ali) ∧ ∃y(Teacher(y) ∧ Visit(x,y))))",
        "¬∀y Visit(Ali,y) ≡ ∃y ¬Visit(Ali,y)"
      ],
      "answer": 1,
      "why": "At least one person was not visited."
    },
    {
      "topic": "Translation",
      "q": "Translate the following into logic: All students visited Ali and some teacher did.",
      "options": [
        "(∀x(Student(x) → Visit(x,Ali))) ∧ ∃y(Teacher(y) ∧ Visit(y,Ali))",
        "(∀y Visit(Ali,y)) ∧ (∀y ¬Visit(y,Ali))"
      ],
      "answer": 0,
      "why": "The teacher is an additional visitor of Ali."
    },
    {
      "topic": "Translation",
      "q": "Translate the following into logic: All animals have skin.",
      "options": [
        "∀x Skin(x)",
        "∀x(Dog(x) → Legs(x))"
      ],
      "answer": 0,
      "why": "The domain already consists of animals."
    },
    {
      "topic": "Translation",
      "q": "Translate the following into logic: Some cats are black.",
      "options": [
        "∃x(Cat(x) ∧ (Black(x) ∨ White(x)))",
        "∃x(Cat(x) ∧ Black(x))"
      ],
      "answer": 1,
      "why": "One animal must satisfy both predicates."
    },
    {
      "topic": "Translation",
      "q": "Translate the following into logic: No cat can speak English.",
      "options": [
        "∀x Skin(x)",
        "∀x(Cat(x) → ¬English(x))"
      ],
      "answer": 1,
      "why": "Equivalently, ¬∃x(Cat(x) ∧ English(x))."
    },
    {
      "topic": "Translation",
      "q": "Translate the following into logic: Somebody likes apples but not oranges.",
      "options": [
        "∃x(L(x,apples) ∧ ¬L(x,oranges))",
        "∀x(L(x,apples) ∨ L(x,oranges))"
      ],
      "answer": 0,
      "why": "The same person satisfies both conditions."
    },
    {
      "topic": "Translation",
      "q": "Translate the following into logic: Everybody likes some fruits.",
      "options": [
        "∀x∃y L(x,y)",
        "∀x∃f L(x,f)"
      ],
      "answer": 1,
      "why": "Here f ranges over fruits."
    },
    {
      "topic": "Translation",
      "q": "Translate the following into logic: Everyone likes Ali.",
      "options": [
        "L(Ahmad,Ali)",
        "∀x L(x,Ali)"
      ],
      "answer": 1,
      "why": "Ali is the object of liking."
    },
    {
      "topic": "Translation",
      "q": "Translate the following into logic: Someone likes everyone.",
      "options": [
        "∃x∀y L(x,y)",
        "¬∃x∀y L(x,y) ≡ ∀x∃y ¬L(x,y)"
      ],
      "answer": 0,
      "why": "One person likes every person."
    },
    {
      "topic": "Translation",
      "q": "Translate the following into logic: Everyone likes himself/herself.",
      "options": [
        "∀x L(x,x)",
        "∃y∀x L(x,y)"
      ],
      "answer": 0,
      "why": "Both arguments are the same person."
    },
    {
      "topic": "Translation",
      "q": "Translate the following into logic: Some students like some teachers.",
      "options": [
        "Friend(Ali,Ahmad)",
        "∃x∃y(Student(x) ∧ Teacher(y) ∧ L(x,y))"
      ],
      "answer": 1,
      "why": "The student is the first argument of L."
    },
    {
      "topic": "Translation",
      "q": "Translate the following into logic: Some students are friends.",
      "options": [
        "∀x(Teacher(x) → Teach(x,Ali))",
        "∃x∃y(Student(x) ∧ Student(y) ∧ x ≠ y ∧ Friend(x,y))"
      ],
      "answer": 1,
      "why": "Two distinct students form the pair."
    },
    {
      "topic": "Translation",
      "q": "Translate the following into logic: Some teachers have taught Ali and all his friends.",
      "options": [
        "∃y(Friend(Ali,y) ∧ ∀x(Teacher(x) → Teach(x,y)))",
        "∃x(Teacher(x) ∧ Teach(x,Ali) ∧ ∀y(Friend(Ali,y) → Teach(x,y)))"
      ],
      "answer": 1,
      "why": "The same teacher teaches Ali and each of Ali’s friends."
    },
    {
      "topic": "Translation",
      "q": "Translate the following into logic: Some teachers have taught all students.",
      "options": [
        "∃x(Teacher(x) ∧ ∀y(Student(y) → Teach(x,y)))",
        "∃x∃y(Student(x) ∧ Teacher(y) ∧ Friend(x,y))"
      ],
      "answer": 0,
      "why": "One teacher teaches all students."
    },
    {
      "topic": "Translation",
      "q": "Translate the following into logic: If someone is a teacher, then Ali likes him.",
      "options": [
        "∀x(Teacher(x) → L(Ali,x))",
        "∀x(Teacher(x) → ∃y(Student(y) ∧ Teach(x,y)))"
      ],
      "answer": 0,
      "why": "Ali is the first argument of L."
    },
    {
      "topic": "Unique existence",
      "q": "Express the statement “Everyone has exactly one best friend” using B(x,y): x is the best friend of y.",
      "options": [
        "∀y∃x B(x,y)",
        "∀y∃x(B(x,y) ∧ ∀z(B(z,y) → z = x))"
      ],
      "answer": 1,
      "why": "B(x,y) establishes existence. The universal clause forces every best friend of y to equal x."
    }
  ],
  "summaryPage": "summary/",
  "summaryDeck": [
    {
      "t": "flip",
      "title": "Translate a relation",
      "kicker": "Review",
      "items": [
        [
          "All dogs have legs",
          "∀x(Dog(x) → Legs(x))"
        ],
        [
          "Some cats are black",
          "∃x(Cat(x) ∧ Black(x))"
        ],
        [
          "Nobody visited Ali",
          "∀x ¬Visit(x,Ali)"
        ],
        [
          "Exactly one",
          "Existence and uniqueness"
        ]
      ],
      "activity": "summary-lab"
    }
  ],
  "cover": {
    "palette": "atlas",
    "kind": "arrow",
    "nodes": [
      "Ali",
      "visited",
      "Sami"
    ],
    "caption": "A visit has a direction. Keep track of the visitor and the person visited as names give way to variables.",
    "plot": {
      "type": "relation",
      "labels": [
        "Ali",
        "Visit(x,y)",
        "Sami"
      ],
      "edges": [
        "visitor · x",
        "visited · y"
      ]
    }
  }
};
