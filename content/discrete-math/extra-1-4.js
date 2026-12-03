window.EXTRA = {
  "code": "1.4",
  "chapter": 1,
  "part": 4,
  "rounds": [
    {
      "type": "sort",
      "mode": "matcher",
      "name": "Quantifier & Logic Matcher",
      "level": "Medium",
      "intro": "Match the visits to their translations. Visit(x,y) means x visited y.",
      "groups": [
        "∀y Visit(Ali,y)",
        "∃y Visit(Ali,y)",
        "Visit(Ali,Sami)",
        "∃y ¬Visit(Ali,y)"
      ],
      "items": [
        {
          "t": "Ali visited everyone.",
          "g": 0,
          "why": "The visitor stays fixed and every destination person is included."
        },
        {
          "t": "Ali visited someone.",
          "g": 1,
          "why": "Only one person visited is required."
        },
        {
          "t": "Ali visited Sami.",
          "g": 2,
          "why": "Both people are named, so the relation needs no quantifier."
        },
        {
          "t": "Ali did not visit everyone.",
          "g": 3,
          "why": "At least one person was missed."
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
          "topic": "Unique existence",
          "q": "Express the statement “Everyone has exactly one best friend” using B(x,y): x is the best friend of y.",
          "options": [
            "∀y∃x B(x,y)",
            "∀y∃x(B(x,y) ∧ ∀z(B(z,y) → z = x))"
          ],
          "answer": 1,
          "why": "B(x,y) establishes existence. The universal clause forces every best friend of y to equal x."
        },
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
          "q": "Translate the following into logic: Someone visited someone.",
          "options": [
            "∃x∃y Visit(x,y)",
            "∀x∃y Visit(x,y)"
          ],
          "answer": 0,
          "why": "Choose a visitor and a person visited."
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
          "q": "Translate the following into logic: Everyone has been visited by someone.",
          "options": [
            "∀y∃x Visit(x,y)",
            "¬∃y Visit(Ali,y) ≡ ∀y ¬Visit(Ali,y)"
          ],
          "answer": 0,
          "why": "Each visited person has a visitor."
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
          "q": "Translate the following into logic: Ali visited everyone but nobody visited him.",
          "options": [
            "Visit(Ali,Sami)",
            "(∀y Visit(Ali,y)) ∧ (∀y ¬Visit(y,Ali))"
          ],
          "answer": 1,
          "why": "The two claims together are inconsistent over all people: instantiating both with Ali yields Visit(Ali,Ali) ∧ ¬Visit(Ali,Ali)."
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
          "q": "Translate the following into logic: All dogs have legs.",
          "options": [
            "∀x(Dog(x) → Legs(x))",
            "∃x(Cat(x) ∧ Black(x))"
          ],
          "answer": 0,
          "why": "The claim is restricted to dogs."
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
          "q": "Translate the following into logic: Some cats are black or white.",
          "options": [
            "∃x(Cat(x) ∧ (Black(x) ∨ White(x)))",
            "∀x(Cat(x) → ¬English(x))"
          ],
          "answer": 0,
          "why": "The animal must be a cat and satisfy at least one color predicate."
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
          "q": "Translate the following into logic: Everybody likes apples.",
          "options": [
            "∃x(L(x,apples) ∧ ¬L(x,oranges))",
            "∀x L(x,apples)"
          ],
          "answer": 1,
          "why": "Every person likes apples."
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
          "q": "Translate the following into logic: Everybody likes apples or oranges.",
          "options": [
            "∀x(L(x,apples) ∨ L(x,oranges))",
            "∀x∃f L(x,f)"
          ],
          "answer": 0,
          "why": "People can choose different fruits."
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
          "q": "Translate the following into logic: Everybody likes somebody.",
          "options": [
            "∀x∃y L(x,y)",
            "∀x L(x,Ali)"
          ],
          "answer": 0,
          "why": "Here x and y range over people."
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
          "q": "Translate the following into logic: Ahmad likes Ali.",
          "options": [
            "L(Ahmad,Ali)",
            "∃x∀y L(x,y)"
          ],
          "answer": 0,
          "why": "No quantifier is needed."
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
        }
      ]
    },
    {
      "type": "choice",
      "name": "Practice 5",
      "level": "Review",
      "intro": "Choose the answer that fits each statement or expression.",
      "items": [
        {
          "topic": "Translation",
          "q": "Translate the following into logic: No one likes everyone.",
          "options": [
            "∀x L(x,x)",
            "¬∃x∀y L(x,y) ≡ ∀x∃y ¬L(x,y)"
          ],
          "answer": 1,
          "why": "Each person has someone they do not like."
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
          "q": "Translate the following into logic: There is someone whom everybody likes.",
          "options": [
            "∃x∃y(Student(x) ∧ Teacher(y) ∧ L(x,y))",
            "∃y∀x L(x,y)"
          ],
          "answer": 1,
          "why": "One person is liked by all."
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
          "q": "Translate the following into logic: Ali and Ahmad are friends.",
          "options": [
            "Friend(Ali,Ahmad)",
            "∃x∃y(Student(x) ∧ Student(y) ∧ x ≠ y ∧ Friend(x,y))"
          ],
          "answer": 0,
          "why": "Friend means the two people are friends."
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
          "q": "Translate the following into logic: Every teacher has taught Ali.",
          "options": [
            "∀x(Teacher(x) → Teach(x,Ali))",
            "∃x(Teacher(x) ∧ Teach(x,Ali) ∧ ∀y(Friend(Ali,y) → Teach(x,y)))"
          ],
          "answer": 0,
          "why": "Ali is the person taught."
        }
      ]
    },
    {
      "type": "choice",
      "name": "Practice 6",
      "level": "Review",
      "intro": "Choose the answer that fits each statement or expression.",
      "items": [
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
          "q": "Translate the following into logic: Ali has a friend who has been taught by all teachers.",
          "options": [
            "∃x(Teacher(x) ∧ ∀y(Student(y) → Teach(x,y)))",
            "∃y(Friend(Ali,y) ∧ ∀x(Teacher(x) → Teach(x,y)))"
          ],
          "answer": 1,
          "why": "One of Ali’s friends is taught by every teacher."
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
          "q": "Translate the following into logic: Some students and some teachers are friends.",
          "options": [
            "∀x(Teacher(x) → L(Ali,x))",
            "∃x∃y(Student(x) ∧ Teacher(y) ∧ Friend(x,y))"
          ],
          "answer": 1,
          "why": "Choose a student and a teacher who are friends."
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
          "topic": "Translation",
          "q": "Translate the following into logic: If a person is a teacher, then he taught some students.",
          "options": [
            "∀x L(x,apples)",
            "∀x(Teacher(x) → ∃y(Student(y) ∧ Teach(x,y)))"
          ],
          "answer": 1,
          "why": "The chosen student may differ for each teacher."
        }
      ]
    }
  ]
};
