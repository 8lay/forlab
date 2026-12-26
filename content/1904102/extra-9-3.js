window.EXTRA = {
  code: "9.3",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy", intro: "Choose the best answer.", draw: 5,
      items: [
        { q: "What is a <b>topic sentence</b>?", options: ["the sentence with the main idea", "a sentence with a number in it", "the shortest sentence", "the title of the text"], answer: 0, why: "The main idea is often in the first sentence (<b>the topic sentence</b>).", topic: "main idea" },
        { q: "Which words show an <b>example</b>?", options: ["because, since", "for example, such as", "first, then", "but, however"], answer: 1, why: "<b>examples:</b> for example, such as.", topic: "details" },
        { q: "Which signal shows a <b>contrast</b>?", options: ["so", "is called", "unlike", "i.e."], answer: 2, why: "<b>contrast:</b> but, however, unlike, whereas.", topic: "clues" },
        { q: "What is a program that copies itself to other computers called?", options: ["a router", "a firewall", "a browser", "a worm"], answer: 3, why: "<i>A program that copies itself to other computers <b>is called a worm</b>.</i>", topic: "definitions" },
        { q: "Which signals show a <b>cause and effect</b> clue?", options: ["because, so, as a result", "but, however, unlike", "such as, for example", "is, means, in other words"], answer: 0, why: "<b>cause and effect:</b> because, so, as a result.", topic: "clues" },
        { q: "How many words should the summary of the reading have?", options: ["10–20", "40–50", "80–100", "200"], answer: 1, why: "Write a summary of the reading in <b>40–50 words</b>.", topic: "summary writing" },
        { q: "What is the title of the reading text?", options: ["Bringing the cloud closer", "The end of the cloud", "A factory with 500 sensors", "How to build a data centre"], answer: 0, why: "Edge computing: <b>bringing the cloud closer</b>.", topic: "reading" }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium", intro: "Each sentence has one mistake. Tap it, then check the fix.",
      items: [
        { text: "A firewall is a security system who controls network traffic.", wrong: "who", fix: "that", why: "The signal is <b>is a … that / which …</b>" },
        { text: "Bandwidth refers for the amount of data a connection can carry per second.", wrong: "refers for", fix: "refers to", why: "The signal is <b>refers to</b>." },
        { text: "Data that describes other data is call metadata.", wrong: "is call", fix: "is called", why: "The signal is <b>is called</b>." },
        { text: "Router is a device that forwards data between networks.", wrong: "Router", fix: "A router", why: "The signal is <b>X is a … that</b>: <b>A router</b> is a device that …" },
        { text: "Peripherals, such like printers, connect through USB.", wrong: "such like", fix: "such as", why: "The signal is <b>such as</b>." },
        { text: "Edge computing increases latency for a self-driving car.", wrong: "increases", fix: "reduces", why: "Processing data close to the source <b>cuts the delay</b>." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard", intro: "Fill in the words from this lecture.",
      words: [
        { word: "LATENCY", clue: "The delay between sending data and receiving a response" },
        { word: "HYBRID", clue: "A mixture of two things" },
        { word: "METADATA", clue: "Data that describes other data" },
        { word: "MANDATORY", clue: "Required, not optional" },
        { word: "UPTIME", clue: "The time a system is working and available" },
        { word: "FIRMWARE", clue: "Software stored in a device's chip" },
        { word: "THROTTLED", clue: "Slowed down on purpose, like a download" },
        { word: "BOT", clue: "A program that performs automated tasks on the Internet" }
      ]
    },
    {
      type: "sort", name: "Term, class or feature?", level: "Hard", intro: "Put each part of a definition in its place.",
      groups: ["Term", "Class", "Feature"],
      items: [
        { t: "a firewall", g: 0, why: "The word you define: the <b>term</b>." },
        { t: "a router", g: 0, why: "The word you define: the <b>term</b>." },
        { t: "a worm", g: 0, why: "The word you define: the <b>term</b>." },
        { t: "is a security system", g: 1, why: "The group it belongs to: the <b>class</b>." },
        { t: "is a device", g: 1, why: "The group it belongs to: the <b>class</b>." },
        { t: "that controls network traffic", g: 2, why: "The <b>key feature</b> of a firewall." },
        { t: "that forwards data between networks", g: 2, why: "The <b>key feature</b> of a router." },
        { t: "that copies itself to other computers", g: 2, why: "The <b>key feature</b> of a worm." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme", intro: "The hardest questions: read every option before you choose.", draw: 5,
      items: [
        { q: "Which is the main idea of <b>paragraph 3</b> of the reading?", options: ["Edge computing saves bandwidth.", "A factory has 500 sensors.", "Data is measured in terabytes.", "Local servers are small."], answer: 0, why: "The first sentence: <b>Edge computing also saves bandwidth.</b> The factory is an example.", topic: "reading" },
        { q: "Which paragraph gives a <b>definition signalled by a comma</b>?", options: ["paragraph 2: latency, the delay …", "paragraph 3: several terabytes …", "paragraph 4: harder to secure …", "paragraph 1: for many years, …"], answer: 0, why: "<i>latency<b>,</b> the delay between sending data and receiving a response</i>.", topic: "definitions" },
        { q: "<i>unencrypted = un- (not) + encrypt + -ed.</i> Which kind of clue is this?", options: ["word parts", "contrast", "example", "cause and effect"], answer: 0, why: "<b>word parts:</b> prefixes, suffixes, roots.", topic: "clues" },
        { q: "<i>For a video game, this is annoying; for a self-driving car that must brake, it is dangerous.</i> What is this sentence?", options: ["two examples of why latency matters", "the main idea of the whole text", "a definition of a self-driving car", "a step in a process"], answer: 0, why: "It supports the main idea of paragraph 2 with <b>examples</b>.", topic: "details" },
        { q: "Which paragraph of the reading gives the <b>main reason</b> for edge computing?", options: ["paragraph 2", "paragraph 1", "paragraph 3", "paragraph 4"], answer: 0, why: "Paragraph 2: <i>The main reason is <b>latency</b> …</i>", topic: "reading" },
        { q: "Which summary sentence uses the writer's <b>own words</b>?", options: ["The text explains that processing near the device is faster.", "Edge devices have limited storage, and they are harder to secure and update.", "A round trip to a distant data centre can take 100 milliseconds or more.", "Instead of uploading everything, a local edge server filters the data."], answer: 0, why: "The other three are copied from the reading. Useful language: <b>The text explains that …</b>", topic: "summary writing" },
        { q: "<i>The app runs natively, i.e. it is built specially for that operating system.</i> What does <b>i.e.</b> tell you?", options: ["An explanation of the same thing is coming.", "An example of another thing is coming.", "A contrast is coming.", "A result is coming."], answer: 0, why: "<b>X, i.e. …</b> gives a definition or restatement.", topic: "definitions" }
      ]
    }
  ]
};
