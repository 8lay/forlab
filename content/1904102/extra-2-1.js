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
          "q": "The main circuit board is the…",
          "options": [
            "system unit",
            "cooler",
            "graphics card",
            "motherboard"
          ],
          "answer": 3,
          "why": "The motherboard is the main circuit board that connects everything.",
          "topic": "components"
        },
        {
          "q": "Which is both input and output?",
          "options": [
            "a document scanner",
            "a microphone",
            "a laser printer",
            "a touchscreen"
          ],
          "answer": 3,
          "why": "A touchscreen shows output and takes input.",
          "topic": "input and output"
        },
        {
          "q": "Cache is pronounced like…",
          "options": [
            "cast",
            "cake",
            "cash",
            "catch"
          ],
          "answer": 2,
          "why": "cache = cash: very fast, small memory inside the CPU.",
          "topic": "CPU"
        },
        {
          "q": "100 Mbps measures…",
          "options": [
            "megabits",
            "memory size",
            "megabytes",
            "screen size"
          ],
          "answer": 0,
          "why": "b = bit, B = byte: Mbps = megabits per second (network speed).",
          "topic": "units"
        },
        {
          "q": "Current RAM generation:",
          "options": [
            "UEFI",
            "SATA",
            "DDR5",
            "NVMe"
          ],
          "answer": 2,
          "why": "DDR5 (double data rate, 5th generation) is the current mainstream RAM.",
          "topic": "memory and storage"
        },
        {
          "q": "Which storage reads data with a laser?",
          "options": [
            "memory card",
            "NVMe SSD",
            "USB flash drive",
            "optical disc"
          ],
          "answer": 3,
          "why": "Optical discs (CD, DVD, Blu-ray): a laser reads and writes data.",
          "topic": "storage devices"
        },
        {
          "q": "Any device connected to the system unit is a…",
          "options": [
            "processing unit",
            "storage platter",
            "peripheral",
            "connector cable"
          ],
          "answer": 2,
          "why": "Any device connected to the system unit is a peripheral.",
          "topic": "input and output"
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
      "name": "Memory or storage?",
      "level": "Hard",
      "intro": "Sort each description.",
      "groups": [
        "Memory (RAM)",
        "Storage"
      ],
      "items": [
        {
          "t": "Its contents are lost when the power is off.",
          "g": 0,
          "why": "RAM is volatile."
        },
        {
          "t": "Holds the programs and data the CPU is using now.",
          "g": 0,
          "why": "That is the job of RAM, the main memory."
        },
        {
          "t": "Typically 8–32 GB in a laptop.",
          "g": 0,
          "why": "RAM sizes; storage is typically 256 GB – 2 TB."
        },
        {
          "t": "Current type: DDR5",
          "g": 0,
          "why": "DDR5 is the current generation of RAM."
        },
        {
          "t": "Keeps the operating system, programs and files.",
          "g": 1,
          "why": "Storage is permanent."
        },
        {
          "t": "Non-volatile: data stays when the power is off.",
          "g": 1,
          "why": "Storage keeps data without power."
        },
        {
          "t": "NVMe SSD, SATA SSD or HDD",
          "g": 1,
          "why": "These are storage drives."
        },
        {
          "t": "Much larger than RAM, but slower.",
          "g": 1,
          "why": "Storage: 256 GB – 2 TB, slower than RAM."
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
          "q": "Sara's 256 GB SSD is 98% full, and she edits videos. What does she need?",
          "options": [
            "a new power supply",
            "more storage space",
            "a faster 12-core CPU",
            "more RAM for editing"
          ],
          "answer": 1,
          "why": "Storage nearly full → a larger SSD, an external SSD or cloud storage.",
          "topic": "advice"
        },
        {
          "q": "Khaled's 3D games are slow and jerky with integrated graphics. Best advice?",
          "options": [
            "more cache in the CPU",
            "a dedicated GPU",
            "a higher refresh rate screen",
            "a larger and faster SSD"
          ],
          "answer": 1,
          "why": "Integrated graphics are too weak → a computer with a dedicated (discrete) GPU.",
          "topic": "advice"
        },
        {
          "q": "Why does the operating system copy a program from storage into RAM?",
          "options": [
            "Storage loses data when the power is off.",
            "The CPU reads RAM much faster.",
            "The drive needs space to cool down.",
            "RAM is much larger than the storage drive."
          ],
          "answer": 1,
          "why": "The CPU can read data from RAM much faster than from a drive.",
          "topic": "reading"
        },
        {
          "q": "Which part does <b>calculations and comparisons</b>?",
          "options": [
            "the arithmetic logic unit",
            "the power supply unit",
            "the control unit",
            "the CPU cooler and fan"
          ],
          "answer": 0,
          "why": "The arithmetic logic unit (ALU) does calculations and comparisons.",
          "topic": "CPU"
        },
        {
          "q": "NVMe stands for…",
          "options": [
            "New Volume Memory Engine",
            "Network Video Media Exchange",
            "Native Virtual Memory Edition",
            "Non-Volatile Memory Express"
          ],
          "answer": 3,
          "why": "NVMe = Non-Volatile Memory Express, a protocol for fast SSDs that connect through PCIe.",
          "topic": "abbreviations"
        },
        {
          "q": "Order from smallest to largest:",
          "options": [
            "KB < MB < GB < TB",
            "GB < MB < KB < TB",
            "KB < GB < MB < TB",
            "MB < KB < GB < TB"
          ],
          "answer": 0,
          "why": "Each unit is about 1,000 times the one before: KB < MB < GB < TB.",
          "topic": "units"
        },
        {
          "q": "Typical RAM in a laptop today:",
          "options": [
            "about 1 MB",
            "1–2 GB",
            "8–32 GB",
            "256 GB – 2 TB"
          ],
          "answer": 2,
          "why": "Typical laptop RAM is 8–32 GB; storage is typically 256 GB – 2 TB.",
          "topic": "memory and storage"
        },
        {
          "q": "Which drive has <b>moving parts</b>?",
          "options": [
            "a hard disk drive",
            "a SATA SSD",
            "a USB flash drive",
            "an NVMe SSD"
          ],
          "answer": 0,
          "why": "An HDD has spinning platters and a moving read/write head; SSDs have no moving parts.",
          "topic": "storage devices"
        }
      ],
      "draw": 6
    }
  ]
};
