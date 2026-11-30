window.LECTURE = {
  "code": "3.1",
  "week": 3,
  "short": "Software terminology and types of software",
  "title": "Software terminology and types of software",
  "intro": "In Week 2 we described the hardware: the parts you can touch. Now we move to software: the programs that make the hardware useful. Learn its layers, its types, its licences and the words that go with it.",
  "words": [
    "operating system",
    "driver",
    "open source",
    "patch",
    "is a type of",
    "firmware",
    "compiler",
    "up to date"
  ],
  "outcomes": [
    "<b>Define</b> core software terms: program, application, source code, driver, firmware, update, patch.",
    "<b>Classify</b> software into system, application and programming software.",
    "<b>Use</b> classification language: <i>is a type of, includes, can be divided into, such as</i>.",
    "<b>Explain</b> common licence types: proprietary, open source, freeware, freemium, subscription.",
    "<b>Use</b> software word families and collocations accurately (<i>install → installation, installer</i>)."
  ],
  "prev": {
    "href": "../lecture-2-3/",
    "label": "Lecture 2.3"
  },
  "next": {
    "href": "../lecture-3-2/",
    "label": "Lecture 3.2"
  },
  "scenes": [
    {
      "extra": true,
      "nav": "Warm-up",
      "kicker": "Warm-up",
      "title": "The software in your day",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Write down five programs or apps you used today (phone or laptop).",
            "With your partner, put them into two groups: <b>helps me do a task</b> · <b>makes the device work</b>.",
            "Can you find a program that does not fit either group?"
          ],
          "foot": "<b>Expected output:</b> two groups of programs and one question for the class."
        },
        {
          "t": "sub",
          "html": "Useful language"
        },
        {
          "t": "list",
          "items": [
            "I used … to … (<i>I used Teams to join a lecture.</i>)",
            "… helps me (to) … / … lets me …",
            "I'm not sure where … goes. Maybe it's…",
            "I think … is part of the operating system."
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "From the lecturer's notes",
          "list": [
            "The two groups are a first idea of <b>application software</b> vs <b>system software</b>.",
            "Likely answers — task group: Teams, Moodle, WhatsApp, a web browser, Word, a calculator, a game. Device group: Android or iOS, Windows, antivirus, an update.",
            "Not sure about the app store, the camera app or the settings app? Good: those items show that the categories need definitions.",
            "<i>software</i> is uncountable. Not <span class='bad'>softwares</span>, but <span class='good'>several pieces of software / several programs</span>."
          ]
        }
      ]
    },
    {
      "nav": "Layers of software",
      "kicker": "From hardware to user",
      "title": "Layers of software",
      "blocks": [
        {
          "t": "p",
          "html": "Each layer uses the layer below it."
        },
        {
          "t": "layers",
          "items": [
            {
              "icon": "🙂",
              "title": "User",
              "html": "you: a student, a programmer, a customer",
              "tone": "user"
            },
            {
              "icon": "🧩",
              "title": "Application software",
              "html": "web browser · word processor · Moodle · games: helps users do tasks"
            },
            {
              "icon": "🪟",
              "title": "Operating system (OS)",
              "html": "Windows · macOS · Linux · Android · iOS: manages the hardware and runs applications"
            },
            {
              "icon": "🔧",
              "title": "Device drivers and utilities",
              "html": "printer driver · antivirus · backup tool: connect devices; maintain the system"
            },
            {
              "icon": "💡",
              "title": "Firmware",
              "html": "BIOS / UEFI: stored on a chip; starts the computer"
            },
            {
              "icon": "🖥️",
              "title": "Hardware",
              "html": "CPU · RAM · SSD · GPU (Week 2)",
              "tone": "hw"
            }
          ]
        },
        {
          "t": "conceptsim",
          "kicker": "How a Print command travels",
          "title": "Trace a single Print command down the layers — and see what breaks without a driver",
          "nodes": [
            {
              "tag": "LAYER 1",
              "label": "User",
              "sub": "Clicks Print"
            },
            {
              "tag": "LAYER 2",
              "label": "App",
              "sub": "Word / Browser"
            },
            {
              "tag": "LAYER 3",
              "label": "OS",
              "sub": "Windows / Linux"
            },
            {
              "tag": "LAYER 4",
              "label": "Driver",
              "sub": "Translator"
            },
            {
              "tag": "LAYER 5",
              "label": "Hardware",
              "sub": "Printer"
            }
          ],
          "scenarios": [
            {
              "label": "Normal print flow",
              "steps": [
                {
                  "at": 0,
                  "from": 0,
                  "tone": "ok",
                  "badge": "USER INTENT",
                  "say": "The <b>user</b> clicks <i>Print</i> inside a document — they never talk directly to hardware."
                },
                {
                  "at": 1,
                  "from": 0,
                  "tone": "ok",
                  "badge": "APPLICATION SOFTWARE",
                  "say": "The <b>application</b> formats the document and hands a standard print request to the operating system."
                },
                {
                  "at": 2,
                  "from": 1,
                  "tone": "ok",
                  "badge": "SYSTEM SOFTWARE (OS)",
                  "say": "The <b>operating system</b> queues the job and routes it to the matching device driver."
                },
                {
                  "at": 3,
                  "from": 2,
                  "tone": "ok",
                  "badge": "DEVICE DRIVER",
                  "say": "The <b>device driver</b> translates generic OS commands into the exact electronic signals that specific printer model understands."
                },
                {
                  "at": 4,
                  "from": 3,
                  "tone": "ok",
                  "badge": "PHYSICAL OUTPUT",
                  "say": "The <b>printer hardware</b> receives the translated instructions and prints the page."
                }
              ]
            },
            {
              "label": "Missing device driver!",
              "steps": [
                {
                  "at": 1,
                  "from": 0,
                  "tone": "ok",
                  "badge": "APP SENDS JOB",
                  "say": "The application sends the document normally to the operating system."
                },
                {
                  "at": 2,
                  "from": 1,
                  "tone": "ok",
                  "badge": "OS LOOKS UP DRIVER",
                  "say": "The OS checks for the printer's device driver to translate the job."
                },
                {
                  "at": 3,
                  "from": 2,
                  "tone": "bad",
                  "badge": "DRIVER MISSING",
                  "say": "<b>Blocked!</b> Without the <b>device driver</b>, the OS cannot speak the hardware's model-specific protocol — even though both the app and printer are working fine."
                }
              ]
            }
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "From the lecturer's notes: walk down the layers",
          "html": "When you use Moodle (application), it runs on Windows or Android (OS). The OS uses a driver to talk to the printer. When you switch on the computer, the firmware starts first and loads the OS."
        },
        {
          "t": "sub",
          "html": "Key terms"
        },
        {
          "t": "list",
          "items": [
            "<b>program</b> = a set of instructions that a computer follows",
            "<b>application (app)</b> = a program for a user task",
            "<b>code / source code</b> = instructions written by programmers in a language such as Python",
            "<b>executable file</b> = a file the computer can run (e.g. .exe)",
            "<b>version / release</b> = one edition of a program (version 2.1)",
            "<b>bug</b> = an error in a program",
            "<b>update / patch</b> = a small change that fixes bugs or security problems"
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "From the lecturer's notes: key terms",
          "list": [
            "<i>program</i> is the computing spelling even in British English; <i>programme</i> = a TV programme.",
            "<i>application</i> and <i>app</i> mean the same; <i>app</i> is informal and very common for mobile software.",
            "Source code is human-readable; an executable is the version the computer runs (produced by a compiler).",
            "Pronunciation: ap<b>PLI</b>cation /ˌæplɪˈkeɪʃn/ · <b>FIRM</b>ware · ex<b>EC</b>utable /ɪɡˈzekjətəbl/ · <b>U</b>tility /juːˈtɪləti/."
          ]
        },
        {
          "t": "sub",
          "html": "Concept check"
        },
        {
          "t": "pick",
          "items": [
            {
              "q": "Is Moodle system software or application software?",
              "options": [
                "System software",
                "Application software"
              ],
              "answer": 1,
              "why": "Moodle helps users do a task, so it is application software."
            },
            {
              "q": "What starts first when you switch on a PC?",
              "options": [
                "The operating system",
                "The firmware (UEFI)",
                "A device driver",
                "The antivirus"
              ],
              "answer": 1,
              "why": "The firmware (BIOS / UEFI) starts first and loads the OS."
            }
          ]
        }
      ]
    },
    {
      "nav": "Three main types",
      "kicker": "Classification",
      "title": "Three main types of software",
      "blocks": [
        {
          "t": "p",
          "html": "Software <b>can be divided into</b> three main types. Each type <b>includes</b> several groups."
        },
        {
          "t": "cards",
          "cols": 3,
          "items": [
            {
              "icon": "⚙️",
              "title": "System software",
              "tone": "blue",
              "html": "<b>runs and controls the computer</b>",
              "list": [
                "operating systems",
                "device drivers",
                "utility programs (backup, antivirus, disk cleanup)",
                "firmware (BIOS / UEFI)"
              ]
            },
            {
              "icon": "🧩",
              "title": "Application software",
              "tone": "mint",
              "html": "<b>helps users do specific tasks</b>",
              "list": [
                "productivity: word processors, spreadsheets",
                "communication: web browsers, email clients",
                "creative: photo and video editors",
                "education and business: Moodle, accounting software"
              ]
            },
            {
              "icon": "🛠️",
              "title": "Programming software",
              "tone": "sun",
              "html": "<b>helps developers create software</b>",
              "list": [
                "code editors and IDEs",
                "compilers and interpreters",
                "debuggers",
                "version control tools (e.g. Git)"
              ]
            }
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "From the lecturer's notes: definitions",
          "list": [
            "<b>IDE</b> (integrated development environment) = a program that combines a code editor, a debugger and tools to run code.",
            "<b>compiler</b> = translates the whole source code into an executable before it runs; <b>interpreter</b> = translates and runs code line by line (Python is usually interpreted).",
            "<b>debugger</b> = a tool that helps programmers find and fix bugs.",
            "<b>version control</b> = a system that records every change to the code (Git is the most widely used).",
            "Boundaries: some classifications treat firmware as a separate category, and antivirus is sometimes called <i>security software</i>. Both are accepted if you explain your reasoning."
          ]
        }
      ]
    },
    {
      "nav": "Language for classifying",
      "kicker": "Language focus",
      "title": "Language for classifying",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Purpose",
            "Pattern",
            "Example"
          ],
          "rows": [
            [
              "Main classes",
              "There are two / three main types of …",
              "<b>There are three main types of</b> software: system, application and programming software."
            ],
            [
              "General → specific",
              "X can be divided into … / X is classified into …",
              "Application software <b>can be divided into</b> several groups."
            ],
            [
              "Specific → general",
              "X is a type of Y / X is a kind of Y",
              "A device driver <b>is a type of</b> system software."
            ],
            [
              "Members",
              "X includes … / X consists of …",
              "System software <b>includes</b> the OS, drivers and utilities."
            ],
            [
              "Examples",
              "… such as … / for example, …",
              "Utilities, <b>such as</b> backup tools, maintain the system."
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "warn",
          "icon": "🧠",
          "title": "Grammar check",
          "list": [
            "<i>a type of</i> + noun, no article: <span class='good'>a type of software</span>.",
            "<i>consist of</i> is active: not <span class='bad'>is consisted of</span>.",
            "<i>such as</i> comes inside a sentence; <i>For example,</i> can start one.",
            "<i>e.g.</i> only in notes and tables."
          ]
        },
        {
          "t": "sub",
          "html": "Concept check (from the lecturer's notes)"
        },
        {
          "t": "pick",
          "items": [
            {
              "q": "Which goes from <b>general to specific</b>?",
              "options": [
                "software → system software → a printer driver",
                "a printer driver → system software → software",
                "system software → software → a printer driver"
              ],
              "answer": 0,
              "why": "A printer driver is a type of (system) software."
            },
            {
              "q": "Software ___ three main types.",
              "options": [
                "is divide into",
                "is divided into",
                "divided into",
                "are divided into"
              ],
              "answer": 1,
              "why": "Passive: <i>is divided into</i>."
            }
          ]
        }
      ]
    },
    {
      "nav": "Licence types",
      "kicker": "How software is distributed",
      "title": "Licence types",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Type",
            "What it means",
            "Examples"
          ],
          "rows": [
            [
              "Proprietary",
              "Owned by a company. Users buy a licence to use it; the source code is usually not public.",
              "Windows, Microsoft Office"
            ],
            [
              "Open source",
              "The source code is public, and the licence allows anyone to study, change and share it.",
              "Linux, LibreOffice, Python"
            ],
            [
              "Freeware",
              "Free to use, but the source code is not public.",
              "Adobe Acrobat Reader"
            ],
            [
              "Freemium",
              "The basic version is free; extra features cost money.",
              "many mobile apps"
            ],
            [
              "Subscription",
              "Users pay every month or year; often runs in the cloud (SaaS).",
              "Microsoft 365"
            ],
            [
              "Free trial / shareware",
              "Free for a limited time or with limited features; then users pay.",
              "a 30-day trial"
            ]
          ]
        },
        {
          "t": "sub",
          "html": "Slide from closed to open"
        },
        {
          "t": "licence",
          "from": "paid · closed code",
          "to": "free · open code",
          "stops": [
            {
              "name": "Proprietary",
              "cost": "Users buy a licence to use it.",
              "source": "Usually not public",
              "means": "Owned by a company.",
              "examples": "Windows, Microsoft Office"
            },
            {
              "name": "Subscription",
              "cost": "Users pay every month or year.",
              "source": "Usually not public",
              "means": "Often runs in the cloud (SaaS: software as a service).",
              "examples": "Microsoft 365"
            },
            {
              "name": "Free trial / shareware",
              "cost": "Free for a limited time or with limited features; then users pay.",
              "source": "Usually not public",
              "means": "A way to try the software before paying.",
              "examples": "a 30-day trial"
            },
            {
              "name": "Freemium",
              "cost": "The basic version is free; extra features cost money.",
              "source": "Usually not public",
              "means": "Free to start; pay for more features.",
              "examples": "many mobile apps"
            },
            {
              "name": "Freeware",
              "cost": "Free to use.",
              "source": "Not public",
              "means": "Free of charge, but closed.",
              "examples": "Adobe Acrobat Reader",
              "free": "<b>Free as in free coffee:</b> you pay nothing, but you cannot see or change the code."
            },
            {
              "name": "Open source",
              "cost": "Often free, but open-source software can also be sold.",
              "source": "Public",
              "means": "The licence allows anyone to study, change and share it.",
              "examples": "Linux, LibreOffice, Python",
              "free": "<b>Free as in freedom:</b> anyone may study, change and share the code."
            }
          ]
        },
        {
          "t": "p",
          "html": "<small><i>Open source = more than free access: see the Open Source Initiative, The Open Source Definition (supplementary).</i></small>"
        },
        {
          "t": "sub",
          "html": "Licence or license?"
        },
        {
          "t": "table",
          "head": [
            "Region",
            "Noun (the permit / agreement)",
            "Verb (to grant permission)"
          ],
          "rows": [
            [
              "British English (UK)",
              "licen<b>c</b>e",
              "licen<b>s</b>e"
            ],
            [
              "American English (US)",
              "licen<b>s</b>e",
              "licen<b>s</b>e"
            ]
          ]
        },
        {
          "t": "p",
          "html": "<small>For example: <i>Users buy a <b>licence</b></i> (noun, British spelling). <i>The software is <b>licensed</b> to one user</i> (verb).</small>"
        },
        {
          "t": "callout",
          "tone": "warn",
          "title": "“Free” has two meanings",
          "list": [
            "<b>Free of charge</b> (“free as in free coffee”) is not the same as <b>open source</b> (“free as in freedom”).",
            "Freeware can be free of charge but closed; open-source software can be sold.",
            "Open source means more than being able to see the code: the licence must also allow anyone to share it and to change it.",
            "<b>SaaS</b> = software as a service."
          ]
        },
        {
          "t": "reveal",
          "items": [
            {
              "n": "?",
              "q": "Moodle is open source. What can a university do with it?",
              "a": "Download it free, change it, add plugins, and run it on its own servers."
            }
          ]
        }
      ]
    },
    {
      "nav": "Word families",
      "kicker": "Vocabulary",
      "title": "Word families and collocations",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Verb",
            "Noun(s)",
            "Collocations and example"
          ],
          "rows": [
            [
              "install",
              "installation, installer",
              "run the installer · The installation takes five minutes."
            ],
            [
              "update",
              "update",
              "install updates · Keep your apps up to date."
            ],
            [
              "upgrade",
              "upgrade",
              "upgrade to the Pro version · paid version"
            ],
            [
              "license",
              "licence (BrE) / license (AmE)",
              "accept the licence agreement · licensed to one user"
            ],
            [
              "—",
              "compatibility",
              "compatible with Android 12 or later"
            ],
            [
              "download / upload",
              "download / upload",
              "download an app from an app store · upload a file to Moodle"
            ],
            [
              "run / launch / open",
              "—",
              "run a program · launch an app · quit / close an app"
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "warn",
          "title": "Watch out",
          "list": [
            "<i>software</i> is uncountable: <span class='good'>a piece of software, two programs</span>, never <span class='bad'>softwares</span>.",
            "<b>update</b> = a small change to the same version; <b>upgrade</b> = a move to a newer version or a better edition.",
            "<i>up to date</i> after a verb; <i>up-to-date</i> before a noun: <i>up-to-date software</i>."
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "From the lecturer's notes",
          "list": [
            "Pronunciation: in<b>STALL</b> · insta<b>LLA</b>tion /ˌɪnstəˈleɪʃn/ · <b>UP</b>date (noun; the verb is often up<b>DATE</b>) · compati<b>BI</b>lity.",
            "Common errors: <span class='bad'>I installed a software</span> · <span class='bad'>compatible to</span> → <span class='good'>compatible with</span>.",
            "<i>download from Moodle to my laptop</i> is correct, but <span class='bad'>upload from Moodle</span> is not: upload = send <b>to</b> a server."
          ]
        },
        {
          "t": "sub",
          "html": "Try it"
        },
        {
          "t": "pick",
          "items": [
            {
              "q": "This app is compatible ___ Android 12 or later.",
              "options": [
                "to",
                "with",
                "for",
                "into"
              ],
              "answer": 1,
              "why": "<i>compatible with</i>."
            },
            {
              "q": "Make sure you use ___ software.",
              "options": [
                "up to date",
                "up-to-date"
              ],
              "answer": 1,
              "why": "Before a noun, use hyphens: <i>up-to-date software</i>."
            },
            {
              "q": "I moved from the free edition to the Pro version. That is an…",
              "options": [
                "update",
                "upgrade"
              ],
              "answer": 1,
              "why": "An <b>upgrade</b> is a move to a newer version or a better edition."
            }
          ]
        }
      ]
    },
    {
      "nav": "Classify the software",
      "kicker": "Guided practice",
      "title": "Practice: classify the software",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Classify each item: system, application or programming software.",
            "Write a sentence for four items with <i>is a type of</i> or <i>includes</i>.",
            "Mark one item you are not sure about. Prepare a reason."
          ],
          "foot": "<b>Model (from the lecturer's notes):</b> <i>Windows 11 is an operating system. An operating system is a type of system software.</i>"
        },
        {
          "t": "sort",
          "hint": "Drag each program to its type, or tap it and then the type.",
          "groups": [
            "System",
            "Application",
            "Programming"
          ],
          "items": [
            {
              "t": "Windows 11",
              "g": 0,
              "why": "System: an operating system."
            },
            {
              "t": "a printer driver",
              "g": 0,
              "why": "System: a device driver."
            },
            {
              "t": "a disk cleanup tool",
              "g": 0,
              "why": "System: a utility."
            },
            {
              "t": "an antivirus program",
              "g": 0,
              "why": "System: a utility (sometimes called security software)."
            },
            {
              "t": "a compiler",
              "g": 2,
              "why": "Programming software."
            },
            {
              "t": "a web browser",
              "g": 1,
              "why": "Application software (communication)."
            },
            {
              "t": "a spreadsheet program",
              "g": 1,
              "why": "Application software (productivity)."
            },
            {
              "t": "a video editor",
              "g": 1,
              "why": "Application software (creative)."
            },
            {
              "t": "a code editor (e.g. VS Code)",
              "g": 2,
              "why": "Programming software."
            },
            {
              "t": "UEFI firmware",
              "g": 0,
              "why": "System: firmware (some classifications treat firmware as a separate category)."
            },
            {
              "t": "an email client",
              "g": 1,
              "why": "Application software (communication)."
            },
            {
              "t": "a Python interpreter",
              "g": 2,
              "why": "Programming software."
            }
          ]
        },
        {
          "t": "callout",
          "tone": "info",
          "title": "Model sentences",
          "html": "<i>A printer driver <b>is a type of</b> system software.</i> · <i>Programming software <b>includes</b> compilers, interpreters and code editors.</i>"
        }
      ]
    },
    {
      "nav": "Reading",
      "kicker": "Reading · Individual",
      "title": "Reading: the software you never see",
      "blocks": [
        {
          "t": "reading",
          "label": "Reading text (original, written for this course) · about 200 words",
          "paras": [
            "<span class='pn'>1</span>When people talk about software, they usually mean the applications they use every day: a web browser, a messaging app or a spreadsheet program. However, much of the software in a computer works in the background, and most users never see it.",
            "<span class='pn'>2</span>The most important example is the operating system. It controls the hardware, manages files and memory, and allows applications to run. Below the operating system is firmware, such as UEFI, which is stored on a chip on the motherboard and starts the computer. Device drivers are small programs that allow the operating system to communicate with hardware such as printers and graphics cards. Utility programs, for example backup tools, help to maintain the system.",
            "<span class='pn'>3</span>Software is also distributed under different licences. Proprietary software is owned by a company: users pay for a licence, but they usually cannot see the source code. The source code of open-source software, such as the Linux kernel, is public, and its licence allows anyone to study, change and share it.",
            "<span class='pn'>4</span>Finally, all software needs updates. Updates fix bugs, close security holes and sometimes add new features. Installing them quickly is one of the simplest ways to keep a computer safe."
          ]
        },
        {
          "t": "sub",
          "html": "A. True or false?"
        },
        {
          "t": "pick",
          "items": [
            {
              "q": "Most users never see some of the software in their computer.",
              "options": [
                "True",
                "False"
              ],
              "answer": 0,
              "why": "<b>True</b> (paragraph 1)."
            },
            {
              "q": "Firmware is stored on the SSD.",
              "options": [
                "True",
                "False"
              ],
              "answer": 1,
              "why": "<b>False:</b> it is stored on a chip on the motherboard."
            },
            {
              "q": "Drivers help the OS communicate with hardware.",
              "options": [
                "True",
                "False"
              ],
              "answer": 0,
              "why": "<b>True</b> (paragraph 2)."
            },
            {
              "q": "Open-source software is always free of charge.",
              "options": [
                "True",
                "False"
              ],
              "answer": 1,
              "why": "<b>False.</b> The text says only that the source code is public and that the licence allows anyone to study, change and share it; it never says the software costs nothing. “Open source” is not the same as “free of charge”: open-source software can be sold."
            },
            {
              "q": "Updates only add new features.",
              "options": [
                "True",
                "False"
              ],
              "answer": 1,
              "why": "<b>False:</b> updates fix bugs, close security holes and sometimes add features."
            }
          ]
        },
        {
          "t": "sub",
          "html": "B. Find a word in the text that means…"
        },
        {
          "t": "type",
          "placeholder": "One word from the text",
          "items": [
            {
              "q": "an error in a program (para. 4)",
              "answers": [
                "bug",
                "bugs",
                "a bug"
              ],
              "why": "<b>bug</b>"
            },
            {
              "q": "given or sold to users (para. 3)",
              "answers": [
                "distributed"
              ],
              "why": "<b>distributed</b>"
            },
            {
              "q": "keep in good condition (para. 2)",
              "answers": [
                "maintain",
                "to maintain"
              ],
              "why": "<b>maintain</b>"
            }
          ]
        },
        {
          "t": "reveal",
          "items": [
            {
              "n": "+",
              "q": "Follow-up: why does the writer say installing updates quickly keeps a computer safe?",
              "a": "Because updates close security holes."
            }
          ]
        }
      ]
    },
    {
      "extra": true,
      "nav": "Recommend software",
      "kicker": "Speaking",
      "title": "Speaking: recommend the right software",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Take one scenario.",
            "Which types of software does the user need?",
            "Choose a licence type. Why?",
            "Present your advice in one minute."
          ],
          "foot": "<b>Success checklist:</b> <i>is a type of / includes / such as</i> · two or more types of software · one licence choice + <i>because</i>"
        },
        {
          "t": "reveal",
          "cta": "Suggested content",
          "items": [
            {
              "n": "A",
              "q": "<b>Sami's bakery.</b> Sami needs to write invoices and keep a list of customers. He has one old laptop and a small budget. He is worried about losing his files.",
              "a": "Application software (a spreadsheet or accounting program, a word processor); an open-source office suite or a freemium invoicing app because of the budget; system software: a backup utility or cloud storage to protect his files."
            },
            {
              "n": "B",
              "q": "<b>Student media club.</b> 8 members design posters and edit short videos. They work together on club laptops. They can pay for one subscription only.",
              "a": "Application software (creative: image editor, video editor; communication: a shared drive); one subscription for the main editor, or open-source tools to avoid costs; cloud storage for teamwork."
            },
            {
              "n": "C",
              "q": "<b>First-year programmer.</b> Lina wants to learn Python at home. Her laptop has 8 GB of RAM. She wants free tools that many developers use.",
              "a": "Programming software (a Python interpreter, a code editor or IDE, Git); open-source and free tools, so no licence cost; 8 GB of RAM is enough for a code editor."
            }
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "Model opening (lecturer's notes)",
          "html": "<i>“Sami needs two types of application software: a spreadsheet program and an accounting program. A free option is an open-source office suite, such as LibreOffice, because his budget is small…”</i> Other reasoned answers are accepted."
        }
      ]
    },
    {
      "extra": true,
      "nav": "Summary",
      "kicker": "Wrap-up",
      "title": "Summary and exit question",
      "blocks": [
        {
          "t": "list",
          "items": [
            "Layers: hardware → firmware → drivers/utilities → OS → applications → user.",
            "Three main types: <b>system</b>, <b>application</b> and <b>programming</b> software.",
            "Classify with <i>is a type of · includes · can be divided into · such as</i>.",
            "Licences: proprietary · open source · freeware · freemium · subscription · trial.",
            "<i>software</i> is uncountable; <i>update</i> ≠ <i>upgrade</i>."
          ]
        },
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "icon": "🚪",
              "title": "Exit question",
              "tone": "dark",
              "html": "Write two sentences:<br>1. Classify a program you use (<i>X is a type of …</i>).<br>2. Say what licence it has, and why that matters to you."
            },
            {
              "icon": "🏠",
              "title": "After class",
              "tone": "sun",
              "list": [
                "Revise the word families and collocations.",
                "Next: 3.2 Operating systems, applications, and user-interface language."
              ]
            }
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "A good exit answer (lecturer's notes)",
          "html": "<i>“Moodle is a type of application software; more specifically, it is a learning management system. It is open source, so the university can change it and add plugins without paying for a licence.”</i>"
        }
      ]
    }
  ],
  "summaryPage": "summary/",
  "summaryDeck": [
    {
      "t": "steps",
      "kicker": "Layers of software",
      "title": "From the <em>hardware</em> up",
      "up": true,
      "items": [
        "Hardware",
        "Firmware",
        "Drivers and utilities",
        "Operating system",
        "Applications",
        "User"
      ]
    },
    {
      "t": "pairs",
      "kicker": "Three main types",
      "title": "System, application, <em>programming</em>",
      "items": [
        [
          "System software",
          "the OS, drivers, utilities"
        ],
        [
          "Application software",
          "helps users do a task: a browser, a word processor"
        ],
        [
          "Programming software",
          "a compiler, an IDE, version control"
        ]
      ],
      "note": "Classify with <b>is a type of · includes · can be divided into · such as</b>. <i>software</i> is uncountable; an <b>update</b> is a small change to the same version, an <b>upgrade</b> a move to a newer version or a better edition."
    },
    {
      "t": "flip",
      "kicker": "Licences",
      "title": "Free is not <em>open</em>",
      "items": [
        [
          "Proprietary",
          "users buy a licence; the source code is usually not public",
          "Windows, Microsoft Office"
        ],
        [
          "Open source",
          "anyone can study, change and share the code",
          "Linux, LibreOffice, Python"
        ],
        [
          "Freeware",
          "free to use, but the code is not public",
          "Adobe Acrobat Reader"
        ],
        [
          "Freemium",
          "basic version free; extra features cost money",
          "many mobile apps"
        ],
        [
          "Subscription",
          "pay every month or year",
          "Microsoft 365"
        ],
        [
          "Free trial",
          "free for a limited time or with limited features; then users pay",
          "a 30-day trial"
        ]
      ]
    },
    {
      "t": "exit",
      "kicker": "Exit question",
      "title": "Which <em>licence</em>?",
      "q": "A program is free to use, but its source code is not public. Which licence is it?",
      "options": [
        {
          "text": "Freeware",
          "right": true,
          "why": "Free to use, closed code."
        },
        {
          "text": "Open source",
          "why": "Open source means the code is public, to study, change and share."
        },
        {
          "text": "Freemium",
          "why": "Freemium: the basic version is free and extra features cost money."
        },
        {
          "text": "Subscription",
          "why": "A subscription is paid every month or year."
        }
      ],
      "answer": "Freeware can be free of charge but closed; open-source software can be sold."
    }
  ],
  "quizSize": 10,
  "quiz": [
    {
      "q": "You print a page from Moodle. Which chain of layers is right, from top to bottom?",
      "options": [
        "Moodle → printer driver → OS → printer",
        "OS → Moodle → firmware → printer",
        "Moodle → OS → printer driver → printer",
        "Moodle → firmware → OS → printer"
      ],
      "answer": 2,
      "why": "Each layer uses the layer below it: the application runs on the OS, and the OS uses a driver to talk to the printer.",
      "topic": "layers"
    },
    {
      "q": "After a Windows update, a printer prints strange symbols; other apps print badly too. Which layer is the most likely cause?",
      "options": [
        "the word processor",
        "the firmware (UEFI)",
        "the CPU in the laptop",
        "the printer driver"
      ],
      "answer": 3,
      "why": "Drivers connect the OS to devices. If every app is affected, the problem is below the applications, at the driver.",
      "topic": "layers"
    },
    {
      "q": "Which layer of software is closest to the hardware?",
      "options": [
        "the operating system",
        "the applications",
        "the firmware",
        "the device drivers"
      ],
      "answer": 2,
      "why": "From the bottom: hardware, firmware, drivers and utilities, OS, applications, user.",
      "topic": "layers"
    },
    {
      "q": "Ahmed sends a friend his Python file so that she can study and change the logic. What did he send?",
      "options": [
        "a small patch",
        "a new release",
        "an executable file",
        "the source code"
      ],
      "answer": 3,
      "why": "Source code is the human-readable instructions programmers write. An executable is the version the computer runs.",
      "topic": "key terms"
    },
    {
      "q": "Version 2.1.1 only closes one security hole in version 2.1. What is 2.1.1?",
      "options": [
        "an upgrade",
        "an installer",
        "a licence",
        "a patch"
      ],
      "answer": 3,
      "why": "An update or patch is a small change that fixes bugs or security problems. An upgrade is a move to a newer version or a better edition.",
      "topic": "key terms"
    },
    {
      "q": "Which statement about compilers and interpreters is right?",
      "options": [
        "A compiler translates the whole program first; an interpreter runs it line by line.",
        "A compiler fixes the bugs, and an interpreter records every change.",
        "An interpreter translates the whole program first; a compiler runs it line by line.",
        "Both run code line by line, but only a compiler can find the bugs."
      ],
      "answer": 0,
      "why": "compiler = translates the whole source code into an executable before it runs; interpreter = translates and runs line by line (Python).",
      "topic": "key terms"
    },
    {
      "q": "A tool records every change to a team's code and lets them return to yesterday's version. What is it?",
      "options": [
        "a backup utility tool",
        "version control, e.g. Git",
        "a word processor app",
        "a debugger for the code"
      ],
      "answer": 1,
      "why": "Version control (programming software) records every change. A backup utility copies files but does not track code changes.",
      "topic": "types"
    },
    {
      "q": "A shop uses accounting software for its sales. Which type of software is it?",
      "options": [
        "firmware on a chip",
        "system software",
        "programming software",
        "application software"
      ],
      "answer": 3,
      "why": "It helps users do a specific task (education and business group): application software.",
      "topic": "types"
    },
    {
      "q": "What does an IDE combine?",
      "options": [
        "a code editor, a debugger and tools to run code",
        "a compiler, an antivirus and a backup tool",
        "a browser, an email client and a chat app",
        "an OS, the device drivers and the firmware"
      ],
      "answer": 0,
      "why": "IDE = integrated development environment: editor, debugger and run tools in one program.",
      "topic": "types"
    },
    {
      "q": "Which sentence lists the <b>members</b> of a class?",
      "options": [
        "A driver is a kind of system software.",
        "System software includes the OS and drivers.",
        "System software is a type of software.",
        "Software can be divided into three main types."
      ],
      "answer": 1,
      "why": "X includes … / X consists of … names the members. is a type of goes specific → general; can be divided into goes general → specific.",
      "topic": "classifying"
    },
    {
      "q": "Where does “e.g.” belong, according to the lecture?",
      "options": [
        "only in notes and tables",
        "after such as, for emphasis",
        "at the start of a sentence",
        "in formal reports, before a list"
      ],
      "answer": 0,
      "why": "e.g. only in notes and tables. In sentences use such as (inside) or For example, (at the start).",
      "topic": "classifying"
    },
    {
      "q": "A city council wants software it can adapt to its own forms and share with other councils. Which licence?",
      "options": [
        "proprietary",
        "freemium",
        "open source",
        "freeware"
      ],
      "answer": 2,
      "why": "Only open source allows anyone to study, change and share the code. Freeware is free to use, but closed.",
      "topic": "licences"
    },
    {
      "q": "Adobe Acrobat Reader costs nothing. A student says: “So it's open source.” Why is that wrong?",
      "options": [
        "Open source means that the software is sold.",
        "Freeware only runs on the Linux system.",
        "Free of charge isn't open: its source code isn't public.",
        "It isn't free at all: users pay a fee every month."
      ],
      "answer": 2,
      "why": "Free as in free coffee is not free as in freedom: freeware can be free of charge but closed.",
      "topic": "licences"
    },
    {
      "q": "A photo app is free, but its filters and cloud backup cost money. Which model?",
      "options": [
        "freemium",
        "free trial",
        "open source",
        "freeware"
      ],
      "answer": 0,
      "why": "Freemium: the basic version is free; extra features cost money.",
      "topic": "licences"
    },
    {
      "q": "“The ___ took five minutes, and then the ___ asked me to restart.”",
      "options": [
        "install · installer",
        "installation · install",
        "installation · installer",
        "installer · installation"
      ],
      "answer": 2,
      "why": "installation = the process; installer = the program that installs (it can ask you something).",
      "topic": "word families"
    },
    {
      "q": "Which sentence uses the collocations correctly?",
      "options": [
        "Do the installer, then agree the licence agreement.",
        "Make the installer, then accept to the licence.",
        "Run the installer, then accept with the licence.",
        "Run the installer, then accept the licence agreement."
      ],
      "answer": 3,
      "why": "run the installer; accept the licence agreement (no preposition).",
      "topic": "word families"
    },
    {
      "topic": "word families",
      "q": "Which sentence is correct?",
      "options": [
        "This app is compatible to Android 12 or later.",
        "Always keep your apps up-to-date.",
        "I installed a software on my laptop this morning.",
        "This app is compatible with Android 12 or later."
      ],
      "answer": 3,
      "why": "compatible with; up to date after a verb (up-to-date before a noun); software is uncountable."
    },
    {
      "topic": "licences",
      "q": "Microsoft 365: users pay every month or year, and it often runs in the cloud. Which licence type is this?",
      "options": [
        "freemium",
        "freeware",
        "subscription",
        "free trial / shareware"
      ],
      "answer": 2,
      "why": "Subscription: users pay every month or year; often runs in the cloud (SaaS)."
    },
    {
      "topic": "layers",
      "q": "Which layer translates the operating system's general commands into signals that one printer model understands?",
      "options": [
        "the application",
        "the device driver",
        "the firmware (UEFI)",
        "the operating system itself"
      ],
      "answer": 1,
      "why": "The device driver translates generic OS commands into the signals that the specific printer model understands."
    },
    {
      "topic": "classifying",
      "q": "Which sentence uses such as correctly?",
      "options": [
        "Utilities, such as e.g. backup tools, maintain the system.",
        "Utilities, such as backup tools, maintain the system.",
        "Such as backup tools, utilities maintain the system.",
        "Utilities maintain the system, such as."
      ],
      "answer": 1,
      "why": "such as comes inside a sentence, before the examples; e.g. is only for notes and tables."
    },
    {
      "topic": "key terms",
      "q": "Which is the version of a program that the computer runs, produced by a compiler?",
      "options": [
        "the source code",
        "an executable",
        "a Python script written by a programmer",
        "a code editor or IDE"
      ],
      "answer": 1,
      "why": "Source code is human-readable; an executable is the version the computer runs (produced by a compiler)."
    },
    {
      "topic": "licences",
      "q": "Lina wants to learn Python with free tools that many developers use. Which licence type fits her best?",
      "options": [
        "a monthly subscription",
        "a 30-day free trial",
        "open source",
        "proprietary, with a licence key"
      ],
      "answer": 2,
      "why": "Open-source and free tools (a Python interpreter, a code editor, Git): no licence cost."
    },
    {
      "q": "A student clicks <b>Print</b> inside Moodle in her browser to print a worksheet on a USB printer. A week later, after an OS update, the same printer outputs garbled symbols from every application. What is the chain of software layers from top to bottom when printing, and which layer caused the garbled symbols?",
      "options": [
        "Chain: Moodle → printer driver → firmware → OS; the corrupted layer is the Moodle web application.",
        "Chain: OS → Moodle → CPU cache → printer; the corrupted layer is the motherboard UEFI firmware.",
        "Chain: Moodle → OS → printer driver → printer; the corrupted layer is the printer device driver.",
        "Chain: Printer driver → Moodle → OS → printer; the corrupted layer is the office word processor."
      ],
      "answer": 2,
      "why": "The software chain runs from Application (browser) → Operating system → Device driver → Hardware (printer). Because a driver translates OS commands into a specific hardware model's language, a faulty or mismatched printer driver produces garbled output.",
      "topic": "layers"
    },
    {
      "q": "Two events take place on a software development team:<br>• <b>Event A:</b> The vendor releases version <code>2.1.1</code> purely to close one security vulnerability in version <code>2.1</code>.<br>• <b>Event B:</b> A developer pushes her Python source code to a tool that tracks every change and lets the team revert to yesterday's snapshot.<br>What is version <code>2.1.1</code> in Event A, and what programming software is used in Event B?",
      "options": [
        "Event A is a major upgrade; Event B is a compiler that translates the whole program at once.",
        "Event A is a small patch; Event B is a version control system (such as Git) tracking changes.",
        "Event A is chip firmware; Event B is an interpreter that executes the Python file line by line.",
        "Event A is a device driver; Event B is a disk backup utility inside the operating system."
      ],
      "answer": 1,
      "why": "A small targeted update that fixes a specific bug or security flaw is a patch, whereas a tool that records code history and lets developers revert or merge changes is a version control system (such as Git).",
      "topic": "key terms"
    },
    {
      "q": "Why is a student wrong if she says: <i>“Adobe Acrobat Reader is free to download, so it is open-source software, just like a freemium photo app”</i>?",
      "options": [
        "Open-source apps always charge a monthly fee, whereas freeware lets anyone edit and resell the source code.",
        "Acrobat Reader is a 30-day free trial that expires, whereas open-source apps only run on Ubuntu Linux PCs.",
        "Freeware, freemium, and open-source are three synonyms for any program downloaded without a credit card.",
        "Acrobat Reader is freeware (free, closed code), open source shares modifiable code, and freemium sells extras."
      ],
      "answer": 3,
      "why": "Freeware costs nothing to use but its source code remains closed (proprietary); open-source software makes its source code public to inspect, modify, and share; freemium software offers a free basic tier and charges for advanced features.",
      "topic": "licences"
    },
    {
      "q": "Which statement describes <b>compilers</b>, <b>interpreters</b>, and <b>IDEs</b> accurately?",
      "options": [
        "A compiler translates the whole program first; an interpreter runs it line by line; an IDE combines editor, debugger, and run tools.",
        "A compiler runs code line by line; an interpreter translates the whole program first; an IDE is a type of hardware device driver.",
        "Both compilers and interpreters are office application software, whereas an IDE is firmware stored permanently on a motherboard chip.",
        "A compiler fixes syntax bugs automatically; an interpreter records team version history like Git; an IDE is a web browser plugin."
      ],
      "answer": 0,
      "why": "A compiler translates the whole source program into machine code before execution, an interpreter translates and executes code line by line, and an IDE combines a code editor, compiler/interpreter, and debugger in one workspace.",
      "topic": "types"
    },
    {
      "q": "Examine these four classification sentences from a student's essay:<br>1. <i>A device driver is a type of system software.</i><br>2. <i>System software includes the operating system, device drivers, and utilities.</i><br>3. <i>Software can be divided into three main types, such as e.g. system and application software.</i><br>4. <i>An operating system is a kind of system software that manages hardware.</i><br>Which sentence violates a classification usage rule, and why?",
      "options": [
        "Sentence 1, because 'is a type of' must move from a general category to a specific member.",
        "Sentence 2, because 'includes' can only introduce one single item rather than three members.",
        "Sentence 3, because 'such as' and 'e.g.' cannot be combined, and 'e.g.' belongs in notes/tables.",
        "Sentence 4, because 'is a kind of' cannot be followed by a defining relative clause with 'that'."
      ],
      "answer": 2,
      "why": "Sentence 3 is wrong: such as comes inside a sentence and e.g. belongs only in notes and tables, so the two cannot be used together.",
      "topic": "classifying"
    },
    {
      "q": "Complete this technical log using the word family of <b>install</b> and standard collocations:<br><i>“First, ___ the ___ that you downloaded, ___ the licence agreement, and wait five minutes for the ___ to finish.”</i><br>Which sequence of four words fits the grammar and collocations?",
      "options": [
        "do · install · agree · installer",
        "run · installer · accept · installation",
        "make · installation · accept to · install",
        "open · installed · agree with · installing"
      ],
      "answer": 1,
      "why": "You run (or launch) the installer (concrete noun for the setup program), accept the licence agreement (collocation), and wait for the installation (abstract noun for the process) to finish.",
      "topic": "word families"
    }
  ]
};
