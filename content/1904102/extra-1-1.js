window.EXTRA = {
  code: "1.1",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy",
      intro: "Choose the best answer.",
      items: [
        { q: "Which on-screen message uses the <b>passive</b>?", options: ["Try again.", "Your changes have been saved.", "Restart now?", "File not found."], answer: 1,
          why: "<i>have been saved</i> says what happened to the changes: that is the passive. <i>Try again</i> is an imperative, <i>Restart now?</i> a short question and <i>File not found</i> a short form." },
        { q: "Copying a file from a server on the Internet to your own computer is called ___.", options: ["uploading", "downloading", "installing", "updating"], answer: 1,
          why: "Download: server → your PC. Upload is the opposite direction; install puts software on the device; update gets the newest version." },
        { q: "Please ___ before you submit the assignment.", options: ["log in", "login", "logins", "log-in page"], answer: 0,
          why: "After <i>please</i> we need a verb, and the verb is two words: <i>log in</i>. One word, <i>login</i>, is the noun or adjective." },
        { q: "In <code>if user.is_logged_in:</code>, which word is a <b>keyword</b>?", options: ["if", "user", "is_logged_in", "the colon (:)"], answer: 0,
          why: "Keywords such as <i>if</i> and <i>else</i> are reserved English words with a fixed meaning. <i>user</i> and <i>is_logged_in</i> are names chosen by the developer." },
        { q: "Which two factors change the words you choose when you write in IT?", options: ["length and font", "audience and purpose", "grammar and spelling", "date and place"], answer: 1,
          why: "Who reads (the audience) and why (the purpose) decide whether you use precise technical terms or everyday words." }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium",
      intro: "Each sentence has <b>one</b> wrong word. Tap it.",
      items: [
        { text: "Read all the documentations before you use the new library.", wrong: "documentations", fix: "documentation",
          why: "<i>documentation</i> is uncountable (U): it has no plural form." },
        { text: "Please setup your account before the first lecture.", wrong: "setup", fix: "set up",
          why: "It is an instruction, so we need the verb, which is two words: <i>set up</i>. <i>setup</i> is the noun." },
        { text: "Click here to install the app in your phone.", wrong: "in", fix: "on",
          why: "We put or install software <b>on</b> a device." },
        { text: "Your changes has been saved.", wrong: "has", fix: "have",
          why: "The subject <i>changes</i> is plural, so the passive is <i>have been saved</i>." },
        { text: "All of the documentation are in English.", wrong: "are", fix: "is",
          why: "<i>documentation</i> is uncountable, so the verb is singular: <i>the documentation is</i>." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard",
      intro: "Every answer is a word from this lecture. Tap a clue, then type.",
      words: [
        { word: "documentation", clue: "Written information that explains how to use software and how it works (U)" },
        { word: "download", clue: "To copy a file from a server to your own PC" },
        { word: "upload", clue: "To copy a file from your PC to a server" },
        { word: "install", clue: "To put new software on a device and integrate it into the OS" },
        { word: "keyword", clue: "A reserved word with a fixed meaning in a programming language, such as if or else" },
        { word: "ticket", clue: "A task entry in a project-management system that describes a bug or a new feature" },
        { word: "comment", clue: "A short note in code that explains it to other people" },
        { word: "audience", clue: "Who reads your text: a technical or a non-technical ___" },
        { word: "bug", clue: "A problem or error in software" }
      ]
    },
    {
      type: "sort", name: "Sort the messages", level: "Hard",
      intro: "Put each on-screen message under the language feature it uses most clearly.",
      groups: ["Imperative", "Short form", "Passive", "Short question"],
      items: [
        { t: "Try again.", g: 0, why: "It gives the user an instruction." },
        { t: "Check your network settings.", g: 0, why: "It gives the user an instruction." },
        { t: "File not found.", g: 1, why: "Small words are left out: <i>The file was not found</i>." },
        { t: "No Internet connection.", g: 1, why: "Small words are left out: <i>There is no Internet connection</i>." },
        { t: "Your changes have been saved.", g: 2, why: "It says what happened to something: <i>have been saved</i>." },
        { t: "The file was deleted.", g: 2, why: "It says what happened to the file: <i>was deleted</i>." },
        { t: "Restart now?", g: 3, why: "It asks the user to decide." },
        { t: "Save changes?", g: 3, why: "It asks the user to decide." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme",
      intro: "Precise questions. Read every option before you choose.",
      items: [
        { q: "Which statement about <code>print</code> in Python is accurate?", options: ["It is a reserved keyword, like <i>if</i>.", "It is a built-in function, not a keyword, but it is still an English word.", "It is a name chosen by the developer.", "It is a comment that explains the code."], answer: 1,
          why: "<i>print</i> is technically a built-in function. Keywords are reserved words such as <i>if</i> and <i>else</i>." },
        { q: "“Access denied.” is best described as ___", options: ["an imperative", "a short form of a passive sentence (Access is denied)", "a short question", "an active sentence with no subject"], answer: 1,
          why: "Small words are left out of a passive sentence: <i>Access <b>is</b> denied</i>." },
        { q: "Which pair is correct in <b>both</b> sentences?", options: ["Set up your account. / The setup is easy.", "Setup your account. / The set up is easy.", "Set up your account. / The set up is easy.", "Setup your account. / The setup is easy."], answer: 0,
          why: "Two words = verb (<i>Set up</i> your account); one word = noun (<i>The setup</i> is easy)." },
        { q: "A developer wrote: “The login API returns an HTTP 500 error when the password field is empty.” Which version is right for a <b>non-technical user</b>?", options: ["Sorry, something went wrong. Please enter your password and try again.", "HTTP 500: password field null.", "Steps to reproduce: see ticket #482.", "Input validation failed on an empty field."], answer: 0,
          why: "A non-technical audience needs everyday words, a polite tone and one clear action." },
        { q: "What is the difference between <b>downloading</b> a file and <b>installing</b> an application?", options: ["Downloading copies the (often compressed) file from a server; installing unpacks it and integrates it into the operating system.", "They mean the same thing.", "Installing copies the file from a server; downloading integrates it into the operating system.", "Downloading is for documents; installing is for pictures."], answer: 0,
          why: "Downloading only copies the file. Installing starts a chain of operations that unpacks it and integrates it into the OS, so it is ready to run." },
        { q: "Which is a correct example of a <b>commit message</b>?", options: ["Fix crash when the user enters an empty password.", "Dear client, thank you for your email.", "Your changes have been saved.", "Ticket #482: new feature."], answer: 0,
          why: "A commit message is a short English description of a change made to the code." }
      ]
    }
  ]
};
