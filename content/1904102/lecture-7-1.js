window.LECTURE = {
  code: "7.1", week: 7,
  short: "AI, ML, deep learning and generative AI",
  title: "Artificial Intelligence, Machine Learning, Deep Learning, and Generative AI terminology",
  intro: "Distinguish AI, machine learning, deep learning and generative AI, define the key machine learning terms, classify three types of learning, use generative AI terms such as LLM, prompt, token and hallucination, and build word families: predict → prediction, generate → generative.",
  words: ["AI", "dataset", "label", "training", "model", "prediction", "prompt", "token"],
  outcomes: [
    "<b>Distinguish</b> AI, machine learning, deep learning and generative AI.",
    "<b>Define</b> key ML terms: dataset, training, model, label, prediction.",
    "<b>Classify</b> examples as supervised, unsupervised or reinforcement learning.",
    "<b>Use</b> generative AI terms: LLM, prompt, token, hallucination.",
    "<b>Use</b> word families: predict → prediction, generate → generative."
  ],
  prev: { href: "../lecture-6-3/", label: "Lecture 6.3" },
  next: { href: "../lecture-7-2/", label: "Lecture 7.2" },

  scenes: [
    {
      nav: "Warm-up", kicker: "Warm-up · Pairs · 2 min", title: "AI or not AI?",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "Look at the six tools.",
          "Decide: AI or not AI?",
          "Give a reason for one of them."
        ], foot: "<b>Expected output:</b> six decisions and one reason." },
        { t: "sort", hint: "Put each tool in a group.", groups: ["AI", "Not AI"], items: [
          { t: "a calculator app", g: 1, why: "It follows only fixed rules; it does not learn from data." },
          { t: "an email spam filter", g: 0, why: "Spam filters are an example of <b>machine learning</b>: AI that learns from data." },
          { t: "face unlock on a phone", g: 0, why: "Face recognition is an example of <b>deep learning</b>." },
          { t: "a chatbot that writes emails", g: 0, why: "Chatbots are an example of <b>generative AI</b>: AI that creates new content." },
          { t: "a timer that turns the lab lights off at 10 p.m.", g: 1, why: "It follows one fixed rule: at 10 p.m., lights off. It does not learn from data." },
          { t: "music recommendations", g: 0, why: "Recommendations are an example of <b>machine learning</b>." }
        ] }
      ]
    },
    {
      nav: "Four fields", kicker: "One inside another", title: "AI, ML, deep learning and generative AI",
      blocks: [
        { t: "p", html: "Each field is inside a wider one. Tap a ring to read its definition." },
        { t: "rings", items: [
          { name: "Generative AI", html: "AI that <b>creates new content</b>: text, images, code, audio.<br><i>e.g. chatbots, image generators, code assistants</i>" },
          { name: "Deep learning (DL)", html: "ML that uses <b>neural networks with many layers</b>.<br><i>e.g. face recognition, speech recognition</i>" },
          { name: "Machine learning (ML)", html: "AI that <b>learns from data</b> instead of following only fixed rules.<br><i>e.g. spam filters, product recommendations</i>" },
          { name: "Artificial intelligence (AI)", html: "Computer systems that do tasks that <b>usually need human intelligence</b>.<br><i>e.g. route planning, chess programs, voice assistants</i>" }
        ] },
        { t: "quote", html: "An AI system is a machine-based system that, for explicit or implicit objectives, infers, from the input it receives, how to generate outputs such as predictions, content, recommendations, or decisions…", by: "OECD (2023)" }
      ]
    },
    {
      nav: "Key terms", kicker: "Vocabulary", title: "How machine learning works: key terms",
      blocks: [
        { t: "p", html: "Example: a model that predicts the price of a flat in Amman." },
        { t: "table", head: ["Term", "Meaning", "Example"], rows: [
          ["<b>dataset</b>", "a large collection of data", "5,000 past flat sales"],
          ["<b>feature</b>", "one piece of input information", "size, area, age, floor"],
          ["<b>label</b>", "the correct answer for an example", "the real selling price"],
          ["<b>algorithm</b>", "the method the computer uses to learn", "linear regression, a neural network"],
          ["<b>training</b>", "the process of learning patterns from data", "the model studies the 5,000 sales"],
          ["<b>model</b>", "the result of training; it makes predictions", "the price predictor"],
          ["<b>prediction</b>", "the model's output for a new case", "JD 62,000 for a new flat"]
        ] },
        { t: "sort", hint: "The flat-price example: which term is each one?", groups: ["dataset", "feature", "label", "algorithm", "prediction"], items: [
          { t: "the real selling price", g: 2, why: "<b>label:</b> the correct answer for an example." },
          { t: "5,000 past flat sales", g: 0, why: "<b>dataset:</b> a large collection of data." },
          { t: "JD 62,000 for a new flat", g: 4, why: "<b>prediction:</b> the model's output for a new case." },
          { t: "the size of the flat", g: 1, why: "<b>feature:</b> one piece of input information." },
          { t: "linear regression", g: 3, why: "<b>algorithm:</b> the method the computer uses to learn." }
        ] }
      ]
    },
    {
      nav: "The ML process", kicker: "Five steps", title: "The machine learning process",
      blocks: [
        { t: "p", html: "Watch the flat-price model learn. Press <b>Play</b>, or move with Back and Next." },
        { t: "trainlab", axes: ["size", "price"],
          data: "dataset: 5,000 past flat sales", label: "label: the real selling price", seen: "training: learning patterns from data", unseen: "new data the model has not seen", fresh: "prediction for a new flat", answer: "JD 62,000",
          steps: [
            { name: "Collect", html: "Data is collected: examples from the real world." },
            { name: "Prepare", html: "Data is cleaned and labelled." },
            { name: "Train", html: "The model is trained on most of the data." },
            { name: "Test", html: "The model is tested on new data it has not seen." },
            { name: "Use", html: "The model is deployed and makes predictions." }
          ] },
        { t: "sub", html: "Describe the process", hint: "Use the passive and sequence words." },
        { t: "type", placeholder: "The passive form", items: [
          { q: "First, the data ___ (collect).", answers: ["is collected"], why: "First, the data <b>is collected</b>." },
          { q: "Then it ___ (label).", answers: ["is labelled", "is labeled"], why: "Then it <b>is labelled</b>." },
          { q: "Next, the model ___ (train) on most of the data.", answers: ["is trained"], why: "Next, the model <b>is trained</b>." },
          { q: "The model ___ (test) on new data it has not seen.", answers: ["is tested"], why: "The model <b>is tested</b> on new data." },
          { q: "The model ___ (deploy) and makes predictions.", answers: ["is deployed"], why: "The model <b>is deployed</b> and makes predictions." }
        ] }
      ]
    },
    {
      nav: "Types of ML", kicker: "Three types", title: "Three types of machine learning",
      blocks: [
        { t: "p", html: "Choose a type, then press the button to watch it learn. In the game, keep trying." },
        { t: "learntypes", go: "Watch it learn", next: "Try again", again: "Watch again", modes: [
          { k: "sup", name: "Supervised learning", how: "Learns from <b>labelled examples</b>.", ex: "Photos labelled “cat” or “not cat”; emails labelled “spam” or “not spam”.", words: ["labelled", "classify", "predict"] },
          { k: "uns", name: "Unsupervised learning", how: "Finds <b>groups and patterns</b> in data <b>without labels</b>.", ex: "A shop groups its customers by what they buy.", words: ["cluster", "group", "pattern"] },
          { k: "rei", name: "Reinforcement learning", how: "Learns by <b>trial and error</b> from <b>rewards and penalties</b>.", ex: "A program learns to play a game by trying moves and getting points.", words: ["reward", "penalty", "action"] }
        ] },
        { t: "table", head: ["Type", "How it learns", "Key words"], rows: [
          ["<b>supervised</b>", "from labelled examples", "labelled, classify, predict"],
          ["<b>unsupervised</b>", "finds groups and patterns in data without labels", "cluster, group, pattern"],
          ["<b>reinforcement</b>", "by trial and error from rewards and penalties", "reward, penalty, action"]
        ] }
      ]
    },
    {
      nav: "Generative AI", kicker: "Vocabulary", title: "Generative AI: key terms",
      blocks: [
        { t: "glossary", note: "Press <b>Test yourself</b> to hide the meanings, then tap a card to check.", items: [
          { term: "generative AI", cls: "noun", def: "AI that creates new text, images, code or audio", ar: "الذكاء الاصطناعي التوليدي" },
          { term: "large language model (LLM)", cls: "noun", def: "a deep learning model trained on huge amounts of text", ar: "نموذج لغوي كبير" },
          { term: "prompt", cls: "noun", def: "the instruction or question you give the model", ar: "الموجِّه (نص الطلب)" },
          { term: "token", cls: "noun", def: "a piece of a word that the model reads or writes", ar: "وحدة نصية (جزء من كلمة)" },
          { term: "parameters", cls: "noun", def: "the numbers the model learns during training (often billions)", ar: "مُعامِلات النموذج" },
          { term: "hallucination", cls: "noun", def: "an answer that sounds correct but is false or invented", ar: "هلوسة (إجابة مختلَقة)" },
          { term: "multimodal", cls: "adjective", def: "can work with more than one type of data: text, images, audio", ar: "متعدد الوسائط" },
          { term: "fine-tuning", cls: "noun", def: "extra training on data for one specific task", ar: "الضبط الدقيق" },
          { term: "AI agent", cls: "noun", def: "an AI system that can plan and carry out tasks, e.g. by using apps and tools", ar: "وكيل ذكاء اصطناعي" }
        ] },
        { t: "callout", tone: "tip", title: "Collocations", html: "<ul><li><i>write / improve a prompt</i></li><li><i>generate text, images, code</i></li><li><i>check the output</i></li><li><i>a model hallucinates</i></li></ul>" }
      ]
    },
    {
      nav: "Word families", kicker: "Word formation", title: "Word families and collocations",
      blocks: [
        { t: "table", head: ["Verb", "Noun", "Adjective", "Example"], rows: [
          ["predict", "prediction", "predictive", "<i>The model makes a prediction.</i>"],
          ["generate", "generation", "generative", "<i>Generative AI generates images.</i>"],
          ["automate", "automation", "automatic", "<i>Many tasks are automated.</i>"],
          ["recognise", "recognition", "recognisable", "<i>speech recognition</i>"],
          ["train", "training", "trained", "<i>a trained model</i>"],
          ["learn", "learning", "learned", "<i>machine learning</i>"]
        ] },
        { t: "sub", html: "Suffixes from Lecture 1.2", hint: "Tap a word to split it." },
        { t: "explode", items: [
          { word: "prediction", parts: [["predic", "root", "predict"], ["tion", "suffix", "noun"]], meaning: "the noun: <i>The model makes a prediction.</i>" },
          { word: "generative", parts: [["generat", "root", "generate"], ["ive", "suffix", "adjective"]], meaning: "the adjective: <i>generative AI</i>" },
          { word: "automatic", parts: [["automat", "root", "automate"], ["ic", "suffix", "adjective"]], meaning: "the adjective from <i>automate</i>" },
          { word: "recognisable", parts: [["recognis", "root", "recognise"], ["able", "suffix", "adjective"]], meaning: "the adjective from <i>recognise</i>" }
        ] }
      ]
    },
    {
      nav: "Name the term", kicker: "Pairs · 4 min", title: "Guided practice: name the term",
      blocks: [
        { t: "p", html: "Read each item. Write the term (1–4) or the type of learning / AI (5–8)." },
        { t: "type", placeholder: "The term", items: [
          { q: "AI that learns from data instead of fixed rules.", answers: ["machine learning", "ML"], why: "<b>machine learning</b>" },
          { q: "The examples that are used to teach a model.", answers: ["training data", "a dataset", "dataset", "the dataset", "the training data"], why: "<b>training data</b> (a dataset)" },
          { q: "The model's output for a new case.", answers: ["a prediction", "prediction"], why: "<b>a prediction</b>" },
          { q: "A chatbot gives a book title that does not exist.", answers: ["a hallucination", "hallucination"], why: "<b>a hallucination</b>" },
          { q: "A model learns from 10,000 X-rays labelled by doctors.", answers: ["supervised learning", "supervised"], why: "<b>supervised learning</b>" },
          { q: "A shop finds groups of customers without labels.", answers: ["unsupervised learning", "unsupervised"], why: "<b>unsupervised learning</b>" },
          { q: "A robot learns to walk by getting points when it stays up.", answers: ["reinforcement learning", "reinforcement"], why: "<b>reinforcement learning</b>" },
          { q: "A tool writes a product description from a short prompt.", answers: ["generative AI", "gen AI", "genAI"], why: "<b>generative AI</b>" }
        ] }
      ]
    },
    {
      nav: "Reading", kicker: "Individual · 7 min", title: "Reading: how does a spam filter learn?",
      blocks: [
        { t: "reading", label: "Reading text (original, written for this course) · about 175 words", paras: [
          "<span class='pn'>1</span> Every day, email providers receive billions of messages, and many of them are spam. Nobody can write a rule for every new trick that spammers use. Instead, modern spam filters use machine learning.",
          "<span class='pn'>2</span> First, the system is given a large dataset of emails that people have already labelled as <i>spam</i> or <i>not spam</i>. During training, the algorithm looks for patterns in these examples, such as certain words, strange links and unknown senders. The result of training is a model.",
          "<span class='pn'>3</span> When a new email arrives, the model makes a prediction: is this message spam or not? It does not follow a fixed list of rules; it compares the new message with the patterns it has learned. Each time a user clicks <i>Report spam</i>, the system receives a new labelled example, and the model can be retrained.",
          "<span class='pn'>4</span> Spam filters are not perfect. Sometimes an important message is placed in the spam folder by mistake. This is called a <b>false positive</b>. For this reason, it is a good idea to check your spam folder from time to time."
        ] },
        { t: "sub", html: "Test the spam filter" },
        { t: "spamlab", signals: [
            { k: "words", label: "certain words" }, { k: "link", label: "a strange link" }, { k: "sender", label: "an unknown sender" }
          ],
          ask: "Choose what the new email contains, then send it to the model.", go: "Send the email", another: "Another email",
          model: "model", ham: "not spam", spam: "spam",
          saysSpam: "<b>Prediction: spam.</b> The model compares the new message with the patterns it has learned.",
          saysHam: "<b>Prediction: not spam.</b> The model compares the new message with the patterns it has learned.",
          fp: "An important message placed in the spam folder by mistake is called a false positive.",
          report: "Report spam", learned: "The system receives a new labelled example, and the model can be retrained. Send the same email again." },
        { t: "sub", html: "A. True, False or Not Given?" },
        { t: "pick", items: [
          { n: "1", q: "Programmers write a rule for every new spam trick.", options: ["True", "False", "Not Given"], answer: 1, why: "Paragraph 1: <i>Nobody can write a rule for every new trick that spammers use.</i>" },
          { n: "2", q: "The training emails have already been labelled.", options: ["True", "False", "Not Given"], answer: 0, why: "Paragraph 2: <i>emails that people have already labelled as spam or not spam</i>." },
          { n: "3", q: "The model learns patterns from examples.", options: ["True", "False", "Not Given"], answer: 0, why: "Paragraph 2: <i>the algorithm looks for patterns in these examples</i>." },
          { n: "4", q: "Most spam is sent from mobile phones.", options: ["True", "False", "Not Given"], answer: 2, why: "The text does not say where spam is sent from." },
          { n: "5", q: "A false positive is a spam email in your inbox.", options: ["True", "False", "Not Given"], answer: 1, why: "Paragraph 4: it is <i>an important message placed in the spam folder by mistake</i>." }
        ] },
        { t: "sub", html: "B. Find a word meaning…" },
        { t: "type", placeholder: "One word", items: [
          { q: "the model's answer for a new case (para. 3)", answers: ["prediction", "a prediction"], why: "<b>prediction:</b> <i>the model makes a prediction</i>" },
          { q: "trained again (para. 3)", answers: ["retrained"], why: "<b>retrained:</b> <i>the model can be retrained</i>" }
        ] }
      ]
    },
    {
      extra: true, nav: "Speaking", kicker: "Pairs · 6 min", title: "Speaking: explain how it learns",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "Choose two systems.",
          "Explain to your partner what data it uses, how it learns and what it predicts or generates.",
          "Your partner says which type of learning it is."
        ], foot: "<b>Expected output:</b> two explanations of 4–5 sentences." },
        { t: "list", items: [
          "face unlock on a phone",
          "music or video recommendations",
          "a program that learns to play chess",
          "a chatbot that answers students' questions",
          "a bank system that finds unusual transactions"
        ] },
        { t: "reveal", cta: "Key points", items: [
          { q: "What data does it use?", a: "Name the <b>dataset</b>, and say if the examples have <b>labels</b>." },
          { q: "How does it learn?", a: "Use the passive and sequence words: <i>First, the data is collected. Then it is labelled. Next, the model is trained…</i>" },
          { q: "What does it predict or generate?", a: "Say the <b>prediction</b> for a new case, or the new content it <b>generates</b>: text, images, code or audio." },
          { q: "Which type of learning is it?", a: "<b>Supervised:</b> labelled examples. <b>Unsupervised:</b> groups and patterns without labels. <b>Reinforcement:</b> trial and error, rewards and penalties." }
        ] }
      ]
    },
    {
      nav: "Check", kicker: "Individual · 3 min", title: "Check your understanding",
      blocks: [
        { t: "pick", items: [
          { n: "1", q: "Which is the widest field?", options: ["deep learning", "machine learning", "artificial intelligence", "generative AI"], answer: 2, why: "<b>AI</b> ⊃ machine learning ⊃ deep learning." },
          { n: "2", q: "Data with the correct answers added is…", options: ["labelled", "generated", "encrypted", "predicted"], answer: 0, why: "A <b>label</b> is the correct answer for an example." },
          { n: "3", q: "Deep learning uses many-layered…", options: ["databases", "flowcharts", "firewalls", "neural networks"], answer: 3, why: "Deep learning: ML that uses <b>neural networks</b> with many layers." },
          { n: "4", q: "Grouping customers without labels is…", options: ["supervised learning", "unsupervised learning", "reinforcement learning", "fine-tuning"], answer: 1, why: "<b>Unsupervised learning</b> finds groups and patterns in data without labels." },
          { n: "5", q: "A false answer that sounds true is a…", options: ["prompt", "token", "hallucination", "parameter"], answer: 2, why: "<b>Hallucination:</b> an answer that sounds correct but is false or invented." },
          { n: "6", q: "The adjective from <i>generate</i> is…", options: ["generative", "generation", "generator", "generally"], answer: 0, why: "generate → generation (noun) → <b>generative</b> (adjective)." }
        ] }
      ]
    },
    {
      extra: true, nav: "Summary", kicker: "Wrap-up", title: "Summary and exit question",
      blocks: [
        { t: "list", items: [
          "<b>AI ⊃ machine learning ⊃ deep learning;</b> generative AI creates content.",
          "<b>ML terms:</b> dataset, feature, label, algorithm, training, model, prediction.",
          "<b>Types:</b> supervised (labels), unsupervised (no labels), reinforcement (rewards).",
          "<b>GenAI:</b> LLM, prompt, token, parameters, hallucination, multimodal, AI agent.",
          "<b>Word families:</b> predict → prediction, generate → generative, automate → automation."
        ] },
        { t: "cards", cols: 2, items: [
          { icon: "🚪", title: "Exit question", tone: "dark", html: "In one sentence each, explain the difference between <b>AI and machine learning</b>, and between <b>a model and a prediction</b>." },
          { icon: "🏠", title: "After class", tone: "sun", list: [
            "Optional: PEU ICT Unit 30 Robots, androids, AI (p. 70); Infotech Unit 30 New technologies (p. 150).",
            "Next: 7.2 Reading and discussing AI applications in computing."
          ] }
        ] }
      ]
    }
  ],

  summaryPage: "summary/",
  summaryDeck: [
    { t: "flip", kicker: "Four fields", title: "From the <em>widest</em> field to the narrowest",
      lead: "Think of the meaning, then turn the card.",
      items: [
        ["Artificial intelligence", "Computer systems that do tasks that usually need human intelligence.", "e.g. route planning, chess programs"],
        ["Machine learning", "AI that learns from data instead of following only fixed rules.", "e.g. spam filters, product recommendations"],
        ["Deep learning", "ML that uses neural networks with many layers.", "e.g. face recognition, speech recognition"],
        ["Generative AI", "AI that creates new content: text, images, code, audio.", "e.g. chatbots, code assistants"]
      ] },
    { t: "steps", kicker: "The machine learning process", title: "From data to <em>predictions</em>",
      items: [
        "Collect: data is collected; examples from the real world",
        "Prepare: data is cleaned and labelled",
        "Train: the model is trained on most of the data",
        "Test: the model is tested on new data it has not seen",
        "Use: the model is deployed and makes predictions"
      ],
      note: "Describe the process with the passive and sequence words." },
    { t: "pairs", kicker: "Three types of learning", title: "Match each <em>type</em> to how it learns",
      items: [
        ["supervised", "learns from labelled examples"],
        ["unsupervised", "finds groups and patterns in data without labels"],
        ["reinforcement", "learns by trial and error from rewards and penalties"]
      ] },
    { t: "pairs", kicker: "Generative AI", title: "Match each <em>term</em> to its meaning",
      items: [
        ["prompt", "the instruction or question you give the model"],
        ["token", "a piece of a word that the model reads or writes"],
        ["parameters", "the numbers the model learns during training"],
        ["hallucination", "an answer that sounds correct but is false or invented"]
      ],
      note: "Word families: predict → prediction, generate → generative, automate → automation." },
    { t: "exit", kicker: "Exit question", title: "Explain two <em>differences</em>",
      q: "Which answer correctly explains the difference between AI and machine learning, and between a model and a prediction?",
      options: [
        { text: "AI does tasks that usually need human intelligence; ML is AI that learns from data. A model is the result of training; a prediction is its output for a new case.", right: true,
          why: "Both pairs match the lecture's definitions." },
        { text: "ML is the widest field, and AI is one part of it. A model is the result of training; a prediction is its output for a new case.", right: false,
          why: "The second part is right, but AI is the widest field: AI ⊃ machine learning." },
        { text: "AI does tasks that usually need human intelligence; ML is AI that learns from data. A prediction is the result of training; a model is its output for a new case.", right: false,
          why: "The first part is right, but the model is the result of training, and the prediction is its output." },
        { text: "AI creates new text and images; ML follows only fixed rules. A model is the correct answer for an example; a prediction is a large collection of data.", right: false,
          why: "Creating content is generative AI, ML learns from data, the correct answer is a label, and a large collection of data is a dataset." }
      ],
      answer: "AI does tasks that usually need human intelligence; ML is AI that learns from data. A model is the result of training; a prediction is its output for a new case." }
  ],

  quizSize: 12,
  quiz: [
    { topic: "fields", q: "<b>Spam filters</b> and <b>product recommendations</b> are the lecture's examples of which field?",
      options: ["machine learning", "generative AI", "deep learning", "supervised data"], answer: 0,
      why: "Machine learning (ML): AI that learns from data instead of following only fixed rules." },
    { topic: "fields", q: "Face recognition and speech recognition are the lecture's examples of…",
      options: ["deep learning", "a dataset", "a prompt", "fine-tuning"], answer: 0,
      why: "Deep learning: ML that uses neural networks with many layers, e.g. face recognition, speech recognition." },
    { topic: "fields", q: "Which is the lecture's definition of <b>artificial intelligence</b>?",
      options: ["computer systems that do tasks that usually need human intelligence", "computer systems that store large collections of labelled examples", "neural networks with many layers that follow only fixed rules", "programs that create only new images, code and audio for users"], answer: 0,
      why: "Artificial intelligence (AI): computer systems that do tasks that usually need human intelligence." },
    { topic: "fields", q: "Which order goes from the <b>widest</b> field to a narrower one?",
      options: ["AI → machine learning → deep learning", "deep learning → machine learning → AI", "machine learning → AI → deep learning", "AI → deep learning → machine learning"], answer: 0,
      why: "AI ⊃ machine learning ⊃ deep learning." },
    { topic: "fields", q: "Chatbots, image generators and code assistants are examples of…",
      options: ["generative AI", "unsupervised learning", "linear regression", "labelled data"], answer: 0,
      why: "Generative AI: AI that creates new content: text, images, code, audio." },
    { topic: "terms", q: "In the flat-price example, <b>size, area, age and floor</b> are…",
      options: ["features", "labels", "predictions", "algorithms"], answer: 0,
      why: "feature: one piece of input information (size, area, age, floor)." },
    { topic: "terms", q: "In the flat-price example, what is the <b>label</b>?",
      options: ["the real selling price", "the size of the flat", "the 5,000 past sales", "the neural network"], answer: 0,
      why: "label: the correct answer for an example (the real selling price)." },
    { topic: "terms", q: "What do we call <b>the method the computer uses to learn</b>?",
      options: ["an algorithm", "a dataset", "a feature", "a label"], answer: 0,
      why: "algorithm: the method the computer uses to learn, e.g. linear regression, a neural network." },
    { topic: "terms", q: "Complete: <i>The ___ is the result of training; it makes predictions.</i>",
      options: ["model", "label", "dataset", "feature"], answer: 0,
      why: "model: the result of training; it makes predictions." },
    { topic: "terms", q: "What is <b>training</b>?",
      options: ["the process of learning patterns from data", "the output of a model for one new case", "the instruction that you give to a model", "the correct answer for one single example"], answer: 0,
      why: "training: the process of learning patterns from data." },
    { topic: "process", q: "Which step comes <b>straight after Collect</b>?",
      options: ["Prepare", "Test", "Use", "Train"], answer: 0,
      why: "Collect → Prepare → Train → Test → Use." },
    { topic: "process", q: "What happens in the <b>Prepare</b> step?",
      options: ["Data is cleaned and labelled.", "The model is deployed.", "The model is tested on new data.", "Data is collected from the real world."], answer: 0,
      why: "Prepare: data is cleaned and labelled." },
    { topic: "process", q: "What kind of data is used in the <b>Test</b> step?",
      options: ["new data the model has not seen", "the same data used in training", "data without any real examples", "only the predictions of the model"], answer: 0,
      why: "Test: the model is tested on new data it has not seen." },
    { topic: "types", q: "A program learns to play a game by trying moves and getting points. Which type of learning is this?",
      options: ["reinforcement learning", "supervised learning", "unsupervised learning", "fine-tuning"], answer: 0,
      why: "Reinforcement learning: learns by trial and error from rewards and penalties." },
    { topic: "types", q: "Photos labelled “cat” or “not cat” are used in…",
      options: ["supervised learning", "unsupervised learning", "reinforcement learning", "generative AI"], answer: 0,
      why: "Supervised learning learns from labelled examples: photos labelled “cat” or “not cat”." },
    { topic: "types", q: "<b>Cluster, group, pattern</b> are the key words of which type?",
      options: ["unsupervised learning", "supervised learning", "reinforcement learning", "deep learning"], answer: 0,
      why: "Unsupervised learning: key words cluster, group, pattern." },
    { topic: "genai", q: "What is a <b>prompt</b>?",
      options: ["the instruction or question you give the model", "the number of layers inside the model", "an answer that sounds correct but is false", "extra training on data for one specific task"], answer: 0,
      why: "prompt: the instruction or question you give the model." },
    { topic: "genai", q: "An AI system that can plan and carry out tasks, e.g. by using apps and tools, is…",
      options: ["an AI agent", "a token", "a parameter", "a dataset"], answer: 0,
      why: "AI agent: an AI system that can plan and carry out tasks, e.g. by using apps and tools." },
    { topic: "genai", q: "Which word means <b>can work with more than one type of data</b>: text, images, audio?",
      options: ["multimodal", "supervised", "automatic", "predictive"], answer: 0,
      why: "multimodal: can work with more than one type of data: text, images, audio." },
    { topic: "genai", q: "Extra training on data for one specific task is called…",
      options: ["fine-tuning", "labelling", "prompting", "hallucination"], answer: 0,
      why: "fine-tuning: extra training on data for one specific task." },
    { topic: "families", q: "Complete: <i>Many tasks are ___.</i>",
      options: ["automated", "automation", "automating", "automate"], answer: 0,
      why: "automate (verb) → Many tasks are automated." },
    { topic: "families", q: "Which is the <b>adjective</b> from <i>predict</i>?",
      options: ["predictive", "prediction", "predicts", "predicted by"], answer: 0,
      why: "predict → prediction (noun) → predictive (adjective); -ive makes an adjective." },
    { topic: "reading", q: "In the reading, what does the algorithm look for during training?",
      options: ["patterns such as certain words, strange links and unknown senders", "a fixed list of rules that programmers write for every new trick", "important messages that were placed in the spam folder by mistake", "users who click Report spam from time to time in their own inbox"], answer: 0,
      why: "Paragraph 2: the algorithm looks for patterns in these examples, such as certain words, strange links and unknown senders." },
    { topic: "reading", q: "In the reading, what happens when a user clicks <i>Report spam</i>?",
      options: ["The system receives a new labelled example.", "The email provider writes a new fixed rule.", "The message goes back to the unknown sender.", "The model stops making new predictions."], answer: 0,
      why: "Paragraph 3: the system receives a new labelled example, and the model can be retrained." },

    { topic: "terms", q: "A phone company uses 20,000 old customer records to teach a model. In machine learning, what are the 20,000 records?",
      options: ["a feature", "a dataset", "a penalty", "a reward"], answer: 1,
      why: "dataset: a large collection of data." },
    { topic: "types", q: "A bank teaches a model with transactions already marked “fraud” or “not fraud”. Which type of learning is this?",
      options: ["reinforcement", "unsupervised", "supervised", "generative"], answer: 2,
      why: "Supervised learning learns from labelled examples; “fraud” or “not fraud” is the label." },
    { topic: "process", q: "“The model is deployed and makes predictions.” Which step does this sentence describe?",
      options: ["the Collect step", "the Prepare step", "the Test step", "the Use step"], answer: 3,
      why: "Use: the model is deployed and makes predictions." },
    { topic: "genai", q: "A student asks a chatbot for a reference. The answer sounds correct, but the book was never written. What is this?",
      options: ["a training label", "a hallucination", "an algorithm", "a fine-tuning"], answer: 1,
      why: "hallucination: an answer that sounds correct but is false or invented." },
    { topic: "families", q: "Which sentence uses the word family correctly?",
      options: ["The model makes a predict.", "The model makes a predictive.", "The model makes a prediction.", "The model makes a predicting."], answer: 2,
      why: "The noun is prediction: The model makes a prediction." },
    { topic: "reading", q: "An important email from your teacher is in your spam folder. What does the reading call this mistake?",
      options: ["a false positive", "a fixed rule", "a labelled spam", "a new pattern"], answer: 0,
      why: "Paragraph 4: an important message placed in the spam folder by mistake is called a false positive." }
  ],

  refs: [
    "Esteras, S. R., & Marco Fabre, E. (2007). <i>Professional English in Use ICT</i>. Cambridge University Press. ISBN 978-0-521-68543-6. Used: Unit 30 Robots, androids, AI: A Robots and automata, C Artificial Intelligence (p. 70); Unit 37 Defining and classifying (p. 84).",
    "Esteras, S. R. (2008). <i>Infotech: English for Computer Users</i> (4th ed.). Cambridge University Press. ISBN 978-0-521-70299-7. Used: Unit 30 New technologies (p. 150).",
    "Glendinning, E. H., & McEwan, J. (2006). <i>Oxford English for Information Technology</i> (2nd ed.). Oxford University Press. ISBN 978-0-19-457492-1. Used: Unit 23 Recent Developments in IT (page numbers not verified).",
    "Supplementary: OECD.AI Policy Observatory. (2023). <i>Updated OECD definition of an AI system</i>. Organisation for Economic Co-operation and Development."
  ],
  refsNote: "The reading text, examples, exercises and answers are original teaching materials written for this course. Unit and page information comes from the publishers' published contents pages."
};
