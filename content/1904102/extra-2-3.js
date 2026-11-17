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
        { q: "“Blazing fast!” on a product page is ___.", options: ["a fact", "a marketing claim", "small print", "a specification"], answer: 1,
          why: "It promotes the product and cannot be measured: a claim." },
        { q: "<b>60 Hz</b> in a display spec is the ___.", options: ["battery capacity", "refresh rate", "resolution", "clock speed"], answer: 1,
          why: "Refresh rate: how many times per second the image is updated. 120 Hz looks smoother." }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium",
      intro: "Each sentence has <b>one</b> wrong word. Tap it.",
      items: [
        { text: "The Orion 16 is more faster than the Atlas 13.", wrong: "more", fix: "(delete it)",
          why: "<i>faster</i> is already comparative: never <i>more faster</i>." },
        { text: "The Atlas 13 is the most cheap of the three laptops.", wrong: "most", fix: "cheapest",
          why: "One-syllable adjective: <i>the cheapest</i>, not <i>the most cheap</i>." },
        { text: "The Orion has four times as many RAM as the Atlas.", wrong: "many", fix: "much",
          why: "RAM is uncountable: <i>as much … as</i>. (<i>as many … as</i> is for countable nouns: ports, cores.)" },
        { text: "The NovaBook has more RAMs than the Atlas 13.", wrong: "RAMs", fix: "RAM",
          why: "RAM is uncountable: <i>more RAM</i>." },
        { text: "The Atlas 13 is not as powerful than the Orion 16.", wrong: "than", fix: "as",
          why: "<i>not as</i> + adjective + <i>as</i>." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard",
      intro: "Spec-sheet and comparison words from this lecture.",
      words: [
        { word: "claim", clue: "A statement that promotes a product but is not always measured or proven" },
        { word: "resolution", clue: "1920 × 1200: the number of pixels, width × height" },
        { word: "dedicated", clue: "A separate GPU with its own memory is a ___ GPU" },
        { word: "integrated", clue: "Graphics that are part of the CPU chip" },
        { word: "whereas", clue: "Contrasts two facts in one sentence: “The Orion is powerful, ___ the Atlas is light.”" },
        { word: "nits", clue: "Unit of screen brightness (cd/m²)" },
        { word: "heavier", clue: "The Orion 16 (2.10 kg) is ___ than the NovaBook 14 (1.35 kg)" },
        { word: "extended", clue: "What the E in Wi-Fi 6E stands for" },
        { word: "cheapest", clue: "Superlative of cheap: the Atlas 13 at JD 390" }
      ]
    },
    {
      type: "sort", name: "Fact, claim or small print?", level: "Hard",
      intro: "Sort each phrase from the NovaBook 14 product page.",
      groups: ["Fact", "Claim", "Small print"],
      items: [
        { t: "At just 1.35 kg", g: 0, why: "A weight can be measured and checked." },
        { t: "16 GB of DDR5 memory", g: 0, why: "A measurable specification." },
        { t: "8-core processor", g: 0, why: "A measurable specification." },
        { t: "Power through your day", g: 1, why: "Persuasive language; nothing can be measured." },
        { t: "without slowing down", g: 1, why: "Depends on the workload; not proven by the specs." },
        { t: "the laptop starts in seconds", g: 1, why: "Sounds measurable, but no figure or test is given." },
        { t: "*Tested at 150 nits, Wi-Fi off", g: 2, why: "A condition in tiny text that limits the battery claim." },
        { t: "Formatted capacity is less", g: 2, why: "A limit on the 512 GB figure." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme",
      intro: "Precise questions. Some need a little arithmetic.",
      items: [
        { q: "In theory, a <b>2.3 GHz, 64-bit</b> processor doing one 64-bit operation per cycle handles how many bytes per second?", options: ["2.3 billion bytes", "18.4 billion bytes", "147.2 billion bytes", "64 billion bytes"], answer: 1,
          why: "64 × 2.3 × 10⁹ = 147.2 billion bits/s = 147.2 ÷ 8 = 18.4 billion bytes/s (theoretical)." },
        { q: "Why does a drive sold as 1000 GB show as about 931 GB in Windows?", options: ["The drive is faulty.", "Manufacturers count 1 GB = 10⁹ bytes; Windows counts in binary units (2³⁰ bytes) but labels them “GB”.", "Windows hides half the drive.", "The SSD is slower than an HDD."], answer: 1,
          why: "The binary unit (GiB) is about 7.4% larger than the decimal GB, so the same bytes give a smaller number." },
        { q: "Sara: daily campus use, long battery life, budget up to JD 550. Which laptop and why?", options: ["Orion 16: the most powerful.", "NovaBook 14: within budget (JD 520), the longest battery life (up to 12 h), light (1.35 kg).", "Atlas 13: the cheapest.", "Orion 16: dedicated graphics."], answer: 1,
          why: "The Orion is over budget and heavy; the NovaBook has the best battery life within her budget." },
        { q: "How much more expensive is the Orion 16 (JD 1,150) than the NovaBook 14 (JD 520)?", options: ["JD 530", "JD 630", "JD 760", "JD 670"], answer: 1,
          why: "1,150 − 520 = JD 630." },
        { q: "The NovaBook's “up to 12 hours” was tested with local video at 150 nits, Wi-Fi off. Will a student get 12 hours on Teams over Wi-Fi?", options: ["Yes, exactly 12 hours.", "Probably not: Wi-Fi, video calls and a brighter screen use more power.", "Yes, more than 12 hours.", "It cannot be used on Wi-Fi."], answer: 1,
          why: "“Up to” is a maximum under test conditions; real use is often shorter." },
        { q: "How do you read <b>1920 × 1200</b> (a resolution)?", options: ["nineteen twenty times twelve hundred", "nineteen twenty by twelve hundred", "nineteen hundred twenty multiply twelve hundred", "one nine two zero by one two zero zero"], answer: 1,
          why: "× is <i>by</i> for sizes and <i>times</i> in maths." }
      ]
    }
  ]
};
