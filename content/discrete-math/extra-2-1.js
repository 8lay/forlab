window.EXTRA = {
  "code": "2.1",
  "chapter": 2,
  "part": 1,
  "rounds": [
    {
      "type": "choice",
      "name": "Identify the members",
      "level": "Easy",
      "intro": "Start with roster notation, set equality and cardinality.",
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
        },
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
    },
    {
      "type": "choice",
      "name": "Choose and pair",
      "level": "Medium",
      "intro": "Read subset, power set and Cartesian product notation carefully.",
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
        },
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
    },
    {
      "type": "choice",
      "name": "Operate on sets",
      "level": "Hard",
      "intro": "Trace the order of a difference and the scope of a complement.",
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
        },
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
        }
      ]
    },
    {
      "type": "choice",
      "name": "Compare representations",
      "level": "Hard",
      "intro": "Read the Venn diagram region and the membership table, and check the bit string.",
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
          "topic": "Membership table",
          "q": "In the membership table for A ∩ (B ∪ C), what is the output when (A,B,C) = (0,1,1)?",
          "options": [
            "1",
            "0"
          ],
          "answer": 1,
          "why": "B ∪ C gives 1, but intersecting with a 0 in A gives 0."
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
    },
    {
      "type": "choice",
      "name": "Nested sets and proofs",
      "level": "Extreme",
      "intro": "Work through both stages of a power set or justify the simplification of a set identity.",
      "items": [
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
};
