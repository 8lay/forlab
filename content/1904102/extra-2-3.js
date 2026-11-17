window.EXTRA = {
  code: "2.3",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy",
      intro: "Choose the best answer. The laptops are the fictional ones from the lecture.",
      items: [
        { q: "How do you say <b>4.4 GHz</b>?", options: ["four comma four gigahertz", "four point four gigahertz", "forty-four gigahertz", "four and four gigahertz"], answer: 1,
          why: "Decimal point: <i>four point four</i>, not four comma four." },
        { q: "Choose the correct phrase.", options: ["a 14-inches screen", "a 14-inch screen", "a 14 inches screen", "a screen 14-inches"], answer: 1,
          why: "Before a noun, no plural: <i>a 14-inch screen</i>." },
        { q: "The Atlas 13 (1.20 kg) is ___ the Orion 16 (2.10 kg).", options: ["lighter from", "more lighter than", "lighter than", "the lightest than"], answer: 2,
          why: "Short adjective + -er + than: <i>lighter than</i>." },
        { q: "“Power through your day” on the NovaBook 14 product page is ___.", options: ["a fact", "a marketing claim", "small print", "a specification"], answer: 1,
          why: "From the answer key: Power through your day = claim; 1.35 kg = fact." },
        { q: "<b>60 Hz</b> in a display spec is the ___.", options: ["battery capacity", "refresh rate", "resolution", "clock speed"], answer: 1,
          why: "Refresh rate: how many times per second the image is updated. 120 Hz looks smoother." }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium",
      intro: "Each sentence has <b>one</b> error. Tap the wrong word. If the error is a group of words, tap each word in it.",
      items: [
        { text: "The Orion 16 is more faster than the Atlas 13.", wrong: "more", accept: ["more faster"], fix: "(delete it)",
          why: "<i>faster</i> is already comparative: never <i>more faster</i>." },
        { text: "The Atlas 13 is the most cheap of the three laptops.", wrong: "most cheap", accept: ["most"], fix: "cheapest",
          why: "One-syllable adjective: <i>the cheapest</i>, not <i>the most cheap</i>." },
        { text: "The Orion has four times as many RAM as the Atlas.", wrong: "many", accept: ["many RAM", "as many", "as many RAM"], fix: "much",
          why: "RAM is uncountable: <i>as much … as</i>. (<i>as many … as</i> is for countable nouns: ports, cores.)" },
        { text: "The NovaBook has more RAMs than the Atlas 13.", wrong: "RAMs", accept: ["more RAMs"], fix: "RAM",
          why: "RAM is uncountable: <i>more RAM</i>." },
        { text: "The Atlas 13 is not as powerful than the Orion 16.", wrong: "than", accept: ["powerful than"], fix: "as",
          why: "<i>not as</i> + adjective + <i>as</i>." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard",
      intro: "Spec-sheet and comparison words from this lecture.",
      words: [
        { word: "claim", clue: "Fact or marketing ___? “Power through your day” is one" },
        { word: "refresh", clue: "60 Hz is the ___ rate: how many times per second the image is updated" },
        { word: "dedicated", clue: "A separate GPU with its own memory is a ___ GPU" },
        { word: "integrated", clue: "Graphics that are part of the CPU chip" },
        { word: "whereas", clue: "Contrasts two facts in one sentence: “The Orion is powerful, ___ the Atlas is light.”" },
        { word: "nits", clue: "Unit of screen brightness (cd/m²)" },
        { word: "heavier", clue: "The Orion 16 (2.10 kg) is ___ than the NovaBook 14 (1.35 kg)" },
        { word: "extended", clue: "What the E in Wi-Fi 6E stands for" },
        { word: "cheapest", clue: "The Atlas 13 at JD 390 is the ___ of the three laptops" }
      ]
    },
    {
      type: "sort", name: "Fact, claim or small print?", level: "Hard",
      intro: "Sort each phrase from the NovaBook 14 product page.",
      groups: ["Fact", "Claim", "Small print"],
      items: [
        { t: "At just 1.35 kg", g: 0, why: "Answer key: 1.35 kg = fact." },
        { t: "16 GB of DDR5 memory", g: 0, why: "A figure from the spec sheet (Memory: 16 GB)." },
        { t: "8-core processor", g: 0, why: "A figure from the spec sheet (Processor: 8-core)." },
        { t: "Power through your day", g: 1, why: "Answer key: Power through your day = claim." },
        { t: "without slowing down", g: 1, why: "Answer key: without slowing down = claim (not proven)." },
        { t: "*Tested at 150 nits, Wi-Fi off", g: 2, why: "Small print: footnote 1, how the battery life was tested." },
        { t: "Formatted capacity is less", g: 2, why: "Small print: footnote 2, about the 512 GB SSD." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme",
      intro: "Precise questions. Read every option before you choose.",
      items: [
        { q: "The NovaBook 14 has 2 × USB-C, 1 × USB-A and 1 × HDMI. How many USB ports does it have in total?", options: ["two", "three", "four", "one"], answer: 1,
          why: "Three: 2 × USB-C + 1 × USB-A. Count both types of USB port; HDMI is not USB." },
        { q: "The small print says “Formatted capacity is less”. Why is the usable storage less than 512 GB?", options: ["The SSD is broken.", "The operating system and preinstalled software use part of the drive.", "Storage is volatile.", "The battery test used it."], answer: 1,
          why: "Part of the drive is used by the operating system and preinstalled software (and 1 GB is counted as 1 billion bytes)." },
        { q: "Sara: daily campus use, long battery life, budget up to JD 550. Which laptop and why?", options: ["Orion 16: the most powerful.", "NovaBook 14: within budget (JD 520), the longest battery life (up to 12 h), light (1.35 kg).", "Atlas 13: the cheapest.", "Orion 16: dedicated graphics."], answer: 1,
          why: "The Orion is over budget and heavy; the NovaBook has the best battery life within her budget." },
        { q: "How much more expensive is the Orion 16 (JD 1,150) than the NovaBook 14 (JD 520)?", options: ["JD 530", "JD 630", "JD 760", "JD 670"], answer: 1,
          why: "1,150 − 520 = JD 630." },
        { q: "The NovaBook's “up to 12 hours” was tested with local video at 150 nits, Wi-Fi off. Will a student get 12 hours on Teams over Wi-Fi?", options: ["Yes, exactly 12 hours.", "Probably not: Wi-Fi, video calls and a brighter screen use more power.", "Yes, more than 12 hours.", "It cannot be used on Wi-Fi."], answer: 1,
          why: "Up to = a maximum, measured under test conditions (see the small print). Wi-Fi, video calls and a brighter screen use more power." },
        { q: "How do you read <b>1920 × 1200</b> (a resolution)?", options: ["nineteen twenty times twelve hundred", "nineteen twenty by twelve hundred", "nineteen hundred twenty multiply twelve hundred", "one nine two zero by one two zero zero"], answer: 1,
          why: "× is <i>by</i> for sizes and <i>times</i> in maths." }
      ]
    }
  ]
};
