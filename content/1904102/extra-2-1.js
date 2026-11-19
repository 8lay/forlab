window.EXTRA = {
  "code": "2.1",
  "rounds": [
    {
      "type": "choice",
      "name": "Warm-up",
      "level": "Easy",
      "intro": "Choose the best answer.",
      "items": [
        {
          "q": "Which part removes heat from the CPU?",
          "options": [
            "the PSU",
            "the cache",
            "the motherboard",
            "the cooler"
          ],
          "answer": 3,
          "why": "The cooler sits on the CPU and removes heat from it.",
          "topic": "components"
        },
        {
          "q": "A barcode reader at a shop till is…",
          "options": [
            "a network card",
            "a storage device",
            "an input device",
            "an output device"
          ],
          "answer": 2,
          "why": "It sends data into the computer: input.",
          "topic": "input and output"
        },
        {
          "q": "Which is the largest?",
          "options": [
            "8,000 KB",
            "1,000 MB",
            "900 GB",
            "1 TB"
          ],
          "answer": 3,
          "why": "1 TB ≈ 1,000 GB, more than 900 GB. 1,000 MB is only about 1 GB.",
          "topic": "units"
        },
        {
          "q": "DDR5 is the current type of…",
          "options": [
            "SSD",
            "GPU",
            "RAM",
            "CPU cache"
          ],
          "answer": 2,
          "why": "DDR5 (double data rate, 5th generation) is the current mainstream RAM.",
          "topic": "memory or storage"
        },
        {
          "q": "Which port sends video and audio to a TV?",
          "options": [
            "3.5 mm jack",
            "USB-A",
            "HDMI",
            "SD card reader"
          ],
          "answer": 2,
          "why": "HDMI: video + audio to a screen.",
          "topic": "ports"
        },
        {
          "q": "“12-core” tells you…",
          "options": [
            "how much RAM is fitted in the laptop",
            "how fast the processor's clock runs",
            "how big the CPU's cache memory is",
            "how many processing units the CPU has"
          ],
          "answer": 3,
          "why": "A core is one processing unit inside the CPU.",
          "topic": "CPU"
        },
        {
          "q": "How do you say 16 GB?",
          "options": [
            "sixteen jigabytes",
            "sixteen G B's",
            "sixteen gigabytes (hard g)",
            "sixteen gibs"
          ],
          "answer": 2,
          "why": "Gigabyte has a hard g, like go.",
          "topic": "units"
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
          "text": "My laptop has 8 GB of storage and a 512 GB SSD.",
          "wrong": "storage",
          "accept": [
            "of storage"
          ],
          "fix": "RAM",
          "why": "8 GB is the RAM (memory); 512 GB is the storage. Do not call RAM storage, or storage memory."
        },
        {
          "text": "An HDD stores data on flash memory, so it has no moving parts.",
          "wrong": "flash memory",
          "accept": [
            "flash"
          ],
          "fix": "magnetic platters",
          "why": "An HDD is magnetic: spinning platters and a read/write head. SSDs and USB flash drives use flash memory."
        },
        {
          "text": "RAM is non-volatile, so its contents stay when the power is off.",
          "wrong": "non-volatile",
          "fix": "volatile",
          "why": "RAM is volatile: its contents are lost when the power is off. Storage is non-volatile."
        },
        {
          "text": "The new laptop has 16GB of DDR5 memory.",
          "wrong": "16GB",
          "fix": "16 GB",
          "why": "Write a space between the number and the unit: 16 GB."
        },
        {
          "text": "Plug the monitor into an USB-C port to get video and charging.",
          "wrong": "an",
          "accept": [
            "an USB-C"
          ],
          "fix": "a",
          "why": "USB starts with /juː/, a consonant sound: <i>a USB-C port</i>."
        }
      ]
    },
    {
      "type": "crossword",
      "name": "Crossword",
      "level": "Hard",
      "intro": "Hardware vocabulary from this lecture.",
      "words": [
        {
          "word": "motherboard",
          "clue": "The main circuit board that connects everything"
        },
        {
          "word": "peripheral",
          "clue": "Any device connected to the system unit"
        },
        {
          "word": "volatile",
          "clue": "Describes RAM: its contents are lost when the power is off"
        },
        {
          "word": "platter",
          "clue": "A flat round disk inside an HDD"
        },
        {
          "word": "firmware",
          "clue": "Start-up software stored on a chip, e.g. BIOS or UEFI"
        },
        {
          "word": "cache",
          "clue": "Very fast, small memory inside the CPU"
        },
        {
          "word": "core",
          "clue": "One processing unit inside the CPU"
        },
        {
          "word": "terabyte",
          "clue": "About 1,000 GB"
        },
        {
          "word": "upgrade",
          "clue": "Make something better or newer, e.g. from 8 GB to 16 GB of RAM"
        }
      ]
    },
    {
      "type": "sort",
      "name": "Input, output or storage?",
      "level": "Hard",
      "intro": "Sort each device by what it does.",
      "groups": [
        "Input",
        "Output",
        "Storage"
      ],
      "items": [
        {
          "t": "keyboard",
          "g": 0,
          "why": "You type data into the computer."
        },
        {
          "t": "microphone",
          "g": 0,
          "why": "It takes sound into the computer."
        },
        {
          "t": "scanner",
          "g": 0,
          "why": "It copies a paper document into the computer."
        },
        {
          "t": "webcam",
          "g": 0,
          "why": "It takes video into the computer."
        },
        {
          "t": "monitor",
          "g": 1,
          "why": "It shows information to the user."
        },
        {
          "t": "printer",
          "g": 1,
          "why": "It puts information on paper."
        },
        {
          "t": "speakers",
          "g": 1,
          "why": "They play sound."
        },
        {
          "t": "flash drive",
          "g": 2,
          "why": "It keeps files when the power is off."
        },
        {
          "t": "HDD",
          "g": 2,
          "why": "A hard disk drive keeps files permanently."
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
          "q": "Ali: 32 GB RAM, 512 GB NVMe SSD (40% used), integrated graphics. His 3D modelling app is slow and jerky. Best upgrade?",
          "options": [
            "an extra external HDD",
            "more RAM, from 32 GB up to 64 GB",
            "a faster NVMe SSD",
            "a computer with a dedicated GPU"
          ],
          "answer": 3,
          "why": "3D work is graphics work. Integrated graphics are too weak; Ali already has plenty of RAM and a fast, half-empty SSD.",
          "topic": "diagnosis"
        },
        {
          "q": "Mona has 8 GB of RAM and a 1 TB NVMe SSD. With Teams, 25 tabs and a photo editor open, it freezes. The RAM is soldered. Honest advice?",
          "options": [
            "Add an external HDD to give her more space.",
            "Replace the NVMe SSD with a larger, newer SATA SSD.",
            "Buy a CPU with a higher boost clock speed.",
            "More RAM; as it is soldered, that means a new laptop."
          ],
          "answer": 3,
          "why": "The RAM fills up, so data spills to the much slower drive. Soldered RAM is fixed to the motherboard and cannot be upgraded.",
          "topic": "diagnosis"
        },
        {
          "q": "Tarek's PC starts quickly from its SSD, but his big project drive is slow and makes a clicking noise. What is the likely cause?",
          "options": [
            "The project drive is an HDD with moving parts.",
            "The PC does not have enough RAM for projects.",
            "The GPU is too weak to open big project files.",
            "The CPU cache is too small for large files."
          ],
          "answer": 0,
          "why": "Clicking comes from a mechanical drive: an HDD has spinning platters and a moving head, and it is slow. An SSD would fix both.",
          "topic": "diagnosis"
        },
        {
          "q": "A laptop has 16 GB of RAM and 512 GB of storage. A video project is 600 GB. What is the problem?",
          "options": [
            "It does not fit in RAM, so it can never be saved.",
            "It needs a 600 GB cache inside the CPU.",
            "It does not fit in storage; RAM is not the issue.",
            "The GPU must have 600 GB of its own memory."
          ],
          "answer": 2,
          "why": "Files are kept in storage. The project is larger than the 512 GB drive, so it needs a larger or an external drive (or the cloud).",
          "topic": "memory or storage"
        },
        {
          "q": "A projector has only HDMI; the laptop has only USB-C. Which statement is right?",
          "options": [
            "USB-C carries display, so a USB-C to HDMI adapter works.",
            "HDMI carries only audio, so no picture will show.",
            "She must use the 3.5 mm jack to send the video.",
            "USB-C carries only power and charging, so this cannot work."
          ],
          "answer": 0,
          "why": "USB-C carries data, charging and display, and HDMI carries video and audio, so an adapter connects them.",
          "topic": "ports"
        },
        {
          "q": "A team must open the same files from home, from the lab and on their phones. Which storage fits?",
          "options": [
            "cloud storage",
            "an optical disc",
            "an HDD in the lab PC",
            "a USB flash drive"
          ],
          "answer": 0,
          "why": "Cloud storage is on remote servers: access from any device, with a connection. The others stay in one place.",
          "topic": "storage devices"
        },
        {
          "q": "Which of these is a <b>peripheral</b>?",
          "options": [
            "the RAM modules inside",
            "a printer connected by USB",
            "the CPU and the CPU cooler",
            "the motherboard itself"
          ],
          "answer": 1,
          "why": "A peripheral is a device connected to the system unit from outside. The others are inside it.",
          "topic": "components"
        },
        {
          "q": "Where is an M.2 SSD mounted?",
          "options": [
            "inside the power supply unit",
            "on top of the CPU cooler",
            "in a drive bay, with a cable",
            "directly on the motherboard"
          ],
          "answer": 3,
          "why": "An M.2 SSD is small and is mounted on the motherboard (usually an NVMe drive).",
          "topic": "components"
        }
      ],
      "draw": 6
    }
  ]
};
