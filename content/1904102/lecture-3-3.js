window.LECTURE = {
  "code": "3.3",
  "week": 3,
  "short": "Describing software functions, installation and use",
  "title": "Describing software functions, installation, and use",
  "intro": "You can classify software and understand the language on screen. Now describe software yourself: what it does, what it needs, and how it is installed.",
  "words": [
    "lets users…",
    "is installed",
    "requirements",
    "First, … Finally, …",
    "allows users to…",
    "freemium",
    "are copied",
    "runs on"
  ],
  "outcomes": [
    "<b>Describe</b> what software does: <i>lets users…, allows users to…, supports…</i>",
    "<b>Distinguish</b> functions, features, platforms, requirements and licence.",
    "<b>Read</b> system requirements and decide if software will run on a computer.",
    "<b>Describe</b> an installation process with the passive and sequence words.",
    "<b>Write</b> a structured description of a piece of software (100–130 words)."
  ],
  "prev": {
    "href": "../lecture-3-2/",
    "label": "Lecture 3.2"
  },
  "next": {
    "href": "../lecture-4-1/",
    "label": "Lecture 4.1"
  },
  "scenes": [
    {
      "extra": true,
      "nav": "Warm-up",
      "kicker": "Warm-up",
      "title": "Guess the app",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "A thinks of an app but does not say its name.",
            "A describes it in three sentences: type, what it does, one feature.",
            "B guesses. Then swap."
          ],
          "foot": "<b>Expected output:</b> two descriptions and two guesses."
        },
        {
          "t": "sub",
          "html": "Useful language"
        },
        {
          "t": "list",
          "items": [
            "It's a type of … app.",
            "It lets you … / You can use it to …",
            "It has a … / It comes with …",
            "It's free / You pay every month."
          ]
        },
        {
          "t": "reveal",
          "cta": "Guess, then check",
          "items": [
            {
              "n": "?",
              "q": "The lecturer's model: <i>“It's a type of communication app. It lets you send messages and make video calls. It has groups and voice notes.”</i> Which app is it?",
              "a": "<b>WhatsApp.</b> Listen for the error <span class='bad'>lets you to</span> — the next scene corrects it."
            }
          ]
        }
      ]
    },
    {
      "nav": "What software does",
      "kicker": "Language focus",
      "title": "Describing what software does",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Pattern",
            "Example"
          ],
          "rows": [
            [
              "X is a/an [type] application that …",
              "PageNest <b>is a note-taking application that</b> stores notes in the cloud."
            ],
            [
              "X lets users + verb",
              "It <b>lets users record</b> audio."
            ],
            [
              "X allows / enables users to + verb",
              "It <b>allows teams to edit</b> the same notebook."
            ],
            [
              "X can + verb",
              "It <b>can convert</b> handwriting into text."
            ],
            [
              "X supports + noun",
              "It <b>supports</b> PDF and Word files."
            ],
            [
              "X comes with / includes + noun",
              "It <b>comes with</b> 40 templates."
            ],
            [
              "X runs on / is available for + platform",
              "It <b>is available for</b> Android and iOS."
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "warn",
          "icon": "🧠",
          "title": "Grammar check",
          "list": [
            "<i>lets</i> + verb, no <i>to</i>: <span class='good'>lets users record</span>.",
            "<i>allows / enables</i> + object + <i>to</i>: <span class='good'>allows users to record</span> (not <span class='bad'>allows to record</span>).",
            "<i>supports / includes</i> + noun.",
            "Present simple: software always does this."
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
              "q": "The app lets ___ files with classmates.",
              "options": [
                "users share",
                "users to share",
                "users sharing",
                "user share"
              ],
              "answer": 0,
              "why": "<i>lets</i> + object + base verb, no <i>to</i>: <i>lets users share</i>."
            },
            {
              "q": "It allows ___ offline.",
              "options": [
                "to work",
                "users to work",
                "users work",
                "to users work"
              ],
              "answer": 1,
              "why": "<i>allows</i> + object + <i>to</i> + verb."
            },
            {
              "q": "It ___ PDF and Word files.",
              "options": [
                "supports",
                "supports to",
                "is support",
                "support"
              ],
              "answer": 0,
              "why": "Singular subject (<i>it</i>) → <i>supports</i> + noun, with no <i>to</i>."
            }
          ]
        }
      ]
    },
    {
      "nav": "Function, feature, requirement?",
      "kicker": "Pairs",
      "title": "Function, feature or requirement?",
      "blocks": [
        {
          "t": "p",
          "html": "Read the facts about <b>Lumen Photo</b>, a fictional photo editor, and label each one."
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "From the lecturer's notes: definitions",
          "list": [
            "<b>function</b> = what the software does (an action)",
            "<b>feature</b> = a part, tool or property of the software",
            "<b>platform</b> = the OS it runs on",
            "<b>requirement</b> = the hardware or software it needs"
          ]
        },
        {
          "t": "sort",
          "hint": "Drag each sentence to what it describes, or tap it and then the group.",
          "groups": [
            "Function",
            "Feature",
            "Platform",
            "Requirement",
            "Licence / price"
          ],
          "items": [
            {
              "t": "It removes red-eye from photos automatically.",
              "g": 0,
              "why": "Function: an action the software performs."
            },
            {
              "t": "It comes with more than 40 filters.",
              "g": 1,
              "why": "Feature: tools that are part of the software. (<i>Function</i> is accepted if you explain: “it applies filters”.)"
            },
            {
              "t": "It runs on Windows and macOS.",
              "g": 2,
              "why": "Platform: the operating systems it runs on."
            },
            {
              "t": "It requires 8 GB of RAM.",
              "g": 3,
              "why": "Requirement: hardware it needs."
            },
            {
              "t": "It is free for students; a business licence costs JD 60 a year.",
              "g": 4,
              "why": "Licence / price."
            },
            {
              "t": "It lets users resize hundreds of photos at once.",
              "g": 0,
              "why": "Function: what it does."
            },
            {
              "t": "It has a dark interface with customizable toolbars.",
              "g": 1,
              "why": "Feature: a property of the software."
            },
            {
              "t": "It needs a graphics card with 4 GB of VRAM for 3D effects.",
              "g": 3,
              "why": "Requirement: hardware it needs."
            }
          ]
        }
      ]
    },
    {
      "nav": "System requirements",
      "kicker": "Reading specs",
      "title": "Reading system requirements",
      "blocks": [
        {
          "t": "p",
          "html": "<b>CodeCanvas 3</b>, a fictional code editor: system requirements."
        },
        {
          "t": "table",
          "head": [
            "",
            "Minimum",
            "Recommended"
          ],
          "rows": [
            [
              "Operating system",
              "Windows 10 (64-bit), macOS 13, Ubuntu 22.04",
              "Windows 11, macOS 15, Ubuntu 24.04"
            ],
            [
              "Processor",
              "2-core, 64-bit",
              "4-core or better"
            ],
            [
              "Memory (RAM)",
              "4 GB",
              "16 GB"
            ],
            [
              "Free storage",
              "2 GB",
              "10 GB on an SSD"
            ],
            [
              "Display",
              "1280 × 720",
              "1920 × 1080 or higher"
            ],
            [
              "Internet",
              "required to activate the licence and install updates",
              "same"
            ]
          ]
        },
        {
          "t": "reveal",
          "items": [
            {
              "q": "What is the difference between <i>minimum</i> and <i>recommended</i>?",
              "a": "<b>Minimum</b> = the lowest specification on which the software can run; <b>recommended</b> = the specification for good performance."
            },
            {
              "q": "Omar has Windows 11, a 4-core CPU, 8 GB RAM and 50 GB free on an SSD. Can he use CodeCanvas? Which part is below the recommended level?",
              "a": "Yes, he meets the minimum requirements. His <b>RAM</b> (8 GB) is below the recommended 16 GB (the program may be slower with large projects)."
            },
            {
              "q": "Can you activate it offline?",
              "a": "No: an internet connection is required to activate the licence."
            },
            {
              "q": "Will it run on 32-bit Windows 10?",
              "a": "No: Windows 10 must be the 64-bit version."
            },
            {
              "q": "Complete: It runs ___ Ubuntu and is compatible ___ macOS 13.",
              "a": "runs <b>on</b> Ubuntu · compatible <b>with</b> macOS 13"
            }
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "From the lecturer's notes: useful language",
          "html": "<i>meets the requirements</i> · <i>is below / above the recommended level</i> · <i>requires</i> · <i>is required</i>"
        }
      ]
    },
    {
      "nav": "How software is installed",
      "kicker": "The process",
      "title": "How software is installed: the process",
      "blocks": [
        {
          "t": "cards",
          "cols": 4,
          "items": [
            {
              "icon": "1",
              "title": "Check requirements",
              "html": "The system requirements <b>are checked</b>: OS, RAM, free space."
            },
            {
              "icon": "2",
              "title": "Download",
              "html": "The installer <b>is downloaded</b> from the developer's website or an app store."
            },
            {
              "icon": "3",
              "title": "Run the installer",
              "html": "The installer <b>is opened</b>, and the user <b>is asked</b> for permission to make changes."
            },
            {
              "icon": "4",
              "title": "Accept the licence",
              "html": "The licence agreement <b>is displayed</b> and <b>must be accepted</b>."
            },
            {
              "icon": "5",
              "title": "Choose options",
              "html": "The install location and options, such as a desktop shortcut, <b>are selected</b>."
            },
            {
              "icon": "6",
              "title": "Copy files",
              "html": "The program files <b>are copied</b> to the drive, and shortcuts <b>are created</b>."
            },
            {
              "icon": "7",
              "title": "Restart or launch",
              "html": "The computer <b>is restarted</b> if necessary, and the app <b>is launched</b>."
            },
            {
              "icon": "8",
              "title": "Activate and update",
              "html": "The licence <b>is activated</b>, and the latest updates <b>are installed</b>."
            }
          ]
        },
        {
          "t": "sub",
          "html": "Watch it happen"
        },
        {
          "t": "installer",
          "app": "CodeCanvas",
          "steps": [
            {
              "ui": "check",
              "title": "Check requirements",
              "checks": [
                "Windows 10 (64-bit)",
                "4 GB of RAM",
                "2 GB of free storage"
              ],
              "say": "The system requirements <b>are checked</b>: OS, RAM, free space."
            },
            {
              "ui": "download",
              "title": "Download",
              "file": "CodeCanvas-Setup.exe",
              "say": "The installer <b>is downloaded</b> from the developer's website or an app store."
            },
            {
              "ui": "run",
              "title": "Run the installer",
              "say": "The installer <b>is opened</b>, and the user <b>is asked</b> for permission to make changes."
            },
            {
              "ui": "licence",
              "title": "Accept the licence",
              "say": "The licence agreement <b>is displayed</b> and <b>must be accepted</b>."
            },
            {
              "ui": "options",
              "title": "Choose options",
              "say": "The install location and options, such as a desktop shortcut, <b>are selected</b>."
            },
            {
              "ui": "copy",
              "title": "Copy files",
              "say": "The program files <b>are copied</b> to the drive, and shortcuts <b>are created</b>."
            },
            {
              "ui": "launch",
              "title": "Restart or launch",
              "say": "The computer <b>is restarted</b> if necessary, and the app <b>is launched</b>."
            },
            {
              "ui": "activate",
              "title": "Activate and update",
              "say": "The licence <b>is activated</b>, and the latest updates <b>are installed</b>."
            }
          ]
        },
        {
          "t": "sub",
          "html": "Sequence words"
        },
        {
          "t": "chips",
          "items": [
            "First, …",
            "Next, …",
            "Then, …",
            "After that, …",
            "Once the files are copied, …",
            "Finally, …"
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "From the lecturer's notes",
          "list": [
            "This is a typical <b>desktop</b> installation; mobile apps from an app store combine steps 2–6 automatically.",
            "Who downloads the installer? The user. Who copies the files? The installer. Why does the description not say who? Because the <b>process</b> is what matters — so we use the passive.",
            "<b>installer</b> = the program that installs another program; <b>install location</b> = the folder where the files are saved; <b>activate</b> = make a licence work (often with a key or by signing in).",
            "Pronunciation: in<b>STALL</b>er · insta<b>LLA</b>tion · <b>LAUNCHED</b> /lɔːntʃt/ · <b>AC</b>tivated."
          ]
        }
      ]
    },
    {
      "nav": "The passive",
      "kicker": "Grammar",
      "title": "The passive for describing processes",
      "blocks": [
        {
          "t": "table",
          "plain": true,
          "head": [
            "Active",
            "→ Passive"
          ],
          "rows": [
            [
              "The installer copies the files.",
              "The files <b>are copied</b> (by the installer)."
            ],
            [
              "The user accepts the licence.",
              "The licence <b>is accepted</b>."
            ],
            [
              "The system creates a shortcut.",
              "A shortcut <b>is created</b>."
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "info",
          "icon": "🧪",
          "title": "Form",
          "html": "<b>is / are + past participle</b> (<i>copied, created, displayed, installed</i>)"
        },
        {
          "t": "comparelab",
          "mode": "transform",
          "kicker": "Interactive syntax animator · Technical writing",
          "title": "Watch Subject, Verb, and Object swap cleanly from Active to Passive voice",
          "toggleLabel": "Convert to Passive voice ⇄",
          "cases": [
            {
              "label": "Installer copies files (Present)",
              "goLabel": "Convert to Passive ⇄",
              "backLabel": "← Back to Active",
              "before": {
                "tag": "Active voice (focuses on who does it)",
                "tokens": [
                  {
                    "text": "The installer",
                    "role": "subj",
                    "note": "agent (subject)"
                  },
                  {
                    "text": "copies",
                    "role": "verb",
                    "note": "present active verb"
                  },
                  {
                    "text": "the program files",
                    "role": "obj",
                    "note": "object (receiver)"
                  },
                  {
                    "text": "to the drive.",
                    "role": "plain",
                    "note": "destination"
                  }
                ],
                "why": "Active voice puts the actor (<i>the installer</i>) first."
              },
              "after": {
                "tag": "Passive voice (focuses on the process & files!)",
                "tokens": [
                  {
                    "text": "The program files",
                    "role": "obj",
                    "note": "moves to front!"
                  },
                  {
                    "text": "are",
                    "role": "aux",
                    "note": "plural 'be' (MUST keep!)"
                  },
                  {
                    "text": "copied",
                    "role": "verb",
                    "note": "past participle"
                  },
                  {
                    "text": "to the drive.",
                    "role": "plain",
                    "note": "agent optional"
                  }
                ],
                "why": "<b>Golden rule:</b> Technical docs prefer passive when the <b>process matters more than the doer</b>. Never drop <i>are/is</i> (<s>The files copied to the drive</s> is wrong!)."
              }
            },
            {
              "label": "System checks requirements (Modal passive)",
              "goLabel": "Convert to Modal Passive ⇄",
              "backLabel": "← Back to Active",
              "before": {
                "tag": "Active with modal 'must'",
                "tokens": [
                  {
                    "text": "You",
                    "role": "subj",
                    "note": "user"
                  },
                  {
                    "text": "must restart",
                    "role": "verb",
                    "note": "modal + base verb"
                  },
                  {
                    "text": "the computer",
                    "role": "obj",
                    "note": "object"
                  },
                  {
                    "text": "after the update.",
                    "role": "plain",
                    "note": "time"
                  }
                ],
                "why": "Uses <i>must + base verb</i> in active voice."
              },
              "after": {
                "tag": "Modal passive (must + be + past participle)",
                "tokens": [
                  {
                    "text": "The computer",
                    "role": "obj",
                    "note": "new subject"
                  },
                  {
                    "text": "must be",
                    "role": "aux",
                    "note": "modal + be"
                  },
                  {
                    "text": "restarted",
                    "role": "verb",
                    "note": "past participle"
                  },
                  {
                    "text": "after the update.",
                    "role": "plain",
                    "note": "formal manual style"
                  }
                ],
                "why": "<b>Modal passive formula:</b> <code>must / should / can + be + past participle</code> — standard in release notes and setup guides."
              }
            }
          ]
        },
        {
          "t": "sub",
          "html": "When do we use it?"
        },
        {
          "t": "list",
          "items": [
            "The process is more important than the person.",
            "The person is unknown or obvious (the user, the system).",
            "In technical descriptions: <i>Updates are installed automatically.</i>",
            "With modals: <i>The licence must be accepted. The app can be installed on 3 devices.</i>"
          ]
        },
        {
          "t": "callout",
          "tone": "warn",
          "html": "Describing a process ≠ giving instructions. Instructions use the imperative (<i>Run the installer.</i>); you will write them in Week 10."
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "From the lecturer's notes",
          "list": [
            "Missing <i>be</i>: <span class='bad'>The files copied to the drive</span> means the files did the copying.",
            "Wrong participle: <span class='bad'>is download</span> → <span class='good'>is downloaded</span>; <span class='bad'>are wrote</span> → <span class='good'>are written</span>.",
            "Irregular participles you need: <i>written, run (is run), sent, shown, built, chosen</i>.",
            "Agreement: singular subject → <i>is</i>; plural → <i>are</i> (<i>The program files are copied</i>)."
          ]
        },
        {
          "t": "morph",
          "plus": true,
          "labels": [
            "Active",
            "Passive"
          ],
          "pairs": [
            {
              "texts": [
                "The installer copies the files.",
                "The files are copied by the installer."
              ],
              "notes": [
                "The installer does the action.",
                "be + past participle: the files are the subject now."
              ]
            },
            {
              "texts": [
                "The user accepts the licence.",
                "The licence is accepted."
              ],
              "notes": [
                "The user does the action.",
                "The doer (the user) is obvious, so it is left out."
              ]
            },
            {
              "texts": [
                "The system creates a shortcut.",
                "A shortcut is created."
              ],
              "notes": [
                "The system does the action.",
                "Singular subject → is."
              ]
            },
            {
              "texts": [
                "The developer writes the code.",
                "The code is written."
              ],
              "notes": [
                "The developer does the action.",
                "Irregular past participle: written."
              ]
            }
          ]
        },
        {
          "t": "sub",
          "html": "Try it: make it passive"
        },
        {
          "t": "type",
          "placeholder": "is / are + past participle",
          "items": [
            {
              "q": "The system displays a message. → A message ________ .",
              "answers": [
                "is displayed"
              ],
              "why": "<b>is displayed</b>: singular subject."
            },
            {
              "q": "The installer creates shortcuts. → Shortcuts ________ .",
              "answers": [
                "are created"
              ],
              "why": "<b>are created</b>: plural subject."
            },
            {
              "q": "The developer writes the code. → The code ________ .",
              "answers": [
                "is written"
              ],
              "why": "<b>is written</b>: irregular participle."
            }
          ]
        },
        {
          "t": "sub",
          "html": "Find the mistake"
        },
        {
          "t": "surgery",
          "items": [
            {
              "text": "The new version is install automatically.",
              "wrong": "is install",
              "fix": "is installed",
              "why": "Passive: <i>is</i> + past participle (<i>installed</i>)."
            },
            {
              "text": "A desktop shortcut created during the installation.",
              "wrong": "created",
              "fix": "is created",
              "why": "Without <i>be</i>, the shortcut does the creating. Passive: <i>is created</i>."
            },
            {
              "text": "The updates is installed automatically.",
              "wrong": "is",
              "fix": "are",
              "why": "Agreement: plural subject (<i>updates</i>) → <i>are</i>."
            },
            {
              "text": "The licence must accepted before the files are copied.",
              "wrong": "must accepted",
              "fix": "must be accepted",
              "why": "Modal passive: <i>must be</i> + past participle."
            },
            {
              "text": "The program files are wrote to the drive.",
              "wrong": "are wrote",
              "fix": "are written",
              "why": "Irregular participle: <i>write → wrote → written</i>."
            }
          ]
        }
      ]
    },
    {
      "nav": "An automatic update",
      "kicker": "Guided practice",
      "title": "Practice: an automatic update",
      "blocks": [
        {
          "t": "p",
          "html": "Complete each sentence with the passive form of the verb. Then decide the correct order."
        },
        {
          "t": "type",
          "placeholder": "Passive form",
          "items": [
            {
              "q": "a) The computer ________ , and the new version starts. <i>(restart)</i>",
              "answers": [
                "is restarted"
              ],
              "why": "<b>is restarted</b>"
            },
            {
              "q": "b) A notification ________ to tell the user that an update is available. <i>(display)</i>",
              "answers": [
                "is displayed"
              ],
              "why": "<b>is displayed</b>"
            },
            {
              "q": "c) The update ________ in the background. <i>(download)</i>",
              "answers": [
                "is downloaded"
              ],
              "why": "<b>is downloaded</b>: <i>update</i> is singular → <i>is</i>."
            },
            {
              "q": "d) The old files ________ with new ones. <i>(replace)</i>",
              "answers": [
                "are replaced"
              ],
              "why": "<b>are replaced</b>: plural subject."
            },
            {
              "q": "e) The update file ________ for errors. <i>(check)</i>",
              "answers": [
                "is checked"
              ],
              "why": "<b>is checked</b>"
            },
            {
              "q": "f) The user ________ to restart the computer. <i>(ask)</i>",
              "answers": [
                "is asked"
              ],
              "why": "<b>is asked</b>"
            }
          ]
        },
        {
          "t": "reveal",
          "cta": "Show the order",
          "items": [
            {
              "n": "↕",
              "q": "What is the correct order of sentences a–f?",
              "a": "<b>b → c → e → d → f → a</b><br><i>First, a notification is displayed. Then the update is downloaded and checked. After that, the old files are replaced. Finally, the user is asked to restart the computer.</i>"
            }
          ]
        },
        {
          "t": "steps",
          "plus": true,
          "title": "The automatic update, in order",
          "steps": [
            {
              "icon": "🔔",
              "title": "A notification",
              "html": "A notification <b>is displayed</b> to tell the user that an update is available."
            },
            {
              "icon": "⬇️",
              "title": "The download",
              "html": "The update <b>is downloaded</b> in the background."
            },
            {
              "icon": "🔍",
              "title": "The check",
              "html": "The update file <b>is checked</b> for errors."
            },
            {
              "icon": "🔁",
              "title": "The new files",
              "html": "The old files <b>are replaced</b> with new ones."
            },
            {
              "icon": "💬",
              "title": "The question",
              "html": "The user <b>is asked</b> to restart the computer."
            },
            {
              "icon": "🔄",
              "title": "The restart",
              "html": "The computer <b>is restarted</b>, and the new version starts."
            }
          ]
        }
      ]
    },
    {
      "nav": "Model description",
      "kicker": "Reading · Individual",
      "title": "Reading: a model software description",
      "blocks": [
        {
          "t": "reading",
          "label": "Product description of PageNest, a fictional app (original) · about 190 words",
          "paras": [
            "<b>PageNest 4: notes that follow you</b>",
            "<span class='pn'>1</span>PageNest is a note-taking application for students and small teams. It lets users write notes, record audio and add photos and PDF files to the same page. All notes are synchronised automatically, so a note that is created on a laptop appears on a phone a few seconds later.",
            "<span class='pn'>2</span>Key features include handwriting recognition, which converts handwritten notes into searchable text, and an offline mode: notes can be edited without an internet connection and are synchronised later. With shared notebooks, up to 20 users can edit the same notebook at the same time.",
            "<span class='pn'>3</span>PageNest runs on Windows, macOS, Android and iOS. The basic version is free. PageNest Pro costs JD 3 per month and adds 100 GB of cloud storage.",
            "<span class='pn'>4</span>The app is installed in a few minutes. First, the installer is downloaded from the PageNest website or an app store. When it is run, the licence agreement is displayed and must be accepted. The program files are then copied to the device, and a shortcut is created. Finally, the user signs in, and existing notes are downloaded from the cloud."
          ]
        },
        {
          "t": "sub",
          "html": "A. Which paragraph describes…"
        },
        {
          "t": "pick",
          "items": [
            {
              "q": "platforms and price?",
              "options": [
                "[1]",
                "[2]",
                "[3]",
                "[4]"
              ],
              "answer": 2,
              "why": "Paragraph 3: <i>runs on Windows, macOS, Android and iOS … free … JD 3 per month</i>."
            },
            {
              "q": "the installation process?",
              "options": [
                "[1]",
                "[2]",
                "[3]",
                "[4]"
              ],
              "answer": 3,
              "why": "Paragraph 4: <i>The app is installed in a few minutes. First, …</i>"
            },
            {
              "q": "what the app does?",
              "options": [
                "[1]",
                "[2]",
                "[3]",
                "[4]"
              ],
              "answer": 0,
              "why": "Paragraph 1: the definition and main function."
            },
            {
              "q": "special features?",
              "options": [
                "[1]",
                "[2]",
                "[3]",
                "[4]"
              ],
              "answer": 1,
              "why": "Paragraph 2: <i>Key features include…</i>"
            }
          ]
        },
        {
          "t": "sub",
          "html": "B. Language and content"
        },
        {
          "t": "reveal",
          "items": [
            {
              "q": "Find four passive verbs in paragraph 4.",
              "a": "Any four of: <i>is installed, is downloaded, is run, is displayed, must be accepted, are copied, is created, are downloaded</i>."
            },
            {
              "q": "What licence model is PageNest? (see Lecture 3.1)",
              "a": "<b>Freemium:</b> the basic version is free; Pro costs money (a subscription for the extra features)."
            },
            {
              "q": "What happens to notes that are edited offline?",
              "a": "They are synchronised later (when the device is online)."
            }
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "From the lecturer's notes",
          "html": "Notice the structure you will copy: <b>definition and main function → key features → platforms and licence → installation</b>. Spelling: <i>synchronised</i> (BrE) / <i>synchronized</i> (AmE); both are correct if used consistently."
        }
      ]
    },
    {
      "nav": "Writing task",
      "kicker": "Writing task · Individual",
      "title": "Writing task: describe a piece of software",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Choose software you know: a code editor, a messaging app, a web browser, Moodle, a game or your own choice.",
            "Write 100–130 words in four parts (see the plan).",
            "Use two of the patterns for describing what software does, and two passive sentences."
          ],
          "foot": "<b>Expected output:</b> a 100–130-word description."
        },
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "icon": "1",
              "title": "Definition and main function",
              "tone": "blue",
              "html": "<i>X is a … application that …</i>"
            },
            {
              "icon": "2",
              "title": "Key features (2–3)",
              "tone": "mint",
              "html": "<i>Key features include … / It comes with …</i>"
            },
            {
              "icon": "3",
              "title": "Platforms and licence",
              "tone": "sun",
              "html": "<i>It runs on … · It is free / open source / costs …</i>"
            },
            {
              "icon": "4",
              "title": "Installation or updates",
              "tone": "rose",
              "html": "<i>It is downloaded from … · Updates are installed …</i>"
            }
          ]
        },
        {
          "t": "chips",
          "items": [
            "so",
            "which",
            "such as",
            "First, …",
            "Finally, …"
          ]
        },
        {
          "t": "sub",
          "html": "Model answers from the lecturer's notes",
          "hint": "Write your own first, then compare."
        },
        {
          "t": "reveal",
          "cta": "Show model",
          "items": [
            {
              "n": "A",
              "q": "Visual Studio Code (about 110 words)",
              "a": "Visual Studio Code (VS Code) is a free source-code editor that is developed by Microsoft. It lets programmers write, edit and debug code in many languages, such as Python, JavaScript and C++. Key features include syntax highlighting, code completion and an integrated terminal, so users can run commands without leaving the editor. Thousands of extensions can be added to support new languages and tools. VS Code runs on Windows, macOS and Linux. It is installed in a few minutes: the installer is downloaded from the official website, the licence agreement is accepted, and the files are copied to the computer. New versions are released regularly and can be installed automatically."
            },
            {
              "n": "B",
              "q": "A web browser (about 105 words)",
              "a": "A web browser is an application that lets users find, open and display web pages. It reads HTML, CSS and JavaScript and turns them into the pages that we see on the screen. Most browsers include tabs, bookmarks, a private mode and a password manager, and many of them support extensions. Popular browsers, such as Chrome, Firefox and Edge, are available for Windows, macOS, Android and iOS, and they are free to download. A browser is usually installed from the developer's website or an app store; on many devices, one is pre-installed. Updates are installed automatically, so security problems are fixed quickly."
            }
          ]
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
            "Describe software: <i>is a … application that · lets users + verb · allows users to + verb · supports + noun</i>.",
            "Separate <b>function · feature · platform · requirement · licence</b>.",
            "Requirements: <b>minimum</b> (lowest to run) vs <b>recommended</b> (good performance).",
            "Processes: passive (<i>is/are</i> + past participle) + sequence words.",
            "A description: definition → features → platforms and licence → installation."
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
              "html": "Write two sentences about an app you use:<br>1. a function (<i>It lets / allows …</i>)<br>2. a passive sentence about how it is installed or updated."
            },
            {
              "icon": "🏠",
              "title": "After class",
              "tone": "sun",
              "list": [
                "Finish or revise your description.",
                "Next: Week 4, number systems terminology."
              ]
            }
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "A good exit answer (lecturer's notes)",
          "html": "<i>“Moodle lets students submit assignments and take quizzes online. It is installed on the university's servers, and updates are installed by the IT team.”</i>"
        }
      ]
    }
  ],
  "summaryPage": "summary/",
  "summaryDeck": [
    {
      "t": "pairs",
      "kicker": "Describing software",
      "title": "Four <em>patterns</em>",
      "items": [
        [
          "is a … application that",
          "PageNest is a note-taking application that stores notes in the cloud."
        ],
        [
          "lets users + verb",
          "It lets users record audio."
        ],
        [
          "allows users to + verb",
          "It allows teams to edit the same notebook."
        ],
        [
          "supports + noun",
          "It supports PDF files."
        ]
      ]
    },
    {
      "t": "flip",
      "kicker": "Function, feature, requirement?",
      "title": "Lumen Photo: label <em>each fact</em>",
      "items": [
        [
          "It removes red-eye from photos automatically.",
          "a function",
          "what the software does (an action)"
        ],
        [
          "It comes with more than 40 filters.",
          "a feature",
          "a part, tool or property of the software"
        ],
        [
          "It runs on Windows and macOS.",
          "a platform",
          "the OS it runs on"
        ],
        [
          "It requires 8 GB of RAM.",
          "a requirement",
          "the hardware or software it needs"
        ]
      ]
    },
    {
      "t": "steps",
      "kicker": "Installation",
      "title": "How it is <em>installed</em>",
      "items": [
        "The system requirements <b>are checked</b>.",
        "The installer <b>is downloaded</b>.",
        "The installer <b>is opened</b>.",
        "The licence agreement <b>is accepted</b>.",
        "The install location and options <b>are selected</b>.",
        "The program files <b>are copied</b>.",
        "The app <b>is launched</b>.",
        "The licence <b>is activated</b>, and the latest updates <b>are installed</b>."
      ],
      "note": "A process in the passive: <b>is/are + past participle</b>, with sequence words: First, Next, Then, After that…"
    },
    {
      "t": "exit",
      "kicker": "Exit question",
      "title": "Minimum <em>or</em> recommended?",
      "q": "A laptop meets the <b>minimum</b> requirements but not the recommended ones. What should the user expect?",
      "options": [
        {
          "text": "It can run, but it may be slower with large projects.",
          "right": true,
          "why": "Minimum = the lowest specification on which it can run; recommended = the specification for good performance."
        },
        {
          "text": "It cannot be installed on that laptop at all.",
          "why": "Meeting the minimum means it can run."
        },
        {
          "text": "It runs faster than at the recommended level.",
          "why": "Below the recommended level it is slower, not faster."
        },
        {
          "text": "It works, but only when the laptop is offline.",
          "why": "A requirement is the hardware or software it needs."
        }
      ],
      "answer": "<b>Minimum</b> = the lowest specification on which the software can run; <b>recommended</b> = the specification for good performance."
    }
  ],
  "quizSize": 10,
  "quiz": [
    {
      "q": "Which sentence is correct?",
      "options": [
        "Git enables to track changes.",
        "Git enables teams to track changes.",
        "Git enables teams tracking changes.",
        "Git enables teams track changes."
      ],
      "answer": 1,
      "why": "enables / allows + object + to + verb. Only lets takes the verb without to.",
      "topic": "describing software"
    },
    {
      "q": "“It ___ 25 languages and ___ with 40 templates.”",
      "options": [
        "is support · comes",
        "supports · comes",
        "supports to · comes",
        "support · come"
      ],
      "answer": 1,
      "why": "supports + noun (no to); comes with + noun; singular subject → -s.",
      "topic": "describing software"
    },
    {
      "q": "Which sentence uses the definition pattern <i>X is a/an [type] application that …</i>?",
      "options": [
        "CodeCanvas costs much less than most of the professional code editors.",
        "CodeCanvas is very popular with students and with teams.",
        "CodeCanvas is a code editor that highlights errors as you type.",
        "CodeCanvas is available for Windows, macOS and Ubuntu."
      ],
      "answer": 2,
      "why": "Definition = what kind of software it is + its main function. The others are opinion, platforms and price.",
      "topic": "describing software"
    },
    {
      "q": "“It can convert handwriting into text.” Which label?",
      "options": [
        "a platform",
        "a feature",
        "a function",
        "a requirement"
      ],
      "answer": 2,
      "why": "function = what the software does (an action). A feature is a part, tool or property.",
      "topic": "function or feature"
    },
    {
      "q": "“It needs Windows 10 (64-bit) or later.” Which label?",
      "options": [
        "a feature",
        "a requirement",
        "a function",
        "a platform"
      ],
      "answer": 1,
      "why": "needs = what it requires. A platform is the OS it runs on, stated as availability, e.g. It runs on Windows.",
      "topic": "function or feature"
    },
    {
      "q": "A laptop meets the minimum requirements but not the recommended ones. What should the user expect?",
      "options": [
        "It cannot be installed on that laptop at all.",
        "It runs faster than at the recommended level.",
        "It runs, but it may be slow with big projects.",
        "It works, but only when the laptop is offline."
      ],
      "answer": 2,
      "why": "Minimum = the lowest specification on which it can run; recommended = for good performance.",
      "topic": "requirements"
    },
    {
      "q": "CodeCanvas needs 2 GB free (minimum) and recommends 10 GB on an SSD. Nour has 30 GB free on an HDD. Which is accurate?",
      "options": [
        "She is below the minimum storage requirement.",
        "She must delete files before she can install it.",
        "She meets every one of the recommended storage requirements.",
        "She has enough space, but not the recommended SSD."
      ],
      "answer": 3,
      "why": "30 GB is more than enough space, but the recommendation is about the type too: an SSD. She meets the minimum, not the recommendation.",
      "topic": "requirements"
    },
    {
      "q": "Display: minimum 1280 × 720, recommended 1920 × 1080. A laptop has 1366 × 768. Which is true?",
      "options": [
        "It is above the recommended level for the display.",
        "It meets the minimum but is below the recommended level.",
        "It is exactly the recommended display resolution.",
        "It is below the minimum level, so the program cannot run at all."
      ],
      "answer": 1,
      "why": "1366 × 768 is more than 1280 × 720 but less than 1920 × 1080.",
      "topic": "requirements"
    },
    {
      "q": "In a typical desktop installation, which step comes right before the program files are copied?",
      "options": [
        "The licence is activated and updates are installed.",
        "The installer is downloaded from the website.",
        "The computer is restarted and the app is launched.",
        "The install location and options are selected."
      ],
      "answer": 3,
      "why": "… licence accepted → location and options selected → files copied → restart or launch → activate and update.",
      "topic": "installation"
    },
    {
      "q": "Why does installing from an app store feel shorter than a desktop installation?",
      "options": [
        "The store does steps 2–6 automatically.",
        "Store apps have no licence agreement.",
        "Store apps never need any updates.",
        "Phones skip the requirements check."
      ],
      "answer": 0,
      "why": "Mobile apps from an app store combine steps 2–6 automatically; the steps still happen.",
      "topic": "installation"
    },
    {
      "q": "The user downloads the installer and the installer copies the files. Why does the description use the passive?",
      "options": [
        "The user is not allowed to do anything.",
        "The passive makes the text sound friendlier.",
        "Active sentences are wrong in descriptions.",
        "The process matters, and the doer is obvious."
      ],
      "answer": 3,
      "why": "Use the passive when the process is more important than the person, or the person is unknown or obvious.",
      "topic": "installation"
    },
    {
      "q": "Make it passive: “You must restart the computer.”",
      "options": [
        "The computer must be restart.",
        "The computer must restarted.",
        "The computer must is restarted.",
        "The computer must be restarted."
      ],
      "answer": 3,
      "why": "Modal passive: must be + past participle.",
      "topic": "passive"
    },
    {
      "q": "“The first version ___ by a small team in 2025.”",
      "options": [
        "was builded",
        "was build",
        "was builted",
        "was built"
      ],
      "answer": 3,
      "why": "build is irregular: built. Others to know: written, run, sent, shown, chosen.",
      "topic": "passive"
    },
    {
      "q": "“The files copied to the drive.” What does this sentence wrongly say?",
      "options": [
        "that the files were copied a long time ago",
        "that a user copied the files by hand",
        "that the files did the copying themselves",
        "that the copy failed during the installation"
      ],
      "answer": 2,
      "why": "Without be, the files are the doers. The passive needs be: The files are copied to the drive.",
      "topic": "passive"
    },
    {
      "q": "In the PageNest text: a student writes a note on her laptop with no Wi-Fi, then opens her phone, also offline. Is the note on her phone?",
      "options": [
        "Yes, but only as a PDF attachment.",
        "Not yet: offline edits are synchronised later.",
        "Yes: notes always appear on the phone a few seconds later.",
        "No: offline notes are deleted at once."
      ],
      "answer": 1,
      "why": "Notes can be edited offline and are synchronised later, when a device is online. A few seconds later applies when both are connected.",
      "topic": "reading"
    },
    {
      "q": "A student's description starts with the installation steps and ends with the definition. What should change?",
      "options": [
        "Remove the installation part completely.",
        "Start with the definition and the main function.",
        "Put the price in the very first sentence.",
        "Write all of the installation steps as imperatives."
      ],
      "answer": 1,
      "why": "The model order: definition and main function → key features → platforms and licence → installation. Imperatives are for instructions, not descriptions.",
      "topic": "writing"
    }
  ],
  "mock": [
    {
      "kind": "scenario",
      "topic": "requirements",
      "stem": "A video editor lists: <i>Minimum: 8 GB RAM, 4 GB free storage, Windows 10. Recommended: 16 GB RAM, SSD, 10 GB free storage.</i> Omar's laptop has Windows 11, 8 GB RAM, and 2.5 GB free storage.",
      "q": "Does Omar's laptop meet the minimum system requirements, and why?",
      "options": [
        "Yes, because Windows 11 is newer than Windows 10 and compensates for storage.",
        "No, because 2.5 GB free storage is below the 4 GB minimum requirement.",
        "Yes, because 8 GB RAM equals the recommended specification.",
        "No, because Windows 11 cannot run any software built for Windows 10."
      ],
      "answer": 1,
      "why": "Every single minimum criterion must be met. Omar meets OS and RAM, but 2.5 GB free storage falls short of the 4 GB minimum."
    },
    {
      "kind": "scenario",
      "topic": "function-feature-req",
      "stem": "A software sheet lists three items for a note-taking app: (1) <i>Lets users organize lecture notes</i>; (2) <i>Built-in dark mode & PDF export</i>; (3) <i>Requires Android 12 or later</i>.",
      "q": "Which sequence correctly labels (1), (2), and (3)?",
      "options": [
        "Feature · Requirement · Function",
        "Function · Feature · System requirement",
        "System requirement · Function · Feature",
        "Licence · Function · Feature"
      ],
      "answer": 1,
      "why": "Function = main action/purpose (“lets users organize notes”); Feature = specific tool/capability (“dark mode, PDF export”); Requirement = minimum environment needed (“Android 12+”)."
    },
    {
      "kind": "compare",
      "topic": "passive-voice",
      "q": "Compare these two installation descriptions. Which one uses the technical passive accurately?",
      "options": [
        "First, the package downloads, and then the files copied into the Applications folder.",
        "First, the package is downloaded, and then the files are copied into the Applications folder.",
        "First, the package is download, and then the files are copying into the Applications folder.",
        "First, the package be downloaded, and then the files been copied into the Applications folder."
      ],
      "answer": 1,
      "why": "Present simple passive requires <i>is / are + past participle</i> (“is downloaded”, “are copied”). Option A drops <i>are</i>; C & D corrupt the verb forms."
    },
    {
      "kind": "compare",
      "topic": "grammar-verbs",
      "q": "Compare the grammar of <b>allows</b> and <b>lets</b> in software descriptions. Which pair is 100% accurate?",
      "options": [
        "It allows users to export PDFs. / It lets users export PDFs.",
        "It allows users export PDFs. / It lets users to export PDFs.",
        "It allows to export PDFs. / It lets exporting PDFs.",
        "It allows users exporting PDFs. / It lets users for exporting PDFs."
      ],
      "answer": 0,
      "why": "<i>allow / enable + object + <b>to</b> + base verb</i>, whereas <i>let + object + base verb (NO ‘to’)</i>."
    },
    {
      "kind": "analysis",
      "topic": "passive-error",
      "stem": "Spot the subtle meaning error in: <i>“After restarting, the security patches installed automatically.”</i>",
      "q": "Why does a strict technical editor change <i>“installed”</i> to <i>“are installed”</i> (or <i>“were installed”</i>)?",
      "options": [
        "Because ‘patches’ is uncountable and cannot take a verb.",
        "Because missing the auxiliary ‘be’ makes it sound grammatically as if the patches themselves acted on something else instead of receiving the installation.",
        "Because passive voice is forbidden after the word ‘automatically’.",
        "Because ‘install’ has no past participle in English."
      ],
      "answer": 1,
      "why": "Without <i>be</i>, “the patches installed” reads like an active verb missing its object; passive “are/were installed” clearly shows the OS installs the patches."
    },
    {
      "kind": "analysis",
      "topic": "install-flow",
      "q": "Why do mobile app stores feel like a single tap compared to traditional desktop installers?",
      "options": [
        "Mobile apps do not need executable files or permissions.",
        "The app store automates downloading, signature verification, extracting files, and placing the launcher icon in one unified flow.",
        "Desktop computers lack operating systems to manage files.",
        "Mobile apps run only inside printed PDF manuals."
      ],
      "answer": 1,
      "why": "Desktop installers expose discrete wizard steps (download → verify → accept licence → choose path → copy files → finish), while mobile stores bundle and automate those steps."
    }
  ]
};
