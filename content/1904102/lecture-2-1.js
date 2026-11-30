window.LECTURE = {
  "code": "2.1",
  "week": 2,
  "guide": true,
  "short": "Computer hardware vocabulary",
  "title": "Computer hardware vocabulary: CPU, memory, storage, and input/output devices",
  "intro": "Open the case and name what is inside. Learn the words for processing, memory and storage, read a spec sheet, and give upgrade advice with a reason.",
  "words": [
    "CPU",
    "16 GB RAM",
    "NVMe SSD",
    "motherboard",
    "GPU",
    "cache",
    "USB-C",
    "1 TB"
  ],
  "outcomes": [
    "<b>Identify</b> the main internal components of a computer and state their functions.",
    "<b>Define</b> key terms for processing, memory and storage: CPU, core, cache, RAM, DDR5, SSD, NVMe.",
    "<b>Distinguish</b> memory from storage, and HDD, SATA SSD and NVMe SSD.",
    "<b>Expand</b> hardware abbreviations and use capacity units (KB–TB) correctly.",
    "<b>Use</b> hardware vocabulary to explain a problem and recommend an upgrade."
  ],
  "prev": {
    "href": "../lecture-1-3/",
    "label": "Lecture 1.3"
  },
  "next": {
    "href": "../lecture-2-2/",
    "label": "Lecture 2.2"
  },
  "scenes": [
    {
      "extra": true,
      "nav": "Warm-up",
      "kicker": "Warm-up",
      "title": "Diagnose the problem",
      "blocks": [
        {
          "t": "reading",
          "label": "A help-desk request",
          "paras": [
            "“My laptop has a fast 8-core processor, but it freezes when I open Teams, twenty browser tabs and my code editor at the same time. It has 8 GB of RAM and a 1 TB hard disk drive. Do I need a new laptop?”"
          ]
        },
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Read the student's problem.",
            "Decide which part causes the problem.",
            "What would you upgrade? Give one reason."
          ],
          "foot": "<b>Expected output:</b> one recommendation + one reason, e.g. <i>I'd upgrade the … because …</i>"
        },
        {
          "t": "sub",
          "html": "Parts to consider"
        },
        {
          "t": "chips",
          "items": [
            "processor",
            "RAM",
            "storage",
            "screen",
            "battery"
          ]
        },
        {
          "t": "p",
          "html": "Keep your answer in mind. By the end of this lecture you will be able to explain it with the right terms (it comes back in the reading and in the group task)."
        }
      ]
    },
    {
      "nav": "Inside the system unit",
      "kicker": "Look inside",
      "title": "Inside the system unit: key components",
      "blocks": [
        {
          "t": "p",
          "html": "Parts to consider when buying a laptop: <b>processor, RAM, storage, screen, battery</b>."
        },
        {
          "t": "unit",
          "items": [
            {
              "k": "cpu",
              "title": "CPU + cooler",
              "html": "the processor; the cooler removes heat from it"
            },
            {
              "k": "ram",
              "title": "RAM slots",
              "html": "hold the [[memory modules::Arabic: <span lang='ar' dir='rtl'>وحدات الذاكرة</span>]]"
            },
            {
              "k": "ssd",
              "title": "M.2 SSD",
              "html": "fast storage mounted on the motherboard"
            },
            {
              "k": "gpu",
              "title": "Graphics card (GPU)",
              "html": "processes images, video and 3D graphics"
            },
            {
              "k": "psu",
              "title": "Power supply unit (PSU)",
              "html": "[[converts AC from the wall into DC::Underlined in the study guide. AC = alternating current, from the wall socket; DC = direct current, which the components use.]]"
            },
            {
              "k": "ports",
              "title": "Ports",
              "html": "connect peripherals (USB, HDMI, audio)"
            },
            {
              "k": "mb",
              "title": "Motherboard",
              "html": "the main circuit board that connects everything"
            },
            {
              "k": "fan",
              "title": "Fan",
              "html": "shown at the top of the case, next to the power supply unit"
            }
          ]
        }
      ]
    },
    {
      "nav": "How the parts work together",
      "kicker": "Data flow",
      "title": "How the parts work together",
      "blocks": [
        {
          "t": "flow",
          "nodes": [
            {
              "icon": "⌨️",
              "title": "Input devices",
              "html": "<p>keyboard, mouse, touchpad, microphone, webcam, scanner</p>"
            },
            {
              "icon": "🧠",
              "title": "System unit",
              "sys": true,
              "html": "<div class='mini'><b>CPU (processor)</b><br><b>Control unit (CU):</b> directs and coordinates the flow of data<br><b>Arithmetic logic unit (ALU):</b> does calculations and comparisons</div><div class='mini light'><b>RAM</b> — main memory. Holds programs and data while the CPU uses them.</div>"
            },
            {
              "icon": "🖥️",
              "title": "Output devices",
              "html": "<p>monitor, printer, speakers, headphones, projector</p>"
            }
          ],
          "under": {
            "icon": "💾",
            "title": "Storage",
            "html": "<p>keeps data when the power is off: SSD, hard disk drive, USB flash drive, cloud</p>"
          }
        },
        {
          "t": "p",
          "html": "Data flows from <b>input → CPU and RAM → output</b>. <b>Storage</b> keeps data permanently."
        }
      ]
    },
    {
      "nav": "CPU and GPU",
      "kicker": "Processing",
      "title": "Processing: the CPU and the GPU",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Term",
            "Say it",
            "Meaning",
            "How it appears in a spec"
          ],
          "rows": [
            [
              "CPU (central processing unit)",
              "C-P-U",
              "the main processor: it carries out program instructions",
              "Processor: 8-core, up to 4.4 GHz"
            ],
            [
              "core",
              "core",
              "one processing unit inside the CPU; more cores run more tasks in parallel",
              "8-core / 12-core"
            ],
            [
              "clock speed",
              "GIG-a-hertz",
              "cycles per second, in gigahertz (GHz); base = normal, boost = maximum",
              "base 3.2 GHz, up to 4.4 GHz"
            ],
            [
              "cache",
              "= <i>cash</i>",
              "very fast, small memory inside the CPU",
              "16 MB cache"
            ],
            [
              "GPU (graphics processing unit)",
              "G-P-U",
              "a processor for images, video and 3D graphics",
              "integrated graphics / dedicated GPU, 8 GB"
            ]
          ]
        }
      ]
    },
    {
      "nav": "Memory or storage?",
      "kicker": "A key difference",
      "title": "Memory or storage?",
      "blocks": [
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "icon": "⚡",
              "title": "Memory",
              "tone": "blue",
              "list": [
                "<b>RAM:</b> holds the programs and data the CPU is using now",
                "<b>Volatile:</b> contents are lost when the power is off",
                "Current type: <b>DDR5</b> (or [[LPDDR5X::Low-power DDR5X.]] in thin laptops)",
                "Typical laptop: 8–32 GB",
                "<b>Firmware</b> (BIOS/UEFI): start-up instructions stored on a chip; traditionally called ROM"
              ]
            },
            {
              "icon": "💾",
              "title": "Storage",
              "tone": "sun",
              "list": [
                "Keeps the operating system, programs and files",
                "<b>Non-volatile:</b> data stays when the power is off",
                "Speed: <b>NVMe SSD &gt; SATA SSD &gt; HDD</b>",
                "Typical laptop: 256 GB – 2 TB",
                "Much larger than RAM, but slower"
              ]
            }
          ]
        },
        {
          "t": "callout",
          "tone": "warn",
          "title": "Common confusion",
          "html": "“My phone has 128 GB of memory” usually means <b>storage</b>. Say: <i>128 GB of storage and 8 GB of RAM</i>."
        },
        {
          "t": "conceptsim",
          "kicker": "Hardware architecture · Data bus",
          "title": "How data moves",
          "nodes": [
            {
              "tag": "NON-VOLATILE",
              "label": "NVMe SSD",
              "sub": "Keeps data off"
            },
            {
              "tag": "VOLATILE",
              "label": "RAM",
              "sub": "Fast workspace"
            },
            {
              "tag": "CONTROL",
              "label": "CPU",
              "sub": "Executes logic"
            },
            {
              "tag": "PARALLEL",
              "label": "GPU",
              "sub": "Renders frames"
            }
          ],
          "scenarios": [
            {
              "label": "Launch & render a 3D app",
              "steps": [
                {
                  "at": 0,
                  "from": 0,
                  "tone": "ok",
                  "badge": "PERMANENT STORAGE",
                  "say": "Your project and app files sit safely on the <b>NVMe SSD</b> (non-volatile storage), even while the computer is switched off."
                },
                {
                  "at": 1,
                  "from": 0,
                  "tone": "ok",
                  "badge": "LOAD INTO RAM",
                  "say": "When you launch the app, the OS copies active instructions and data into <b>RAM</b> so the processor does not wait on slower storage."
                },
                {
                  "at": 2,
                  "from": 1,
                  "tone": "ok",
                  "badge": "CPU FETCH/EXECUTE",
                  "say": "The <b>CPU</b> fetches instructions from RAM, performs logic calculations, and dispatches graphics commands."
                },
                {
                  "at": 3,
                  "from": 2,
                  "tone": "ok",
                  "badge": "GPU PARALLELISM",
                  "say": "The <b>GPU</b> uses thousands of small cores in parallel to render textures and frames smoothly to the display."
                }
              ]
            },
            {
              "label": "Sudden power cut (Volatility!)",
              "steps": [
                {
                  "at": 2,
                  "from": 2,
                  "tone": "ok",
                  "badge": "UNSAVED EDITS",
                  "say": "You have typed three paragraphs in a document — the unsaved changes currently live only in <b>RAM</b>."
                },
                {
                  "at": 1,
                  "from": 2,
                  "tone": "bad",
                  "badge": "RAM WIPED",
                  "say": "Power fails! Because <b>RAM is volatile</b>, everything stored only in RAM vanishes instantly the millisecond power drops."
                },
                {
                  "at": 0,
                  "from": 1,
                  "tone": "ok",
                  "badge": "SSD INTACT",
                  "say": "When power returns, every file previously saved to the <b>SSD</b> is still intact because flash storage is <b>non-volatile</b>."
                }
              ]
            }
          ]
        },
        {
          "t": "sub",
          "html": "Try it: memory (RAM) or storage?"
        },
        {
          "t": "pick",
          "items": [
            {
              "q": "Its contents are lost when the power is off.",
              "options": [
                "Memory (RAM)",
                "Storage"
              ],
              "answer": 0,
              "why": "RAM is <b>volatile</b>."
            },
            {
              "q": "It keeps the operating system, programs and files.",
              "options": [
                "Memory (RAM)",
                "Storage"
              ],
              "answer": 1,
              "why": "Storage is <b>non-volatile</b>: data stays when the power is off."
            },
            {
              "q": "A typical laptop has 256 GB – 2 TB of it.",
              "options": [
                "Memory (RAM)",
                "Storage"
              ],
              "answer": 1,
              "why": "Storage is much larger than RAM (typically 8–32 GB), but slower."
            },
            {
              "q": "It holds the programs and data the CPU is using now.",
              "options": [
                "Memory (RAM)",
                "Storage"
              ],
              "answer": 0,
              "why": "That is the job of RAM, the main memory."
            }
          ]
        }
      ]
    },
    {
      "nav": "Storage devices",
      "kicker": "Where data lives",
      "title": "Storage devices",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Device",
            "How it stores data",
            "Key features"
          ],
          "rows": [
            [
              "HDD (hard disk drive)",
              "magnetic: spinning platters + a read/write head [[(not flash memory)::Study guide: an HDD is magnetic, <b>not</b> a flash memory. SATA SSDs, NVMe SSDs and USB flash drives use flash memory.]]",
              "large and cheap per GB; slow; moving parts"
            ],
            [
              "SATA SSD",
              "flash memory; SATA connection",
              "much faster than an HDD; no moving parts"
            ],
            [
              "NVMe SSD",
              "flash memory; connects through PCIe",
              "several times faster than a SATA SSD; usually M.2 size"
            ],
            [
              "USB flash drive / memory card",
              "flash memory",
              "small and portable"
            ],
            [
              "optical disc (CD, DVD, Blu-ray)",
              "a laser reads and writes data",
              "rare in new computers"
            ],
            [
              "cloud storage",
              "on remote servers on the Internet",
              "access from any device; needs a connection"
            ]
          ]
        }
      ]
    },
    {
      "nav": "Units of capacity",
      "kicker": "Bits and bytes",
      "title": "Units of storage capacity",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Unit",
            "Symbol",
            "Size (approx.)",
            "Example"
          ],
          "rows": [
            [
              "bit",
              "b",
              "0 or 1: the smallest unit",
              "network speed: 100 Mbps"
            ],
            [
              "byte",
              "B",
              "8 bits",
              "one character, e.g. “A”"
            ],
            [
              "kilobyte",
              "KB",
              "about 1,000 bytes",
              "a short text file"
            ],
            [
              "megabyte",
              "MB",
              "about 1,000 KB",
              "a phone photo (a few MB)"
            ],
            [
              "gigabyte",
              "GB",
              "about 1,000 MB",
              "RAM: 16 GB"
            ],
            [
              "terabyte",
              "TB",
              "about 1,000 GB",
              "SSD: 1 TB"
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "icon": "✍️",
          "title": "Say and write it",
          "list": [
            "16 GB = “sixteen gigabytes” (hard <i>g</i>)",
            "Write a space: <span class='good'>16 GB</span>, not <span class='bad'>16GB</span>",
            "<b>b</b> = bit, <b>B</b> = byte: 100 Mbps = megabits per second",
            "Binary units (1 KB = 1,024 bytes) and conversions: Week 4."
          ]
        }
      ]
    },
    {
      "nav": "Input, output, ports",
      "kicker": "Peripherals",
      "title": "Input, output, and ports",
      "blocks": [
        {
          "t": "cards",
          "cols": 3,
          "items": [
            {
              "icon": "⌨️",
              "title": "Input devices",
              "tone": "blue",
              "list": [
                "keyboard, mouse, touchpad",
                "microphone, webcam",
                "scanner, barcode reader",
                "touchscreen (input + output)"
              ]
            },
            {
              "icon": "🖨️",
              "title": "Output devices",
              "tone": "mint",
              "list": [
                "monitor, projector",
                "printer",
                "speakers, headphones",
                "touchscreen (input + output)"
              ]
            },
            {
              "icon": "🔌",
              "title": "Common ports",
              "tone": "sun",
              "list": [
                "<b>USB-A:</b> older rectangular port",
                "<b>USB-C:</b> data, charging and display",
                "<b>HDMI:</b> video + audio to a screen",
                "<b>3.5 mm jack:</b> headphones",
                "<b>SD card reader</b>"
              ]
            }
          ]
        },
        {
          "t": "callout",
          "tone": "info",
          "html": "A <b>touchscreen</b> is both input and output. Any device connected to the system unit is a <b>peripheral</b>."
        }
      ]
    },
    {
      "nav": "Hardware abbreviations",
      "kicker": "Reading specs",
      "title": "Common hardware abbreviations",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Abbreviation",
            "Full form",
            "Say it"
          ],
          "rows": [
            [
              "CPU / GPU",
              "central / graphics processing unit",
              "C-P-U / G-P-U"
            ],
            [
              "RAM",
              "random access memory",
              "ram"
            ],
            [
              "DDR5",
              "double data rate (5th generation)",
              "D-D-R five"
            ],
            [
              "ROM",
              "read-only memory",
              "rom"
            ],
            [
              "SSD / HDD",
              "solid-state drive / hard disk drive",
              "letters"
            ],
            [
              "NVMe",
              "Non-Volatile Memory Express",
              "N-V-M-E"
            ],
            [
              "PCIe",
              "Peripheral Component Interconnect Express",
              "P-C-I-E"
            ],
            [
              "SATA",
              "Serial ATA (Serial AT Attachment)",
              "SAY-ta"
            ],
            [
              "UEFI",
              "Unified Extensible Firmware Interface",
              "U-E-F-I"
            ],
            [
              "USB / HDMI",
              "Universal Serial Bus / High-Definition Multimedia Interface",
              "letters"
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "title": "Remember (Lecture 1.2)",
          "list": [
            "Said as words (acronyms): RAM, ROM, SATA",
            "Said letter by letter (initialisms): CPU, SSD, NVMe",
            "<b>a</b> USB port · <b>an</b> SSD · <b>an</b> HDMI cable · <b>an</b> NVMe drive"
          ]
        }
      ]
    },
    {
      "nav": "Reading: slow laptop",
      "kicker": "Reading · Individual → pairs",
      "title": "Reading: why is my laptop slow?",
      "blocks": [
        {
          "t": "reading",
          "label": "IT help-page article (original, written for this course)",
          "paras": [
            "Many students ask the IT Help Desk why their laptops become slow. In most cases, the problem is not the processor but memory or storage.",
            "When you open a program, the operating system copies it from storage into RAM, because the CPU can read data from RAM much faster than from a drive. If you open many programs at the same time, the RAM fills up. The computer then moves some data back to the storage drive, which is much slower. This is why a laptop with only 8 GB of RAM can feel slow, even with a fast CPU.",
            "Storage matters too. A hard disk drive has spinning platters and a moving read/write head, so it takes longer to find data. A solid-state drive has no moving parts, and an NVMe SSD, which connects through PCIe, is usually several times faster than a SATA SSD.",
            "So before you buy a new laptop, check your RAM and your storage type. Adding RAM or replacing a hard disk with an SSD is often much cheaper, if your laptop allows upgrades."
          ]
        },
        {
          "t": "ramsim",
          "plus": true,
          "ram": 8,
          "upgrade": 16,
          "os": 2.5,
          "hint": "See the article in action: open the programs one by one on an 8 GB laptop. (Sizes are typical, for illustration.)",
          "apps": [
            {
              "name": "Teams",
              "gb": 2
            },
            {
              "name": "20 browser tabs",
              "gb": 3
            },
            {
              "name": "Code editor",
              "gb": 1.5
            },
            {
              "name": "Music app",
              "gb": 0.5
            }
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
              "q": "The CPU reads data faster from RAM than from storage.",
              "options": [
                "True",
                "False"
              ],
              "answer": 0,
              "why": "<b>True.</b> The CPU reads data from RAM much faster than from a drive."
            },
            {
              "q": "An HDD has no moving parts.",
              "options": [
                "True",
                "False"
              ],
              "answer": 1,
              "why": "<b>False.</b> An HDD has spinning platters and a moving read/write head; an SSD has no moving parts."
            },
            {
              "q": "A SATA SSD is usually faster than an NVMe SSD.",
              "options": [
                "True",
                "False"
              ],
              "answer": 1,
              "why": "<b>False.</b> An NVMe SSD is usually several times faster than a SATA SSD."
            }
          ]
        },
        {
          "t": "sub",
          "html": "B. Answer in your own words"
        },
        {
          "t": "reveal",
          "items": [
            {
              "q": "Why can a laptop with a fast CPU still feel slow?",
              "a": "The RAM fills up, so the computer moves data to the much slower storage drive."
            },
            {
              "q": "Name two cheaper alternatives to buying a new laptop.",
              "a": "Add more RAM; replace the hard disk with an SSD (if the laptop allows upgrades)."
            }
          ]
        },
        {
          "t": "sub",
          "html": "C. Find a word that means…"
        },
        {
          "t": "type",
          "placeholder": "One word from the article",
          "items": [
            {
              "q": "a flat round disk inside an HDD",
              "answers": [
                "platter",
                "platters",
                "a platter"
              ],
              "why": "<i>A hard disk drive has spinning <b>platters</b>…</i>"
            },
            {
              "q": "make something better or newer (verb)",
              "answers": [
                "upgrade",
                "upgrades",
                "to upgrade"
              ],
              "why": "<b>upgrade</b> (the article uses the noun: <i>if your laptop allows <b>upgrades</b></i>)."
            }
          ]
        }
      ]
    },
    {
      "nav": "Match the terms",
      "kicker": "Guided practice",
      "title": "Practice: match the terms",
      "blocks": [
        {
          "t": "sub",
          "html": "Word box"
        },
        {
          "t": "chips",
          "items": [
            "cache",
            "DDR5",
            "NVMe",
            "motherboard",
            "GPU",
            "core",
            "firmware",
            "peripheral"
          ]
        },
        {
          "t": "p",
          "html": "Read each definition and type the correct term from the word box. Check your spelling!"
        },
        {
          "t": "type",
          "placeholder": "Term from the word box",
          "items": [
            {
              "q": "the main circuit board that connects all the components",
              "answers": [
                "motherboard",
                "mainboard",
                "system board"
              ],
              "why": "<b>motherboard</b>"
            },
            {
              "q": "a protocol for fast SSDs that connect through PCIe",
              "answers": [
                "NVMe",
                "Non-Volatile Memory Express",
                "Non Volatile Memory Express"
              ],
              "why": "<b>NVMe</b> (Non-Volatile Memory Express)"
            },
            {
              "q": "the current mainstream generation of RAM",
              "answers": [
                "DDR5",
                "DDR 5",
                "Double Data Rate 5",
                "Double Data Rate 5th generation"
              ],
              "why": "<b>DDR5</b> (double data rate, 5th generation)"
            },
            {
              "q": "start-up software stored on a chip, e.g. BIOS or UEFI",
              "answers": [
                "firmware"
              ],
              "why": "<b>firmware</b>"
            },
            {
              "q": "very fast, small memory inside the CPU",
              "answers": [
                "cache",
                "CPU cache",
                "cache memory"
              ],
              "why": "<b>cache</b> (said like <i>cash</i>)"
            },
            {
              "q": "one processing unit inside the CPU",
              "answers": [
                "core",
                "CPU core",
                "processor core"
              ],
              "why": "<b>core</b>"
            },
            {
              "q": "a processor for images, video and 3D graphics",
              "answers": [
                "GPU",
                "graphics processing unit",
                "graphics card",
                "video card"
              ],
              "why": "<b>GPU</b> (graphics processing unit)"
            },
            {
              "q": "a device outside the system unit that is connected to it",
              "answers": [
                "peripheral",
                "peripheral device"
              ],
              "why": "<b>peripheral</b>"
            }
          ]
        }
      ]
    },
    {
      "nav": "Upgrade advice",
      "kicker": "Group task",
      "title": "Group task: give upgrade advice",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Read the four situations.",
            "For each one, decide: <b>what is the problem?</b> and <b>what would you recommend?</b>",
            "Prepare to explain one case: <i>The problem is … I'd recommend … because …</i>"
          ],
          "foot": "<b>Expected output:</b> one recommendation per situation; one group explains one case."
        },
        {
          "t": "reveal",
          "cta": "Suggested answer",
          "items": [
            {
              "n": "L",
              "q": "<b>Lina:</b> 8 GB RAM, 512 GB NVMe SSD. Slow when Teams, 20 tabs and a code editor are open.",
              "a": "Not enough RAM → upgrade to 16 GB (if it is not [[soldered::Permanently fused directly to the motherboard using melted metal. Arabic: <span lang='ar' dir='rtl'>ملحومة ومثبتة على اللوحة الأم</span>]])."
            },
            {
              "n": "O",
              "q": "<b>Omar:</b> 16 GB RAM, 1 TB HDD. Takes two minutes to start; programs open slowly.",
              "a": "The HDD is slow → replace it with an SSD (NVMe if supported)."
            },
            {
              "n": "S",
              "q": "<b>Sara:</b> 16 GB RAM, 256 GB SSD, 98% full. She edits videos for a course project.",
              "a": "Storage nearly full → a larger SSD, an external SSD or cloud storage."
            },
            {
              "n": "K",
              "q": "<b>Khaled:</b> integrated graphics. 3D games and rendering software are slow and jerky.",
              "a": "Integrated graphics are too weak → a computer with a [[dedicated GPU::dGPU = dedicated or discrete GPU.]]."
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
            "Inside the system unit: CPU + cooler, RAM, M.2 SSD, GPU, PSU, ports, motherboard.",
            "CPU specs: cores, clock speed (base / boost GHz), cache; GPU: integrated or dedicated.",
            "RAM (DDR5) is volatile working memory; storage is permanent: NVMe SSD &gt; SATA SSD &gt; HDD.",
            "Capacity: KB &lt; MB &lt; GB &lt; TB; write <i>16 GB</i> with a space.",
            "Explain problems with evidence: <i>The problem is … I'd recommend … because …</i>"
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
              "html": "A friend's laptop has 8 GB of RAM and a 1 TB HDD. Write two sentences of advice using at least three terms from today."
            },
            {
              "icon": "🏠",
              "title": "After class",
              "tone": "sun",
              "list": [
                "Add 15 hardware terms to your glossary with an example from a real spec sheet.",
                "Next: 2.2 Describing components and their functions."
              ]
            }
          ]
        },
        {
          "t": "callout",
          "tone": "teacher",
          "title": "Lecturer's feedback note",
          "html": "If you get Q1–Q3 of the check questions wrong, reread the article <i>“Why is my laptop slow?”</i> and review <i>Memory or storage?</i>"
        }
      ]
    }
  ],
  "summaryPage": "summary/",
  "summaryDeck": [
    {
      "t": "pairs",
      "kicker": "Inside the system unit",
      "title": "Key <em>components</em>",
      "items": [
        [
          "CPU",
          "the processor; the cooler removes heat from it"
        ],
        [
          "RAM",
          "holds the programs and data the CPU is using now"
        ],
        [
          "M.2 SSD",
          "fast storage mounted on the motherboard"
        ],
        [
          "GPU",
          "processes images, video and 3D graphics"
        ],
        [
          "PSU",
          "converts AC from the wall into DC"
        ],
        [
          "Motherboard",
          "the main circuit board that connects everything"
        ]
      ]
    },
    {
      "t": "flip",
      "kicker": "Memory or storage?",
      "title": "Volatile <em>or</em> non-volatile?",
      "items": [
        [
          "Its contents are lost when the power is off.",
          "Memory (RAM)",
          "volatile"
        ],
        [
          "It keeps the OS, programs and files.",
          "Storage",
          "non-volatile"
        ],
        [
          "Typical laptop: 8–32 GB",
          "Memory (RAM)",
          "current type: DDR5"
        ],
        [
          "Typical laptop: 256 GB – 2 TB",
          "Storage",
          "much larger than RAM, but slower"
        ]
      ]
    },
    {
      "t": "steps",
      "kicker": "Storage speed",
      "title": "Speed: NVMe SSD &gt; SATA SSD &gt; <em>HDD</em>",
      "items": [
        "NVMe SSD",
        "SATA SSD",
        "HDD"
      ],
      "note": "Capacity: KB &lt; MB &lt; GB &lt; TB. Write a space: <b>16 GB</b>."
    },
    {
      "t": "exit",
      "kicker": "Exit question",
      "title": "Memory <em>or</em> storage?",
      "q": "“My phone has 128 GB of memory.” What does the speaker most likely mean?",
      "options": [
        {
          "text": "128 GB of storage for the operating system, programs and files",
          "right": true,
          "why": "“My phone has 128 GB of memory” usually means <b>storage</b>."
        },
        {
          "text": "128 GB of RAM for the programs and data the CPU is using now",
          "why": "A typical laptop has 8–32 GB of RAM."
        },
        {
          "text": "128 GB of firmware on a chip",
          "why": "Firmware (BIOS/UEFI) is start-up instructions stored on a chip."
        },
        {
          "text": "128 GB of cache inside the processor",
          "why": "Cache is a very fast, small memory inside the CPU, e.g. 16 MB."
        }
      ],
      "answer": "“My phone has 128 GB of memory” usually means <b>storage</b>. Say: <b>128 GB of storage and 8 GB of RAM</b>."
    }
  ],
  "quizSize": 12,
  "quiz": [
    {
      "q": "John has a video call open while he compiles code and renders a video, all at the same time. Which CPU spec helps him most?",
      "options": [
        "more cores, e.g. 12-core",
        "a higher base clock alone",
        "a sharper screen resolution",
        "a larger NVMe SSD"
      ],
      "answer": 0,
      "why": "Each core is a processing unit, so more cores run more tasks in parallel. A higher clock speeds up each task but does not add parallel work; the SSD and screen are not the CPU.",
      "topic": "CPU"
    },
    {
      "q": "A spec says “base 3.2 GHz, up to 4.4 GHz”. What does the CPU do?",
      "options": [
        "It only reaches 4.4 GHz after a paid upgrade.",
        "It always runs at 4.4 GHz, which is its normal speed.",
        "Half of its cores run at 3.2 GHz, the others at 4.4 GHz.",
        "It runs near 3.2 GHz and boosts to 4.4 GHz when needed."
      ],
      "answer": 3,
      "why": "base = normal speed; boost (up to) = the maximum, used for short periods when the work needs it.",
      "topic": "CPU"
    },
    {
      "q": "The CPU already has RAM to work from. Why does it also have a cache?",
      "options": [
        "Cache is where the operating system is stored.",
        "Cache keeps data when the power is switched off.",
        "Cache is very fast memory inside the CPU itself.",
        "Cache is cheaper and larger than the RAM is."
      ],
      "answer": 2,
      "why": "Cache is small, very fast memory inside the CPU. It is not permanent, not larger than RAM, and the OS lives in storage.",
      "topic": "CPU"
    },
    {
      "q": "The computer checks whether two passwords match. Which part of the CPU does the comparison?",
      "options": [
        "the arithmetic logic unit (ALU)",
        "the control unit (CU) of the CPU",
        "the RAM, main memory",
        "the 16 MB cache memory"
      ],
      "answer": 0,
      "why": "The ALU does calculations and comparisons; the control unit directs and coordinates the flow of data.",
      "topic": "CPU"
    },
    {
      "q": "A spec lists “dedicated GPU, 8 GB”. What does it mean?",
      "options": [
        "an 8 GB SSD that is kept only for game files",
        "graphics built into the CPU chip, using 8 GB",
        "a separate graphics processor with its own 8 GB memory",
        "8 GB of the computer's RAM shared with the graphics"
      ],
      "answer": 2,
      "why": "Dedicated (discrete) = a separate GPU with its own memory. Integrated graphics are part of the CPU chip and share the RAM.",
      "topic": "GPU"
    },
    {
      "q": "A phone advert says “128 GB memory”. What does this almost certainly mean?",
      "options": [
        "128 GB of cache",
        "128 GB of ROM",
        "128 GB of system RAM",
        "128 GB of storage"
      ],
      "answer": 3,
      "why": "A common confusion: phones have about 8 GB of RAM. 128 GB is storage; say 128 GB of storage and 8 GB of RAM.",
      "topic": "memory or storage"
    },
    {
      "q": "You type a long report and the power fails before you save it. Why is the text lost?",
      "options": [
        "The HDD's platters stopped spinning.",
        "The SSD was too slow to save it in time.",
        "It was only in RAM, which is volatile.",
        "The CPU cache was too small to hold it."
      ],
      "answer": 2,
      "why": "RAM is volatile: its contents are lost when the power is off. Only saving writes the text to non-volatile storage.",
      "topic": "memory or storage"
    },
    {
      "q": "Why does the operating system copy a program from storage into RAM before it runs?",
      "options": [
        "Programs cannot be kept on an SSD at all.",
        "RAM is larger than storage on most laptops.",
        "Storage is volatile and would lose the program.",
        "The CPU reads RAM much faster than a drive."
      ],
      "answer": 3,
      "why": "RAM is the CPU's fast working memory. Storage is permanent and much larger, but slower.",
      "topic": "memory or storage"
    },
    {
      "q": "Which order is fastest → slowest?",
      "options": [
        "NVMe SSD, SATA SSD, HDD",
        "HDD, SATA SSD, NVMe SSD",
        "SATA SSD, NVMe SSD, HDD",
        "NVMe SSD, HDD, SATA SSD"
      ],
      "answer": 0,
      "why": "An NVMe SSD (through PCIe) is several times faster than a SATA SSD, which is much faster than an HDD.",
      "topic": "storage devices"
    },
    {
      "q": "A photographer needs 4 TB of archive space as cheaply as possible; speed hardly matters. Which device?",
      "options": [
        "a large HDD",
        "an NVMe SSD",
        "a SATA SSD",
        "an optical disc"
      ],
      "answer": 0,
      "why": "An HDD is large and cheap per GB, but slow: right for an archive. SSDs cost more per GB; optical discs are rare and small.",
      "topic": "storage devices"
    },
    {
      "q": "Why does dropping a running laptop put an HDD at more risk than an SSD?",
      "options": [
        "An HDD uses flash memory, which cracks easily.",
        "An SSD keeps two copies of every file it stores.",
        "An HDD has spinning platters and a moving head.",
        "An SSD switches off as soon as it moves."
      ],
      "answer": 2,
      "why": "An HDD is magnetic, with spinning platters and a moving read/write head. An SSD uses flash memory and has no moving parts.",
      "topic": "storage devices"
    },
    {
      "q": "A phone photo is about 3 MB. Roughly how many fit in 3 GB?",
      "options": [
        "about 3",
        "about 100",
        "about 1,000",
        "about 10,000"
      ],
      "answer": 2,
      "why": "1 GB is about 1,000 MB, so 3 GB ≈ 3,000 MB ≈ 1,000 photos of 3 MB.",
      "topic": "units"
    },
    {
      "q": "An Internet plan offers 100 Mbps. What does the small b tell you?",
      "options": [
        "megabytes: b and B mean the same thing",
        "megabits: it moves 100 MB each second",
        "megabits: it moves about 12.5 MB each second",
        "megabytes: it moves 100 MB each second"
      ],
      "answer": 2,
      "why": "b = bit, B = byte, and 1 byte = 8 bits: 100 megabits ÷ 8 ≈ 12.5 megabytes per second.",
      "topic": "units"
    },
    {
      "q": "One cable must charge the laptop, carry data and drive an external monitor. Which port?",
      "options": [
        "HDMI",
        "USB-C",
        "USB-A",
        "3.5 mm jack"
      ],
      "answer": 1,
      "why": "USB-C carries data, charging and display. HDMI carries video and audio only; USB-A is the older data port.",
      "topic": "ports"
    },
    {
      "q": "A touchscreen kiosk shows a menu and takes the customer's choice. The touchscreen is…",
      "options": [
        "a storage device for the menu",
        "only an output device, like a monitor",
        "only an input device, like a mouse",
        "both an input and an output device"
      ],
      "answer": 3,
      "why": "It shows information (output) and takes touches (input).",
      "topic": "input and output"
    },
    {
      "q": "A desktop gets no power at all. The technician suspects the part that converts AC from the wall into DC. Which?",
      "options": [
        "the CPU cooler",
        "the power supply unit (PSU)",
        "the motherboard",
        "the graphics card"
      ],
      "answer": 1,
      "why": "The PSU converts AC into DC and supplies power to the components.",
      "topic": "components"
    },
    {
      "q": "Where are the start-up instructions (BIOS / UEFI) kept?",
      "options": [
        "in the CPU's cache memory",
        "on the HDD's first platter",
        "on a chip, as firmware",
        "in RAM while the PC is off"
      ],
      "answer": 2,
      "why": "Firmware is stored on a chip, traditionally called ROM. RAM and cache lose their contents without power.",
      "topic": "components"
    },
    {
      "q": "Which abbreviation is said as one word, not letter by letter?",
      "options": [
        "SSD",
        "NVMe",
        "SATA",
        "CPU"
      ],
      "answer": 2,
      "why": "SATA, RAM and ROM are acronyms (said as words). NVMe, SSD and CPU are initialisms.",
      "topic": "abbreviations"
    },
    {
      "topic": "CPU",
      "q": "Which part of the CPU directs and coordinates the flow of data?",
      "options": [
        "the arithmetic logic unit (ALU)",
        "the control unit (CU)",
        "the cache",
        "the cooler"
      ],
      "answer": 1,
      "why": "The control unit directs and coordinates the flow of data; the ALU does calculations and comparisons."
    },
    {
      "topic": "GPU",
      "q": "What does the GPU do?",
      "options": [
        "converts AC from the wall into DC",
        "processes images, video and 3D graphics",
        "holds data while programs are running",
        "directs and coordinates the flow of data"
      ],
      "answer": 1,
      "why": "The GPU (graphics processing unit) is a processor for images, video and 3D graphics."
    },
    {
      "topic": "memory or storage",
      "q": "Sara's 256 GB SSD is 98% full, and she edits videos. Which advice fits the problem?",
      "options": [
        "add RAM: 16 GB to 32 GB",
        "a larger SSD, an external SSD or cloud",
        "a dedicated GPU with its own video memory",
        "a CPU with a higher clock speed"
      ],
      "answer": 1,
      "why": "Her storage is nearly full, so she needs more storage: a larger SSD, an external SSD or cloud storage."
    },
    {
      "topic": "abbreviations",
      "q": "Which pair are both said letter by letter?",
      "options": [
        "CPU and SATA",
        "HDMI and SATA",
        "DDR5 and ROM",
        "NVMe and PCIe"
      ],
      "answer": 3,
      "why": "NVMe (N-V-M-E) and PCIe (P-C-I-E) are said letter by letter; SATA and ROM are said as words."
    },
    {
      "topic": "units",
      "q": "A laptop has sixteen gigabytes of RAM. How should it be written?",
      "options": [
        "16GB",
        "16 Gb",
        "16 gb",
        "16 GB"
      ],
      "answer": 3,
      "why": "Write a space, and use capital B for byte: 16 GB. A small b means bit."
    },
    {
      "topic": "storage devices",
      "q": "Which storage device reads and writes data with a laser?",
      "options": [
        "an optical disc",
        "a hard disk drive",
        "an NVMe SSD",
        "a USB flash drive"
      ],
      "answer": 0,
      "why": "Optical discs (CD, DVD, Blu-ray) use a laser. An HDD is magnetic; SSDs and flash drives use flash memory."
    },
    {
      "q": "A student opens a video call, a code compiler, and 20 browser tabs on a laptop with a 12-core CPU, a 512 GB NVMe SSD, and 4 GB of RAM. The laptop becomes sluggish even though 400 GB of storage is still free. Why is the laptop slowing down and which upgrade resolves the bottleneck?",
      "options": [
        "The 512 GB NVMe SSD is too slow for booting; replace it with a larger 2 TB mechanical hard drive.",
        "The 4 GB RAM is full, forcing the OS to swap data to slower storage; upgrade the RAM to 16 GB.",
        "The 12-core CPU lacks an arithmetic logic unit; replace the motherboard and power supply unit.",
        "The CPU cache lost its BIOS firmware; reinstall the operating system onto an optical DVD disc."
      ],
      "answer": 1,
      "why": "Running programs and open tabs live in RAM (working memory), not in long-term storage. When 4 GB of RAM fills up, the system slows down; upgrading RAM to 16 GB resolves the bottleneck.",
      "topic": "memory or storage"
    },
    {
      "q": "A student is typing an essay when a power cut shuts down the desktop PC before she saves the file. Earlier that morning, she saved her lecture slides to the internal M.2 SSD. What happens to the unsaved essay versus the saved slides when power returns, and where are the PC's UEFI start-up instructions kept?",
      "options": [
        "The essay is lost from volatile RAM; the slides stay on the non-volatile SSD; UEFI stays in firmware on a chip.",
        "Both the essay and slides are lost because RAM and SSDs are volatile; UEFI is reloaded from the HDD platter.",
        "The essay survives inside the CPU cache; the slides are lost from the SSD; UEFI is kept inside the power supply.",
        "Both the essay and slides survive on the M.2 SSD; UEFI is held in system RAM while the computer is switched off."
      ],
      "answer": 0,
      "why": "RAM is volatile (loses its contents when power turns off, so the unsaved essay is lost), the SSD is non-volatile storage (keeps the saved slides), and ROM/flash on the motherboard holds the non-volatile BIOS/UEFI start-up firmware.",
      "topic": "memory or storage"
    },
    {
      "q": "Which statement accurately distinguishes the roles of the parts inside a CPU and the graphics subsystem?",
      "options": [
        "The control unit performs maths and comparisons, whereas the ALU fetches and coordinates instructions.",
        "Integrated graphics has its own separate 8 GB VRAM card, whereas a dedicated GPU shares system RAM.",
        "The ALU performs calculations and logical comparisons, whereas cache is very fast memory inside the CPU.",
        "A CPU core stores files permanently when power is off, whereas an M.2 SSD only holds active instructions."
      ],
      "answer": 2,
      "why": "Inside the CPU, the ALU performs arithmetic and logic, the control unit directs instructions, registers hold immediate working values, and cache stores frequently used data; for graphics, a dedicated GPU uses its own VRAM whereas integrated graphics shares system RAM.",
      "topic": "CPU"
    },
    {
      "q": "Which statement about the speed, mechanics, and pronunciation of <b>NVMe SSD</b>, <b>SATA SSD</b>, and <b>HDD</b> is completely accurate?",
      "options": [
        "Speed: SATA SSD > NVMe SSD > HDD; both SSDs have moving read/write heads; NVMe is pronounced as one word.",
        "Speed: NVMe SSD > HDD > SATA SSD; only the NVMe SSD uses magnetic platters; SSD is pronounced as one word.",
        "Speed: HDD > SATA SSD > NVMe SSD; none of the three has moving parts; SATA is spoken letter by letter.",
        "Speed: NVMe SSD > SATA SSD > HDD; only the HDD has spinning platters; SATA is pronounced as one word."
      ],
      "answer": 3,
      "why": "An HDD uses spinning magnetic platters (slowest, ~150 MB/s), a SATA SSD uses flash memory (~550 MB/s), and an NVMe SSD connects over PCIe (~3,500–7,000 MB/s); SATA is an acronym (/ˈsætə/) while HDD and SSD are initialisms.",
      "topic": "storage devices"
    },
    {
      "q": "A student has a <b>100 Mbps</b> home Internet connection and wants to back up a folder containing <b>500 photos</b> (each photo is <b>3 MB</b>) to cloud storage. What is the total folder size and the theoretical minimum upload time at 100 Mbps?",
      "options": [
        "1.5 GB total (1,500 MB); at 100 Mbps (12.5 MB/s), uploading 1,500 MB takes about 120 seconds.",
        "15 GB total (15,000 MB); at 100 Mbps (100 MB/s), uploading 15,000 MB takes about 150 seconds.",
        "1.5 GB total (1,500 MB); at 100 Mbps (100 MB/s), uploading 1,500 MB takes about 15 seconds.",
        "150 MB total (0.15 GB); at 100 Mbps (12.5 MB/s), uploading 150 MB takes about 12 seconds."
      ],
      "answer": 0,
      "why": "500 × 3 MB = 1,500 MB (1.5 GB). Because 1 byte = 8 bits, 100 Mbps (megabits per second) ÷ 8 = 12.5 MB/s (megabytes per second). Dividing 1,500 MB by 12.5 MB/s gives 120 seconds (2 minutes).",
      "topic": "units"
    },
    {
      "q": "A lecturer connects her laptop to a classroom display, charges the laptop, and transfers files from an external SSD — all through a single cable plugged into a touchscreen monitor hub. Which port carries power, data, and video on one cable, and how is the touchscreen classified?",
      "options": [
        "HDMI port; the touchscreen is classified purely as an output device like a standard monitor.",
        "USB-A port; the touchscreen is classified purely as an input device like a desktop keyboard.",
        "USB-C port; the touchscreen is classified as both an input and an output hardware device.",
        "Ethernet port; the touchscreen is classified as a non-volatile secondary storage peripheral."
      ],
      "answer": 2,
      "why": "USB-C carries data, video output, and charging power over one reversible cable; a touchscreen both displays images (output) and detects finger touches (input), making it a combined input/output (I/O) device.",
      "topic": "ports"
    }
  ]
};
