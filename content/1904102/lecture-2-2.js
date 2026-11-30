window.LECTURE = {
  "code": "2.2",
  "week": 2,
  "guide": true,
  "short": "Describing components and their functions",
  "title": "Describing computer components and their functions",
  "intro": "You know the names of the parts. Now say what each one does, define it in one sentence, describe where it is, and write a clear technical description.",
  "words": [
    "is used to…",
    "processes",
    "a device that…",
    "is mounted on",
    "stores",
    "allows users to…",
    "supplies",
    "is connected to"
  ],
  "outcomes": [
    "<b>Use</b> five sentence patterns to describe the function of a component.",
    "<b>Choose</b> accurate verbs for functions: <i>process, store, display, supply, connect…</i>",
    "<b>Define</b> a component with a relative clause: <i>An SSD is a storage device that…</i>",
    "<b>Describe</b> where a component is and how it is connected.",
    "<b>Write</b> a structured technical description (90–120 words) and present it orally."
  ],
  "prev": {
    "href": "../lecture-2-1/",
    "label": "Lecture 2.1"
  },
  "next": {
    "href": "../lecture-2-3/",
    "label": "Lecture 2.3"
  },
  "scenes": [
    {
      "extra": true,
      "nav": "Warm-up",
      "kicker": "Warm-up",
      "title": "Explain it to a non-specialist",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Choose one internal component: <b>CPU, RAM, NVMe SSD, GPU</b> or <b>PSU</b>.",
            "Explain what it does in two sentences, for someone who is not an IT student.",
            "Your partner asks one follow-up question to check the explanation."
          ]
        },
        {
          "t": "sub",
          "html": "Think about"
        },
        {
          "t": "list",
          "items": [
            "Which words will a non-specialist <b>not</b> understand?",
            "Can you use a comparison? (<i>RAM is like a desk…</i>)",
            "Does your explanation say what it <b>does</b>, not only what it <b>is</b>?"
          ]
        }
      ]
    },
    {
      "nav": "Five function patterns",
      "kicker": "Language focus",
      "title": "Five patterns for describing function",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Pattern",
            "Example"
          ],
          "rows": [
            [
              "X + verb (present simple)",
              "The CPU <b>processes</b> instructions."
            ],
            [
              "X is used to + verb",
              "A scanner <b>is used to copy</b> documents."
            ],
            [
              "X is used for + verb-ing",
              "A scanner <b>is used for copying</b> documents."
            ],
            [
              "The function of X is to + verb",
              "<b>The function of</b> RAM <b>is to hold</b> data temporarily."
            ],
            [
              "X allows / enables users to + verb",
              "A webcam <b>allows users to make</b> video calls."
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "warn",
          "icon": "🧠",
          "title": "Grammar check",
          "list": [
            "Use the <b>present simple</b>: it describes what a part always does.",
            "Singular subject → verb + <i>-s</i>: <i>The fan cool<b>s</b> the CPU.</i>",
            "<i>used <b>to</b></i> + verb · <i>used <b>for</b></i> + -ing",
            "Not the same as <i>I used to play football</i> (a past habit)."
          ]
        },
        {
          "t": "comparelab",
          "mode": "transform",
          "title": "Defining a component & describing function",
          "toggleLabel": "Switch pattern ⇄",
          "cases": [
            {
              "label": "SSD (storage device)",
              "goLabel": "Switch to 'is used to / for' ⇄",
              "backLabel": "← Back to definition formula",
              "before": {
                "tag": "A/An + term + is a/an + class + that / which + function",
                "tokens": [
                  {
                    "text": "An SSD",
                    "role": "subj",
                    "note": "A/An + term"
                  },
                  {
                    "text": "is a storage device",
                    "role": "aux",
                    "note": "is a/an + class"
                  },
                  {
                    "text": "that",
                    "role": "verb",
                    "note": "that / which"
                  },
                  {
                    "text": "uses flash memory.",
                    "role": "obj",
                    "note": "function"
                  }
                ],
                "why": "<b>The definition formula:</b> <i>A/An + term + is a/an + class + that / which + function</i>. Class word: <b>a storage device</b>."
              },
              "after": {
                "tag": "X is used to + verb · X is used for + verb-ing",
                "lanes": [
                  {
                    "label": "used to + verb",
                    "tone": "blue",
                    "tokens": [
                      { "text": "An SSD", "role": "subj", "note": "X" },
                      { "text": "is used to", "role": "aux", "note": "used to" },
                      { "text": "store", "role": "verb", "note": "verb" },
                      { "text": "data using flash memory.", "role": "obj", "note": "function" }
                    ]
                  },
                  {
                    "label": "used for + verb-ing",
                    "tone": "rose",
                    "tokens": [
                      { "text": "An SSD", "role": "subj", "note": "X" },
                      { "text": "is used for", "role": "aux", "note": "used for" },
                      { "text": "storing", "role": "verb", "note": "verb-ing" },
                      { "text": "data using flash memory.", "role": "obj", "note": "function" }
                    ]
                  }
                ],
                "why": "<i>used <b>to</b></i> + verb · <i>used <b>for</b></i> + <i>-ing</i>."
              }
            },
            {
              "label": "Monitor (output device)",
              "goLabel": "Switch to 'is used to / for' ⇄",
              "backLabel": "← Back to definition formula",
              "before": {
                "tag": "A/An + term + is a/an + class + that / which + function",
                "tokens": [
                  {
                    "text": "A monitor",
                    "role": "subj",
                    "note": "A/An + term"
                  },
                  {
                    "text": "is an output device",
                    "role": "aux",
                    "note": "is a/an + class"
                  },
                  {
                    "text": "that",
                    "role": "verb",
                    "note": "that / which"
                  },
                  {
                    "text": "displays images.",
                    "role": "obj",
                    "note": "function"
                  }
                ],
                "why": "<b>The definition formula:</b> <i>A/An + term + is a/an + class + that / which + function</i>. Class word: <b>an output device</b>."
              },
              "after": {
                "tag": "X is used to + verb · X is used for + verb-ing",
                "lanes": [
                  {
                    "label": "used to + verb",
                    "tone": "blue",
                    "tokens": [
                      { "text": "A monitor", "role": "subj", "note": "X" },
                      { "text": "is used to", "role": "aux", "note": "used to" },
                      { "text": "display", "role": "verb", "note": "verb" },
                      { "text": "images.", "role": "obj", "note": "function" }
                    ]
                  },
                  {
                    "label": "used for + verb-ing",
                    "tone": "rose",
                    "tokens": [
                      { "text": "A monitor", "role": "subj", "note": "X" },
                      { "text": "is used for", "role": "aux", "note": "used for" },
                      { "text": "displaying", "role": "verb", "note": "verb-ing" },
                      { "text": "images.", "role": "obj", "note": "function" }
                    ]
                  }
                ],
                "why": "<i>used <b>to</b></i> + verb · <i>used <b>for</b></i> + <i>-ing</i>."
              }
            },
            {
              "label": "Motherboard (circuit board)",
              "goLabel": "Switch to 'The function of X is to' ⇄",
              "backLabel": "← Back to definition formula",
              "before": {
                "tag": "A/An + term + is a/an + class + that / which + function",
                "tokens": [
                  {
                    "text": "The motherboard",
                    "role": "subj",
                    "note": "term"
                  },
                  {
                    "text": "is a circuit board",
                    "role": "aux",
                    "note": "is a/an + class"
                  },
                  {
                    "text": "which",
                    "role": "verb",
                    "note": "that / which"
                  },
                  {
                    "text": "connects all the parts.",
                    "role": "obj",
                    "note": "function"
                  }
                ],
                "why": "<b>The definition formula:</b> <i>A/An + term + is a/an + class + that / which + function</i>. Class word: <b>a circuit board</b>."
              },
              "after": {
                "tag": "The function of X is to + verb",
                "tokens": [
                  {
                    "text": "The function of",
                    "role": "aux",
                    "note": "The function of"
                  },
                  {
                    "text": "the motherboard",
                    "role": "subj",
                    "note": "X"
                  },
                  {
                    "text": "is to connect",
                    "role": "verb",
                    "note": "is to + verb"
                  },
                  {
                    "text": "all the parts.",
                    "role": "obj",
                    "note": "function"
                  }
                ],
                "why": "<b>The function of X is to + verb</b>: <i>The function of the motherboard is to connect all the parts.</i>"
              }
            }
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
              "q": "A projector is used ___ images on a wall or screen.",
              "options": [
                "to display",
                "to displays",
                "to displaying",
                "display"
              ],
              "answer": 0,
              "why": "<i>is used to</i> + verb (or <i>is used for displaying</i>)."
            },
            {
              "q": "A microphone is used for ___ sound.",
              "options": [
                "record",
                "to record",
                "recording"
              ],
              "answer": 2,
              "why": "<i>is used for</i> + <b>-ing</b>."
            },
            {
              "q": "The function of the fan is ___ the CPU.",
              "options": [
                "cools",
                "to cool",
                "cooling for"
              ],
              "answer": 1,
              "why": "<i>The function of X is to</i> + verb."
            }
          ]
        }
      ]
    },
    {
      "nav": "Verbs for functions",
      "kicker": "Vocabulary",
      "title": "Verbs for functions",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Verb",
            "Typical component",
            "Example"
          ],
          "rows": [
            [
              "process",
              "CPU",
              "The CPU processes data and instructions."
            ],
            [
              "store",
              "SSD, hard disk drive",
              "An SSD stores files permanently."
            ],
            [
              "hold",
              "RAM",
              "RAM holds data while programs are running."
            ],
            [
              "display",
              "monitor",
              "The monitor displays text and images."
            ],
            [
              "connect",
              "motherboard, cable",
              "The motherboard connects all the components."
            ],
            [
              "supply",
              "power supply unit",
              "The PSU supplies power to the components."
            ],
            [
              "convert",
              "power supply unit",
              "The PSU converts AC from the wall socket into DC."
            ],
            [
              "cool",
              "[[fan, heat sink::<b>Heat sink:</b> absorbs heat from the processor. <b>Fan:</b> dissipates heat (<span lang='ar' dir='rtl'>تبديد</span>), causing its intensity to gradually diminish.]]",
              "The fan cools the CPU."
            ],
            [
              "transfer",
              "USB cable, port",
              "A USB cable transfers data between devices."
            ]
          ]
        },
        {
          "t": "sub",
          "html": "Choose a component: build its sentence"
        },
        {
          "t": "describe",
          "key": "present simple: a singular subject takes verb + <i>-s</i>",
          "items": [
            {
              "icon": "🧠",
              "name": "CPU",
              "say": "The CPU [processes:v] data and instructions."
            },
            {
              "icon": "💾",
              "name": "SSD",
              "say": "An SSD [stores:v] files permanently."
            },
            {
              "icon": "🧮",
              "name": "RAM",
              "say": "RAM [holds:v] data while programs are running."
            },
            {
              "icon": "🖥️",
              "name": "Monitor",
              "say": "The monitor [displays:v] text and images."
            },
            {
              "icon": "🔌",
              "name": "Motherboard",
              "say": "The motherboard [connects:v] all the components."
            },
            {
              "icon": "⚡",
              "name": "PSU: power",
              "say": "The PSU [supplies:v] power [to:p] the components."
            },
            {
              "icon": "🔁",
              "name": "PSU: AC → DC",
              "say": "The PSU [converts:v] AC [from:p] the wall socket [into:p] DC."
            },
            {
              "icon": "🌀",
              "name": "Fan",
              "say": "The fan [cools:v] the CPU."
            },
            {
              "icon": "🔗",
              "name": "USB cable",
              "say": "A USB cable [transfers:v] data [between:p] devices."
            }
          ]
        }
      ]
    },
    {
      "nav": "Defining a component",
      "kicker": "The definition formula",
      "title": "Defining a component",
      "blocks": [
        {
          "t": "builder",
          "key": [
            [
              "A/An + term",
              "root"
            ],
            [
              "is a/an + class",
              "prefix"
            ],
            [
              "that / which + function",
              "suffix"
            ]
          ],
          "items": [
            {
              "parts": [
                [
                  "An SSD",
                  "root"
                ],
                [
                  "is a storage device",
                  "prefix"
                ],
                [
                  "that uses flash memory.",
                  "suffix"
                ]
              ]
            },
            {
              "parts": [
                [
                  "A monitor",
                  "root"
                ],
                [
                  "is an output device",
                  "prefix"
                ],
                [
                  "that displays images.",
                  "suffix"
                ]
              ]
            },
            {
              "parts": [
                [
                  "The motherboard",
                  "root"
                ],
                [
                  "is a circuit board",
                  "prefix"
                ],
                [
                  "which connects all the parts.",
                  "suffix"
                ]
              ]
            }
          ]
        },
        {
          "t": "callout",
          "tone": "info",
          "icon": "🧪",
          "title": "The definition formula",
          "html": "<b>A/An + term</b> + <b>is a/an + class</b> + <b>that / which + function</b>"
        },
        {
          "t": "sub",
          "html": "Class words (general nouns)"
        },
        {
          "t": "chips",
          "items": [
            "an input device / an output device",
            "a storage device",
            "a component",
            "a circuit board",
            "a processor",
            "a peripheral"
          ]
        }
      ]
    },
    {
      "nav": "Find the error",
      "kicker": "Accuracy check",
      "title": "Accuracy check: find and correct the error",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Each sentence has one error.",
            "Find it and correct it.",
            "Name the rule: verb form, agreement, preposition…"
          ],
          "foot": "<b>Expected output:</b> six corrected sentences + the rule for each. Correct each one first, then tap to compare."
        },
        {
          "t": "reveal",
          "cta": "Show correction",
          "items": [
            {
              "q": "<span class='bad' style='text-decoration:none'>A printer is a device that it prints documents.</span>",
              "a": "<b>A printer is a device that prints documents.</b> Rule: the pronoun <i>it</i> is [[redundant::Arabic: <span lang='ar' dir='rtl'>زائد عن الحاجة</span>]]; <i>that</i> already refers to the printer."
            },
            {
              "q": "<span class='bad' style='text-decoration:none'>The CPU the main processor of the computer.</span>",
              "a": "<b>The CPU is the main processor of the computer.</b> Rule: every sentence needs a verb (here, <i>is</i>)."
            },
            {
              "q": "<span class='bad' style='text-decoration:none'>The keyboard allow users to enter text.</span>",
              "a": "<b>The keyboard allows users to enter text.</b> Rule: agreement — singular subject → verb + <i>-s</i>."
            },
            {
              "q": "<span class='bad' style='text-decoration:none'>A webcam is used for make video calls.</span>",
              "a": "<b>A webcam is used for making video calls.</b> (Also correct: <i>is used to make</i>.) Rule: <i>used for</i> + -ing."
            },
            {
              "q": "<span class='bad' style='text-decoration:none'>RAM is store data while programs are running.</span>",
              "a": "<b>RAM stores data while programs are running.</b> (Also correct: <i>RAM is used to store data…</i>) Rule: verb form — present simple, no <i>is</i> before the verb."
            },
            {
              "q": "<span class='bad' style='text-decoration:none'>The SSD connected to the motherboard.</span>",
              "a": "<b>The SSD is connected to the motherboard.</b> Rule: passive = <i>be</i> + past participle."
            }
          ]
        },
        {
          "t": "p",
          "html": "<small><i>These corrections match the ones given in the Quiz 1 study guide.</i></small>"
        },
        {
          "t": "sub",
          "html": "Your turn: four new sentences"
        },
        {
          "t": "surgery",
          "items": [
            {
              "text": "The fan cool the CPU.",
              "wrong": "cool",
              "fix": "cools",
              "why": "Agreement: a singular subject takes verb + <i>-s</i>."
            },
            {
              "text": "A projector is used for show images on a screen.",
              "wrong": "show",
              "fix": "showing",
              "why": "<i>used for</i> + <i>-ing</i> (or <i>is used to show</i>)."
            },
            {
              "text": "The monitor is display text and images.",
              "wrong": "is display",
              "fix": "displays",
              "why": "Present simple: no <i>is</i> before the verb."
            },
            {
              "text": "The RAM modules inserted into slots on the motherboard.",
              "wrong": "inserted",
              "fix": "are inserted",
              "why": "Passive: <i>are</i> + past participle. The modules do not insert themselves."
            }
          ]
        }
      ]
    },
    {
      "nav": "Where is it?",
      "kicker": "Location and connection",
      "title": "Inside the system unit: where is it?",
      "blocks": [
        {
          "t": "unit",
          "items": [
            {
              "k": "cpu",
              "title": "CPU + cooler",
              "html": "The CPU <b>is mounted on</b> the motherboard."
            },
            {
              "k": "ram",
              "title": "RAM slots",
              "html": "The RAM modules <b>are inserted into</b> slots next to the CPU."
            },
            {
              "k": "ssd",
              "title": "M.2 SSD",
              "html": "The SSD <b>is located</b> below the CPU."
            },
            {
              "k": "gpu",
              "title": "Graphics card (GPU)",
              "html": "The graphics card <b>is connected to</b> the motherboard."
            },
            {
              "k": "psu",
              "title": "Power supply unit (PSU)",
              "html": "The power supply unit is <b>at the top of</b> the case."
            },
            {
              "k": "mb",
              "title": "Motherboard",
              "html": "The motherboard connects all the components."
            },
            {
              "k": "fan",
              "title": "Fan",
              "html": "The fan cools the CPU."
            },
            {
              "k": "ports",
              "title": "Ports",
              "html": "They connect peripherals (USB, HDMI, audio)."
            }
          ]
        },
        {
          "t": "callout",
          "tone": "info",
          "title": "Passive",
          "html": "<b>be + past participle</b>: <i>is connected, are inserted</i>."
        }
      ]
    },
    {
      "nav": "Model description",
      "kicker": "Reading · Individual",
      "title": "Reading: a model technical description",
      "blocks": [
        {
          "t": "reading",
          "label": "Model description (original, written for this course)",
          "paras": [
            "<span class='pn'>1</span>An NVMe SSD (solid-state drive) is a storage device that uses flash memory to store data permanently. It connects to the computer through the PCIe interface, which makes it much faster than older SATA drives.",
            "<span class='pn'>2</span>A typical M.2 NVMe SSD is a small, thin circuit board, about 22 mm wide and 80 mm long. It has no moving parts, so it is silent and more resistant to shock than a hard disk drive. Some models have a metal heat sink on top to keep them cool.",
            "<span class='pn'>3</span>It is inserted into an M.2 slot on the motherboard and held in place by a small screw.",
            "<span class='pn'>4</span>Its main function is to store the operating system, programs and user files. Because it can read and write data several times faster than a SATA SSD, the computer starts quickly and large files open almost immediately."
          ]
        },
        {
          "t": "sub",
          "html": "A. What is the job of each paragraph?"
        },
        {
          "t": "pick",
          "items": [
            {
              "n": "[1]",
              "q": "Paragraph 1",
              "options": [
                "Function: what does it do?",
                "Definition: what is it?",
                "Location: where is it?",
                "Features: what does it look like?"
              ],
              "answer": 1,
              "why": "It defines the term: <i>An NVMe SSD is a storage device that…</i>"
            },
            {
              "n": "[2]",
              "q": "Paragraph 2",
              "options": [
                "Function: what does it do?",
                "Definition: what is it?",
                "Location: where is it?",
                "Features: what does it look like?"
              ],
              "answer": 3,
              "why": "It describes size, shape and features: small, thin, no moving parts, a heat sink."
            },
            {
              "n": "[3]",
              "q": "Paragraph 3",
              "options": [
                "Function: what does it do?",
                "Definition: what is it?",
                "Location: where is it?",
                "Features: what does it look like?"
              ],
              "answer": 2,
              "why": "It says where the SSD is: in an M.2 slot on the motherboard."
            },
            {
              "n": "[4]",
              "q": "Paragraph 4",
              "options": [
                "Function: what does it do?",
                "Definition: what is it?",
                "Location: where is it?",
                "Features: what does it look like?"
              ],
              "answer": 0,
              "why": "<i>Its main function is to store…</i>"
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
              "q": "Find two passive verbs.",
              "a": "<i>is inserted</i> and <i>(is) held</i> — both in paragraph 3: <i>It <b>is inserted</b> into an M.2 slot … and <b>held</b> in place by a small screw.</i>"
            },
            {
              "q": "Find a word that means <i>forever, not temporary</i>.",
              "a": "<b>permanently</b> (paragraph 1: <i>to store data permanently</i>)."
            },
            {
              "q": "Give two reasons why an NVMe SSD is fast or reliable.",
              "a": "<b>Fast:</b> it connects through the PCIe interface and reads and writes data several times faster than a SATA SSD. <b>Reliable:</b> it has no moving parts, so it is more resistant to shock than a hard disk drive."
            }
          ]
        },
        {
          "t": "p",
          "html": "<small><i>These answers match the ones given in the Quiz 1 study guide.</i></small>"
        }
      ]
    },
    {
      "nav": "Complete the descriptions",
      "kicker": "Guided practice",
      "title": "Practice: complete the descriptions",
      "blocks": [
        {
          "t": "p",
          "html": "Write the correct form of the word in brackets, or choose the correct word. Check with your partner: is the verb correct?"
        },
        {
          "t": "type",
          "placeholder": "Correct form",
          "items": [
            {
              "q": "The power supply unit ________ electricity to all the components. <i>(supply)</i>",
              "answers": [
                "supplies"
              ],
              "why": "<b>supplies</b>: singular subject; <i>y → ies</i>."
            },
            {
              "q": "A graphics card is used ________ images and video. <i>(process)</i>",
              "answers": [
                "to process",
                "for processing"
              ],
              "why": "<b>to process</b> (also correct: <i>for processing</i>)."
            },
            {
              "q": "The function of the fan is ________ the CPU. <i>(cool)</i>",
              "answers": [
                "to cool"
              ],
              "why": "<b>to cool</b>: <i>the function of X is to</i> + verb."
            },
            {
              "q": "A microphone allows users ________ their voice. <i>(record)</i>",
              "answers": [
                "to record"
              ],
              "why": "<b>to record</b>: <i>allows users to</i> + verb."
            }
          ]
        },
        {
          "t": "pick",
          "items": [
            {
              "n": 5,
              "q": "RAM is a type of memory ________ holds data temporarily.",
              "options": [
                "that",
                "who",
                "where"
              ],
              "answer": 0,
              "why": "<b>that</b> (or <i>which</i>); <i>who</i> is for people."
            },
            {
              "n": 6,
              "q": "The RAM modules are inserted ________ slots on the motherboard.",
              "options": [
                "into",
                "at",
                "from"
              ],
              "answer": 0,
              "why": "<b>into</b>: movement inside a slot."
            },
            {
              "n": 7,
              "q": "The SSD ________ to the motherboard. <i>(connect, passive)</i>",
              "options": [
                "connects",
                "is connected",
                "connecting",
                "is connecting"
              ],
              "answer": 1,
              "why": "<b>is connected</b>: passive = <i>be</i> + past participle."
            }
          ]
        }
      ]
    },
    {
      "nav": "Writing task",
      "kicker": "Writing task · Individual",
      "title": "Writing task: describe a component",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Choose: <b>CPU cooler, graphics card, power supply unit, DDR5 RAM module</b> or <b>webcam</b>.",
            "Write 90–120 words: <b>definition → features → location → function</b>.",
            "Use three function patterns and one passive."
          ],
          "foot": "<b>Expected output:</b> a 90–120-word description."
        },
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "icon": "🏷️",
              "title": "Class words",
              "tone": "blue",
              "html": "input device · output device · component · circuit board · expansion card"
            },
            {
              "icon": "⚙️",
              "title": "Verbs",
              "tone": "mint",
              "html": "process · supply · display · capture · convert · cool · [[dissipate (heat)::What <b>fans</b> do: they dissipate heat.]] · render"
            },
            {
              "icon": "📍",
              "title": "Location",
              "tone": "sun",
              "html": "is mounted on · is inserted into · is connected to · is built into · is attached to"
            },
            {
              "icon": "✨",
              "title": "Features",
              "tone": "rose",
              "html": "compact · rectangular · lightweight · fan-cooled · external · internal · removable"
            }
          ]
        }
      ]
    },
    {
      "nav": "Guess the component",
      "kicker": "Speaking",
      "title": "Speaking: guess the component",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "A chooses a component but does not say its name.",
            "A describes it in 2–3 sentences: class, location, function.",
            "B guesses. Then swap roles.",
            "Useful language: <i>It's a device that… / It's used to… / It's connected to…</i>"
          ],
          "foot": "<b>Expected output:</b> at least 3 descriptions each."
        },
        {
          "t": "chips",
          "items": [
            "projector",
            "speakers",
            "scanner",
            "touchpad",
            "motherboard",
            "SSD",
            "cache",
            "GPU",
            "fan",
            "microphone",
            "printer",
            "USB flash drive"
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
            "Function patterns: <i>X processes… · is used to… · is used for -ing · the function of X is to… · allows users to…</i>",
            "Definition: <i>A/An <b>term</b> is a/an <b>class</b> that <b>function</b>.</i>",
            "Location and connection: passive: <i>is mounted on, is inserted into, is connected to</i>.",
            "Structure a description: <b>definition → features → location → function</b> in 90–120 words."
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
              "html": "Write two sentences about a component:<br>1. a definition (<i>A/An … is a/an … that …</i>)<br>2. its function (<i>It is used to …</i>)."
            },
            {
              "icon": "🏠",
              "title": "After class",
              "tone": "sun",
              "list": [
                "Revise your 90–120-word description.",
                "Next: 2.3 Reading specifications and comparing devices."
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
      "kicker": "Five function patterns",
      "title": "Say what a part <em>does</em>",
      "items": [
        [
          "X + verb",
          "The CPU <b>processes</b> instructions."
        ],
        [
          "is used to + verb",
          "A scanner <b>is used to copy</b> documents."
        ],
        [
          "is used for + -ing",
          "A scanner <b>is used for copying</b> documents."
        ],
        [
          "The function of X is to…",
          "The function of RAM <b>is to hold</b> data temporarily."
        ],
        [
          "allows users to…",
          "A webcam <b>allows users to make</b> video calls."
        ]
      ]
    },
    {
      "t": "pairs",
      "kicker": "Where is it?",
      "title": "Location in the <em>passive</em>",
      "items": [
        [
          "is mounted on",
          "The CPU is mounted on the motherboard."
        ],
        [
          "are inserted into",
          "The RAM modules are inserted into slots next to the CPU."
        ],
        [
          "is connected to",
          "The graphics card is connected to the motherboard."
        ]
      ]
    },
    {
      "t": "steps",
      "kicker": "A description",
      "title": "Four parts, <em>in order</em>",
      "items": [
        "Definition: <i>A/An term is a/an class that function.</i>",
        "Features",
        "Location",
        "Function"
      ],
      "note": "90–120 words, in the present simple."
    },
    {
      "t": "exit",
      "kicker": "Exit question",
      "title": "Fix the <em>pattern</em>",
      "q": "Which sentence is correct?",
      "options": [
        {
          "text": "A projector is used to display images on a screen.",
          "right": true,
          "why": "<i>is used to</i> + verb."
        },
        {
          "text": "A projector is used to displaying images on a screen.",
          "why": "<i>is used to</i> + verb: <i>is used to display</i>."
        },
        {
          "text": "A projector is used for display images on a screen.",
          "why": "<i>is used for</i> + -ing: <i>is used for displaying</i>."
        },
        {
          "text": "A projector is used display images on a screen.",
          "why": "<i>is used to</i> + verb, with <i>to</i>: <i>is used to display</i>."
        }
      ],
      "answer": "<b>used to</b> + verb, <b>used for</b> + -ing. (Not the same as <i>I used to play football</i>, a past habit.)"
    }
  ],
  "quizSize": 12,
  "quiz": [
    {
      "q": "Which sentence describes a <b>function</b> correctly?",
      "options": [
        "A heat sink is used to absorbing heat from the CPU.",
        "A heat sink is used to absorb heat from the CPU.",
        "A heat sink is used for absorb heat from the CPU.",
        "A heat sink used to absorb heat from the CPU."
      ],
      "answer": 1,
      "why": "is used to + verb (or is used for + -ing). Without is, used to means a past habit.",
      "topic": "function patterns"
    },
    {
      "q": "Which pair is <b>both</b> correct?",
      "options": [
        "is used to storing · is used for store",
        "is used for to store · is used to storing",
        "is used for storing · is used to stores",
        "is used to store · is used for storing"
      ],
      "answer": 3,
      "why": "used to + base verb; used for + -ing. Mixing the two forms is the classic error.",
      "topic": "function patterns"
    },
    {
      "q": "“The function of the GPU ___ images and video.”",
      "options": [
        "is to render",
        "is render",
        "is rendering of",
        "to renders"
      ],
      "answer": 0,
      "why": "The function of X is to + verb.",
      "topic": "function patterns"
    },
    {
      "q": "Pick the correct use of the verb <b>allows</b>.",
      "options": [
        "A touchpad allows to move the pointer.",
        "A touchpad allows users to move the pointer.",
        "A touchpad allows the users move the pointer.",
        "A touchpad allow users to move the pointer."
      ],
      "answer": 1,
      "why": "allows + object + to + verb, and a singular subject takes -s: allows users to move.",
      "topic": "function patterns"
    },
    {
      "q": "Which verb describes what a fan does with heat?",
      "options": [
        "displays",
        "dissipates",
        "supplies",
        "converts"
      ],
      "answer": 1,
      "why": "A heat sink absorbs heat; a fan dissipates it (spreads it away). The PSU supplies and converts power.",
      "topic": "verbs for functions"
    },
    {
      "q": "The PSU turns the wall's AC into DC. Which sentence is accurate?",
      "options": [
        "The PSU converts AC into DC.",
        "The PSU supplies AC into DC.",
        "The PSU converts DC into AC.",
        "The PSU displays AC into DC."
      ],
      "answer": 0,
      "why": "convert X into Y, and the direction is AC (wall) → DC (components). supply takes power to: supplies power to the components.",
      "topic": "verbs for functions"
    },
    {
      "q": "“RAM ___ data while programs are running; an SSD ___ files permanently.”",
      "options": [
        "stores · holds",
        "displays · stores",
        "processes · holds",
        "holds · stores"
      ],
      "answer": 3,
      "why": "RAM holds data temporarily, while it is in use; an SSD stores files permanently.",
      "topic": "verbs for functions"
    },
    {
      "q": "Which sentence follows the definition formula <i>A/An + term + is a/an + class + that + function</i>?",
      "options": [
        "A scanner is an input device that copies documents.",
        "A scanner, it is a device for copy documents.",
        "Scanner is an input device which it copies documents.",
        "A scanner copies documents into the computer."
      ],
      "answer": 0,
      "why": "Term + class (an input device) + that + function. The others leave out the class, repeat the subject with it, or drop the article.",
      "topic": "definitions"
    },
    {
      "q": "Which class word fits a <b>keyboard</b>?",
      "options": [
        "a storage device",
        "a circuit board",
        "an input device",
        "a processor"
      ],
      "answer": 2,
      "why": "A keyboard sends data into the computer: an input device.",
      "topic": "definitions"
    },
    {
      "q": "Which definition of a GPU is <b>too vague</b> to be useful?",
      "options": [
        "A GPU is a component that processes 3D graphics.",
        "A GPU is a thing that does stuff with graphics.",
        "A GPU is a processor that handles images and video.",
        "A GPU is a processor that renders images and video."
      ],
      "answer": 1,
      "why": "thing and does stuff give no class and no clear function. A definition needs a precise class word and a precise verb.",
      "topic": "definitions"
    },
    {
      "q": "“An NVMe SSD is ___ that uses flash memory.” Which class is the most precise?",
      "options": [
        "an output device",
        "a storage device",
        "a processor",
        "a peripheral"
      ],
      "answer": 1,
      "why": "It stores data: a storage device. It sits inside the computer, so it is not a peripheral, and it neither outputs nor processes data.",
      "topic": "definitions"
    },
    {
      "q": "Why does “The RAM modules are inserted into slots” use the passive?",
      "options": [
        "The modules insert themselves into slots.",
        "The action matters, not who inserts them.",
        "The passive is always more polite in English.",
        "insert can never be used in the active."
      ],
      "answer": 1,
      "why": "Technical descriptions use the passive when the action matters and the doer is unknown or obvious.",
      "topic": "location"
    },
    {
      "q": "Which prepositions go with these verbs? mounted ___ · inserted ___ · connected ___",
      "options": [
        "to · in · on",
        "on · into · to",
        "in · on · with",
        "on · to · into"
      ],
      "answer": 1,
      "why": "is mounted on, is inserted into, is connected to.",
      "topic": "location"
    },
    {
      "q": "Which sentence describes <b>location</b>, not function?",
      "options": [
        "The SSD is used to save documents.",
        "The SSD allows users to boot quickly.",
        "The SSD is located below the CPU.",
        "The SSD stores files permanently."
      ],
      "answer": 2,
      "why": "is located below says where it is. The other three say what it does.",
      "topic": "location"
    },
    {
      "q": "In which order does the model technical description go?",
      "options": [
        "function → definition → location → features",
        "definition → features → location → function",
        "location → function → features → definition",
        "features → location → definition → function"
      ],
      "answer": 1,
      "why": "Definition first (what it is), then features, location, and function.",
      "topic": "describing a component"
    },
    {
      "q": "According to the model text, why is an NVMe SSD more resistant to shock than a hard disk drive?",
      "options": [
        "It is held by a small screw.",
        "It connects through PCIe.",
        "It has no moving parts.",
        "It is cooled by a heat sink."
      ],
      "answer": 2,
      "why": "No moving parts makes it silent and shock-resistant. PCIe explains its speed, not its strength.",
      "topic": "describing a component"
    },
    {
      "q": "You explain RAM to a non-specialist. Which comparison helps most?",
      "options": [
        "RAM is like a desk: the work you are doing now is on it.",
        "RAM is DDR5 at 4800 MT/s, in dual channel mode.",
        "RAM is like a library that keeps every book forever.",
        "RAM is volatile random access memory on chips."
      ],
      "answer": 0,
      "why": "A desk holds today's work and is cleared at the end: like volatile RAM. A library that keeps everything is storage; specs and jargon do not help a non-specialist.",
      "topic": "explaining"
    },
    {
      "q": "Which sentence says what the part <b>does</b>, not only what it is?",
      "options": [
        "A webcam is a USB peripheral device.",
        "A webcam is a CMOS image sensor.",
        "A webcam lets you appear on video calls.",
        "A webcam is a small digital camera."
      ],
      "answer": 2,
      "why": "For a non-specialist, say what it does (its function), not only what it is.",
      "topic": "explaining"
    },
    {
      "topic": "definitions",
      "q": "Which definition is correct?",
      "options": [
        "A monitor is an output device that display images.",
        "A monitor is an output device that displays images.",
        "A monitor is an output device who displays images.",
        "A monitor is an output device that it displays images."
      ],
      "answer": 1,
      "why": "Singular subject → displays; who is for people; every sentence needs a verb (is)."
    },
    {
      "topic": "location",
      "q": "Which sentence has an error?",
      "options": [
        "The RAM modules are inserted into slots on the motherboard.",
        "The CPU is mounted on the motherboard.",
        "The graphics card connected to the motherboard.",
        "The power supply unit is at the top of the case."
      ],
      "answer": 2,
      "why": "Passive = be + past participle: the graphics card is connected. Without is, the card does the connecting."
    },
    {
      "topic": "function patterns",
      "q": "In which sentence does <i>used to</i> mean a past habit, not a function?",
      "options": [
        "A scanner is used to copy documents.",
        "A projector is used to display images.",
        "He used to play football at school.",
        "A webcam is used to make video calls."
      ],
      "answer": 2,
      "why": "used to + verb on its own is a past habit; X is used to + verb describes a function."
    },
    {
      "topic": "describing a component",
      "q": "According to the model description, how does an NVMe SSD connect to the computer?",
      "options": [
        "through the PCIe interface",
        "through the SATA interface, like older drives",
        "through a USB-C port on the case",
        "through the power supply unit"
      ],
      "answer": 0,
      "why": "It connects to the computer through the PCIe interface, which makes it much faster than older SATA drives."
    },
    {
      "topic": "verbs for functions",
      "q": "“The monitor ___ text and images.”",
      "options": [
        "processes",
        "displays",
        "supplies",
        "stores"
      ],
      "answer": 1,
      "why": "The monitor displays text and images."
    },
    {
      "topic": "describing a component",
      "q": "According to the model description, how is an M.2 SSD held in place?",
      "options": [
        "by a small screw",
        "by a metal heat sink",
        "by a SATA cable",
        "by the PCIe interface"
      ],
      "answer": 0,
      "why": "It is inserted into an M.2 slot on the motherboard and held in place by a small screw."
    },
    {
      "q": "A student is editing four sentences for a hardware lab sheet:<br>1. <i>A scanner is used to copying documents into the computer.</i><br>2. <i>A scanner is used for copying documents into the computer.</i><br>3. <i>The function of a scanner is copying documents into the computer.</i><br>4. <i>A scanner allows users copy documents into the computer.</i><br>Which sentence is grammatically accurate and why?",
      "options": [
        "Sentence 1 is right; 'is used to' takes an -ing verb while 'is used for' takes a base verb.",
        "Sentence 2 is right; 'is used for' takes -ing, while 'is used to' and 'allows' take 'to + verb'.",
        "Sentence 3 is right; 'The function of X is' takes -ing rather than 'to + base verb' in specs.",
        "Sentence 4 is right; 'allows users' takes a bare infinitive without 'to', exactly like 'lets'."
      ],
      "answer": 1,
      "why": "Of the five function patterns, “is used for + verb-ing” (Sentence 2) is grammatical; “is used to” requires a base verb (“to copy”), “The function of X is to + base verb” requires “to copy”, and “allows + object + to + base verb” requires “to copy”.",
      "topic": "function patterns"
    },
    {
      "q": "In a viva exam, a teacher asks: <i>“Define an NVMe SSD in one sentence using the formal definition formula, and state why it resists physical shock better than an HDD.”</i> Which answer follows the formal definition formula and technical description accurately?",
      "options": [
        "An NVMe SSD is a thing that does stuff with files on the board; it resists shock via a metal heat sink.",
        "An NVMe SSD is an input peripheral which it saves data in RAM; it resists shock via a small M.2 screw.",
        "NVMe SSD is when flash memory stores files faster than SATA; it resists shock via a USB-C power cable.",
        "An NVMe SSD is a storage device that uses flash memory to store files; it has no moving internal parts."
      ],
      "answer": 3,
      "why": "A formal technical definition follows [Term] + is + [a/an + class] + [which/that + defining feature], using “which” or “that” for things (never “who”); solid-state flash chips have no moving parts, so they resist drops better than spinning HDD platters.",
      "topic": "definitions"
    },
    {
      "q": "Which triplet of prepositions completes this location description accurately: <i>“The CPU is mounted ___ the socket, the RAM modules are inserted ___ the slots, and the PSU is connected ___ the motherboard”</i>?",
      "options": [
        "into · to · on",
        "on · into · to",
        "to · on · into",
        "in · with · at"
      ],
      "answer": 1,
      "why": "Standard hardware location collocations are: mounted in/on the socket (or on the motherboard), inserted into the slots, and connected to the motherboard.",
      "topic": "location"
    },
    {
      "q": "Which sentence pairs both hardware components with their exact technical function verbs?",
      "options": [
        "RAM stores files permanently when power is off, while the PSU displays AC voltage on the monitor.",
        "The CPU cooler supplies power to the motherboard, while the SSD processes instructions in gigahertz.",
        "RAM holds data temporarily while programs run, while the PSU converts AC from the wall into DC.",
        "The motherboard dissipates heat from the room, while the GPU converts DC power back into wall AC."
      ],
      "answer": 2,
      "why": "A PSU converts AC mains power into low-voltage DC power, a heat sink draws heat away from the CPU, a router forwards data packets between networks, and a UPS supplies backup battery power.",
      "topic": "verbs for functions"
    },
    {
      "q": "A student writes a 100-word technical description of a graphics card in this order:<br><b>Part 1:</b> Where it is plugged into the PCIe slot.<br><b>Part 2:</b> How it renders 3D images and drives monitors.<br><b>Part 3:</b> Its 8 GB VRAM and dual cooling fans.<br><b>Part 4:</b> <i>“A dedicated GPU is a processor that handles graphics.”</i><br>How should the student reorder these four parts for a model technical description, and why is the passive used for location?",
      "options": [
        "Order: Definition (4) → Features (3) → Location (1) → Function (2); the layout matters, not who assembled it.",
        "Order: Function (2) → Location (1) → Features (3) → Definition (4); active verbs are forbidden in descriptions.",
        "Order: Features (3) → Definition (4) → Function (2) → Location (1); components insert themselves into slots.",
        "Order: Location (1) → Definition (4) → Features (3) → Function (2); the passive sounds politer to customers."
      ],
      "answer": 0,
      "why": "A model component description moves in four clear steps: (1) Definition → (2) Location → (3) Function → (4) Key features (4 → 1 → 2 → 3). The passive (“is plugged into”) keeps the component as the grammatical subject.",
      "topic": "describing a component"
    },
    {
      "q": "Consider two sentences about a webcam and two explanations of RAM:<br>• <b>A1:</b> <i>A webcam is a small digital USB peripheral.</i> vs <b>A2:</b> <i>A webcam lets users appear on video calls.</i><br>• <b>B1:</b> <i>RAM is DDR5 running at 4800 MT/s.</i> vs <b>B2:</b> <i>RAM is like a desk that holds the work you are doing right now.</i><br>Which pair best answers (A) what a webcam <b>does</b> (its function) and (B) how to explain RAM clearly to a <b>non-specialist</b>?",
      "options": [
        "A1 for function · B1 for a non-specialist audience",
        "A1 for function · B2 for a non-specialist audience",
        "A2 for function · B1 for a non-specialist audience",
        "A2 for function · B2 for a non-specialist audience"
      ],
      "answer": 3,
      "why": "A1 states what a webcam is (a definition), whereas A2 states what it does (its function). For a non-technical listener, an everyday analogy (B2: “like a desk that holds the work you are doing right now”) communicates the concept clearly.",
      "topic": "explaining"
    }
  ]
};
