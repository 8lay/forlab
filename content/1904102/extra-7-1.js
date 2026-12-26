window.EXTRA = {
  code: "7.1",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy", intro: "Choose the best answer.", draw: 5,
      items: [
        { q: "What does <b>LLM</b> stand for?", options: ["large language model", "labelled learning method", "long layer machine", "linear label model"], answer: 0, why: "<b>LLM:</b> large language model, a deep learning model trained on huge amounts of text.", topic: "genai" },
        { q: "Which field creates <b>new content</b>?", options: ["unsupervised learning", "generative AI", "linear regression", "data preparation"], answer: 1, why: "<b>Generative AI</b> creates new content: text, images, code, audio.", topic: "fields" },
        { q: "What is a <b>dataset</b>?", options: ["a piece of a word", "one new prediction", "a large collection of data", "a type of penalty"], answer: 2, why: "<b>dataset:</b> a large collection of data.", topic: "terms" },
        { q: "Which type of learning uses <b>rewards and penalties</b>?", options: ["reinforcement learning", "supervised learning", "unsupervised learning", "fine-tuning"], answer: 0, why: "<b>Reinforcement learning</b> learns by trial and error from rewards and penalties.", topic: "types" },
        { q: "Which is the <b>first</b> step of the machine learning process?", options: ["Train", "Use", "Test", "Collect"], answer: 3, why: "<b>Collect:</b> data is collected: examples from the real world.", topic: "process" },
        { q: "Which word goes with <b>speech</b> in the word-family table?", options: ["speech recognise", "speech recognition", "speech recognisable", "speech recognising"], answer: 1, why: "recognise → <b>recognition</b>: <i>speech recognition</i>.", topic: "families" },
        { q: "Modern spam filters use…", options: ["machine learning", "a rule for every trick", "a timer", "a calculator"], answer: 0, why: "Paragraph 1: <i>modern spam filters use machine learning</i>.", topic: "reading" }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium", intro: "Each sentence has one mistake. Tap it, then check the fix.",
      items: [
        { text: "Generation AI creates new text, images, code or audio.", wrong: "Generation", fix: "Generative", why: "The adjective is <b>generative</b>: generative AI." },
        { text: "A chatbot is an example of recognise AI.", wrong: "recognise", fix: "generative", why: "Generative AI creates new text: <b>a chatbot</b>." },
        { text: "Next, the model is train on most of the data.", wrong: "is train", fix: "is trained", why: "Passive: the model <b>is trained</b>." },
        { text: "First, the data collected from the real world.", wrong: "collected", fix: "is collected", why: "Passive: the data <b>is collected</b>." },
        { text: "Unsupervised learning finds groups in data with labels.", wrong: "with labels", fix: "without labels", why: "Unsupervised learning finds groups and patterns in data <b>without labels</b>." },
        { text: "A hallucination is an answer that sounds correct but is true.", wrong: "true", fix: "false or invented", why: "A hallucination sounds correct but is <b>false or invented</b>." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard", intro: "Fill in the words from this lecture.",
      words: [
        { word: "PROMPT", clue: "The instruction or question you give the model" },
        { word: "TOKEN", clue: "A piece of a word that the model reads or writes" },
        { word: "FEATURE", clue: "One piece of input information, such as size or age" },
        { word: "LABEL", clue: "The correct answer for an example" },
        { word: "ALGORITHM", clue: "The method the computer uses to learn" },
        { word: "PARAMETERS", clue: "The numbers the model learns during training, often billions" },
        { word: "REWARD", clue: "Reinforcement learning learns from this and from penalties" },
        { word: "CLUSTER", clue: "A key word of unsupervised learning, with group and pattern" }
      ]
    },
    {
      type: "sort", name: "Which type of learning?", level: "Hard", intro: "Put each example or key word with its type of learning.",
      groups: ["Supervised", "Unsupervised", "Reinforcement"],
      items: [
        { t: "Emails labelled “spam” or “not spam” teach the model.", g: 0, why: "Labelled examples: <b>supervised</b>." },
        { t: "Photos labelled “cat” or “not cat” teach the model.", g: 0, why: "Labelled examples: <b>supervised</b>." },
        { t: "key words: classify, predict", g: 0, why: "Supervised learning: <b>labelled, classify, predict</b>." },
        { t: "A shop groups its customers by what they buy.", g: 1, why: "Groups without labels: <b>unsupervised</b>." },
        { t: "The model finds patterns in data without labels.", g: 1, why: "Without labels: <b>unsupervised</b>." },
        { t: "The model learns from rewards and penalties.", g: 2, why: "Rewards and penalties: <b>reinforcement</b>." },
        { t: "The model learns by trial and error.", g: 2, why: "Trial and error: <b>reinforcement</b>." },
        { t: "key words: penalty, action", g: 2, why: "Reinforcement learning: <b>reward, penalty, action</b>." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme", intro: "The hardest questions: read every option before you choose.", draw: 5,
      items: [
        { q: "Which sentence about the four fields is true?", options: ["All machine learning is AI, but not all AI is machine learning.", "All AI is machine learning, but not all of it is deep learning.", "Deep learning is a wider field than machine learning.", "Machine learning is one part of deep learning."], answer: 0, why: "AI ⊃ machine learning ⊃ deep learning: every smaller field is inside the wider one.", topic: "fields" },
        { q: "A flat's real selling price is JD 60,000, and the model says JD 62,000. Which is the <b>label</b>?", options: ["JD 62,000", "JD 60,000", "the difference: JD 2,000", "the size of the flat"], answer: 1, why: "The label is the correct answer (the real selling price); JD 62,000 is the prediction.", topic: "terms" },
        { q: "According to the OECD, what does an AI system infer from its input?", options: ["how to generate outputs", "how to write fixed rules", "how to label a dataset", "how to clean the data"], answer: 0, why: "OECD (2023): it <i>infers, from the input it receives, how to generate outputs such as predictions, content, recommendations, or decisions</i>.", topic: "fields" },
        { q: "Why is the model tested on data it has <b>not seen</b>?", options: ["Because it will be used on new cases.", "Because training data has no labels.", "Because the old data was deleted.", "Because the test comes before training."], answer: 0, why: "A prediction is the model's output for a <b>new case</b>, so it is tested on new data.", topic: "process" },
        { q: "Which collocation is in the lecture?", options: ["improve a prompt", "hallucinate a token", "label a reward", "deploy a penalty"], answer: 0, why: "Collocations: <b>write / improve a prompt</b>, generate text, images, code, check the output.", topic: "genai" },
        { q: "In the reading, how does the model decide about a new email?", options: ["It compares it with the patterns it has learned.", "It follows a fixed list of rules.", "It asks the user to label it first.", "It checks the spam folder."], answer: 0, why: "Paragraph 3: it does not follow a fixed list of rules; <i>it compares the new message with the patterns it has learned</i>.", topic: "reading" },
        { q: "Which suffix pair is right?", options: ["-tion makes a noun; -ive makes an adjective", "-ive makes a noun; -tion makes a verb", "-able makes a noun; -ic makes a verb", "-ic makes a noun; -able makes a noun"], answer: 0, why: "Suffixes from Lecture 1.2: -tion (noun), -ive, -ic, -able (adjective).", topic: "families" }
      ]
    }
  ]
};
