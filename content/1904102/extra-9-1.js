window.EXTRA = {
  code: "9.1",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy", intro: "Choose the best answer.", draw: 5,
      items: [
        { q: "What should you <b>not</b> stop at when you skim?", options: ["the title", "unknown words", "the headings", "the conclusion"], answer: 1, why: "<b>Skimming:</b> do not stop at unknown words.", topic: "strategies" },
        { q: "You read every word of a contract. This is…", options: ["close reading", "scanning", "skimming", "predicting"], answer: 0, why: "<b>Close reading:</b> for instructions, warnings, contracts and exam questions.", topic: "strategies" },
        { q: "What do headings show?", options: ["the page number", "the writer's name", "the topic of each section", "the date"], answer: 2, why: "<b>Title and headings:</b> the topic of each section.", topic: "signals" },
        { q: "Which word shows <b>sequence</b>?", options: ["Although", "Therefore", "However", "Finally"], answer: 3, why: "Sequence: First, … Then, … <b>Finally</b>, …", topic: "signals" },
        { q: "Which letter gives a web reading pattern its name?", options: ["F", "S", "T", "W"], answer: 0, why: "The <b>F-pattern</b>: along the top, a shorter line lower down, then down the left side.", topic: "eye-tracking" },
        { q: "In the text, what is a <b>backup</b>?", options: ["a type of virus", "a copy of your data", "a new hard drive", "a long password"], answer: 1, why: "<i>A backup is a copy of your data that you can use to restore it.</i>", topic: "reading" },
        { q: "In the services table, where is the laptop loan service?", options: ["Room G12", "the IT portal", "the Library, 1st floor", "the lab"], answer: 2, why: "Laptop loan · <b>Library, 1st floor</b>.", topic: "scanning" }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium", intro: "Each sentence has one wrong word or phrase. Tap it, then check the fix.",
      items: [
        { text: "Scan a text to get the general idea, not to find one number.", wrong: "Scan", fix: "Skim", why: "The general idea: <b>skim</b>. One piece of information: scan." },
        { text: "First, Then and Finally are signals of contrast.", wrong: "contrast", fix: "sequence", why: "<b>Sequence:</b> First, … Then, … Finally, …" },
        { text: "Predict the content after you read the text.", wrong: "after", fix: "before", why: "Predicting: <b>before</b> you read." },
        { text: "Stop at unknown words when you skim.", wrong: "Stop", fix: "Do not stop", why: "Skimming: <b>do not stop</b> at unknown words." },
        { text: "As a result and therefore are signals of summary.", wrong: "summary", fix: "result", why: "<b>Result:</b> As a result, … therefore … so …" },
        { text: "Keep one copy off-site, on the same desk.", wrong: "on the same desk", fix: "in a different place", why: "off-site means <b>in a different place</b>." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard", intro: "Fill in the words from this lecture.",
      words: [
        { word: "SKIM", clue: "Read fast for the general idea" },
        { word: "SCAN", clue: "Look for one piece of information" },
        { word: "PREDICT", clue: "Think about the content before you read" },
        { word: "CAPTION", clue: "The words under a picture or a diagram" },
        { word: "HEADING", clue: "It shows the topic of a section" },
        { word: "HOWEVER", clue: "A signal word for contrast" },
        { word: "BACKUP", clue: "A copy of your data that you can use to restore it" },
        { word: "SPOTTED", clue: "The pattern where readers jump to find one item" }
      ]
    },
    {
      type: "sort", name: "What is coming?", level: "Hard", intro: "Put each signal with what it shows.",
      groups: ["Contrast", "Example", "Result", "Sequence"],
      items: [
        { t: "although", g: 0, why: "<b>Contrast:</b> However, … but … although …" },
        { t: "but", g: 0, why: "<b>Contrast:</b> However, … but … although …" },
        { t: "such as", g: 1, why: "<b>Example:</b> For example, … such as …" },
        { t: "For example,", g: 1, why: "<b>Example:</b> For example, … such as …" },
        { t: "therefore", g: 2, why: "<b>Result:</b> As a result, … therefore … so …" },
        { t: "As a result,", g: 2, why: "<b>Result:</b> As a result, … therefore … so …" },
        { t: "First,", g: 3, why: "<b>Sequence:</b> First, … Then, … Finally, …" },
        { t: "Then,", g: 3, why: "<b>Sequence:</b> First, … Then, … Finally, …" }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme", intro: "The hardest questions: read every option before you choose.", draw: 5,
      items: [
        { q: "Which plan uses <b>three</b> strategies in a good order?", options: ["predict from the title, skim the sections, read the important part closely", "read every word closely, predict the title, skim the conclusion", "scan for one number, read every word twice, predict the topic", "skim the text, close it, predict what the title was"], answer: 0, why: "Predicting comes <b>before</b> you read; close reading often comes <b>after</b> skimming or scanning.", topic: "strategies" },
        { q: "A page has clear headings, and a reader reads only those. Which pair is right?", options: ["layer-cake · skimming", "spotted · scanning", "F-pattern · close reading", "spotted · predicting"], answer: 0, why: "Layer-cake: headings only, <b>a kind of skimming</b>.", topic: "eye-tracking" },
        { q: "Under which heading do you find the advice about <b>photos</b>?", options: ["Why back up?", "Test your backups", "How often?", "What is the 3-2-1 rule?"], answer: 2, why: "<b>How often?</b> For photos, once a week may be enough.", topic: "reading" },
        { q: "Which set follows the 3-2-1 rule?", options: ["laptop SSD, external hard drive, cloud copy", "laptop SSD, second folder on the same SSD, printed page", "two external hard drives in one bag", "one cloud copy and nothing else"], answer: 0, why: "3 copies, 2 types of storage, 1 off-site (<b>the cloud copy</b>).", topic: "reading" },
        { q: "In the table, which service needs <b>at least 10 people</b>?", options: ["lab booking", "laptop loan", "printing credit", "software licences"], answer: 0, why: "Lab booking · <b>groups of 10 or more</b>.", topic: "scanning" },
        { q: "What should <b>readers</b> do on a plain-text web page, according to the tip?", options: ["read headings and the first words of each line", "read the last words of each line", "start at the bottom of the page", "read only the right side"], answer: 0, why: "Tip for readers: <b>read headings and the first words of each line</b>.", topic: "eye-tracking" },
        { q: "When you <b>scan</b>, how do signals help you?", options: ["They tell you which section to search.", "They tell you to read every word.", "They tell you who wrote the text.", "They tell you to stop reading."], answer: 0, why: "When you scan, signals tell you <b>which section to search</b>.", topic: "signals" }
      ]
    }
  ]
};
