window.EXTRA = {
  code: "2.1",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy",
      intro: "Choose the best answer.",
      items: [
        { q: "The main circuit board that connects all the components is the ___.", options: ["motherboard", "power supply unit", "graphics card", "system unit"], answer: 0,
          why: "The motherboard is the main circuit board that connects everything." },
        { q: "Which part converts <b>AC</b> from the wall into <b>DC</b>?", options: ["the CPU cooler", "the power supply unit (PSU)", "the GPU", "the RAM"], answer: 1,
          why: "The power supply unit converts AC from the wall into DC." },
        { q: "Which device is <b>both</b> input and output?", options: ["a scanner", "a printer", "a touchscreen", "a microphone"], answer: 2,
          why: "A touchscreen shows output and takes input." },
        { q: "One byte (B) is ___.", options: ["4 bits", "8 bits", "1,000 bits", "1,024 bits"], answer: 1,
          why: "1 byte = 8 bits; a bit is 0 or 1, the smallest unit." },
        { q: "How is <b>cache</b> pronounced?", options: ["like <i>catch</i>", "like <i>cash</i>", "like <i>cake</i>", "/ˈkæʃeɪ/ (ca-SHAY)"], answer: 1,
          why: "Cache is said like <i>cash</i>." }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium",
      intro: "Each sentence has <b>one</b> error. Tap the wrong word. If the error is a group of words, tap each word in it.",
      items: [
        { text: "My laptop has 8 GB of storage and a 512 GB SSD.", wrong: "storage", accept: ["of storage"], fix: "RAM",
          why: "8 GB is the RAM (memory); 512 GB is the storage. Do not call RAM storage, or storage memory." },
        { text: "An HDD stores data on flash memory, so it has no moving parts.", wrong: "flash memory", accept: ["flash"], fix: "magnetic platters",
          why: "An HDD is magnetic: spinning platters and a read/write head. SSDs and USB flash drives use flash memory." },
        { text: "RAM is non-volatile, so its contents stay when the power is off.", wrong: "non-volatile", fix: "volatile",
          why: "RAM is volatile: its contents are lost when the power is off. Storage is non-volatile." },
        { text: "The new laptop has 16GB of DDR5 memory.", wrong: "16GB", fix: "16 GB",
          why: "Write a space between the number and the unit: 16 GB." },
        { text: "Plug the monitor into an USB-C port to get video and charging.", wrong: "an", accept: ["an USB-C"], fix: "a",
          why: "USB starts with /juː/, a consonant sound: <i>a USB-C port</i>." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard",
      intro: "Hardware vocabulary from this lecture.",
      words: [
        { word: "motherboard", clue: "The main circuit board that connects everything" },
        { word: "peripheral", clue: "Any device connected to the system unit" },
        { word: "volatile", clue: "Describes RAM: its contents are lost when the power is off" },
        { word: "platter", clue: "A flat round disk inside an HDD" },
        { word: "firmware", clue: "Start-up software stored on a chip, e.g. BIOS or UEFI" },
        { word: "cache", clue: "Very fast, small memory inside the CPU" },
        { word: "core", clue: "One processing unit inside the CPU" },
        { word: "terabyte", clue: "About 1,000 GB" },
        { word: "upgrade", clue: "Make something better or newer, e.g. from 8 GB to 16 GB of RAM" }
      ]
    },
    {
      type: "sort", name: "Memory or storage?", level: "Hard",
      intro: "Sort each description.",
      groups: ["Memory (RAM)", "Storage"],
      items: [
        { t: "Its contents are lost when the power is off.", g: 0, why: "RAM is volatile." },
        { t: "Holds the programs and data the CPU is using now.", g: 0, why: "That is the job of RAM, the main memory." },
        { t: "Typically 8–32 GB in a laptop.", g: 0, why: "RAM sizes; storage is typically 256 GB – 2 TB." },
        { t: "Current type: DDR5", g: 0, why: "DDR5 is the current generation of RAM." },
        { t: "Keeps the operating system, programs and files.", g: 1, why: "Storage is permanent." },
        { t: "Non-volatile: data stays when the power is off.", g: 1, why: "Storage keeps data without power." },
        { t: "NVMe SSD, SATA SSD or HDD", g: 1, why: "These are storage drives." },
        { t: "Much larger than RAM, but slower.", g: 1, why: "Storage: 256 GB – 2 TB, slower than RAM." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme",
      intro: "Precise questions. Read every option before you choose.",
      items: [
        { q: "Lina's laptop has a fast 8-core CPU, 8 GB of RAM and a 512 GB NVMe SSD. It freezes with Teams, 20 tabs and a code editor open. What is the best advice?", options: ["Buy a faster CPU.", "Upgrade the RAM to 16 GB, if it is not soldered.", "Replace the NVMe SSD with an HDD.", "Use a dedicated GPU."], answer: 1,
          why: "The RAM fills up, so data is moved to the much slower drive. More RAM solves it." },
        { q: "Order the drives from <b>fastest</b> to <b>slowest</b>.", options: ["HDD > SATA SSD > NVMe SSD", "SATA SSD > NVMe SSD > HDD", "NVMe SSD > SATA SSD > HDD", "NVMe SSD > HDD > SATA SSD"], answer: 2,
          why: "An NVMe SSD (via PCIe) is several times faster than a SATA SSD, which is much faster than an HDD." },
        { q: "Inside the CPU, which part does calculations and comparisons?", options: ["the control unit (CU)", "the arithmetic logic unit (ALU)", "the cache", "the cooler"], answer: 1,
          why: "The ALU does calculations and comparisons; the CU directs and coordinates the flow of data." },
        { q: "A network speed of <b>100 Mbps</b> means 100 ___ per second.", options: ["megabytes", "megabits", "kilobytes", "gigabits"], answer: 1,
          why: "b = bit, B = byte: Mbps = megabits per second." },
        { q: "Which pair is correct in <b>both</b> parts?", options: ["a SSD / a HDMI cable", "an SSD / an HDMI cable", "an SSD / a HDMI cable", "a SSD / an HDMI cable"], answer: 1,
          why: "Both are said letter by letter and begin with a vowel sound: /es/ and /eɪtʃ/." },
        { q: "“My phone has 128 GB of memory.” What does the speaker most likely mean, and how should it be said?", options: ["RAM; it is correct as it is.", "Storage; say “128 GB of storage”.", "Cache; say “128 GB of cache”.", "Firmware; say “128 GB of ROM”."], answer: 1,
          why: "This common confusion usually means storage: say 128 GB of storage and, for example, 8 GB of RAM." }
      ]
    }
  ]
};
