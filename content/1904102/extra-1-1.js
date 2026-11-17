window.EXTRA = {
  code: "1.1",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy",
      intro: "Choose the best answer.",
      items: [
        { q: "Which on-screen message uses the <b>passive</b>?", options: ["Try again.", "Your changes have been saved.", "Restart now?", "File not found."], answer: 1,
          why: "<i>have been saved</i> says what happened to the changes: that is the passive. <i>Try again</i> is an imperative, <i>Restart now?</i> a short question and <i>File not found</i> a short form." },
        { q: "Copying a file from the Internet to your computer is called ___.", options: ["uploading", "downloading", "installing", "updating"], answer: 1,
          why: "download = copy a file from the Internet; upload = copy a file to the Internet; install = put new software on a device; update = get the newest version." },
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
      intro: "Each sentence has <b>one</b> error. Tap the wrong word. If the error is a group of words, tap each word in it.",
      items: [
        { text: "Please download your assignment to Moodle as a PDF.", wrong: "download", accept: ["download your assignment to"], fix: "upload",
          why: "Upload = copy a file to the Internet: <i>Upload your assignment as a PDF.</i> Download is the opposite direction." },
        { text: "Please setup your account before the first lecture.", wrong: "setup", fix: "set up",
          why: "It is an instruction, so we need the verb, which is two words: <i>set up</i>. <i>setup</i> is the noun." },
        { text: "Install the latest update in your laptop.", wrong: "in", accept: ["in your laptop"], fix: "on",
          why: "We put new software <b>on</b> a device." },
        { text: "Your changes has been saved.", wrong: "has", accept: ["has been", "changes has"], fix: "have",
          why: "The subject <i>changes</i> is plural, so the passive is <i>have been saved</i>." },
        { text: "Sorry, something went wrong. Please enters your password and try again.", wrong: "enters", accept: ["Please enters", "enters your"], fix: "enter",
          why: "Imperatives give instructions with the base verb: <i>Please enter your password and try again.</i>" }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard",
      intro: "Every answer is a word from this lecture. Tap a clue, then type.",
      words: [
        { word: "documentation", clue: "Written information that explains how to use software" },
        { word: "download", clue: "To copy a file from the Internet" },
        { word: "upload", clue: "To copy a file to the Internet: “___ your assignment as a PDF.”" },
        { word: "install", clue: "To put new software on a device" },
        { word: "keyword", clue: "A reserved word with a fixed meaning in a programming language, such as if or else" },
        { word: "ticket", clue: "In the project-management system, each ___ describes a bug or a new feature" },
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
        { t: "Update available.", g: 1, why: "Small words are left out: <i>An update is available</i>." },
        { t: "Your changes have been saved.", g: 2, why: "It says what happened to something: <i>have been saved</i>." },
        { t: "Restart now?", g: 3, why: "It asks the user to decide." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme",
      intro: "Precise questions. Read every option before you choose.",
      items: [
        { q: "Which statement about <code>print</code> in Python is accurate?", options: ["It is a reserved keyword, like <i>if</i>.", "It is a built-in function, not a keyword, but it is still an English word.", "It is a name chosen by the developer.", "It is a comment that explains the code."], answer: 1,
          why: "<i>print</i> is technically a built-in function. Keywords are reserved words such as <i>if</i> and <i>else</i>." },
        { q: "What do <b>short forms</b> do in on-screen messages?", options: ["They give instructions: <i>Try again.</i>", "They leave out small words: <i>The file was not found</i> → <i>File not found</i>.", "They say what happened to something: <i>Your changes have been saved.</i>", "They ask the user to decide: <i>Restart now?</i>"], answer: 1,
          why: "Short forms leave out small words. The other options describe imperatives, the passive and short questions." },
        { q: "Which pair is correct in <b>both</b> sentences?", options: ["Set up your account. / The setup is easy.", "Setup your account. / The set up is easy.", "Set up your account. / The set up is easy.", "Setup your account. / The setup is easy."], answer: 0,
          why: "Two words = verb (<i>Set up</i> your account); one word = noun (<i>The setup</i> is easy)." },
        { q: "A developer wrote: “The login API returns an HTTP 500 error when the password field is empty.” Which version is right for a <b>non-technical user</b>?", options: ["Sorry, something went wrong. Please enter your password and try again.", "HTTP 500: password field null.", "Steps to reproduce: see ticket #482.", "Input validation failed on an empty field."], answer: 0,
          why: "A non-technical audience needs everyday words, a polite tone and one clear action." },
        { q: "“This file is read-only. Save a copy to make changes.” What is the problem, and what should the user do?", options: ["The file is too large; compress it.", "You can open the file but you cannot change it; save a copy, then edit the copy.", "The session ended; log in again.", "The device is almost full; delete files."], answer: 1,
          why: "Read-only: you can open it but not change it. The action: save a copy and edit the copy." },
        { q: "Which is a correct example of a <b>commit message</b>?", options: ["Fix crash when the user enters an empty password.", "Dear client, thank you for your email.", "Your changes have been saved.", "Ticket #482: new feature."], answer: 0,
          why: "Lina's commit message describes a change she made to the code: “Fix crash when the user enters an empty password.”" }
      ]
    }
  ]
};
