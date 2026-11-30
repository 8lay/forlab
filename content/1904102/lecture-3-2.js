window.LECTURE = {
  "code": "3.2",
  "week": 3,
  "short": "Operating systems, applications and UI language",
  "title": "Operating systems, applications, and user-interface language",
  "intro": "Last lecture we classified software. Now look closely at the most important system software, the operating system, and at the language you read on screen: menus, buttons, messages and help pages.",
  "words": [
    "Select Save",
    "dialog box",
    "Android",
    "Go to Settings > Privacy",
    "checkbox",
    "runs on",
    "Turn on Dark mode",
    "GUI"
  ],
  "outcomes": [
    "<b>Explain</b> the main functions of an operating system.",
    "<b>Distinguish</b> desktop, mobile, web and cross-platform applications.",
    "<b>Name</b> the elements of a graphical user interface (GUI).",
    "<b>Understand</b> UI instructions and system messages: <i>select, clear, enter, go to…</i>",
    "<b>Read</b> a help page and follow its instructions accurately."
  ],
  "prev": {
    "href": "../lecture-3-1/",
    "label": "Lecture 3.1"
  },
  "next": {
    "href": "../lecture-3-3/",
    "label": "Lecture 3.3"
  },
  "scenes": [
    {
      "extra": true,
      "nav": "Warm-up",
      "kicker": "Warm-up",
      "title": "Your operating systems",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Note which operating systems you use (phone, laptop, lab PCs).",
            "Say one thing you like and one thing you dislike about one of them.",
            "Guess: which OS is used most in the world?"
          ],
          "foot": "<b>Expected output:</b> two opinions and one guess for the class."
        },
        {
          "t": "sub",
          "html": "Useful language"
        },
        {
          "t": "list",
          "items": [
            "My phone runs (on) Android / iOS.",
            "My laptop has Windows 11 / macOS / Linux.",
            "I like it because it's fast / easy to use / customizable.",
            "It's annoying when it updates / restarts / …"
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "From the lecturer's notes",
          "html": "<i>runs on</i>: the OS runs on a device / the device runs Android. Spelling: <i>customizable</i> (AmE) / <i>customisable</i> (BrE). Most students guess Windows — check your guess in the next scene."
        }
      ]
    },
    {
      "nav": "Which OS do people use?",
      "kicker": "Real data",
      "title": "Which operating systems do people use?",
      "blocks": [
        {
          "t": "stats",
          "cols": 4,
          "items": [
            {
              "big": "42.5%",
              "count": {
                "to": 42.5,
                "dec": 1,
                "suffix": "%"
              },
              "html": "<b>Android:</b> mobile OS by Google",
              "src": "StatCounter, Sept 2026"
            },
            {
              "big": "29.0%",
              "count": {
                "to": 29,
                "dec": 1,
                "suffix": "%"
              },
              "html": "<b>Windows:</b> desktop OS by Microsoft",
              "src": "StatCounter, Sept 2026"
            },
            {
              "big": "19.5%",
              "count": {
                "to": 19.5,
                "dec": 1,
                "suffix": "%"
              },
              "html": "<b>iOS:</b> Apple's OS for the iPhone",
              "src": "StatCounter, Sept 2026"
            },
            {
              "big": "6.4%",
              "count": {
                "to": 6.4,
                "dec": 1,
                "suffix": "%"
              },
              "html": "<b>macOS:</b> Apple's desktop OS",
              "src": "StatCounter, Sept 2026"
            }
          ]
        },
        {
          "t": "list",
          "items": [
            "Worldwide share of all platforms (phones, tablets, computers). Linux desktop: 1.7%.",
            "The figures measure page views on websites, not the number of devices sold.",
            "Most students use two operating systems every day: one mobile, one desktop."
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "From the lecturer's notes",
          "list": [
            "<b>share</b> is a percentage of use, not of sales.",
            "Why is Android first? Most smartphones run Android, and phones are used more than computers for web browsing.",
            "Language: <i>Android has a 42.5% share</i> · <i>Android accounts for 42.5% of …</i> · <i>Windows is in second place</i>.",
            "The figures were checked on 21 October 2026 and change every month. StatCounter lists “OS X” (4.05%) and “macOS” (2.32%) separately; together they make the 6.4% shown."
          ]
        }
      ]
    },
    {
      "nav": "What an OS does",
      "kicker": "Six functions",
      "title": "What does an operating system do?",
      "blocks": [
        {
          "t": "cards",
          "cols": 3,
          "items": [
            {
              "icon": "🧠",
              "title": "Manages the CPU and memory",
              "html": "It decides which program uses the processor and RAM, and when. This allows multitasking."
            },
            {
              "icon": "📁",
              "title": "Manages files and storage",
              "html": "It creates, saves, finds, copies and deletes files and folders."
            },
            {
              "icon": "🖨️",
              "title": "Controls devices",
              "html": "It uses drivers to communicate with printers, cameras, keyboards and screens."
            },
            {
              "icon": "🪟",
              "title": "Provides the user interface",
              "html": "A GUI (windows, icons, menus) or a command line where users type commands."
            },
            {
              "icon": "▶️",
              "title": "Runs applications",
              "html": "It loads programs into memory and starts them; apps request resources from the OS."
            },
            {
              "icon": "🛡️",
              "title": "Protects the system",
              "html": "User accounts, passwords, permissions and security updates."
            }
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "From the lecturer's notes",
          "list": [
            "<b>multitasking</b> = running several programs at the same time.",
            "<b>permission</b> = the right to do something (e.g. an app's permission to use the camera).",
            "<b>Command line:</b> Terminal (macOS, Linux) and PowerShell or Command Prompt (Windows) are command-line interfaces (CLI)."
          ]
        },
        {
          "t": "conceptsim",
          "kicker": "How the OS handles a request",
          "title": "See how an Operating System mediates apps, memory, permissions, and UI alerts",
          "nodes": [
            {
              "tag": "APP",
              "label": "Application",
              "sub": "Requests resource"
            },
            {
              "tag": "KERNEL",
              "label": "OS Manager",
              "sub": "Checks & schedules"
            },
            {
              "tag": "SYSTEM",
              "label": "CPU / RAM / Files",
              "sub": "Protected hardware"
            },
            {
              "tag": "GUI",
              "label": "UI Dialog",
              "sub": "Informs user"
            }
          ],
          "scenarios": [
            {
              "label": "App requests camera access",
              "steps": [
                {
                  "at": 0,
                  "from": 0,
                  "tone": "ok",
                  "badge": "API REQUEST",
                  "say": "A video-call app asks to open the webcam — apps are not allowed to grab hardware silently."
                },
                {
                  "at": 1,
                  "from": 0,
                  "tone": "ok",
                  "badge": "OS SECURITY CHECK",
                  "say": "The <b>Operating System</b> intercepts the request and checks whether the user has granted camera permission."
                },
                {
                  "at": 3,
                  "from": 1,
                  "tone": "ok",
                  "badge": "PERMISSION DIALOG",
                  "say": "The OS shows a <b>permission request dialog</b> (Allow / Deny) so the user stays in control of privacy."
                },
                {
                  "at": 2,
                  "from": 3,
                  "tone": "ok",
                  "badge": "ACCESS GRANTED",
                  "say": "Once the user clicks <i>Allow</i>, the OS safely streams camera frames to the app while isolating other processes."
                }
              ]
            },
            {
              "label": "Unsupported file format",
              "steps": [
                {
                  "at": 0,
                  "from": 0,
                  "tone": "ok",
                  "badge": "OPEN FILE",
                  "say": "The user tries to open an unrecognized <code>.xyz</code> file inside a photo editor."
                },
                {
                  "at": 1,
                  "from": 0,
                  "tone": "bad",
                  "badge": "ERROR DETECTED",
                  "say": "The file header does not match any supported image codec; the operation fails cleanly."
                },
                {
                  "at": 3,
                  "from": 1,
                  "tone": "bad",
                  "badge": "ERROR MESSAGE",
                  "say": "An <b>error message</b> explains why it failed (<i>“File format not supported”</i>) — distinct from a warning or confirmation."
                }
              ]
            }
          ]
        },
        {
          "t": "pick",
          "items": [
            {
              "n": "?",
              "q": "When you print a document from Word, which part of the system talks to the printer?",
              "options": [
                "Word, directly",
                "The OS, via the driver",
                "The printer's firmware",
                "The CPU, via the BIOS"
              ],
              "answer": 1,
              "why": "The OS controls devices: it uses the printer driver to communicate with the printer."
            }
          ]
        }
      ]
    },
    {
      "nav": "OS and applications",
      "kicker": "Platforms and app types",
      "title": "Operating systems and applications",
      "blocks": [
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "icon": "💻",
              "title": "Platforms",
              "tone": "blue",
              "list": [
                "<b>Desktop OS:</b> Windows · macOS · Linux (e.g. Ubuntu)",
                "<b>Mobile OS:</b> Android · iOS",
                "The app <b>runs on</b> Windows and macOS.",
                "It is <b>compatible with</b> iOS 17 or later.",
                "It is <b>installed on</b> the lab PCs.",
                "the latest version · a 64-bit version"
              ]
            },
            {
              "icon": "📱",
              "title": "Types of application",
              "tone": "mint",
              "list": [
                "<b>desktop app:</b> installed on a computer",
                "<b>mobile app:</b> downloaded from an app store",
                "<b>web app:</b> runs in a browser (e.g. Moodle)",
                "<b>native app:</b> built for one platform",
                "<b>cross-platform app:</b> works on several platforms"
              ]
            }
          ]
        },
        {
          "t": "callout",
          "tone": "info",
          "html": "<b>GUI</b> (graphical user interface): users select icons and menus · <b>CLI</b> (command-line interface): users type commands. <b>WIMP</b> = windows, icons, menus, pointer."
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "From the lecturer's notes",
          "list": [
            "Prepositions: runs <b>on</b> (a platform) · compatible <b>with</b> · installed <b>on</b> · available <b>for</b> (<i>available for Android and iOS</i>) · downloaded <b>from</b>.",
            "Pronunciation: GUI is often said /ˈɡuːi/ (“gooey”); CLI is spelled out: C-L-I."
          ]
        },
        {
          "t": "pick",
          "items": [
            {
              "q": "Microsoft Teams runs on Windows, macOS, Android, iOS and the web. It is…",
              "options": [
                "a native app for Windows",
                "a cross-platform app",
                "a web-only app",
                "a mobile-only app"
              ],
              "answer": 1,
              "why": "Yes: it works on Windows, macOS, Android, iOS and the web."
            },
            {
              "q": "Is Moodle a web app or a native app?",
              "options": [
                "A web app",
                "A native app"
              ],
              "answer": 0,
              "why": "A web app: it runs in a browser. (There is also a Moodle mobile app.)"
            }
          ]
        }
      ]
    },
    {
      "nav": "Parts of a GUI",
      "kicker": "Name what you see",
      "title": "Parts of a graphical user interface",
      "blocks": [
        {
          "t": "p",
          "html": "A simplified word processor with a Print dialog box. <b>Tap a name</b> (or a part of the window) to find it."
        },
        {
          "t": "gui",
          "items": [
            {
              "k": "title",
              "title": "1 · title bar",
              "html": "shows the file and app name; it has the minimize (–), maximize (□) and close (×) buttons"
            },
            {
              "k": "menu",
              "title": "2 · menu bar",
              "html": "the row of menus: File, Edit, View…"
            },
            {
              "k": "tool",
              "title": "3 · toolbar",
              "html": "a row of buttons for common commands"
            },
            {
              "k": "dialog",
              "title": "4 · dialog box",
              "html": "a small window that asks the user for information or a decision"
            },
            {
              "k": "drop",
              "title": "5 · drop-down list",
              "html": "shows one option; select the arrow to see the others"
            },
            {
              "k": "radio",
              "title": "6 · radio buttons",
              "html": "choose <b>one</b> option only"
            },
            {
              "k": "text",
              "title": "7 · text box",
              "html": "you enter text or a value (here, the pages to print)"
            },
            {
              "k": "check",
              "title": "8 · checkbox",
              "html": "turn an option on or off; you can select several"
            },
            {
              "k": "btn",
              "title": "9 · button",
              "html": "select it to carry out an action: Print, Cancel"
            },
            {
              "k": "scroll",
              "title": "10 · scroll bar",
              "html": "moves the document up and down"
            },
            {
              "k": "status",
              "title": "11 · status bar",
              "html": "information about the document (page, word count, language)"
            }
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "From the lecturer's notes",
          "html": "Spelling: Microsoft writes <i>checkbox</i> (one word) and <i>dialog box</i> (US spelling of <i>dialogue</i>). The definitions of the title bar, dialog box, drop-down list, radio buttons, checkbox, text box and status bar above come from the lecturer's notes."
        }
      ]
    },
    {
      "nav": "Verbs for instructions",
      "kicker": "Language focus",
      "title": "Verbs for instructions on screen",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Verb",
            "Use with",
            "Example"
          ],
          "rows": [
            [
              "select",
              "buttons, menu items, checkboxes, links",
              "Select <b>Save</b>."
            ],
            [
              "clear",
              "a checkbox (remove the tick)",
              "Clear the <b>Remember me</b> checkbox."
            ],
            [
              "enter",
              "a value in a box",
              "Enter your student ID in the <b>Username</b> box."
            ],
            [
              "open / close",
              "apps, files, folders, windows, dialog boxes",
              "Open File Explorer. Close the dialog box."
            ],
            [
              "go to",
              "a menu, tab, page or website",
              "Go to <b>Settings</b> &gt; <b>Privacy</b>."
            ],
            [
              "choose",
              "an option the user prefers",
              "Choose the theme that you want."
            ],
            [
              "turn on / off",
              "a toggle switch",
              "Turn on <b>Dark mode</b>."
            ],
            [
              "drag",
              "move an item with a mouse or finger",
              "Drag the file to the <b>Documents</b> folder."
            ]
          ]
        },
        {
          "t": "sub",
          "html": "Watch the instructions, then try them"
        },
        {
          "t": "desktop",
          "app": "Settings",
          "start": "Accounts",
          "darkKey": "dark",
          "menu": [
            "Accounts",
            "Personalisation",
            "Privacy"
          ],
          "panes": {
            "Accounts": [
              {
                "k": "user",
                "type": "text",
                "label": "Username",
                "value": ""
              },
              {
                "k": "remember",
                "type": "check",
                "label": "Remember me",
                "on": true
              },
              {
                "k": "save",
                "type": "button",
                "label": "Save"
              }
            ],
            "Personalisation": [
              {
                "k": "dark",
                "type": "toggle",
                "label": "Dark mode",
                "on": false
              }
            ],
            "Privacy": [
              {
                "k": "camera",
                "type": "toggle",
                "label": "Let apps use the camera",
                "on": true
              },
              {
                "k": "location",
                "type": "toggle",
                "label": "Location",
                "on": true
              }
            ]
          },
          "tasks": [
            {
              "say": "<b>Go to</b> Settings &gt; Privacy.",
              "steps": [
                {
                  "to": "menu:Privacy"
                }
              ]
            },
            {
              "say": "<b>Turn off</b> camera access for apps.",
              "steps": [
                {
                  "to": "menu:Privacy"
                },
                {
                  "to": "camera",
                  "set": false
                }
              ]
            },
            {
              "say": "<b>Turn on</b> Dark mode.",
              "steps": [
                {
                  "to": "menu:Personalisation"
                },
                {
                  "to": "dark",
                  "set": true
                }
              ]
            },
            {
              "say": "<b>Enter</b> your student ID in the Username box.",
              "steps": [
                {
                  "to": "menu:Accounts"
                },
                {
                  "to": "user",
                  "type": "20241234"
                }
              ]
            },
            {
              "say": "<b>Clear</b> the Remember me checkbox.",
              "steps": [
                {
                  "to": "menu:Accounts"
                },
                {
                  "to": "remember",
                  "set": false
                }
              ]
            },
            {
              "say": "<b>Select</b> Save.",
              "steps": [
                {
                  "to": "menu:Accounts"
                },
                {
                  "to": "save"
                }
              ]
            }
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "How to read them",
          "list": [
            "<b>Imperative:</b> base verb, no subject: <i>Select Save.</i>",
            "<b>&gt;</b> = then select the next item.",
            "Labels in <b>bold</b> match the words on screen.",
            "Guides say <i>select</i>, not <i>click on</i>: it works for mouse, touch and keyboard."
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "From the lecturer's notes",
          "html": "This follows the Microsoft Writing Style Guide (“Describing interactions with UI”). You will still see <i>click</i> and <i>tap</i> in many help pages; understand them, but use <i>select</i> when you write."
        }
      ]
    },
    {
      "nav": "System messages",
      "kicker": "Pairs",
      "title": "Reading system messages",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Read each message.",
            "Decide its type: <b>information · warning · error · confirmation · permission request</b>.",
            "Say what the user should do."
          ],
          "foot": "<b>Expected output:</b> a type and an action for each message."
        },
        {
          "t": "reveal",
          "style": "msg",
          "cta": "Type + action",
          "items": [
            {
              "q": "Updates are ready. Your device will restart at 11:30 p.m. Save your work before then.",
              "a": "<b>Information</b> (or warning): save your work before 11:30 p.m., or restart earlier / reschedule."
            },
            {
              "q": "Low disk space. You have less than 1 GB free on drive C:. Delete files you don't need.",
              "a": "<b>Warning:</b> delete or move files (e.g. to cloud storage or an external drive)."
            },
            {
              "q": "This file can't be opened. The file format is not supported.",
              "a": "<b>Error:</b> open the file with another program, or convert it to a supported format."
            },
            {
              "q": "Permanently delete 3 items? This action can't be undone. [Delete] [Cancel]",
              "a": "<b>Confirmation:</b> select Delete only if you are sure; otherwise select Cancel. <i>can't be undone</i> = you cannot reverse it."
            },
            {
              "q": "Your password was changed successfully.",
              "a": "<b>Information:</b> no action needed."
            },
            {
              "q": "StudyPlanner wants to use your camera. [Allow] [Don't allow]",
              "a": "<b>Permission request:</b> select Allow only if the app needs the camera (e.g. to scan documents)."
            }
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "From the lecturer's notes",
          "html": "Useful language: <i>can't be undone, not supported, permanently, successfully</i>. Notice the short, formal style: many messages have no subject (<i>Delete files you don't need</i>). Reasonable variations in your answers are accepted."
        }
      ]
    },
    {
      "nav": "Reading: a help page",
      "kicker": "Reading · Individual",
      "title": "Reading: a help page",
      "blocks": [
        {
          "t": "reading",
          "label": "Help page for Nimbus OS, a fictional operating system (original) · about 160 words",
          "paras": [
            "<b>Control your notifications</b>",
            "Notifications tell you about new messages, calendar events and system updates. They appear in the bottom-right corner of the screen for five seconds and are then saved in the Notification Centre. If you receive too many, you can change your settings.",
            "<b>To turn off notifications for one app</b><br>1. Open <b>Settings</b> and go to <b>System &gt; Notifications</b>.<br>2. Scroll down to the list of apps.<br>3. Turn off the toggle next to the app name.",
            "<b>To use Focus mode</b><br>Focus mode hides notifications for a period of time, for example during a lecture. Alarms and calls from your priority contacts still appear.<br>1. Select the <b>Notification Centre</b> icon on the taskbar.<br>2. Select <b>Focus</b>, and then choose <b>30 minutes</b>, <b>1 hour</b> or <b>Until I turn it off</b>.<br>3. To end Focus mode early, select <b>End session</b>.",
            "<b>Note:</b> Security software can still show critical alerts in Focus mode. You cannot turn off these alerts. Notifications are deleted automatically after seven days."
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "From the lecturer's notes",
          "html": "A help page usually has a short heading, a one-sentence explanation, numbered steps and a note. Skim the headings first: what two tasks does this page explain? Vocabulary: <b>toggle</b> = an on/off switch; <b>taskbar</b> = the bar at the bottom of the screen with app icons; <b>priority</b> = more important."
        },
        {
          "t": "sub",
          "html": "A. Scan for the answers"
        },
        {
          "t": "reveal",
          "items": [
            {
              "q": "Where do notifications appear first? For how long?",
              "a": "In the bottom-right corner of the screen, for five seconds."
            },
            {
              "q": "What is the path to turn off notifications for one app?",
              "a": "Settings &gt; System &gt; Notifications (then turn off the toggle next to the app name)."
            },
            {
              "q": "Name two things that still appear in Focus mode.",
              "a": "Any two of: alarms, calls from priority contacts, critical alerts from security software."
            },
            {
              "q": "How can you stop Focus mode early?",
              "a": "Select <b>End session</b>."
            },
            {
              "q": "How long are notifications kept?",
              "a": "Seven days."
            }
          ]
        },
        {
          "t": "sub",
          "html": "B. True or false?"
        },
        {
          "t": "pick",
          "items": [
            {
              "q": "You can turn off critical security alerts.",
              "options": [
                "True",
                "False"
              ],
              "answer": 1,
              "why": "<b>False:</b> <i>You cannot turn off these alerts.</i>"
            },
            {
              "q": "The instructions use the imperative.",
              "options": [
                "True",
                "False"
              ],
              "answer": 0,
              "why": "<b>True:</b> <i>Open, Scroll, Turn off, Select…</i>"
            }
          ]
        }
      ]
    },
    {
      "nav": "Complete the instructions",
      "kicker": "Guided practice",
      "title": "Practice: complete the instructions",
      "blocks": [
        {
          "t": "p",
          "html": "Complete each instruction with a verb from the box. Use each verb once."
        },
        {
          "t": "chips",
          "items": [
            "select",
            "clear",
            "enter",
            "open",
            "close",
            "go to",
            "turn on",
            "drag"
          ]
        },
        {
          "t": "type",
          "placeholder": "Verb from the box",
          "items": [
            {
              "q": "________ your password in the Password box.",
              "answers": [
                "enter"
              ],
              "why": "<b>Enter</b>: a value in a box."
            },
            {
              "q": "________ the Settings app.",
              "answers": [
                "open"
              ],
              "why": "<b>Open</b> the Settings app."
            },
            {
              "q": "________ System &gt; Display.",
              "answers": [
                "go to"
              ],
              "why": "<b>Go to</b> System &gt; Display."
            },
            {
              "q": "________ Dark mode to make the screen darker.",
              "answers": [
                "turn on"
              ],
              "why": "<b>Turn on</b> Dark mode (a toggle)."
            },
            {
              "q": "________ the Show hidden files checkbox to hide these files.",
              "answers": [
                "clear"
              ],
              "why": "<b>Clear</b> the checkbox: the user wants to hide the files, so the tick must be removed."
            },
            {
              "q": "________ the file to the Documents folder.",
              "answers": [
                "drag"
              ],
              "why": "<b>Drag</b> the file to the folder."
            },
            {
              "q": "________ Save to keep your changes.",
              "answers": [
                "select"
              ],
              "why": "<b>Select</b> Save."
            },
            {
              "q": "________ the dialog box when you finish.",
              "answers": [
                "close"
              ],
              "why": "<b>Close</b> the dialog box."
            }
          ]
        }
      ]
    },
    {
      "extra": true,
      "nav": "Talk your partner through it",
      "kicker": "Speaking",
      "title": "Speaking: talk your partner through it",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "A chooses a task and explains it in 4–6 steps.",
            "Use UI verbs and the names of interface elements.",
            "B follows on a phone or repeats the steps. Then swap."
          ],
          "foot": "<b>Expected output:</b> two sets of spoken instructions, one each."
        },
        {
          "t": "chips",
          "items": [
            "turn on dark mode",
            "turn off notifications for one app",
            "uninstall an app",
            "connect to a Wi-Fi network",
            "change the language",
            "change the screen brightness"
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "Model (lecturer's notes)",
          "html": "<i>“First, open Settings. Then go to Display. Turn on the Dark mode toggle. If you want it every night, select Schedule and choose Sunset to sunrise.”</i><br>Steps differ between Android, iOS and Windows; any accurate path is accepted. Use sequence words: <i>first, then, next</i>."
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
            "The OS manages the CPU, memory, files and devices, provides the interface and runs apps.",
            "Apps: desktop · mobile · web · native · cross-platform; <i>runs on, compatible with</i>.",
            "GUI elements: title bar, menu bar, toolbar, dialog box, checkbox, radio button, text box…",
            "UI verbs: <i>select, clear, enter, go to, turn on/off, drag</i>; &gt; = next step.",
            "Help pages: heading → explanation → numbered steps → note."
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
              "html": "Read: <i>Go to Settings &gt; Apps, select StudyPlanner, and then clear the Run at startup checkbox.</i><br>What will happen? Write one sentence."
            },
            {
              "icon": "🏠",
              "title": "After class",
              "tone": "sun",
              "list": [
                "Find one help page for an app you use. Note five UI verbs.",
                "Next: 3.3 Describing software functions, installation, and use."
              ]
            }
          ]
        },
        {
          "t": "reveal",
          "cta": "Show answer",
          "items": [
            {
              "n": "✓",
              "q": "Exit question: the lecturer's answer",
              "a": "StudyPlanner will not start automatically when the computer starts (the user stops it running at startup)."
            }
          ]
        }
      ]
    }
  ],
  "summaryPage": "summary/",
  "summaryDeck": [
    {
      "t": "pairs",
      "kicker": "What an OS does",
      "title": "What does an <em>operating system</em> do?",
      "items": [
        [
          "Manages the CPU and memory",
          "decides which program uses them, and when: multitasking"
        ],
        [
          "Manages files and storage",
          "creates, saves, finds, copies and deletes files"
        ],
        [
          "Controls devices",
          "uses drivers to communicate with printers, cameras, keyboards and screens"
        ],
        [
          "Provides the interface",
          "a GUI, or a command line"
        ],
        [
          "Runs applications",
          "loads them into memory and starts them"
        ]
      ]
    },
    {
      "t": "flip",
      "kicker": "Parts of a GUI",
      "title": "Which <em>control</em>?",
      "items": [
        [
          "Choose one option only",
          "radio buttons",
          ""
        ],
        [
          "Turn an option on or off; you can select several",
          "a checkbox",
          ""
        ],
        [
          "You enter text or a value",
          "a text box",
          ""
        ],
        [
          "A small window that asks the user for information or a decision",
          "a dialog box",
          ""
        ]
      ]
    },
    {
      "t": "steps",
      "kicker": "A help page",
      "title": "How help is <em>written</em>",
      "items": [
        "Heading",
        "One-sentence explanation",
        "Numbered steps",
        "A note"
      ],
      "note": "UI verbs: <b>select, clear, enter, go to, turn on/off, drag</b>. In a path, <b>&gt;</b> means the next step: Settings &gt; Privacy &gt; Camera."
    },
    {
      "t": "exit",
      "kicker": "Exit question",
      "title": "Follow the <em>instruction</em>",
      "q": "“Go to Settings &gt; Apps, select StudyPlanner, and then <b>clear</b> the Run at startup checkbox.” What will happen?",
      "options": [
        {
          "text": "StudyPlanner will not start automatically when the computer starts.",
          "right": true,
          "why": "<i>clear</i> = remove the tick from a checkbox, so the option is turned off."
        },
        {
          "text": "StudyPlanner will be deleted from the computer.",
          "why": "<i>clear</i> only removes the tick from one checkbox; nothing is deleted."
        },
        {
          "text": "StudyPlanner will start every time the computer starts.",
          "why": "That is what happens while the box is ticked; <i>clear</i> removes the tick."
        },
        {
          "text": "No app will start automatically any more.",
          "why": "Only StudyPlanner's checkbox is cleared."
        }
      ],
      "answer": "<b>clear</b> = remove the tick from a checkbox; <b>&gt;</b> = then select the next item."
    }
  ],
  "quizSize": 10,
  "quiz": [
    {
      "q": "StatCounter shows Android at 42.5%. A classmate says: “So 42.5% of all devices sold are Android.” What is wrong?",
      "options": [
        "StatCounter only counts devices in the USA.",
        "The figure counts apps, not operating systems.",
        "The figures measure page views, not devices sold.",
        "The figure is for computers only, not for phones."
      ],
      "answer": 2,
      "why": "Share here is a percentage of use (page views on websites), not of sales.",
      "topic": "OS share"
    },
    {
      "q": "Why is Android, not Windows, first worldwide?",
      "options": [
        "Windows is no longer sold in most countries.",
        "Android comes installed on most new Windows laptops.",
        "Android is the oldest operating system.",
        "Most phones run Android, and phones browse more."
      ],
      "answer": 3,
      "why": "Most smartphones run Android, and phones are used more than computers for web browsing.",
      "topic": "OS share"
    },
    {
      "q": "You stream music while writing an essay and downloading a file. Which job of the OS makes this possible?",
      "options": [
        "controlling devices with drivers",
        "managing the CPU and memory",
        "managing files and storage",
        "providing a command line"
      ],
      "answer": 1,
      "why": "The OS decides which program uses the processor and RAM, and when: this allows multitasking.",
      "topic": "OS functions"
    },
    {
      "q": "Which situation shows an app requesting resources from the OS?",
      "options": [
        "The user drags a file into another folder.",
        "An app asks for more memory to open a big file.",
        "The firmware starts and then loads the OS.",
        "The printer driver sends a page to the printer."
      ],
      "answer": 1,
      "why": "The OS runs applications: it loads them into memory, and apps request resources such as memory from it.",
      "topic": "OS functions"
    },
    {
      "q": "“The app is available ___ Android, compatible ___ iOS 17, and downloaded ___ the app store.”",
      "options": [
        "for · to · of",
        "on · to · in",
        "for · with · from",
        "in · with · on"
      ],
      "answer": 2,
      "why": "available for, compatible with, downloaded from (and runs on, installed on).",
      "topic": "apps and platforms"
    },
    {
      "q": "A company builds an app for the iPhone only, with Apple's own tools. What kind of app is it?",
      "options": [
        "a web app in a browser",
        "a desktop app for Macs",
        "a native iPhone app",
        "a cross-platform app"
      ],
      "answer": 2,
      "why": "A native app is built for one platform. Cross-platform apps work on several; web apps run in a browser.",
      "topic": "apps and platforms"
    },
    {
      "q": "Which of these is <b>not</b> a desktop operating system?",
      "options": [
        "macOS",
        "Windows",
        "Ubuntu",
        "iOS"
      ],
      "answer": 3,
      "why": "iOS is Apple's mobile OS for the iPhone. Ubuntu (Linux), macOS and Windows are desktop systems.",
      "topic": "apps and platforms"
    },
    {
      "q": "In the Print dialog box, you can choose <b>one</b> option only. Which control is it?",
      "options": [
        "checkboxes",
        "a text box",
        "radio buttons",
        "a scroll bar"
      ],
      "answer": 2,
      "why": "Radio buttons: choose one option only. With checkboxes you can select several; in a text box you enter text or a value; a scroll bar moves the document up and down.",
      "topic": "GUI"
    },
    {
      "q": "A small window appears: “Save changes before closing?” with Save, Don't save and Cancel. It is…",
      "options": [
        "a title bar",
        "a menu bar",
        "a status bar",
        "a dialog box"
      ],
      "answer": 3,
      "why": "A dialog box is a small window that asks the user for information or a decision.",
      "topic": "GUI"
    },
    {
      "q": "Which describes a command-line interface (CLI)?",
      "options": [
        "Users drag windows between two screens.",
        "Users type commands, e.g. in PowerShell or Terminal.",
        "Users speak commands to a voice assistant.",
        "Users select icons and menus on screen with a pointer."
      ],
      "answer": 1,
      "why": "CLI: users type commands (Terminal, PowerShell, Command Prompt). Selecting icons and menus is a GUI.",
      "topic": "GUI"
    },
    {
      "q": "A help guide says “Select Save”, not “Click Save”. Why?",
      "options": [
        "select is shorter on small phone screens",
        "click is used only for links on web pages and apps",
        "click is the American spelling of select",
        "select works for mouse, touch and keyboard"
      ],
      "answer": 3,
      "why": "The Microsoft Writing Style Guide uses select because it covers every way of interacting.",
      "topic": "UI verbs"
    },
    {
      "q": "In “Go to Settings > Privacy > Camera”, what does each > mean?",
      "options": [
        "then close the current window",
        "the next item is greater",
        "then select the next item",
        "then press the right arrow key"
      ],
      "answer": 2,
      "why": "> = then select the next item.",
      "topic": "UI verbs"
    },
    {
      "q": "“___ the theme that you want.” (an option the user prefers)",
      "options": [
        "Choose",
        "Clear",
        "Drag",
        "Enter"
      ],
      "answer": 0,
      "why": "choose: an option the user prefers. clear removes a tick; enter puts a value in a box; drag moves an item.",
      "topic": "UI verbs"
    },
    {
      "q": "A new app asks: “Allow access to your camera?” What type of message is this?",
      "options": [
        "a confirmation box",
        "a warning message",
        "a permission request",
        "an error message"
      ],
      "answer": 2,
      "why": "It asks for the right to do something (a permission). A confirmation asks you to confirm an action you started.",
      "topic": "system messages"
    },
    {
      "q": "“Update installed successfully.” Which type of message is this?",
      "options": [
        "a warning",
        "an error",
        "a confirmation",
        "information"
      ],
      "answer": 3,
      "why": "It only tells the user something; no risk, no failure, and no decision.",
      "topic": "system messages"
    },
    {
      "q": "Which message is a <b>confirmation</b>?",
      "options": [
        "The Recycle Bin can't be opened right now.",
        "Empty the Recycle Bin? You can't undo this.",
        "The Recycle Bin is almost full of old files.",
        "The Recycle Bin has now been emptied for you."
      ],
      "answer": 1,
      "why": "A confirmation asks the user to confirm an action. The others are information, a warning and an error.",
      "topic": "system messages"
    },
    {
      "topic": "OS functions",
      "q": "User accounts, passwords, permissions and security updates belong to which job of the OS?",
      "options": [
        "managing files and storage",
        "protecting the system",
        "controlling devices",
        "running applications"
      ],
      "answer": 1,
      "why": "Protects the system: user accounts, passwords, permissions and security updates."
    },
    {
      "topic": "GUI",
      "q": "Which control lets the user turn on several options at the same time?",
      "options": [
        "radio buttons",
        "a drop-down list",
        "checkboxes",
        "a dialog box"
      ],
      "answer": 2,
      "why": "Checkboxes turn options on or off, and you can select several; radio buttons allow one option only."
    },
    {
      "topic": "UI verbs",
      "q": "“Clear the Show hidden files checkbox.” What does the user want?",
      "options": [
        "to show the hidden files",
        "to hide these files",
        "to delete the hidden files",
        "to move the files to a folder"
      ],
      "answer": 1,
      "why": "Clear = remove the tick, so the hidden files are not shown."
    },
    {
      "topic": "system messages",
      "q": "“This file can't be opened. The file format is not supported.” What type of message is it?",
      "options": [
        "a warning",
        "a confirmation",
        "an error",
        "a permission request"
      ],
      "answer": 2,
      "why": "An error: the operation failed. The user can open the file in another program or convert it."
    },
    {
      "topic": "help page",
      "q": "In the Nimbus OS help page, what still appears in Focus mode?",
      "options": [
        "new messages, calendar events and system updates",
        "alarms and calls from priority contacts",
        "all notifications from every app",
        "notifications older than seven days"
      ],
      "answer": 1,
      "why": "Focus mode hides notifications, but alarms and calls from priority contacts still appear (and critical security alerts)."
    },
    {
      "topic": "OS share",
      "q": "In the StatCounter chart, what share do Linux desktops have?",
      "options": [
        "1.7%",
        "6.4%",
        "19.5%",
        "29.0%"
      ],
      "answer": 0,
      "why": "Linux desktop: 1.7%. (6.4% is macOS, 19.5% iOS and 29.0% Windows.)"
    },
    {
      "q": "A classmate looks at the StatCounter chart showing <b>Android 42.5%</b> and <b>Windows 29.0%</b> worldwide and concludes: <i>“42.5% of all computing devices sold in shops this year are Android phones, and Windows is dying on laptops.”</i> What two points correct this misinterpretation of the chart?",
      "options": [
        "StatCounter only counts devices in North America; Windows is an open-source mobile OS inside the Android kernel.",
        "StatCounter measures web page views, not devices sold; phones browse heavily on Android, while Windows leads on PCs.",
        "StatCounter measures programming languages, not OSs; Android leads because most desktop servers run Android CLI.",
        "StatCounter counts only paid app-store downloads; Windows is low because macOS and Ubuntu hold 90% of laptops."
      ],
      "answer": 1,
      "why": "StatCounter measures active web-browsing usage share across all device types combined (not unit sales in shops); Android leads overall because billions of smartphones browse the web daily, while Windows still dominates desktop and laptop computers.",
      "topic": "OS share"
    },
    {
      "q": "A student follows this help page step by step:<br><code>1. Go to Settings &gt; Privacy &gt; Camera.</code><br><code>2. Turn on Camera access, select ‘Ask every time’ from the radio buttons, and clear the ‘Share usage data’ checkbox.</code><br>What do the <code>&gt;</code> symbols mean, why does the guide use <b>select</b> rather than <b>click</b>, and what is the final state of the controls?",
      "options": [
        "'>' means 'greater than'; 'select' means double-click; Camera is off and multiple radio buttons are checked.",
        "'>' means 'press right arrow'; 'select' is for touchscreens only; both settings are deleted from the system.",
        "'>' means 'close dialog'; 'select' is for web links only; Camera is unchecked and text is typed in a box.",
        "'>' means 'then select'; 'select' works for mouse, touch, and keyboard; Camera is on and the box is unchecked."
      ],
      "answer": 3,
      "why": "The > symbol shows a menu path in order; UI guides use “select” for choosing an option and “clear” for unchecking a checkbox (working across mouse, touch, and keyboard); finally, the toggle is on, the radio button is chosen, and the checkbox is unchecked.",
      "topic": "UI verbs"
    },
    {
      "q": "Which pairing of a core operating-system function and an application delivery model is completely accurate?",
      "options": [
        "Multitasking relies on the OS managing CPU and memory; an app built solely for iPhone with Apple's tools is a native mobile app.",
        "Creating folders relies on the OS providing a CLI; an app opened inside Chrome across Windows and macOS is a native desktop app.",
        "Talking to a printer via a driver relies on file storage; iOS is a desktop operating system that runs on MacBooks and PCs.",
        "Allocating RAM for a big file is done by BIOS without the OS; a cross-platform app can only run on one single operating system."
      ],
      "answer": 0,
      "why": "The OS manages the CPU and memory, which allows multitasking. An app built for one platform, such as the iPhone with Apple’s tools, is a native app.",
      "topic": "OS functions"
    },
    {
      "q": "Read these four on-screen system messages:<br>1. <i>“Allow VoiceNote to access your microphone?”</i><br>2. <i>“Empty the Recycle Bin? You can't undo this action.”</i><br>3. <i>“Battery below 10%. Connect your charger soon.”</i><br>4. <i>“Update installed successfully.”</i><br>Which sequence classifies messages (1), (2), (3), and (4) in exact order?",
      "options": [
        "1: Confirmation · 2: Error · 3: Information · 4: Permission request",
        "1: Warning · 2: Permission request · 3: Error · 4: Confirmation",
        "1: Permission request · 2: Confirmation · 3: Warning · 4: Information",
        "1: Information · 2: Confirmation · 3: Permission request · 4: Warning"
      ],
      "answer": 2,
      "why": "(1) asks the user to grant access to hardware/data (Permission request); (2) asks before an irreversible action (Confirmation); (3) alerts to a risk before failure (Warning); (4) reports a completed event (Information).",
      "topic": "system messages"
    },
    {
      "q": "Fill in the four prepositions in this app store description:<br><i>“PageNest runs ___ Windows and macOS, is available ___ Android, is compatible ___ iOS 17, and can be downloaded ___ the official store.”</i><br>Which four prepositions complete the sentence in exact order?",
      "options": [
        "on · for · with · from",
        "in · on · to · by",
        "for · with · on · of",
        "at · to · for · in"
      ],
      "answer": 0,
      "why": "Standard software collocations are: runs on [platform], available for [platform] (or available on [store]), compatible with [OS/device], and downloaded from [source].",
      "topic": "apps and platforms"
    },
    {
      "q": "A student is designing a settings dialog box with two tasks:<br>• <b>Task 1:</b> The user must pick <b>exactly one</b> interface theme (<i>Light</i>, <i>Dark</i>, or <i>System default</i>).<br>• <b>Task 2:</b> The user can enable <b>any combination</b> of notification types (<i>Email</i>, <i>Desktop banner</i>, <i>Sound</i>) or none at all.<br>Which GUI controls fit Task 1 and Task 2, and how is a help page explaining them structured?",
      "options": [
        "Task 1: checkboxes · Task 2: radio buttons; structure: Note → Long passive essay → Questions → Title bar.",
        "Task 1: radio buttons · Task 2: checkboxes; structure: Heading → Short explanation → Numbered steps → Note.",
        "Task 1: scroll bar · Task 2: status bar; structure: Command line → Source code → Dialogue role-play → Glossary.",
        "Task 1: text box · Task 2: title bar; structure: Price list → Marketing claims → System requirements → Licence."
      ],
      "answer": 1,
      "why": "Radio buttons: choose one option only (Task 1); checkboxes: you can select several (Task 2). A help page usually has a short heading, a one-sentence explanation, numbered steps and a note.",
      "topic": "GUI"
    }
  ]
};
