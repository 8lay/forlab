window.LECTURE = {
  "code": "1.2",
  "week": 1,
  "guide": true,
  "short": "Vocabulary, abbreviations and word formation",
  "title": "Core computing vocabulary, abbreviations, and word formation",
  "intro": "Learn the core terms every IT student needs, how computing words are shortened and pronounced, and how to build new words from smaller parts.",
  "words": [
    "hardware",
    "USB",
    "re + boot",
    "malware",
    "GUI",
    "un + install",
    "the cloud",
    "keyboard"
  ],
  "outcomes": [
    "<b>Define and use</b> core computing terms, including uncountable nouns and common collocations.",
    "<b>Distinguish</b> initialisms, acronyms, clippings and blends, and pronounce common examples.",
    "<b>Expand</b> common computing abbreviations and choose <i>a</i> or <i>an</i> correctly.",
    "<b>Form</b> computing words with prefixes, suffixes and compounds.",
    "<b>Choose</b> the correct word-family form (verb, noun, adjective, person) in a sentence."
  ],
  "prev": {
    "href": "../lecture-1-1/",
    "label": "Lecture 1.1"
  },
  "next": {
    "href": "../lecture-1-3/",
    "label": "Lecture 1.3"
  },
  "scenes": [
    {
      "nav": "Warm-up",
      "kicker": "Warm-up",
      "title": "What do these letters stand for?",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Write the full form of each abbreviation.",
            "Tick the ones you use every day.",
            "Bonus: what does Wi-Fi stand for?"
          ],
          "foot": "<b>Expected output:</b> a full form for each item. Try first, then tap to check."
        },
        {
          "t": "reveal",
          "cta": "Full form",
          "items": [
            {
              "q": "IT",
              "a": "<b>Information Technology</b>"
            },
            {
              "q": "PC",
              "a": "<b>personal computer</b>"
            },
            {
              "q": "app",
              "a": "<b>application</b> (a clipping: a short part of the word)"
            },
            {
              "q": "USB",
              "a": "<b>Universal Serial Bus</b>"
            },
            {
              "q": "PDF",
              "a": "<b>Portable Document Format</b>"
            },
            {
              "q": "FAQ",
              "a": "<b>frequently asked questions</b>"
            },
            {
              "q": "AI",
              "a": "<b>Artificial Intelligence</b>"
            },
            {
              "n": "★",
              "q": "Wi-Fi (bonus)",
              "a": "<b>Wireless Fidelity</b> — the full form given in the study guide. (Wi-Fi began as a brand name, so you may also read that it has no official full form.)"
            }
          ]
        }
      ]
    },
    {
      "nav": "What a computer does",
      "kicker": "Core concept",
      "title": "What a computer does",
      "blocks": [
        {
          "t": "p",
          "html": "A computer <b>takes in</b> data, <b>processes</b> it, <b>gives out</b> results and <b>stores</b> information for later."
        },
        {
          "t": "flow",
          "nodes": [
            {
              "icon": "⌨️",
              "title": "Input",
              "html": "<p>Data goes <b>into</b> the computer.</p><p><i>You type a password.</i></p>"
            },
            {
              "icon": "⚙️",
              "title": "Process",
              "html": "<p>The computer <b>works on</b> the data.</p><p><i>It checks if the password is correct.</i></p>"
            },
            {
              "icon": "🖥️",
              "title": "Output",
              "html": "<p>Results come <b>out</b>.</p><p><i>The screen shows “Welcome!”</i></p>"
            }
          ],
          "under": {
            "icon": "💾",
            "title": "[[Storage::Study guide: the storage stage happens <b>before, after and while</b> processing data.]]",
            "html": "<p>Data is <b>saved</b> for later.</p><p><i>Your files stay on the device or in the cloud.</i></p>"
          }
        },
        {
          "t": "pipe",
          "plus": true,
          "title": "A closer look: where the data waits",
          "lead": "<b>INPUT</b> (data) → <b>PROCESSING</b> → <b>OUTPUT</b> (information). Data is held in temporary storage before it is processed, and in permanent storage afterwards.",
          "rows": [
            {
              "steps": [
                {
                  "n": "Input"
                },
                {
                  "a": ""
                },
                {
                  "n": "Registers / RAM",
                  "sub": "Storage 1: temporary"
                },
                {
                  "a": "(a) fetching",
                  "key": true
                },
                {
                  "n": "CPU processing",
                  "tone": "dark"
                },
                {
                  "a": ""
                },
                {
                  "n": "Output"
                },
                {
                  "a": ""
                },
                {
                  "n": "SSD / HDD",
                  "sub": "Storage 2: permanent"
                }
              ]
            }
          ],
          "cap": "The process of retrieving data from memory to store it in the CPU registers, marked <b>(a)</b>, is called <b>fetching</b>."
        },
        {
          "t": "pipe",
          "plus": true,
          "title": "Hardware-level input processing pipeline",
          "rows": [
            {
              "steps": [
                {
                  "n": "Peripheral"
                },
                {
                  "a": "packet of x, y coordinates"
                },
                {
                  "n": "USB controller",
                  "tone": "dark"
                },
                {
                  "a": "interrupt"
                },
                {
                  "n": "CPU",
                  "tone": "dark"
                }
              ]
            },
            {
              "label": "Data",
              "steps": [
                {
                  "n": "USB controller"
                },
                {
                  "a": "read"
                },
                {
                  "n": "CPU registers"
                },
                {
                  "a": "write"
                },
                {
                  "n": "RAM",
                  "tone": "accent"
                },
                {
                  "a": "fetching",
                  "key": true
                },
                {
                  "n": "CPU registers",
                  "tone": "dark",
                  "sub": "when the CPU is ready to handle and process it"
                }
              ]
            }
          ]
        },
        {
          "t": "list",
          "items": [
            "<b>data</b> (U): raw facts, numbers and characters [[that have no meaning yet::Study guide: data <b>represents INPUT</b>.]]",
            "<b>information</b> (U): [[data that has meaning for people::Study guide: information <b>represents OUTPUT</b>.]]",
            "Key verbs: <i>input, process, output, store, save, retrieve</i>",
            "The parts that do each job come in <b>Week 2</b>."
          ]
        }
      ]
    },
    {
      "nav": "Core terms",
      "kicker": "Vocabulary",
      "title": "Core computing terms",
      "blocks": [
        {
          "t": "p",
          "html": "<b>(U)</b> = uncountable noun, <b>(C)</b> = countable noun."
        },
        {
          "t": "table",
          "head": [
            "Term",
            "Word class",
            "Simple definition",
            "Example"
          ],
          "rows": [
            [
              "hardware",
              "noun (U)",
              "the physical parts of a computer system that you can touch",
              "The lab has new hardware."
            ],
            [
              "software",
              "noun (U)",
              "programs that tell a computer what to do",
              "We installed new software in the lab."
            ],
            [
              "program / application (app)",
              "noun (C)",
              "software that does a particular job",
              "A web browser is an application."
            ],
            [
              "file / folder",
              "noun (C)",
              "a named unit of saved data / a container for files",
              "Save the file in your “English” folder."
            ],
            [
              "network",
              "noun (C)",
              "computers and devices connected to share data",
              "The university network connects all the labs."
            ],
            [
              "the cloud",
              "noun",
              "storage and services you use over the Internet",
              "My notes are saved in the cloud."
            ],
            [
              "user",
              "noun (C)",
              "a person who uses a computer or system",
              "Every user has a password."
            ],
            [
              "device",
              "noun (C)",
              "a piece of equipment, e.g. a phone, laptop or tablet",
              "Switch off your devices during the exam."
            ]
          ]
        }
      ]
    },
    {
      "nav": "Common errors",
      "kicker": "Accuracy",
      "title": "Common errors: countability and collocations",
      "blocks": [
        {
          "t": "table",
          "plain": true,
          "head": [
            "✗ Not this",
            "✓ Say this",
            "Why"
          ],
          "rows": [
            [
              "<span class='bad'>I installed two softwares.</span>",
              "<span class='good'>I installed two programs.</span>",
              "<i>software, hardware, information, data</i> are usually uncountable: no <i>-s</i>."
            ],
            [
              "<span class='bad'>Can you give me an information?</span>",
              "<span class='good'>Can you give me some information?</span>",
              "Uncountable: no <i>a/an</i>; use <i>some</i> or <i>a piece of</i>."
            ],
            [
              "<span class='bad'>I made a download of the file.</span>",
              "<span class='good'>I downloaded the file.</span>",
              "Use the verb, not <i>make a</i> + noun."
            ],
            [
              "<span class='bad'>Let's do the program.</span>",
              "<span class='good'>Let's run the program.</span>",
              "Collocation: <i>run / launch</i> a program; <i>write</i> code."
            ],
            [
              "<span class='bad'>Enter to the website.</span>",
              "<span class='good'>Go to (or visit) the website.</span>",
              "We <i>enter</i> data or a password, but we <i>go to</i> a website."
            ]
          ]
        },
        {
          "t": "sub",
          "html": "Useful collocations"
        },
        {
          "t": "chips",
          "items": [
            "<b>run</b> a program",
            "<b>install</b> an app",
            "<b>save</b> a file",
            "<b>enter</b> data",
            "<b>connect to</b> a network",
            "<b>store</b> data in the cloud"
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
              "q": "We need ___ about the new lab.",
              "options": [
                "an information",
                "some information",
                "informations",
                "a few information"
              ],
              "answer": 1,
              "why": "<i>information</i> is uncountable: no <i>a/an</i> and no <i>-s</i>."
            },
            {
              "q": "Double-click the icon to ___ the program.",
              "options": [
                "do",
                "run",
                "enter"
              ],
              "answer": 1,
              "why": "The collocation is <i>run</i> (or <i>launch</i>) a program."
            },
            {
              "q": "___ the website and download the form.",
              "options": [
                "Enter to",
                "Go to"
              ],
              "answer": 1,
              "why": "We <i>go to</i> (or <i>visit</i>) a website; we <i>enter</i> data or a password."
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
              "text": "The website gives useful informations about the course.",
              "wrong": "informations",
              "fix": "information",
              "why": "<i>information</i> is uncountable: no <i>-s</i>."
            },
            {
              "text": "I made a download of the file last night.",
              "wrong": "made a download of",
              "fix": "downloaded",
              "why": "Use the verb, not <i>make a</i> + noun: <i>I downloaded the file.</i>"
            },
            {
              "text": "Let's do the program and check the result.",
              "wrong": "do",
              "fix": "run",
              "why": "Collocation: we <i>run</i> (or <i>launch</i>) a program and <i>write</i> code."
            },
            {
              "text": "The new hardwares are very fast.",
              "wrong": "hardwares are",
              "fix": "hardware is",
              "why": "<i>hardware</i> is uncountable: no <i>-s</i>, and the verb is singular."
            }
          ]
        }
      ]
    },
    {
      "nav": "Abbreviation types",
      "kicker": "Short forms",
      "title": "Abbreviations: four common types",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Type",
            "How we say it",
            "Examples"
          ],
          "rows": [
            [
              "Initialism",
              "letter by letter",
              "PC /ˌpiː ˈsiː/, CPU, USB, HDMI, NVMe, URL, PDF, IT, FAQ, PCIe"
            ],
            [
              "Acronym",
              "as one word",
              "GUI /ˈɡuːi/ (“gooey”), JPEG /ˈdʒeɪpeɡ/, PIN, SaaS /sæs/, SATA, RAM, ROM"
            ],
            [
              "Clipping",
              "a short part of a word",
              "app (application), info (information), admin (administrator), spec (specification)"
            ],
            [
              "Blend",
              "parts of two words joined",
              "malware (malicious + software), pixel (picture + element), emoticon (emotion + icon), bit (binary + digit)"
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "warn",
          "icon": "🔤",
          "title": "a or an?",
          "list": [
            "Choose by the first <b>sound</b>, not the first letter.",
            "<b>an</b> HTML file (/eɪtʃ/), <b>an</b> FAQ page (/ef/), <b>an</b> IT manager (/aɪ/)",
            "<b>a</b> USB cable (/juː/), <b>a</b> URL, <b>a</b> PDF file",
            "Plurals: PCs, URLs (no apostrophe).",
            "In writing, give the full form first: <i>Graphical User Interface (GUI)</i>."
          ]
        }
      ]
    },
    {
      "nav": "Practice: abbreviations",
      "kicker": "Guided practice",
      "title": "Practice: abbreviations",
      "blocks": [
        {
          "t": "sub",
          "html": "A. Full forms",
          "hint": "Write the full form, then tap to check."
        },
        {
          "t": "reveal",
          "cta": "Full form",
          "items": [
            {
              "q": "URL",
              "a": "<b>Uniform Resource Locator</b> (a web address)"
            },
            {
              "q": "GUI",
              "a": "<b>Graphical User Interface</b>"
            },
            {
              "q": "ICT",
              "a": "<b>Information and Communication(s) Technology</b>"
            },
            {
              "q": "OS",
              "a": "<b>Operating System</b>"
            },
            {
              "q": "HTML",
              "a": "<b>HyperText Markup Language</b>"
            },
            {
              "q": "AI",
              "a": "<b>Artificial Intelligence</b>"
            }
          ]
        },
        {
          "t": "sub",
          "html": "B. <i>a</i> or <i>an</i>?",
          "hint": "Say the abbreviation aloud first!"
        },
        {
          "t": "pick",
          "items": [
            {
              "n": 7,
              "q": "___ USB port",
              "options": [
                "a",
                "an"
              ],
              "answer": 0,
              "why": "<b>a</b> USB port: USB starts with the sound /juː/."
            },
            {
              "n": 8,
              "q": "___ HTML page",
              "options": [
                "a",
                "an"
              ],
              "answer": 1,
              "why": "<b>an</b> HTML page: H is said /eɪtʃ/, a vowel sound."
            },
            {
              "n": 9,
              "q": "___ URL",
              "options": [
                "a",
                "an"
              ],
              "answer": 0,
              "why": "<b>a</b> URL: U is said /juː/."
            },
            {
              "n": 10,
              "q": "___ FAQ section",
              "options": [
                "a",
                "an"
              ],
              "answer": 1,
              "why": "<b>an</b> FAQ section: F is said /ef/, a vowel sound."
            },
            {
              "n": 11,
              "q": "___ IT manager",
              "options": [
                "a",
                "an"
              ],
              "answer": 1,
              "why": "<b>an</b> IT manager: I is said /aɪ/."
            },
            {
              "n": 12,
              "q": "___ PDF file",
              "options": [
                "a",
                "an"
              ],
              "answer": 0,
              "why": "<b>a</b> PDF file: P is said /piː/, a consonant sound."
            }
          ]
        }
      ]
    },
    {
      "nav": "Word formation",
      "kicker": "Building blocks",
      "title": "Word formation: building computing words",
      "blocks": [
        {
          "t": "p",
          "html": "Many computing words are built from smaller parts. If you know the parts, you can often guess the meaning."
        },
        {
          "t": "builder",
          "items": [
            {
              "parts": [
                [
                  "un",
                  "prefix"
                ],
                [
                  "install",
                  "root"
                ]
              ],
              "result": "uninstall",
              "meaning": "remove a program from a device"
            },
            {
              "parts": [
                [
                  "re",
                  "prefix"
                ],
                [
                  "boot",
                  "root"
                ]
              ],
              "result": "reboot",
              "meaning": "start a computer again"
            },
            {
              "parts": [
                [
                  "program",
                  "root"
                ],
                [
                  "er",
                  "suffix"
                ]
              ],
              "result": "programmer",
              "meaning": "a person who writes programs"
            },
            {
              "parts": [
                [
                  "inter",
                  "prefix"
                ],
                [
                  "act",
                  "root"
                ],
                [
                  "ive",
                  "suffix"
                ]
              ],
              "result": "interactive",
              "meaning": "the user and the system communicate"
            }
          ]
        },
        {
          "t": "comparelab",
          "mode": "transform",
          "kicker": "Morpheme forge",
          "title": "Watch prefixes change meaning while suffixes change word class",
          "toggleLabel": "Apply affix ⇄",
          "cases": [
            {
              "label": "install → uninstall / installation",
              "goLabel": "Transform word family ⇄",
              "backLabel": "← Back to base verb",
              "before": {
                "tag": "Base verb + prefix (same word class!)",
                "tokens": [
                  { "text": "un-", "role": "aux", "note": "prefix · reverses meaning" },
                  { "text": "install", "role": "verb", "note": "verb root", "sep": "+" },
                  { "text": "uninstall", "role": "subj", "note": "still a verb!", "sep": "→" }
                ],
                "why": "<b>Prefix rule:</b> Adding <i>un-</i> reverses the meaning (remove software), but the word class <b>stays a verb</b>."
              },
              "after": {
                "tag": "Root + suffix (word class changes!)",
                "lanes": [
                  {
                    "label": "Process noun (-ation)",
                    "tone": "rose",
                    "tokens": [
                      { "text": "install", "role": "verb", "note": "verb root" },
                      { "text": "-ation", "role": "obj", "note": "noun suffix · process", "sep": "+" },
                      { "text": "installation", "role": "subj", "note": "noun · the process", "sep": "→" }
                    ]
                  },
                  {
                    "label": "Program / tool noun (-er)",
                    "tone": "blue",
                    "tokens": [
                      { "text": "install", "role": "verb", "note": "verb root" },
                      { "text": "-er", "role": "obj", "note": "noun suffix · tool/program", "sep": "+" },
                      { "text": "installer", "role": "subj", "note": "noun · setup program", "sep": "→" }
                    ]
                  }
                ],
                "why": "<b>Suffix rule:</b> <i>installation</i> names the process (noun); <i>installer</i> names the setup program (noun)."
              }
            },
            {
              "label": "compress → decompress / compression",
              "goLabel": "Switch to noun form ⇄",
              "backLabel": "← Back to verb forms",
              "before": {
                "tag": "Prefix de- reverses the action",
                "tokens": [
                  { "text": "de-", "role": "aux", "note": "prefix · reverse action" },
                  { "text": "compress", "role": "verb", "note": "verb root", "sep": "+" },
                  { "text": "decompress", "role": "subj", "note": "still a verb", "sep": "→" }
                ],
                "why": "<i>compress</i> makes a ZIP file smaller; <i>decompress</i> returns it to full size. Both remain verbs."
              },
              "after": {
                "tag": "Suffix -ion creates the process noun",
                "tokens": [
                  { "text": "compress", "role": "verb", "note": "action verb" },
                  { "text": "-ion", "role": "obj", "note": "noun suffix · process", "sep": "+" },
                  { "text": "compression", "role": "subj", "note": "process noun", "sep": "→" }
                ],
                "why": "Suffix <i>-ion</i> changes the verb into a noun naming the process: <i>file compression</i>."
              }
            },
            {
              "label": "configure → reconfigure / configuration",
              "goLabel": "Shift to noun + adjective ⇄",
              "backLabel": "← Back to prefix verb",
              "before": {
                "tag": "Prefix re- = do again",
                "tokens": [
                  { "text": "re-", "role": "aux", "note": "prefix · again" },
                  { "text": "configure", "role": "verb", "note": "verb · set up options", "sep": "+" },
                  { "text": "reconfigure", "role": "subj", "note": "still a verb", "sep": "→" }
                ],
                "why": "<i>reconfigure</i> means to set up again after a change — still a verb."
              },
              "after": {
                "tag": "Suffixes create noun & adjective",
                "lanes": [
                  {
                    "label": "Noun (-ation)",
                    "tone": "blue",
                    "tokens": [
                      { "text": "configur-", "role": "verb", "note": "verb root" },
                      { "text": "-ation", "role": "obj", "note": "noun suffix", "sep": "+" },
                      { "text": "configuration", "role": "subj", "note": "noun · the settings", "sep": "→" }
                    ]
                  },
                  {
                    "label": "Adjective (-able)",
                    "tone": "rose",
                    "tokens": [
                      { "text": "configur-", "role": "verb", "note": "verb root" },
                      { "text": "-able", "role": "obj", "note": "adjective suffix", "sep": "+" },
                      { "text": "configurable", "role": "subj", "note": "adj · can be customized", "sep": "→" }
                    ]
                  }
                ],
                "why": "<i>-ation</i> creates the noun (<i>check the router configuration</i>); <i>-able</i> creates the adjective (<i>a configurable firewall</i>)."
              }
            }
          ]
        },
        {
          "t": "callout",
          "tone": "info",
          "title": "Four ways to build words",
          "html": "<b>prefixes</b> (<i>reboot</i>) · <b>suffixes</b> (<i>programmer</i>) · <b>compounds</b> (key + board → <i>keyboard</i>) · <b>blends and clippings</b> (<i>malware, app</i>)"
        }
      ]
    },
    {
      "nav": "Prefixes",
      "kicker": "Front of the word",
      "title": "Prefixes: change the meaning",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Prefix",
            "Meaning",
            "Computing examples"
          ],
          "rows": [
            [
              "un-",
              "not; reverse an action",
              "uninstall, unzip, unformatted"
            ],
            [
              "re-",
              "again",
              "restart, reboot, reinstall, refresh"
            ],
            [
              "de-",
              "reverse; remove",
              "decode, decompress, debug"
            ],
            [
              "pre-",
              "before",
              "preview, preinstalled"
            ],
            [
              "inter-",
              "between; connected",
              "Internet, interface, interactive"
            ],
            [
              "multi-",
              "many",
              "multimedia, multitasking, multiplayer"
            ],
            [
              "micro-",
              "very small",
              "microchip, microcontroller"
            ],
            [
              "cyber-",
              "related to computers and the Internet",
              "cybersecurity, cybercrime, cyberattack"
            ],
            [
              "e-",
              "electronic",
              "email, e-commerce, e-learning"
            ],
            [
              "tele-",
              "at a distance",
              "telecommunications, teleconference"
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "Notes",
          "list": [
            "A prefix changes the <b>meaning</b>, not the word class: <i>install</i> (verb) → <i>uninstall</i> (verb).",
            "Hyphen or not? <i>email</i> (usual), <i>e-commerce</i>, <i>e-learning</i>. Check a dictionary."
          ]
        },
        {
          "t": "sub",
          "html": "Split the word"
        },
        {
          "t": "explode",
          "items": [
            {
              "word": "reinstall",
              "parts": [
                [
                  "re",
                  "prefix",
                  "again"
                ],
                [
                  "install",
                  "root",
                  "put a program on a device"
                ]
              ],
              "meaning": "install a program again"
            },
            {
              "word": "multitasking",
              "parts": [
                [
                  "multi",
                  "prefix",
                  "many"
                ],
                [
                  "task",
                  "root",
                  "a job"
                ],
                [
                  "ing",
                  "suffix",
                  "makes a noun"
                ]
              ],
              "meaning": "running many tasks at the same time"
            },
            {
              "word": "microchip",
              "parts": [
                [
                  "micro",
                  "prefix",
                  "very small"
                ],
                [
                  "chip",
                  "root",
                  "an electronic part"
                ]
              ],
              "meaning": "a very small electronic chip"
            },
            {
              "word": "cybersecurity",
              "parts": [
                [
                  "cyber",
                  "prefix",
                  "computers and the Internet"
                ],
                [
                  "security",
                  "root",
                  "protection"
                ]
              ],
              "meaning": "protecting computers, networks and data"
            }
          ]
        }
      ]
    },
    {
      "nav": "Suffixes",
      "kicker": "End of the word",
      "title": "Suffixes: change the word class",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Suffix",
            "Makes a…",
            "Computing examples"
          ],
          "rows": [
            [
              "-er / -or",
              "noun: person or device",
              "user, developer, programmer; printer, scanner"
            ],
            [
              "-ist / -yst",
              "noun: person",
              "specialist, scientist, analyst"
            ],
            [
              "-tion / -sion",
              "noun: process or result",
              "installation, configuration, compression"
            ],
            [
              "-ment",
              "noun: process or result",
              "development, management, deployment"
            ],
            [
              "-ity",
              "noun: quality (status)",
              "security, compatibility, connectivity"
            ],
            [
              "-ware",
              "noun: type of software",
              "software, malware, freeware, firmware"
            ],
            [
              "-ize / -ise",
              "verb: make or become",
              "digitize, optimize, customize"
            ],
            [
              "-able / -ible",
              "adjective: can be done",
              "portable, programmable, compatible"
            ],
            [
              "-al / -ic",
              "adjective",
              "digital, technical, electronic"
            ],
            [
              "-less",
              "adjective: without",
              "[[wireless ≈ cordless::Study guide: <b>wireless</b> is used for signals; <b>cordless</b> for tangible things that have no cord.]]"
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "Notes",
          "list": [
            "<i>-ize</i> (US) and <i>-ise</i> (UK) are both correct. Choose one and be consistent.",
            "<i>-ware</i> nouns are uncountable: <i>some malware</i>, not <span class='bad'>a malware</span>."
          ]
        }
      ]
    },
    {
      "nav": "Word families",
      "kicker": "One root, many forms",
      "title": "Word families",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Verb",
            "Noun (thing / process)",
            "Noun (person / [[agent::<b>Agent:</b> the doer of the action, e.g. an AI which <b>perceives</b> its environment (input), does <b>reasoning</b> and processing, then autonomously <b>executes</b> code.]])",
            "Adjective"
          ],
          "rows": [
            [
              "program",
              "program, programming",
              "programmer",
              "programmable"
            ],
            [
              "install",
              "installation",
              "installer†",
              "installed"
            ],
            [
              "compute",
              "computation",
              "computer",
              "computational"
            ],
            [
              "connect",
              "connection, connectivity",
              "–",
              "connected"
            ],
            [
              "analyse / analyze",
              "analysis",
              "analyst",
              "analytical"
            ],
            [
              "secure",
              "security",
              "–",
              "secure"
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "info",
          "title": "How to use it",
          "list": [
            "Before you write, ask: do I need a <b>verb</b>, a <b>noun</b>, an <b>adjective</b> or a <b>person</b>?",
            "<i>The ___ of the app took five minutes.</i> → after <i>the</i>, we need a noun → <b>installation</b>",
            "†An <i>installer</i> is usually a program that installs software, not a person."
          ]
        }
      ]
    },
    {
      "nav": "Compounds",
      "kicker": "Two words, one meaning",
      "title": "Compounds",
      "blocks": [
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "icon": "🧩",
              "title": "Compound nouns",
              "tone": "blue",
              "list": [
                "noun + noun: <i>keyboard, database, username, password, website, screenshot, e-book, filename / file name</i>",
                "verb + particle → noun: <i>download, upload, backup, login, setup, printout</i>",
                "Spelling varies: one word (<i>database</i>), two words (<i>file name / filename</i>) or hyphen (<i>e-book</i>). Check a dictionary."
              ]
            },
            {
              "icon": "🔗",
              "title": "Compound adjectives",
              "tone": "mint",
              "list": [
                "<i>user-friendly</i> software",
                "<i>open-source</i> code",
                "a <i>high-speed</i> connection",
                "a <i>built-in</i> camera",
                "Use a hyphen before a noun: <i>a user-friendly app</i>."
              ]
            }
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "icon": "🗣️",
          "title": "Pronunciation",
          "html": "Compound nouns are usually stressed on the <b>first</b> part: <b>KEY</b>board, <b>DA</b>tabase, <b>PASS</b>word, <b>WEB</b>site, <b>SCREEN</b>shot."
        }
      ]
    },
    {
      "nav": "Practice: the right form",
      "kicker": "Guided practice",
      "title": "Practice: choose the right form",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Read each sentence.",
            "Decide: do you need a verb, noun, adjective or person?",
            "Write the correct form of the word in brackets."
          ],
          "foot": "<b>Expected output:</b> 8 words, correctly spelled."
        },
        {
          "t": "type",
          "placeholder": "Correct form",
          "items": [
            {
              "q": "A ________ writes and tests code. <i>(program)</i>",
              "answers": [
                "programmer"
              ],
              "why": "<b>programmer</b>: person (<i>-er</i>); double <i>m</i>."
            },
            {
              "q": "The ________ of the new software took ten minutes. <i>(install)</i>",
              "answers": [
                "installation"
              ],
              "why": "<b>installation</b>: noun after <i>the</i> (<i>-ation</i>)."
            },
            {
              "q": "Many cafés offer free ________ Internet access. <i>(wire)</i>",
              "answers": [
                "wireless"
              ],
              "why": "<b>wireless</b>: adjective, without wires (<i>-less</i>)."
            },
            {
              "q": "Please ________ your computer to finish the update. <i>(start)</i>",
              "answers": [
                "restart"
              ],
              "why": "<b>restart</b>: verb, start again (<i>re-</i>)."
            },
            {
              "q": "Strong passwords improve the ________ of your account. <i>(secure)</i>",
              "answers": [
                "security"
              ],
              "why": "<b>security</b>: noun after <i>the</i> (<i>-ity</i>)."
            },
            {
              "q": "This app is not ________ with older phones. <i>(compatibility)</i>",
              "answers": [
                "compatible"
              ],
              "why": "<b>compatible</b>: adjective after <i>is not</i> (<i>-ible</i>)."
            },
            {
              "q": "________ is software that is designed to damage a computer. <i>(malicious + software)</i>",
              "answers": [
                "malware"
              ],
              "why": "<b>Malware</b>: a blend of <i>malicious</i> + <i>software</i>."
            },
            {
              "q": "You need a ________ and a password to log in. <i>(user + name)</i>",
              "answers": [
                "username",
                "user name"
              ],
              "why": "<b>username</b>: a compound noun."
            }
          ]
        }
      ]
    },
    {
      "extra": true,
      "nav": "Word-builder challenge",
      "kicker": "Groups of 3",
      "title": "Word-builder challenge",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "In 2 minutes, build as many real computing words as you can.",
            "Use one prefix and/or one suffix with a root.",
            "Choose two of your words and write one sentence for each.",
            "The group with the most correct words reads its list."
          ],
          "foot": "<b>Expected output:</b> a list of words + two sentences."
        },
        {
          "t": "cards",
          "cols": 3,
          "items": [
            {
              "icon": "◀",
              "title": "Prefixes",
              "tone": "blue",
              "html": "un- · re- · inter- · multi- · cyber- · e-"
            },
            {
              "icon": "●",
              "title": "Roots",
              "tone": "sun",
              "html": "install · load · boot · net · face · act · media · task · security · crime · mail · book · code"
            },
            {
              "icon": "▶",
              "title": "Suffixes",
              "tone": "mint",
              "html": "-er · -ation · -able · -ive · -ing"
            }
          ]
        },
        {
          "t": "reveal",
          "cta": "Show examples",
          "items": [
            {
              "n": "✓",
              "q": "Some words you can build from these blocks",
              "a": "uninstall · reinstall · installer · installation · reload · reboot · Internet · interface · interact · interactive · multimedia · multitask · multitasking · cybersecurity · cybercrime · email · e-book · loading · booting · coding"
            }
          ]
        }
      ]
    },
    {
      "nav": "Glossary",
      "kicker": "Lecture 1.2 glossary",
      "title": "Glossary: core computing terms",
      "blocks": [
        {
          "t": "glossary",
          "plus": true,
          "note": "The terms are from the slides; the Arabic meanings come from the study guide. (C) = countable, (U) = uncountable. Use <b>Test yourself</b> to hide the definitions, then select a term to check it.",
          "items": [
            {
              "term": "information",
              "cls": "noun (U)",
              "def": "data that has meaning for people",
              "ex": "",
              "ar": "معلومات"
            },
            {
              "term": "hardware",
              "cls": "noun (U)",
              "def": "the physical (tangible) parts of a computer system that you can touch",
              "ex": "The lab has new hardware.",
              "ar": "مُعدّات"
            },
            {
              "term": "software",
              "cls": "noun (U)",
              "def": "programs that tell the computer what to do",
              "ex": "We installed new software in the lab.",
              "ar": "برمجيات"
            },
            {
              "term": "program / app",
              "cls": "noun (C)",
              "def": "software that does a particular job",
              "ex": "A web browser is an application.",
              "ar": "برنامج"
            },
            {
              "term": "file",
              "cls": "noun (C)",
              "def": "a named unit of saved data",
              "ex": "Save the file in your “English” folder.",
              "ar": "ملف"
            },
            {
              "term": "folder",
              "cls": "noun (C)",
              "def": "a container for files",
              "ex": "Save the file in your “English” folder.",
              "ar": "مجلد"
            },
            {
              "term": "network",
              "cls": "noun (C)",
              "def": "computers and devices connected in order to share data",
              "ex": "The university network connects all the labs.",
              "ar": "شبكة"
            },
            {
              "term": "the cloud",
              "cls": "noun",
              "def": "storage and services you use over the Internet",
              "ex": "My notes are saved in the cloud.",
              "ar": "سحابة"
            },
            {
              "term": "user",
              "cls": "noun (C)",
              "def": "a person who uses a computer or system",
              "ex": "Every user has a password.",
              "ar": "مُستخدم"
            },
            {
              "term": "device",
              "cls": "noun (C)",
              "def": "a piece of equipment, e.g. a phone, laptop or tablet",
              "ex": "Switch off your devices during the exam.",
              "ar": "جهاز"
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
            "Core terms: <i>hardware, software, data, information, file, network, cloud, user, device</i>.",
            "Uncountable: <i>software, hardware, data, information</i>: no <i>-s</i> and no <i>a/an</i>.",
            "Abbreviations: initialisms (<i>USB</i>), acronyms (<i>GUI</i>), clippings (<i>app</i>), blends (<i>malware</i>). <i>a/an</i> depends on the first sound.",
            "Word formation: prefixes (<i>re-, un-, inter-</i>), suffixes (<i>-er, -tion, -ity, -able, -ware</i>), compounds (<i>keyboard, user-friendly</i>)."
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
              "html": "Write one abbreviation with its full form, one word with a prefix or suffix, and one compound noun. Use one of them in a computing sentence."
            },
            {
              "icon": "🏠",
              "title": "After class",
              "tone": "sun",
              "list": [
                "Add today's words to your glossary, with word families.",
                "Next lecture (1.3): IT study, skills, careers and roles."
              ]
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
      "kicker": "Abbreviations",
      "title": "Abbreviations: four common <em>types</em>",
      "items": [
        [
          "Initialism",
          "letter by letter: <b>USB</b>, CPU, URL, PDF"
        ],
        [
          "Acronym",
          "as one word: <b>GUI</b> (“gooey”), RAM, PIN"
        ],
        [
          "Clipping",
          "a short part of a word: <b>app</b> (application), info"
        ],
        [
          "Blend",
          "parts of two words joined: <b>malware</b> (malicious + software)"
        ]
      ]
    },
    {
      "t": "flip",
      "kicker": "a or an?",
      "title": "The first <em>sound</em>, not the letter",
      "lead": "Choose a or an by the first sound. Say it, then tap.",
      "items": [
        [
          "___ HTML file",
          "an HTML file",
          "H is said /eɪtʃ/: a vowel sound"
        ],
        [
          "___ USB cable",
          "a USB cable",
          "U is said /juː/: a consonant sound"
        ],
        [
          "___ FAQ page",
          "an FAQ page",
          "F is said /ef/: a vowel sound"
        ],
        [
          "___ software",
          "software",
          "uncountable: no -s and no a/an"
        ]
      ]
    },
    {
      "t": "parts",
      "kicker": "Word formation",
      "title": "Building computing <em>words</em>",
      "items": [
        {
          "part": "re-",
          "value": "again",
          "words": "restart, reinstall, refresh"
        },
        {
          "part": "un-",
          "value": "not; reverse an action",
          "words": "uninstall, unzip"
        },
        {
          "part": "inter-",
          "value": "between; connected",
          "words": "Internet, interface"
        },
        {
          "part": "-ware",
          "value": "type of software",
          "words": "malware, freeware, firmware"
        }
      ],
      "note": "Suffixes such as <b>-er, -tion, -ity, -able</b> change the word class; compounds join two words: <i>keyboard, user-friendly</i>."
    },
    {
      "t": "exit",
      "kicker": "Exit question",
      "title": "Which is a <em>blend</em>?",
      "q": "Which abbreviation is a <b>blend</b>?",
      "options": [
        {
          "text": "malware",
          "right": true,
          "why": "Parts of two words joined: <b>mal</b>icious + soft<b>ware</b>."
        },
        {
          "text": "USB",
          "why": "An initialism: said letter by letter."
        },
        {
          "text": "GUI",
          "why": "An acronym: said as one word, “gooey”."
        },
        {
          "text": "app",
          "why": "A clipping: a short part of <i>application</i>."
        }
      ],
      "answer": "Initialisms are said letter by letter, acronyms as one word, clippings are a short part of a word, and blends join parts of two words."
    }
  ],
  "quizSize": 12,
  "quiz": [
    {
      "q": "A sensor saves 23.4, 23.9, 24.1 every minute. When do these numbers become <b>information</b>, in the lecture's sense?",
      "options": [
        "When processing turns them into “The room is warming.”",
        "When a person types every one of the numbers in by hand",
        "As soon as the numbers are saved on the SSD for later",
        "Only when the numbers are printed out on paper"
      ],
      "answer": 0,
      "why": "Data = raw facts with no meaning yet; information = data that has meaning for people, the result of processing (output). Saving or printing raw numbers does not give them meaning.",
      "topic": "data and information"
    },
    {
      "q": "You save an essay, shut the laptop, and open the essay a week later. Which stage of input–process–output–storage explains why it is still there?",
      "options": [
        "output",
        "storage",
        "input",
        "processing"
      ],
      "answer": 1,
      "why": "Storage keeps data for later, on the device or in the cloud. The other stages happen while you are working.",
      "topic": "data and information"
    },
    {
      "q": "The CPU needs a value that is waiting in RAM. Moving it into a CPU register before processing is called…",
      "options": [
        "storing",
        "uploading",
        "fetching",
        "outputting"
      ],
      "answer": 2,
      "why": "Retrieving data from memory into the CPU registers is fetching. Storing keeps data; uploading sends a file to a server.",
      "topic": "data and information"
    },
    {
      "q": "A folder named <i>Projects</i> holds 12 reports. Which statement is right?",
      "options": [
        "Projects is a network; the reports are users.",
        "Projects is a folder; the reports are files.",
        "Projects is a file; the reports are folders.",
        "Projects is a program; the reports are apps."
      ],
      "answer": 1,
      "why": "A folder is a container for files; each report is a named unit of saved data, a file.",
      "topic": "core terms"
    },
    {
      "q": "Which line of an email to the IT team is correct?",
      "options": [
        "Could you send me an information about the new software?",
        "Could you send me some informations about the new software?",
        "Could you send me some information about the new software?",
        "Could you send me some information about the new softwares?"
      ],
      "answer": 2,
      "why": "information and software are uncountable: no a/an and no -s. Use some or a piece of.",
      "topic": "countability"
    },
    {
      "q": "Software is uncountable. Which phrase lets you count it correctly?",
      "options": [
        "two pieces of software",
        "two pieces of softwares",
        "two softwares",
        "two software"
      ],
      "answer": 0,
      "why": "Count an uncountable noun with a piece of: two pieces of software (or two programs). The noun itself never takes -s.",
      "topic": "countability"
    },
    {
      "q": "Your files are kept on a remote server and you open them from any device. Which phrase describes this?",
      "options": [
        "enter data to the website",
        "store data in the cloud",
        "save data in the network",
        "make a download of data"
      ],
      "answer": 1,
      "why": "the cloud = storage and services you use over the Internet. make a download is not natural (use the verb download), and we enter data, not enter to.",
      "topic": "collocations"
    },
    {
      "q": "A student reads GUI aloud as “G-U-I”. What does the lecture say?",
      "options": [
        "It is a clipping, a short part of “guide”.",
        "It needs an apostrophe in writing: GUI's.",
        "It must always be written in small letters.",
        "It is usually said as one word: “gooey”."
      ],
      "answer": 3,
      "why": "GUI is an acronym, said as one word (/ˈɡuːi/). Initialisms such as USB are said letter by letter.",
      "topic": "abbreviations"
    },
    {
      "q": "You use “SaaS” in a report for managers. What does the writing rule say?",
      "options": [
        "Write it in small letters so it reads easily: saas.",
        "Never use abbreviations in a report for managers.",
        "Give the full form first: Software as a Service (SaaS).",
        "Add an apostrophe to make it clearer: SaaS's."
      ],
      "answer": 2,
      "why": "In writing, give the full form the first time, with the abbreviation in brackets; after that the short form is fine.",
      "topic": "abbreviations"
    },
    {
      "q": "Classify <b>HDMI · ROM · spec · bit</b>, in that order.",
      "options": [
        "initialism · acronym · clipping · blend",
        "acronym · acronym · clipping · compound",
        "acronym · initialism · blend · clipping",
        "initialism · initialism · clipping · blend"
      ],
      "answer": 0,
      "why": "HDMI is said letter by letter; ROM as one word; spec is a short part of specification; bit = binary + digit, a blend.",
      "topic": "abbreviations"
    },
    {
      "q": "“___ HDMI port and ___ NVMe drive.”",
      "options": [
        "an · a",
        "a · a",
        "a · an",
        "an · an"
      ],
      "answer": 3,
      "why": "Choose by the first sound: H is said /eɪtʃ/ and N is said /en/, both vowel sounds, so an for both.",
      "topic": "a or an"
    },
    {
      "q": "A student writes “an USB cable” and “a FAQ page”. Which rule did they break?",
      "options": [
        "They used British rules instead of American ones.",
        "They forgot that abbreviations take no article.",
        "They should write the full form before a or an.",
        "They chose by the first letter, not the first sound."
      ],
      "answer": 3,
      "why": "USB starts with the sound /juː/ (a USB); FAQ starts with /ef/ (an FAQ). The letter does not decide; the sound does.",
      "topic": "a or an"
    },
    {
      "q": "A ZIP file must be made full size again before you can open it. Which verb?",
      "options": [
        "precompress",
        "decompress",
        "miscompress",
        "recompress"
      ],
      "answer": 1,
      "why": "de- = reverse or remove: decompress undoes compression. re- would compress it again.",
      "topic": "prefixes"
    },
    {
      "q": "Windows came already installed on the laptop at the factory. Which word describes it?",
      "options": [
        "reinstalled",
        "preinstalled",
        "uninstalled",
        "interinstalled"
      ],
      "answer": 1,
      "why": "pre- = before: preinstalled. reinstalled = installed again; uninstalled = removed.",
      "topic": "prefixes"
    },
    {
      "q": "install → uninstall. What does the prefix <b>not</b> change?",
      "options": [
        "the meaning",
        "the spelling",
        "the word class",
        "the first sound"
      ],
      "answer": 2,
      "why": "A prefix changes the meaning but not the word class: both install and uninstall are verbs. A suffix changes the class.",
      "topic": "prefixes"
    },
    {
      "q": "“The app needs full ___ with Android 12.” (compatible)",
      "options": [
        "compatibly",
        "compatible",
        "compatibility",
        "compatibleness"
      ],
      "answer": 2,
      "why": "After needs full we need a noun; -ity makes a noun of quality: compatibility.",
      "topic": "suffixes"
    },
    {
      "q": "“The ___ of the data took an hour, and the ___ wrote a report.” (analyse)",
      "options": [
        "analyst · analysis",
        "analyse · analyst",
        "analysis · analyst",
        "analysis · analyser"
      ],
      "answer": 2,
      "why": "The process is the analysis; the person is the analyst (-yst). analyse is the verb.",
      "topic": "suffixes"
    },
    {
      "q": "Which is written correctly before a noun?",
      "options": [
        "a user-friendly app",
        "a userfriendly app",
        "an user-friendly app",
        "a user friendly app"
      ],
      "answer": 0,
      "why": "A compound adjective takes a hyphen before a noun; and user starts with /juː/, so a, not an.",
      "topic": "compounds"
    },
    {
      "topic": "collocations",
      "q": "Which sentence uses the right collocation?",
      "options": [
        "Enter to the website to download the form.",
        "I made a download of the file last night.",
        "Double-click the icon to run the program.",
        "Let's do the program and check the result."
      ],
      "answer": 2,
      "why": "We run (or launch) a program; we go to a website; we use the verb download, not make a download."
    },
    {
      "topic": "core terms",
      "q": "Which sentence uses the core terms correctly?",
      "options": [
        "A web browser is an application, a kind of software.",
        "A web browser is hardware that you can see on screen.",
        "A web browser is a device that stores files in the cloud.",
        "A web browser is a network that connects the labs."
      ],
      "answer": 0,
      "why": "A web browser is an application: software that does a particular job. Hardware is the physical parts you can touch."
    },
    {
      "topic": "compounds",
      "q": "How do you say database?",
      "options": [
        "daTAbase",
        "dataBASE",
        "DAtabase",
        "with equal stress on each part"
      ],
      "answer": 2,
      "why": "Compound nouns are usually stressed on the first part: KEYboard, DAtabase, PASSword."
    },
    {
      "topic": "countability",
      "q": "Which sentence is correct?",
      "options": [
        "The new hardwares are very fast.",
        "The new hardware is very fast.",
        "The new hardwares is very fast.",
        "The new hardware are very fast."
      ],
      "answer": 1,
      "why": "hardware is uncountable: no -s, and the verb is singular (is)."
    },
    {
      "topic": "abbreviations",
      "q": "Which pair are both blends?",
      "options": [
        "malware and pixel",
        "emoticon and admin",
        "GUI and PIN",
        "USB and PDF"
      ],
      "answer": 0,
      "why": "malware = malicious + software; pixel = picture + element. emoticon is a blend, but admin is a clipping; GUI and PIN are acronyms; USB and PDF are initialisms."
    },
    {
      "topic": "prefixes",
      "q": "Which word has the prefix that means at a distance?",
      "options": [
        "interface",
        "teleconference",
        "multimedia",
        "microcontroller"
      ],
      "answer": 1,
      "why": "tele- = at a distance (telecommunications, teleconference). inter- = between; multi- = many; micro- = very small."
    },
    {
      "q": "A greenhouse sensor records <code>24.1, 24.8, 25.6</code> every minute in RAM. The CPU fetches the values, checks them against a limit, and displays: <i>“Warning: room warming — fan switched on.”</i> How are the raw numbers <code>24.1, 24.8, 25.6</code> distinguished from the message shown on screen?",
      "options": [
        "The raw numbers are information in storage; the warning message is unprocessed input data.",
        "The raw numbers are input data; the processed warning with meaning is output information.",
        "Both the raw numbers and the warning message are uncountable hardware specifications.",
        "The raw numbers are output files; the warning message is a folder fetched from the cloud."
      ],
      "answer": 1,
      "why": "Unprocessed numbers stored in memory are raw data; once the CPU processes them into a meaningful warning with context, the result is information (Input → Processing → Output).",
      "topic": "data and information"
    },
    {
      "q": "A student drafts an email to the university helpdesk: <i>“Hello, I bought a new hardware and installed two new softwares, but I need an information about the Wi-Fi setup.”</i> Why are all three noun phrases (<i>a new hardware</i>, <i>two new softwares</i>, <i>an information</i>) grammatically wrong?",
      "options": [
        "Hardware, software, and information are plural nouns that require plural verbs without articles.",
        "Hardware, software, and information are uncountable nouns that never take 'a/an' or a plural '-s'.",
        "Hardware and software are countable nouns, whereas information must always be written in capitals.",
        "Hardware, software, and information are clippings that can only be counted with the prefix 'multi-'."
      ],
      "answer": 1,
      "why": "In computing English, “hardware”, “software”, “information”, “data”, and “equipment” are uncountable: they never take “a/an” or a plural “-s”, and are counted with phrases like “a piece of hardware” or “two programs/apps”.",
      "topic": "countability"
    },
    {
      "q": "Which row gives an example of each abbreviation type in the exact order: <b>initialism · acronym · clipping · blend</b>?",
      "options": [
        "GUI · USB · malware · app",
        "HTML · URL · bit · info",
        "CPU · RAM · spec · malware",
        "PIN · ROM · netiquette · tech"
      ],
      "answer": 2,
      "why": "CPU is an initialism (spoken letter by letter), RAM is an acronym (spoken as a single word), “app” is a clipping of “application”, and “pixel” is a blend of “picture” + “element”.",
      "topic": "abbreviations"
    },
    {
      "q": "Which sequence of articles fills the four blanks accurately: <i>“___ HTML file, ___ USB cable, ___ FAQ page, and ___ SSD drive”</i>?",
      "options": [
        "a · an · a · a",
        "an · a · a · an",
        "a · an · an · a",
        "an · a · an · an"
      ],
      "answer": 3,
      "why": "Choose “a” or “an” by the first spoken sound: HTML (/eɪtʃ/), FAQ (/ɛf/), and SSD (/ɛs/) begin with vowel sounds so they take “an”; USB (/juː/) begins with a consonant /j/ sound so it takes “a”.",
      "topic": "a or an"
    },
    {
      "q": "Look at these four sentences containing word-family forms and compound modifiers:<br>1. <i>The technician had to reconfigure the router after the power cut.</i><br>2. <i>We downloaded a user-friendly app that is fully compatible with Android.</i><br>3. <i>The data analyst completed her analyse and sent the configuration file.</i><br>4. <i>Windows came preinstalled, so the installation took only a few minutes.</i><br>Which sentence contains a word-family error, and how must it be corrected?",
      "options": [
        "Sentence 1: change the verb 'reconfigure' to the noun 'reconfiguration' after 'had to'.",
        "Sentence 2: remove the hyphen in 'user-friendly' because it stands right before a noun.",
        "Sentence 3: change the verb 'analyse' to the noun 'analysis' after the possessive 'her'.",
        "Sentence 4: change 'preinstalled' to 'uninstalled' because prefixes must change word class."
      ],
      "answer": 2,
      "why": "After the possessive determiner “her”, a noun is required: “analysis” (noun), not “analyse” (verb). The other three sentences use “reconfigure”, “user-friendly”, and “preinstalled / installation” accurately.",
      "topic": "suffixes"
    },
    {
      "q": "A student writes: <i>“Adding the prefix <b>un-</b> to the verb <b>install</b> creates the adjective <b>uninstall</b>, whereas adding the suffix <b>-er</b> creates the adverb <b>installer</b>.”</i> What are the real grammatical roles of prefixes and suffixes here?",
      "options": [
        "Prefixes like 'un-' reverse meaning without changing word class; suffixes like '-er' change the verb into a noun.",
        "Prefixes like 'un-' always turn verbs into nouns; suffixes like '-er' reverse meaning without changing word class.",
        "Both 'un-' and '-er' change the verb 'install' into uncountable adjectives that must always take a hyphen before nouns.",
        "Neither prefixes nor suffixes can attach to computing verbs unless the root word is first shortened into an acronym."
      ],
      "answer": 0,
      "why": "A prefix changes a word's meaning while keeping its word class (“install” verb → “uninstall” verb, opposite action), whereas a suffix changes its word class (“install” verb → “installer” noun, the thing/program that installs).",
      "topic": "prefixes"
    }
  ]
};
