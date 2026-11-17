window.EXTRA = {
  code: "3.2",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy",
      intro: "Choose the best answer.",
      items: [
        { q: "When you print from Word, which part of the system talks to the printer?", options: ["Word itself", "the OS, through the printer driver", "the firmware", "the toolbar"], answer: 1,
          why: "The OS controls devices: it uses drivers to communicate with printers, cameras and screens." },
        { q: "Running several programs at the same time is called ___.", options: ["multitasking", "multimedia", "permission", "booting"], answer: 0,
          why: "The OS decides which program uses the CPU and RAM, and when: this allows multitasking." },
        { q: "Moodle runs in a browser, so it is ___.", options: ["a native app", "a web app", "a desktop app", "firmware"], answer: 1,
          why: "A web app runs in a browser." },
        { q: "Which interface element lets you choose <b>one option only</b>?", options: ["checkboxes", "radio buttons", "a text box", "a scroll bar"], answer: 1,
          why: "Radio buttons: one option only. Checkboxes: you can select several." },
        { q: "My phone runs ___ Android.", options: ["in", "on", "at", "with"], answer: 1,
          why: "Useful language from the slide: <i>My phone runs (on) Android / iOS.</i>" }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium",
      intro: "Each sentence has <b>one</b> error. Tap the wrong word. If the error is a group of words, tap each word in it.",
      items: [
        { text: "The app is compatible to iOS 17 or later.", wrong: "to", accept: ["compatible to"], fix: "with",
          why: "<i>compatible with</i>." },
        { text: "The app is installed in the lab PCs.", wrong: "in", accept: ["installed in"], fix: "on",
          why: "From the slide: <i>It is installed on the lab PCs.</i>" },
        { text: "Enter the Remember me checkbox to remove the tick.", wrong: "Enter", accept: ["Enter the"], fix: "Clear",
          why: "We <i>clear</i> a checkbox to remove the tick; we <i>enter</i> a value in a box." },
        { text: "The app was downloaded in the app store.", wrong: "in", accept: ["downloaded in"], fix: "from",
          why: "<i>downloaded from</i> an app store." },
        { text: "This action can't be undo, so select Cancel if you are not sure.", wrong: "undo", accept: ["be undo", "can't be undo"], fix: "undone",
          why: "Passive: <i>can't be undone</i> (be + past participle)." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard",
      intro: "Interface and operating-system words from this lecture. Write a two-word answer without the space.",
      words: [
        { word: "toolbar", clue: "A row of buttons for common commands" },
        { word: "checkbox", clue: "Turns an option on or off; you can select several" },
        { word: "permission", clue: "The right to do something, e.g. an app's right to use the camera" },
        { word: "toggle", clue: "An on/off switch" },
        { word: "taskbar", clue: "The bar at the bottom of the screen with app icons" },
        { word: "dialog", clue: "A small window that asks the user for information: a ___ box" },
        { word: "native", clue: "An app built for one platform" },
        { word: "statusbar", clue: "Shows the page, word count and language" },
        { word: "priority", clue: "More important: calls from ___ contacts still appear in Focus mode" }
      ]
    },
    {
      type: "sort", name: "What kind of message?", level: "Hard",
      intro: "Sort each system message by its type.",
      groups: ["Information", "Warning", "Error", "Confirmation", "Permission"],
      items: [
        { t: "Your password was changed successfully.", g: 0, why: "Information: no action needed." },
        { t: "Updates are ready. Your device will restart at 11:30 p.m.", g: 0, why: "Information (it can also be read as a warning): save your work before then." },
        { t: "Low disk space. Delete files you don't need.", g: 1, why: "Warning: act before it becomes a problem." },
        { t: "This file can't be opened. The format is not supported.", g: 2, why: "Error: something failed." },
        { t: "Permanently delete 3 items? This can't be undone.", g: 3, why: "Confirmation: the user must confirm an action." },
        { t: "StudyPlanner wants to use your camera.", g: 4, why: "Permission request: Allow or Don't allow." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme",
      intro: "Precise questions. Read every option before you choose.",
      items: [
        { q: "“Go to Settings > Apps, select StudyPlanner, and then clear the Run at startup checkbox.” What happens?", options: ["StudyPlanner is uninstalled.", "StudyPlanner will not start automatically when the computer starts.", "StudyPlanner runs every time you select it.", "The computer restarts."], answer: 1,
          why: "Clearing the checkbox removes the tick, so the app stops running at startup." },
        { q: "According to StatCounter, which OS had the largest worldwide share across all platforms, and what does the share measure?", options: ["Windows; devices sold", "Android; page views on websites", "iOS; apps downloaded", "Android; devices sold"], answer: 1,
          why: "Android (42.5%) was first. The figures measure page views on websites, not devices sold." },
        { q: "Why do guides say <b>select</b> instead of <b>click on</b>?", options: ["Because click is informal.", "Because select works for mouse, touch and keyboard.", "Because click is British English.", "Because select is shorter."], answer: 1,
          why: "This follows the Microsoft Writing Style Guide: select covers every way of interacting." },
        { q: "In the Nimbus OS help page, which of these <b>cannot</b> be turned off in Focus mode?", options: ["calendar events", "critical alerts from security software", "messages from any app", "system updates"], answer: 1,
          why: "“Security software can still show critical alerts in Focus mode. You cannot turn off these alerts.”" },
        { q: "What does <b>WIMP</b> stand for?", options: ["Web, Internet, Mail, Programs", "Windows, Icons, Menus, Pointer", "Wireless, Interface, Memory, Processor", "Windows, Input, Mouse, Print"], answer: 1,
          why: "WIMP = windows, icons, menus, pointer: the parts of a GUI." },
        { q: "Microsoft Teams works on Windows, macOS, Android, iOS and the web. It is a ___ app.", options: ["native", "cross-platform", "firmware", "command-line"], answer: 1,
          why: "A cross-platform app works on several platforms; a native app is built for one." }
      ]
    }
  ]
};
