window.EXTRA = {
  "code": "3.1",
  "rounds": [
    {
      "type": "choice",
      "name": "Warm-up",
      "level": "Easy",
      "intro": "Choose the best answer.",
      "items": [
        {
          "q": "bug =",
          "options": [
            "a newer version",
            "an error in a program",
            "a security patch",
            "a user task"
          ],
          "answer": 1,
          "why": "bug = an error in a program.",
          "topic": "key terms"
        },
        {
          "q": "Stored on a chip; loads the OS:",
          "options": [
            "a device driver",
            "the firmware",
            "an application",
            "the operating system"
          ],
          "answer": 1,
          "why": "The firmware (BIOS / UEFI) starts first and loads the OS.",
          "topic": "layers"
        },
        {
          "q": "Git is a…",
          "options": [
            "spreadsheet program",
            "printer driver",
            "version control tool",
            "web browser"
          ],
          "answer": 2,
          "why": "Git is the most widely used version control tool: programming software.",
          "topic": "types"
        },
        {
          "q": "Windows and Microsoft Office are…",
          "options": [
            "free trials",
            "freeware",
            "proprietary",
            "open source"
          ],
          "answer": 2,
          "why": "Proprietary: owned by a company; users buy a licence; the source code is usually not public.",
          "topic": "licences"
        },
        {
          "q": "app is short for…",
          "options": [
            "approval form",
            "appliance",
            "appendix page",
            "application"
          ],
          "answer": 3,
          "why": "application and app mean the same; app is informal.",
          "topic": "key terms"
        },
        {
          "q": "“Keep your apps up ___ date.”",
          "options": [
            "to",
            "of",
            "in",
            "at"
          ],
          "answer": 0,
          "why": "up to date (after a verb, no hyphens).",
          "topic": "word families"
        },
        {
          "q": "A web browser is ___ software.",
          "options": [
            "programming",
            "application",
            "firmware",
            "system"
          ],
          "answer": 1,
          "why": "A browser is communication application software.",
          "topic": "types"
        }
      ],
      "draw": 5
    },
    {
      "type": "spot",
      "name": "Spot the error",
      "level": "Medium",
      "intro": "Each sentence has <b>one</b> error. Tap the wrong word. If the error is a group of words, tap each word in it.",
      "items": [
        {
          "text": "I installed three new softwares on my laptop yesterday.",
          "wrong": "softwares",
          "accept": [
            "new softwares",
            "three new softwares"
          ],
          "fix": "programs",
          "why": "<i>software</i> is uncountable: never <i>softwares</i>. Say three programs or three pieces of software."
        },
        {
          "text": "System software is consisted of the OS, drivers and utilities.",
          "wrong": "consisted",
          "accept": [
            "is consisted",
            "is consisted of",
            "consisted of"
          ],
          "fix": "consists",
          "why": "<i>consist of</i> is active: <i>System software consists of …</i>"
        },
        {
          "text": "A device driver is one type of a system software.",
          "wrong": "a",
          "accept": [
            "of a",
            "a system"
          ],
          "fix": "(delete it)",
          "why": "<i>a type of</i> + noun, with no article: <i>a type of system software</i>."
        },
        {
          "text": "Make sure you always use up to date software.",
          "wrong": "up to date",
          "fix": "up-to-date",
          "why": "Before a noun, use hyphens: <i>up-to-date software</i>. (After a verb: <i>Keep your apps up to date</i>.)"
        },
        {
          "text": "Upload the syllabus from Moodle to your laptop.",
          "wrong": "Upload",
          "fix": "Download",
          "why": "Upload = send to a server. Moving a file from Moodle to your laptop is downloading."
        }
      ]
    },
    {
      "type": "crossword",
      "name": "Crossword",
      "level": "Hard",
      "intro": "Software terms from this lecture.",
      "words": [
        {
          "word": "compiler",
          "clue": "Translates the whole source code into an executable before it runs"
        },
        {
          "word": "interpreter",
          "clue": "Translates and runs code line by line"
        },
        {
          "word": "debugger",
          "clue": "A tool that helps programmers find and fix bugs"
        },
        {
          "word": "firmware",
          "clue": "BIOS / UEFI: stored on a chip; starts the computer"
        },
        {
          "word": "freemium",
          "clue": "Licence: the basic version is free; extra features cost money"
        },
        {
          "word": "proprietary",
          "clue": "Owned by a company; the source code is usually not public"
        },
        {
          "word": "executable",
          "clue": "A file the computer can run, e.g. .exe"
        },
        {
          "word": "driver",
          "clue": "A small program that lets the OS talk to a printer or a graphics card"
        },
        {
          "word": "distributed",
          "clue": "Given or sold to users: “Software is ___ under different licences.”"
        }
      ]
    },
    {
      "type": "sort",
      "name": "Classify the software",
      "level": "Hard",
      "intro": "System, application or programming software?",
      "groups": [
        "System",
        "Application",
        "Programming"
      ],
      "items": [
        {
          "t": "Windows 11",
          "g": 0,
          "why": "An operating system."
        },
        {
          "t": "a printer driver",
          "g": 0,
          "why": "A device driver."
        },
        {
          "t": "a disk cleanup tool",
          "g": 0,
          "why": "A utility."
        },
        {
          "t": "UEFI firmware",
          "g": 0,
          "why": "Firmware (some classifications treat it as a separate category)."
        },
        {
          "t": "a spreadsheet program",
          "g": 1,
          "why": "Productivity software."
        },
        {
          "t": "an email client",
          "g": 1,
          "why": "Communication software."
        },
        {
          "t": "a video editor",
          "g": 1,
          "why": "Creative software."
        },
        {
          "t": "a Python interpreter",
          "g": 2,
          "why": "Programming software."
        },
        {
          "t": "Git",
          "g": 2,
          "why": "A version control tool: programming software."
        },
        {
          "t": "a code editor",
          "g": 2,
          "why": "Programming software."
        }
      ]
    },
    {
      "type": "choice",
      "name": "Final round",
      "level": "Extreme",
      "intro": "Precise questions. Read every option before you choose.",
      "items": [
        {
          "q": "Adobe Acrobat Reader is free to use but its code is not public. Which type?",
          "options": [
            "freemium",
            "open source",
            "freeware",
            "subscription"
          ],
          "answer": 2,
          "why": "Freeware: free to use, but the source code is not public.",
          "topic": "licences"
        },
        {
          "q": "The basic version is free and extra features cost money:",
          "options": [
            "freemium",
            "freeware",
            "proprietary",
            "open source"
          ],
          "answer": 0,
          "why": "Freemium: the basic version is free; extra features cost money (many mobile apps).",
          "topic": "licences"
        },
        {
          "q": "Which sentence goes from <b>general to specific</b>?",
          "options": [
            "Git is a tool used by many developers.",
            "A printer driver is a type of system software.",
            "Antivirus is a kind of utility program.",
            "Software can be divided into three types."
          ],
          "answer": 3,
          "why": "X can be divided into … goes from general to specific; X is a type of Y goes the other way.",
          "topic": "classifying language"
        },
        {
          "q": "Which is the correct form before a noun?",
          "options": [
            "uptodate software",
            "up to date software",
            "up to-date software",
            "up-to-date software"
          ],
          "answer": 3,
          "why": "Before a noun, use hyphens: up-to-date software.",
          "topic": "word families"
        },
        {
          "q": "According to the reading, why should users install updates quickly?",
          "options": [
            "They clean old files.",
            "They close security holes.",
            "They make the screen brighter.",
            "They add more RAM."
          ],
          "answer": 1,
          "why": "Installing updates quickly keeps a computer safe because updates close security holes.",
          "topic": "reading"
        },
        {
          "q": "What is an <b>IDE</b>?",
          "options": [
            "an editor with a debugger and tools",
            "an operating system for coders",
            "a licence for paid developers",
            "a type of firmware on a chip"
          ],
          "answer": 0,
          "why": "IDE (integrated development environment) combines a code editor, a debugger and tools to run code.",
          "topic": "types"
        },
        {
          "q": "“upload from Moodle” is wrong. Why?",
          "options": [
            "Upload means send to a server.",
            "It should be the -ing form here.",
            "Upload must be followed by to.",
            "Moodle cannot store any files."
          ],
          "answer": 0,
          "why": "upload = send to a server; we download from Moodle to a laptop.",
          "topic": "word families"
        },
        {
          "q": "Sami's bakery has a small budget and needs invoices. A sensible free option is…",
          "options": [
            "a new and faster operating system",
            "a laptop with a dedicated GPU",
            "a professional programming IDE",
            "an open-source office suite"
          ],
          "answer": 3,
          "why": "An open-source office suite (e.g. LibreOffice) fits a small budget; a backup utility protects his files.",
          "topic": "recommend"
        }
      ],
      "draw": 6
    }
  ]
};
