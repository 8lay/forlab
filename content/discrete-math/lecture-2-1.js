window.LECTURE = {
  "code": "2.1",
  "week": 2,
  "chapter": 2,
  "part": 1,
  "short": "Sets & Set Operations",
  "title": "Sets & Set Operations",
  "intro": "Build sets from their membership tests, then use the same tests to read regions, align bit strings, and prove identities.",
  "outcomes": [
    "Interpret membership, cardinality, subsets and ordered pairs.",
    "Generate a power set and distinguish the five set operations.",
    "Translate between regions, bit strings and membership tables."
  ],
  "words": [
    "Membership",
    "Power set",
    "Cartesian product",
    "Symmetric difference",
    "Membership table"
  ],
  "prev": {
    "href": "../lecture-1-5/",
    "label": "Chapter 1 · Part 5"
  },
  "next": null,
  "scenes": [
    {
      "section": "2.1",
      "kicker": "Sets",
      "nav": "Elements, equality and cardinality",
      "title": "Elements, equality and cardinality",
      "visual": {
        "kind": "sets",
        "mode": "collection",
        "caption": "Count the objects at the outer level. Nested braces keep their contents together."
      },
      "blocks": [
        {
          "t": "p",
          "html": "A <b>set</b> is an unordered collection of objects called <b>elements</b> or members. Compare the distinct elements to decide set equality. Reordering and repeating members changes neither the set nor its cardinality."
        },
        {
          "t": "table",
          "head": [
            "Number set",
            "Membership rule"
          ],
          "rows": [
            [
              "ℕ",
              "Natural numbers {0, 1, 2, …}"
            ],
            [
              "ℤ",
              "Integers {…, −2, −1, 0, 1, …}"
            ],
            [
              "ℤ⁺",
              "Positive integers {1, 2, 3, …}"
            ],
            [
              "ℚ",
              "Rational numbers p/q with p,q ∈ ℤ and q ≠ 0"
            ],
            [
              "ℝ",
              "Real numbers"
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "Look through only the outer braces",
          "steps": [
            "The empty set ∅ has no elements. A singleton has one, so {∅} has cardinality 1.",
            "{{1,2,3}} also has cardinality 1. Its only element is the set {1,2,3}.",
            "A finite set has finitely many distinct elements (for example {1,…,100}); ℤ is an infinite set. For S = {1,2,3,−5,0}, the cardinality |S| is 5."
          ]
        },
        {
          "t": "pick",
          "items": [
            {
              "topic": "Set equality",
              "q": "Which set is equal to {1, 3, 5}?",
              "options": [
                "{1, 3}",
                "{{1, 3, 5}}",
                "{5, 5, 1, 3}",
                "{1, 3, 5, 0}"
              ],
              "answer": 2,
              "why": "Set equality depends on distinct elements. Ignore order and repeated copies."
            },
            {
              "topic": "Cardinality",
              "q": "What is the cardinality of {{1, 2, 3}}?",
              "options": [
                "0",
                "3",
                "4",
                "1"
              ],
              "answer": 3,
              "why": "Count one top-level element. The inner set stays together."
            }
          ]
        }
      ]
    },
    {
      "section": "2.1",
      "kicker": "Sets",
      "nav": "Roster, set-builder and Venn notation",
      "title": "Roster, set-builder and Venn notation",
      "visual": {
        "kind": "sets",
        "mode": "membership",
        "caption": "Inside the circle are the elements of S. Outside are the other elements of the illustrated universal set U."
      },
      "blocks": [
        {
          "t": "p",
          "html": "Write x ∈ A for membership and x ∉ A for non-membership. A roster lists members. Set-builder notation gives the membership test. A Venn diagram shows the set inside the universal set U, the collection under consideration."
        },
        {
          "t": "table",
          "head": [
            "Representation",
            "Positive odd integers less than 10"
          ],
          "rows": [
            [
              "Roster notation",
              "O = {1, 3, 5, 7, 9}"
            ],
            [
              "Set-builder notation",
              "O = {x ∈ ℤ | 0 &lt; x &lt; 10 ∧ x = 2k + 1 for some k ∈ ℤ}"
            ],
            [
              "Venn diagram",
              "Place 1, 3, 5, 7, 9 inside O. Keep 0, −1, 10, 11 and 100 outside O but inside U = ℤ."
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "Change the universal set",
          "steps": [
            "For O, 1 ∈ O because 1 = 2·0 + 1 and is in range. The number 2 is in range but is even, so 2 ∉ O.",
            "For V = {a, e, i, o, u}, take U to be English letters. List the vowels inside V and consonants such as b and d outside it."
          ]
        },
        {
          "t": "pick",
          "items": [
            {
              "topic": "Roster notation",
              "q": "Which roster notation lists the positive odd integers below 10?",
              "options": [
                "{1, 3, 5, 7}",
                "{0, 2, 4, 6, 8}",
                "{1, 3, 5, 7, 9}",
                "{1, 3, 5, 7, 9, 11}"
              ],
              "answer": 2,
              "why": "Start at 1, take every other integer, and stop before 10."
            }
          ]
        }
      ]
    },
    {
      "section": "2.1",
      "kicker": "Sets",
      "nav": "Subsets and proper subsets",
      "title": "Subsets and proper subsets",
      "visual": {
        "kind": "sets",
        "mode": "containment",
        "caption": "Compare T with S. Every element of T must belong to S for T to be a subset."
      },
      "blocks": [
        {
          "t": "p",
          "html": "A ⊆ B means ∀x(x ∈ A → x ∈ B). A proper subset A ⊂ B additionally requires A ≠ B. The empty set is a subset of any set. Every set is a subset of itself, and two inclusions A ⊆ B and B ⊆ A prove set equality."
        },
        {
          "t": "table",
          "head": [
            "With <span class=\"set-reference-math\">S = {∅, 1, 2, 3, 4, 5, {1}}</span>",
            "Reason"
          ],
          "rows": [
            [
              "<span class=\"set-reference-math\">|S| = 7; 1 ∈ S; 6 ∉ S</span>",
              "Count and check top-level elements."
            ],
            [
              "<span class=\"set-reference-math\">∅ ∈ S and ∅ ⊆ S</span>",
              "∅ is listed as an element, and the empty set is a subset of every set."
            ],
            [
              "<span class=\"set-reference-math\">{1} ∈ S; {1} ⊂ S; {{1}} ⊂ S</span>",
              "The three tests check {1} as an element, 1 as an element, and {1} as the only element of a subset."
            ],
            [
              "<span class=\"set-reference-math\">{∅} ⊆ S; {1,2,3} ⊂ S</span>",
              "Every listed element belongs to S."
            ],
            [
              "<span class=\"set-reference-math\">S ⊆ S; S ⊄ S; ∅ ⊆ ∅; ∅ ⊄ ∅; {{1}} ⊆ {{1}}</span>",
              "Self-inclusion is reflexive; proper inclusion requires inequality."
            ]
          ],
          "plain": true
        },
        {
          "t": "pick",
          "items": [
            {
              "topic": "Proper subset",
              "q": "Which is a proper subset of S = {∅, 1, 2, 3, 4, 5, {1}}?",
              "options": [
                "S",
                "{6}",
                "{{6}}",
                "{{1}}"
              ],
              "answer": 3,
              "why": "The only element of {{1}} is {1}, which is in S. The sets are unequal."
            }
          ]
        }
      ]
    },
    {
      "section": "2.1",
      "kicker": "Sets",
      "nav": "Power sets and nested power sets",
      "title": "Power sets and nested power sets",
      "visual": {
        "kind": "sets",
        "mode": "subsets",
        "caption": "At each branch, teal includes the element and amber omits it. Every path ends at a subset in the power set."
      },
      "blocks": [
        {
          "t": "p",
          "html": "The <b>power set</b> P(S) contains every subset of S. For finite |S| = n, include or omit each element independently, giving |P(S)| = 2ⁿ."
        },
        {
          "t": "setLab",
          "mode": "subsets",
          "title": "Build subsets of {0, 1, 2}",
          "values": [
            "0",
            "1",
            "2"
          ],
          "caption": "At each branch, teal includes the element and amber omits it. Every path ends at a subset in the power set."
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "Collect subsets by size",
          "steps": [
            "For S = {0, 1, 2}, begin with ∅. Then list {0}, {1}, {2}, {0,1}, {0,2}, {1,2}, and S. These are all eight choices.",
            "P(∅) = {∅}; P({∅}) = {∅, {∅}}; P({1}) = {∅, {1}}. In the last case |P({1})| = 2."
          ]
        },
        {
          "t": "pick",
          "items": [
            {
              "topic": "Power set",
              "q": "How many elements does the power set of {0, 1, 2} have?",
              "options": [
                "8",
                "3",
                "6",
                "9"
              ],
              "answer": 0,
              "why": "Each of the three elements gives two independent choices: include or omit. 2³ = 8."
            },
            {
              "topic": "Power set",
              "q": "If |S| = 3, find the cardinality |P(P(S))|.",
              "options": [
                "8",
                "16",
                "256",
                "64"
              ],
              "answer": 2,
              "why": "<b>1.</b> The first power set has 2³ = 8 elements. <b>2.</b> Pick or omit each of those eight subsets when taking the second power set. <b>3.</b> Its cardinality is 2⁸ = 256.",
              "worksheet": 2
            },
            {
              "topic": "Power set",
              "q": "List the elements of the double power set P(P({2})).",
              "options": [
                "{∅, {∅}, {{2}}, {∅, {2}}}",
                "{∅, {2}}",
                "{∅, {∅}, {2}, {∅, {2}}}",
                "{∅, {{2}}}"
              ],
              "answer": 0,
              "why": "<b>1.</b> P({2}) = {∅, {2}}. <b>2.</b> Name the two elements ∅ and {2}. <b>3.</b> Choose neither, the first only, the second only, or both: ∅, {∅}, {{2}}, {∅, {2}}.",
              "worksheet": 8
            }
          ]
        }
      ]
    },
    {
      "section": "2.1",
      "kicker": "Sets",
      "nav": "Cartesian products and relations",
      "title": "Cartesian products and relations",
      "visual": {
        "kind": "sets",
        "mode": "pairs",
        "caption": "Read each ordered pair from its row and then its column. The Cartesian product is empty when either factor is empty."
      },
      "blocks": [
        {
          "t": "p",
          "html": "A × B = {(a,b) | a ∈ A ∧ b ∈ B}. A relation from A to B is a subset of A × B. If either factor is empty the product is empty. For finite sets |A × B| = |A|·|B|. Swapping nonempty factors preserves the product as a set only if A = B."
        },
        {
          "t": "setLab",
          "mode": "pairs",
          "title": "Read the Cartesian product from a grid",
          "left": [
            "1",
            "2"
          ],
          "right": [
            "a",
            "b",
            "c"
          ],
          "caption": "Read each ordered pair from its row and then its column. The Cartesian product is empty when either factor is empty."
        },
        {
          "t": "table",
          "head": [
            "Example",
            "Ordered pairs"
          ],
          "rows": [
            [
              "{1,2} × {a,b,c}",
              "(1,a), (1,b), (1,c), (2,a), (2,b), (2,c)"
            ],
            [
              "{a,b,c} × {1,2}",
              "(a,1), (a,2), (b,1), (b,2), (c,1), (c,2)"
            ]
          ]
        },
        {
          "t": "pick",
          "items": [
            {
              "topic": "Cartesian product",
              "q": "Which ordered pair is in {1, 2} × {a, b, c}?",
              "options": [
                "(b, 2)",
                "(1, 2)",
                "(2, b)",
                "(a, c)"
              ],
              "answer": 2,
              "why": "Read the first coordinate from {1,2} and the second from {a,b,c}."
            }
          ]
        }
      ]
    },
    {
      "section": "2.2",
      "kicker": "Set Operations",
      "nav": "Union and intersection",
      "title": "Union and intersection",
      "visual": {
        "kind": "sets",
        "mode": "regions",
        "caption": "The Venn diagram and the membership buckets use the same colors for the selected regions of U.",
        "diagram": "membership",
        "operations": [
          "union",
          "intersection"
        ]
      },
      "blocks": [
        {
          "t": "p",
          "html": "The union A ∪ B uses OR: {x | x ∈ A ∨ x ∈ B}. The intersection A ∩ B uses AND: {x | x ∈ A ∧ x ∈ B}. Keep the top-level element test when either set contains other sets."
        },
        {
          "t": "setLab",
          "mode": "regions",
          "title": "Combine the memberships",
          "operations": [
            "union",
            "intersection"
          ],
          "diagram": "membership",
          "caption": "The Venn diagram and the membership buckets use the same colors for the selected regions of U."
        },
        {
          "t": "table",
          "head": [
            "Let A = {3,4,5}, B = {1,2,3}",
            "Result"
          ],
          "rows": [
            [
              "A ∪ B",
              "{1,2,3,4,5}"
            ],
            [
              "A ∩ B",
              "{3}"
            ]
          ]
        },
        {
          "t": "pick",
          "items": [
            {
              "topic": "Intersection",
              "q": "Find the intersection {1, 2, 3, {3, {4, 5}}, ∅} ∩ {5, 6}.",
              "options": [
                "{5}",
                "∅",
                "{3, 5}",
                "{∅}"
              ],
              "answer": 1,
              "why": "<b>1.</b> Check 5 and 6 as elements of the first set. <b>2.</b> The number 5 occurs only inside a nested set; 6 is absent. <b>3.</b> No element belongs to both, so the intersection is ∅.",
              "worksheet": 1
            },
            {
              "topic": "Union",
              "q": "Over the integers, find {1, 2, 6, {1, 2}} ∪ {x | 1 &lt; x &lt; 10}.",
              "options": [
                "{1, 2, 3, 4, 5, 6, 7, 8, 9}",
                "{2, 3, 4, 5, 6, 7, 8, 9, {1, 2}}",
                "{1, 2, 3, 4, 5, 6, 7, 8, 9, {1, 2}}",
                "{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}"
              ],
              "answer": 2,
              "why": "<b>1.</b> The set-builder notation gives 2 through 9 over the integers. <b>2.</b> Add 1 and the single element {1, 2}; 2 and 6 already occur. <b>3.</b> The union keeps the nested set as one element.",
              "worksheet": 6
            }
          ]
        }
      ]
    },
    {
      "section": "2.2",
      "kicker": "Set Operations",
      "nav": "Difference and complement",
      "title": "Difference and complement",
      "visual": {
        "kind": "sets",
        "mode": "regions",
        "caption": "The Venn diagram and the membership buckets use the same colors for the selected regions of U.",
        "diagram": "membership",
        "operations": [
          "left",
          "right",
          "complement"
        ]
      },
      "blocks": [
        {
          "t": "p",
          "html": "A − B = {x | x ∈ A ∧ x ∉ B}. Reverse the roles for B − A. The complement Aᶜ = {x ∈ U | x ∉ A} depends on the universal set U. The superscript ᶜ denotes the overbar used for a complement."
        },
        {
          "t": "setLab",
          "mode": "regions",
          "title": "See which elements remain",
          "operations": [
            "left",
            "right",
            "complement"
          ],
          "diagram": "membership",
          "caption": "The Venn diagram and the membership buckets use the same colors for the selected regions of U."
        },
        {
          "t": "table",
          "head": [
            "Operation for A = {3,4,5}, B = {1,2,3}, U = {1,…,10}",
            "Result"
          ],
          "rows": [
            [
              "A − B",
              "{4, 5}"
            ],
            [
              "B − A",
              "{1, 2}"
            ],
            [
              "Aᶜ",
              "{1, 2, 6, 7, 8, 9, 10}"
            ],
            [
              "Bᶜ",
              "{4, 5, 6, 7, 8, 9, 10}"
            ]
          ]
        },
        {
          "t": "pick",
          "items": [
            {
              "topic": "Difference",
              "q": "Which set-builder notation represents the difference B − A?",
              "options": [
                "{x | x ∈ A ∧ x ∉ B}",
                "{x | x ∈ B ∧ x ∈ A}",
                "{x | x ∈ B ∨ x ∉ A}",
                "{x | x ∈ B ∧ x ∉ A}"
              ],
              "answer": 3,
              "why": "<b>1.</b> Membership in B is required. <b>2.</b> Remove every element also in A. <b>3.</b> Both conditions are required, so join them with ∧.",
              "worksheet": 7
            },
            {
              "topic": "Complement",
              "q": "Find the complement of A = {3, 6, 9} in the universal set of positive integer multiples of 3 less than 22.",
              "options": [
                "{12, 15, 18, 21}",
                "{12, 15, 18}",
                "{0, 12, 15, 18, 21}",
                "{3, 6, 9}"
              ],
              "answer": 0,
              "why": "<b>1.</b> List U = {3, 6, 9, 12, 15, 18, 21}. <b>2.</b> Remove 3, 6 and 9. <b>3.</b> The complement is the remaining four elements.",
              "worksheet": 4
            }
          ]
        }
      ]
    },
    {
      "section": "2.2",
      "kicker": "Set Operations",
      "nav": "Symmetric difference and counting unions",
      "title": "Symmetric difference and counting unions",
      "visual": {
        "kind": "sets",
        "mode": "regions",
        "caption": "The Venn diagram and the membership buckets use the same colors for the selected regions of U.",
        "diagram": "membership",
        "operations": [
          "union",
          "intersection",
          "left",
          "right",
          "complement",
          "symmetric"
        ]
      },
      "blocks": [
        {
          "t": "p",
          "html": "A Δ B = (A − B) ∪ (B − A) = (A ∪ B) − (A ∩ B). With A = {3,4,5} and B = {1,2,3}, the symmetric difference is {1,2,4,5}. Disjoint sets have empty intersection, as with the even and odd integers."
        },
        {
          "t": "setLab",
          "mode": "regions",
          "title": "Find the two exclusive regions",
          "operations": [
            "symmetric"
          ],
          "diagram": "membership",
          "caption": "The Venn diagram and the membership buckets use the same colors for the selected regions of U."
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "Count each element once",
          "steps": [
            "For two sets, |A ∪ B| = |A| + |B| − |A ∩ B|. For the example, 3 + 3 − 1 = 5.",
            "For three sets, |A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|. An element common to all three was counted three times, removed three times, and is now restored once."
          ]
        },
        {
          "t": "pick",
          "items": [
            {
              "topic": "Cardinality",
              "q": "For {1, 2} and {3, 4, 5, 6}, what are the cardinalities for × and Δ, respectively?",
              "options": [
                "6 and 8",
                "8 and 6",
                "8 and 0",
                "6 and 6"
              ],
              "answer": 1,
              "why": "<b>1.</b> The Cartesian product pairs each of 2 elements with each of 4, yielding 8. <b>2.</b> The sets are disjoint, so their symmetric difference contains all six numbers. The symbols indicate different operations.",
              "worksheet": 9
            },
            {
              "topic": "Inclusion-exclusion",
              "q": "For A = {3, 4, 5} and B = {1, 2, 3}, find |A ∪ B| by inclusion-exclusion.",
              "options": [
                "6",
                "3",
                "1",
                "5"
              ],
              "answer": 3,
              "why": "Add 3 + 3, then subtract 1 because the common element 3 was counted twice."
            }
          ]
        }
      ]
    },
    {
      "section": "2.2",
      "kicker": "Set Operations",
      "nav": "Computer representation with bit strings",
      "title": "Computer representation with bit strings",
      "visual": {
        "kind": "sets",
        "mode": "register",
        "caption": "Read the bit string across the same columns as the elements of the universal set U."
      },
      "blocks": [
        {
          "t": "p",
          "html": "Fix an order of U before building bit strings. A bit string uses a 1 at a member’s position and 0 elsewhere. Apply OR for union, AND for intersection, and NOT for complement. For B − A use B AND NOT A."
        },
        {
          "t": "setLab",
          "mode": "register",
          "title": "Compare two bit strings",
          "caption": "Read the bit string across the same columns as the elements of the universal set U."
        },
        {
          "t": "table",
          "head": [
            "Position-wise operation for A = 1010101010; B = 1110101011",
            "Result"
          ],
          "rows": [
            [
              "A OR B",
              "1110101011"
            ],
            [
              "A AND B",
              "1010101010"
            ],
            [
              "B AND NOT A",
              "0100000001"
            ],
            [
              "NOT A",
              "0101010101"
            ]
          ]
        },
        {
          "t": "pick",
          "items": [
            {
              "topic": "Bit string",
              "q": "With U ordered as 1 through 10, which bit string represents the odd integers?",
              "options": [
                "0101010101",
                "1010101010",
                "1110101011",
                "1111100000"
              ],
              "answer": 1,
              "why": "At each position use 1 for membership. Positions 1, 3, 5, 7 and 9 are included."
            }
          ]
        }
      ]
    },
    {
      "section": "2.2",
      "kicker": "Set Operations",
      "nav": "Set identities and membership proofs",
      "title": "Set identities and membership proofs",
      "visual": {
        "kind": "sets",
        "mode": "identity",
        "caption": "A set identity preserves which elements pass the membership test.",
        "diagram": "comparison"
      },
      "blocks": [
        {
          "t": "table",
          "head": [
            "Law",
            "Set identity"
          ],
          "rows": [
            [
              "Identity",
              "A ∪ ∅ = A; A ∩ U = A"
            ],
            [
              "Domination",
              "A ∩ ∅ = ∅; A ∪ U = U"
            ],
            [
              "Idempotent",
              "A ∪ A = A; A ∩ A = A"
            ],
            [
              "Complementation",
              "(Aᶜ)ᶜ = A"
            ],
            [
              "Commutative",
              "A ∪ B = B ∪ A; A ∩ B = B ∩ A"
            ],
            [
              "Associative",
              "(A ∩ B) ∩ C = A ∩ (B ∩ C); (A ∪ B) ∪ C = A ∪ (B ∪ C)"
            ],
            [
              "Distributive",
              "A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C); A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)"
            ],
            [
              "De Morgan",
              "(A ∩ B)ᶜ = Aᶜ ∪ Bᶜ; (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ"
            ],
            [
              "Absorption",
              "A ∪ (A ∩ B) = A; A ∩ (A ∪ B) = A"
            ],
            [
              "Complement",
              "A ∩ Aᶜ = ∅; A ∪ Aᶜ = U"
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "Prove a set identity by rewriting",
          "steps": [
            "Start with (A ∪ (B ∩ C))ᶜ. De Morgan gives Aᶜ ∩ (B ∩ C)ᶜ.",
            "De Morgan inside the second factor gives Aᶜ ∩ (Bᶜ ∪ Cᶜ).",
            "Commute intersection and union to obtain (Cᶜ ∪ Bᶜ) ∩ Aᶜ."
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "Prove De Morgan by set-builder notation",
          "steps": [
            "Choose any x ∈ U. It is in (A ∩ B)ᶜ exactly when ¬(x ∈ A ∧ x ∈ B).",
            "Distribute the negation to get x ∉ A ∨ x ∉ B.",
            "This says x ∈ Aᶜ ∪ Bᶜ. Both sets have the same membership test."
          ]
        },
        {
          "t": "pick",
          "items": [
            {
              "topic": "Set identity",
              "q": "Simplify (A ∩ B)ᶜ ∪ ∅ using a set identity.",
              "options": [
                "A ∩ B",
                "Aᶜ ∩ Bᶜ",
                "∅",
                "(A ∩ B)ᶜ"
              ],
              "answer": 3,
              "why": "<b>1.</b> The complement applies to the whole intersection. <b>2.</b> Take X = (A ∩ B)ᶜ in X ∪ ∅ = X. The union adds no element.",
              "worksheet": 3
            },
            {
              "topic": "Set identity",
              "q": "Use a set identity to simplify (A ∩ B)ᶜ ∪ (A − B).",
              "options": [
                "A",
                "A ∩ B",
                "(A ∩ B)ᶜ",
                "A − B"
              ],
              "answer": 2,
              "why": "<b>1.</b> If x ∈ A − B, then x ∉ B. <b>2.</b> So x cannot be in the intersection A ∩ B, and already lies in its complement. <b>3.</b> The union with that subset leaves (A ∩ B)ᶜ.",
              "worksheet": 10
            },
            {
              "topic": "De Morgan",
              "q": "Which De Morgan rewrite gives (A ∩ B)ᶜ?",
              "options": [
                "Aᶜ ∪ Bᶜ",
                "Aᶜ ∩ Bᶜ",
                "A ∪ B",
                "A ∩ Bᶜ"
              ],
              "answer": 0,
              "why": "A point fails the intersection if it is outside A or outside B."
            }
          ]
        }
      ]
    },
    {
      "section": "2.2",
      "kicker": "Set Operations",
      "nav": "Membership tables and Venn proofs",
      "title": "Membership tables and Venn proofs",
      "visual": {
        "kind": "sets",
        "mode": "identity",
        "caption": "Read a row as one possible pattern of membership in A, B and C.",
        "diagram": "comparison"
      },
      "blocks": [
        {
          "t": "p",
          "html": "A membership table checks every assignment of 0 and 1. Compute the inner operations first and compare the final columns. Matching outputs on the following eight rows prove the distributive set identity."
        },
        {
          "t": "table",
          "head": [
            "A",
            "B",
            "C",
            "B ∪ C",
            "A ∩ (B ∪ C)",
            "A ∩ B",
            "A ∩ C",
            "(A ∩ B) ∪ (A ∩ C)"
          ],
          "rows": [
            [
              "0",
              "0",
              "0",
              "0",
              "0",
              "0",
              "0",
              "0"
            ],
            [
              "0",
              "0",
              "1",
              "1",
              "0",
              "0",
              "0",
              "0"
            ],
            [
              "0",
              "1",
              "0",
              "1",
              "0",
              "0",
              "0",
              "0"
            ],
            [
              "0",
              "1",
              "1",
              "1",
              "0",
              "0",
              "0",
              "0"
            ],
            [
              "1",
              "0",
              "0",
              "0",
              "0",
              "0",
              "0",
              "0"
            ],
            [
              "1",
              "0",
              "1",
              "1",
              "1",
              "0",
              "1",
              "1"
            ],
            [
              "1",
              "1",
              "0",
              "1",
              "1",
              "1",
              "0",
              "1"
            ],
            [
              "1",
              "1",
              "1",
              "1",
              "1",
              "1",
              "1",
              "1"
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "Use the same regions on both sides",
          "steps": [
            "In a Venn diagram, B ∩ (A ∪ C) selects points inside B and also inside A or C.",
            "(B ∩ A) ∪ (B ∩ C) colors the same two overlaps, including the triple overlap once."
          ]
        },
        {
          "t": "setLab",
          "mode": "region-proof",
          "title": "Read the highlighted Venn region",
          "examples": [
            {
              "label": "B only",
              "expression": "B − (A ∪ C)",
              "steps": [
                {
                  "regions": [
                    "010",
                    "110",
                    "011",
                    "111"
                  ],
                  "explain": "Start with all of B. At this step every point must belong to B."
                },
                {
                  "regions": [
                    "010",
                    "011"
                  ],
                  "explain": "Take the difference with A. Keep points in B that are outside A."
                },
                {
                  "regions": [
                    "010"
                  ],
                  "explain": "Remove C as well. Only points in B outside both A and C remain."
                }
              ]
            },
            {
              "label": "Two overlaps",
              "expression": "(B ∩ A) ∪ (B ∩ C)",
              "steps": [
                {
                  "regions": [
                    "110",
                    "111"
                  ],
                  "explain": "Find the intersection of B and A. It includes the triple overlap."
                },
                {
                  "regions": [
                    "011",
                    "111"
                  ],
                  "explain": "Next find the intersection of B and C. The triple overlap also belongs here."
                },
                {
                  "regions": [
                    "110",
                    "011",
                    "111"
                  ],
                  "explain": "Take their union. Keep both overlaps and count the common region once."
                }
              ]
            },
            {
              "label": "Triple intersection",
              "expression": "A ∩ B ∩ C",
              "steps": [
                {
                  "regions": [
                    "100",
                    "110",
                    "101",
                    "111"
                  ],
                  "explain": "Start inside A."
                },
                {
                  "regions": [
                    "110",
                    "111"
                  ],
                  "explain": "Intersect with B. Every remaining point belongs to both A and B."
                },
                {
                  "regions": [
                    "111"
                  ],
                  "explain": "Intersect with C. Only the points in all three sets survive."
                }
              ]
            },
            {
              "label": "A or C outside B",
              "expression": "(A ∪ C) − B",
              "steps": [
                {
                  "regions": [
                    "100",
                    "110",
                    "101",
                    "001",
                    "011",
                    "111"
                  ],
                  "explain": "Take the union of A and C, including their common region."
                },
                {
                  "regions": [
                    "100",
                    "101",
                    "001"
                  ],
                  "explain": "Subtract B. Any point inside B is excluded, even if it is also in A or C."
                }
              ]
            },
            {
              "label": "Symmetric difference",
              "expression": "A Δ B",
              "steps": [
                {
                  "regions": [
                    "100",
                    "110",
                    "101",
                    "010",
                    "011",
                    "111"
                  ],
                  "explain": "Begin with the union of A and B."
                },
                {
                  "regions": [
                    "100",
                    "101",
                    "010",
                    "011"
                  ],
                  "explain": "Remove the intersection of A and B. Being inside C does not affect this test."
                }
              ]
            },
            {
              "label": "Complement",
              "expression": "(A ∪ B)ᶜ",
              "steps": [
                {
                  "regions": [
                    "100",
                    "110",
                    "101",
                    "010",
                    "011",
                    "111"
                  ],
                  "explain": "Identify all points in the union of A and B."
                },
                {
                  "regions": [
                    "000",
                    "001"
                  ],
                  "explain": "Take the complement relative to the universal set U. It includes C only and the area outside all three circles."
                }
              ]
            }
          ],
          "diagram": "regions",
          "caption": "Read each shaded region in the Venn diagram, then use the colored labels to check which sets contain it."
        },
        {
          "t": "pick",
          "items": [
            {
              "topic": "Venn diagram",
              "q": "A Venn diagram shades only the part inside B and outside both A and C. What expression represents that region?",
              "options": [
                "B ∩ (A ∪ C)",
                "B − (A ∪ C)",
                "B − (A ∩ C)",
                "(A ∪ C) − B"
              ],
              "answer": 1,
              "why": "<b>1.</b> Start inside B. <b>2.</b> Remove all points in A or C (their union). <b>3.</b> The difference B − (A ∪ C) leaves only the indicated region.",
              "worksheet": 5
            },
            {
              "topic": "Membership table",
              "q": "In the membership table for A ∩ (B ∪ C), what is the output when (A,B,C) = (0,1,1)?",
              "options": [
                "1",
                "0"
              ],
              "answer": 1,
              "why": "B ∪ C gives 1, but intersecting with a 0 in A gives 0."
            }
          ]
        }
      ]
    },
    {
      "nav": "Key terms",
      "title": "Key terms",
      "extra": true,
      "visual": {
        "kind": "sets",
        "mode": "collection",
        "caption": "Connect each phrase to its set notation."
      },
      "blocks": [
        {
          "t": "glossary",
          "items": [
            {
              "term": "set",
              "ar": "مجموعة",
              "cls": "Sets",
              "ex": "{1, 2} = {2, 1}",
              "def": "تجمّع غير مرتب من عناصر متميزة."
            },
            {
              "term": "element",
              "ar": "عنصر",
              "cls": "Sets",
              "ex": "2 ∈ {2, 3}",
              "def": "كائن ينتمي مباشرة إلى المجموعة."
            },
            {
              "term": "membership",
              "ar": "انتماء",
              "cls": "Sets",
              "ex": "x ∈ A",
              "def": "تحقق وجود العنصر في المجموعة."
            },
            {
              "term": "natural numbers",
              "ar": "الأعداد الطبيعية",
              "cls": "Sets",
              "ex": "ℕ = {0, 1, 2, …}",
              "def": "تبدأ من الصفر وفق هذا المقرر."
            },
            {
              "term": "integers",
              "ar": "الأعداد الصحيحة",
              "cls": "Sets",
              "ex": "−2 ∈ ℤ",
              "def": "الأعداد الموجبة والسالبة من دون كسور ومعها الصفر."
            },
            {
              "term": "rational numbers",
              "ar": "الأعداد النسبية",
              "cls": "Sets",
              "ex": "1/2 ∈ ℚ",
              "def": "نسب عددين صحيحين بمقام غير صفري."
            },
            {
              "term": "real numbers",
              "ar": "الأعداد الحقيقية",
              "cls": "Sets",
              "ex": "ℝ",
              "def": "الأعداد الواقعة على خط الأعداد."
            },
            {
              "term": "set equality",
              "ar": "تساوي المجموعات",
              "cls": "Sets",
              "ex": "{1, 2} = {2, 1}",
              "def": "تتساوى مجموعتان عندما تتطابق عناصرهما."
            },
            {
              "term": "empty set",
              "ar": "المجموعة الخالية",
              "cls": "Sets",
              "ex": "|∅| = 0",
              "def": "مجموعة لا تضم أي عنصر."
            },
            {
              "term": "singleton",
              "ar": "مجموعة أحادية العنصر",
              "cls": "Sets",
              "ex": "|{∅}| = 1",
              "def": "مجموعة تضم عنصراً واحداً."
            },
            {
              "term": "finite set",
              "ar": "مجموعة منتهية",
              "cls": "Sets",
              "ex": "{1, 2, 3}",
              "def": "مجموعة عدد عناصرها محدود."
            },
            {
              "term": "infinite set",
              "ar": "مجموعة غير منتهية",
              "cls": "Sets",
              "ex": "ℤ",
              "def": "مجموعة لا ينتهي تعداد عناصرها."
            },
            {
              "term": "cardinality",
              "ar": "عدد العناصر",
              "cls": "Sets",
              "ex": "|{1, 2}| = 2",
              "def": "عدد العناصر المتميزة في المجموعة."
            },
            {
              "term": "roster notation",
              "ar": "التمثيل بالسرد",
              "cls": "Sets",
              "ex": "{1, 3, 5}",
              "def": "كتابة العناصر بين أقواس معقوفة."
            },
            {
              "term": "set-builder notation",
              "ar": "وصف المجموعة بشرط",
              "cls": "Sets",
              "ex": "{x ∈ ℤ | x > 0}",
              "def": "وصف عناصر المجموعة بالخاصية التي تحققها."
            },
            {
              "term": "universal set",
              "ar": "المجموعة الشاملة",
              "cls": "Sets",
              "ex": "U في شرط المتممة",
              "def": "مجموعة كل العناصر التي يجري النظر فيها."
            },
            {
              "term": "venn diagram",
              "ar": "مخطط فن",
              "cls": "Sets",
              "ex": "التداخل يمثل التقاطع",
              "def": "تمثيل بصري لعلاقات الانتماء بين المجموعات."
            },
            {
              "term": "subset",
              "ar": "مجموعة جزئية",
              "cls": "Sets",
              "ex": "∅ ⊆ A",
              "def": "كل عنصر من المجموعة الأولى ينتمي إلى الثانية."
            },
            {
              "term": "proper subset",
              "ar": "مجموعة جزئية حقيقية",
              "cls": "Sets",
              "ex": "{1} ⊂ {1, 2}",
              "def": "مجموعة جزئية لا تساوي المجموعة الأخرى."
            },
            {
              "term": "power set",
              "ar": "مجموعة الأجزاء",
              "cls": "Sets",
              "ex": "P({2}) = {∅, {2}}",
              "def": "مجموعة كل المجموعات الجزئية للمجموعة المعطاة."
            },
            {
              "term": "cartesian product",
              "ar": "الضرب الديكارتي",
              "cls": "Sets",
              "ex": "(a,b) ∈ A × B",
              "def": "مجموعة الأزواج المرتبة من مجموعتين."
            },
            {
              "term": "ordered pair",
              "ar": "زوج مرتب",
              "cls": "Sets",
              "ex": "(1,a) ≠ (a,1)",
              "def": "عنصران يكون ترتيب موضعيهما مهماً."
            },
            {
              "term": "relation",
              "ar": "علاقة",
              "cls": "Sets",
              "ex": "R ⊆ A × B",
              "def": "مجموعة جزئية من الضرب الديكارتي."
            },
            {
              "term": "union",
              "ar": "اتحاد",
              "cls": "Sets",
              "ex": "A ∪ B",
              "def": "عناصر تنتمي إلى إحدى المجموعتين على الأقل."
            },
            {
              "term": "intersection",
              "ar": "تقاطع",
              "cls": "Sets",
              "ex": "A ∩ B",
              "def": "عناصر تنتمي إلى المجموعتين معاً."
            },
            {
              "term": "difference",
              "ar": "فرق المجموعات",
              "cls": "Sets",
              "ex": "A − B",
              "def": "العناصر الموجودة في الأولى وغير الموجودة في الثانية."
            },
            {
              "term": "complement",
              "ar": "متممة",
              "cls": "Sets",
              "ex": "Aᶜ = U − A",
              "def": "عناصر المجموعة الشاملة التي لا تنتمي إلى المجموعة المحددة."
            },
            {
              "term": "symmetric difference",
              "ar": "الفرق المتماثل",
              "cls": "Sets",
              "ex": "A Δ B",
              "def": "عناصر تنتمي إلى إحدى المجموعتين دون الأخرى."
            },
            {
              "term": "disjoint",
              "ar": "متباينتان",
              "cls": "Sets",
              "ex": "A ∩ B = ∅",
              "def": "مجموعتان تقاطعهما خالٍ."
            },
            {
              "term": "inclusion-exclusion",
              "ar": "مبدأ الشمول والاستبعاد",
              "cls": "Sets",
              "ex": "|A ∪ B| = |A| + |B| − |A ∩ B|",
              "def": "عد الاتحاد بطرح التداخلات وتصحيح عدها."
            },
            {
              "term": "bit string",
              "ar": "سلسلة بتات",
              "cls": "Sets",
              "ex": "1010",
              "def": "سلسلة رموز ثنائية تحفظ الانتماء حسب ترتيب الشاملة."
            },
            {
              "term": "set identity",
              "ar": "متطابقة مجموعات",
              "cls": "Sets",
              "ex": "A ∪ ∅ = A",
              "def": "مساواة صحيحة لجميع المجموعات في المجال."
            },
            {
              "term": "membership table",
              "ar": "جدول الانتماء",
              "cls": "Sets",
              "ex": "0 خارج المجموعة و1 داخلها",
              "def": "جدول يقارن نتائج الانتماء عبر كل الحالات الثنائية."
            },
            {
              "term": "de morgan",
              "ar": "دي مورغان",
              "cls": "Sets",
              "ex": "(A ∩ B)ᶜ = Aᶜ ∪ Bᶜ",
              "def": "تبديل الاتحاد والتقاطع عند توزيع المتممة."
            }
          ]
        }
      ]
    },
    {
      "nav": "Summary",
      "title": "Summary",
      "extra": true,
      "visual": {
        "kind": "sets",
        "mode": "ledger",
        "caption": "Pick a set operation and inspect the four classification buckets. The result tray updates in the fixed universe.",
        "diagram": "membership"
      },
      "blocks": [
        {
          "t": "list",
          "items": [
            "Membership checks an element; subset checks all the elements of a set.",
            "A power set makes one subset per include-or-omit pattern.",
            "A Cartesian product preserves which coordinate came from which factor.",
            "Set operations select regions; a fixed universal set determines a complement.",
            "Prove a set identity by rewriting, matching membership columns, or matching Venn regions."
          ]
        }
      ]
    }
  ],
  "quizSize": 10,
  "quiz": [
    {
      "topic": "Cardinality",
      "q": "What is the cardinality of {{1, 2, 3}}?",
      "options": [
        "0",
        "3",
        "4",
        "1"
      ],
      "answer": 3,
      "why": "Count one top-level element. The inner set stays together."
    },
    {
      "topic": "Cartesian product",
      "q": "Which ordered pair is in {1, 2} × {a, b, c}?",
      "options": [
        "(b, 2)",
        "(1, 2)",
        "(2, b)",
        "(a, c)"
      ],
      "answer": 2,
      "why": "Read the first coordinate from {1,2} and the second from {a,b,c}."
    },
    {
      "topic": "Power set",
      "q": "If |S| = 3, find the cardinality |P(P(S))|.",
      "options": [
        "8",
        "16",
        "256",
        "64"
      ],
      "answer": 2,
      "why": "<b>1.</b> The first power set has 2³ = 8 elements. <b>2.</b> Pick or omit each of those eight subsets when taking the second power set. <b>3.</b> Its cardinality is 2⁸ = 256.",
      "worksheet": 2
    },
    {
      "topic": "Power set",
      "q": "List the elements of the double power set P(P({2})).",
      "options": [
        "{∅, {∅}, {{2}}, {∅, {2}}}",
        "{∅, {2}}",
        "{∅, {∅}, {2}, {∅, {2}}}",
        "{∅, {{2}}}"
      ],
      "answer": 0,
      "why": "<b>1.</b> P({2}) = {∅, {2}}. <b>2.</b> Name the two elements ∅ and {2}. <b>3.</b> Choose neither, the first only, the second only, or both: ∅, {∅}, {{2}}, {∅, {2}}.",
      "worksheet": 8
    },
    {
      "topic": "Intersection",
      "q": "Find the intersection {1, 2, 3, {3, {4, 5}}, ∅} ∩ {5, 6}.",
      "options": [
        "{5}",
        "∅",
        "{3, 5}",
        "{∅}"
      ],
      "answer": 1,
      "why": "<b>1.</b> Check 5 and 6 as elements of the first set. <b>2.</b> The number 5 occurs only inside a nested set; 6 is absent. <b>3.</b> No element belongs to both, so the intersection is ∅.",
      "worksheet": 1
    },
    {
      "topic": "Complement",
      "q": "Find the complement of A = {3, 6, 9} in the universal set of positive integer multiples of 3 less than 22.",
      "options": [
        "{12, 15, 18, 21}",
        "{12, 15, 18}",
        "{0, 12, 15, 18, 21}",
        "{3, 6, 9}"
      ],
      "answer": 0,
      "why": "<b>1.</b> List U = {3, 6, 9, 12, 15, 18, 21}. <b>2.</b> Remove 3, 6 and 9. <b>3.</b> The complement is the remaining four elements.",
      "worksheet": 4
    },
    {
      "topic": "Venn diagram",
      "q": "A Venn diagram shades only the part inside B and outside both A and C. What expression represents that region?",
      "options": [
        "B ∩ (A ∪ C)",
        "B − (A ∪ C)",
        "B − (A ∩ C)",
        "(A ∪ C) − B"
      ],
      "answer": 1,
      "why": "<b>1.</b> Start inside B. <b>2.</b> Remove all points in A or C (their union). <b>3.</b> The difference B − (A ∪ C) leaves only the indicated region.",
      "worksheet": 5
    },
    {
      "topic": "Cardinality",
      "q": "For {1, 2} and {3, 4, 5, 6}, what are the cardinalities for × and Δ, respectively?",
      "options": [
        "6 and 8",
        "8 and 6",
        "8 and 0",
        "6 and 6"
      ],
      "answer": 1,
      "why": "<b>1.</b> The Cartesian product pairs each of 2 elements with each of 4, yielding 8. <b>2.</b> The sets are disjoint, so their symmetric difference contains all six numbers. The symbols indicate different operations.",
      "worksheet": 9
    },
    {
      "topic": "Bit string",
      "q": "With U ordered as 1 through 10, which bit string represents the odd integers?",
      "options": [
        "0101010101",
        "1010101010",
        "1110101011",
        "1111100000"
      ],
      "answer": 1,
      "why": "At each position use 1 for membership. Positions 1, 3, 5, 7 and 9 are included."
    },
    {
      "topic": "Set identity",
      "q": "Use a set identity to simplify (A ∩ B)ᶜ ∪ (A − B).",
      "options": [
        "A",
        "A ∩ B",
        "(A ∩ B)ᶜ",
        "A − B"
      ],
      "answer": 2,
      "why": "<b>1.</b> If x ∈ A − B, then x ∉ B. <b>2.</b> So x cannot be in the intersection A ∩ B, and already lies in its complement. <b>3.</b> The union with that subset leaves (A ∩ B)ᶜ.",
      "worksheet": 10
    }
  ],
  "summaryPage": "summary/",
  "summaryDeck": [
    {
      "t": "pairs",
      "title": "Match the operation to its test",
      "kicker": "Membership",
      "items": [
        [
          "Union",
          "In A or in B, including the overlap"
        ],
        [
          "Intersection",
          "In A and in B"
        ],
        [
          "Difference A − B",
          "In A and outside B"
        ],
        [
          "Complement Aᶜ",
          "In U and outside A"
        ],
        [
          "Symmetric difference",
          "In exactly one set"
        ]
      ]
    },
    {
      "t": "steps",
      "title": "Prove a set identity",
      "kicker": "Proof",
      "items": [
        "Choose a membership pattern in the universal set.",
        "Calculate the left side and right side using the same pattern.",
        "Compare all rows of the membership table. One mismatch disproves a set identity."
      ]
    }
  ],
  "cover": {
    "palette": "lagoon",
    "kind": "sets",
    "mode": "assembly",
    "caption": "The moving counter records top-level elements. A nested set travels as one tile, just like the empty set when it is a member.",
    "examples": [
      {
        "label": "Nested set",
        "members": [
          "1",
          "2",
          "{1, 2}",
          "∅"
        ],
        "reason": "The inner set {1, 2} and the empty set ∅ each contribute one element."
      },
      {
        "label": "Empty set",
        "members": [],
        "reason": "There are no elements to move, so the cardinality is zero."
      },
      {
        "label": "Singleton",
        "members": [
          "∅"
        ],
        "reason": "An empty set can be an element. The singleton {∅} counts it once."
      }
    ]
  }
};
