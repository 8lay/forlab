window.EXTRA = {
  code: "1.3",
  rounds: [
    {
      type: "choice", name: "Warm-up", level: "Easy",
      intro: "Choose the best answer.",
      items: [
        { q: "A support specialist needs to ___ patient.", options: ["be", "to be", "being", "is"], answer: 0,
          why: "<i>needs to</i> + verb: <i>needs to be patient</i>." },
        { q: "Who <b>creates and maintains websites</b>?", options: ["a database administrator", "a web developer", "a QA tester", "a systems analyst"], answer: 1,
          why: "A web developer creates and maintains websites." },
        { q: "I'm good at ___ problems.", options: ["solve", "solving", "to solve", "solved"], answer: 1,
          why: "<i>good at</i> + noun or -ing: <i>good at solving</i>." },
        { q: "Which of these is a <b>soft</b> skill?", options: ["SQL", "networking", "teamwork", "Python"], answer: 2,
          why: "Soft (professional) skills include communication, teamwork, problem-solving and time management. The others are technical (hard) skills." },
        { q: "Which sentence is correct?", options: ["I study in IT.", "I study IT.", "I studying IT.", "I am study IT."], answer: 1,
          why: "Say <i>I study IT</i>, not <i>I study in IT</i>." }
      ]
    },
    {
      type: "spot", name: "Spot the error", level: "Medium",
      intro: "Each sentence has <b>one</b> error. Tap the wrong word. If the error is a group of words, tap each word in it.",
      items: [
        { text: "She develop mobile apps for a bank in Amman.", wrong: "develop", accept: ["She develop"], fix: "develops",
          why: "Present simple, third person: <i>She develops</i>." },
        { text: "I can to build simple web pages with HTML.", wrong: "to", accept: ["can to", "to build"], fix: "(delete it)",
          why: "<i>can</i> + verb, with no <i>to</i>: <i>I can build</i>." },
        { text: "A database administrator is responsible for back up data every night.", wrong: "back", accept: ["back up", "for back", "for back up"], fix: "backing",
          why: "<i>is responsible for</i> + -ing: <i>responsible for backing up data</i>." },
        { text: "This semester I take five courses, including English for Computing.", wrong: "take", accept: ["I take"], fix: "am taking",
          why: "For now / this semester we use the present continuous: <i>I'm taking five courses</i>." },
        { text: "I'm able working in a team and explain technical ideas clearly.", wrong: "working", accept: ["able working"], fix: "to work",
          why: "<i>be able to</i> + verb: <i>I'm able to work</i>." }
      ]
    },
    {
      type: "crossword", name: "Crossword", level: "Hard",
      intro: "Jobs, skills and study words from this lecture.",
      words: [
        { word: "clarification", clue: "“Sorry, what do you mean by …?” asks for ___" },
        { word: "patient", clue: "“A support specialist needs to be ___.”" },
        { word: "analytical", clue: "A personal quality in the list: patient, organized, creative, ___, reliable, detail-oriented" },
        { word: "tester", clue: "“A QA ___ tests new software and reports bugs before it is released.”" },
        { word: "semester", clue: "“This ___ I'm taking English for Computing.”" },
        { word: "teamwork", clue: "A soft skill: working well with others" },
        { word: "reliable", clue: "A quality of a database administrator, from the role card" },
        { word: "degree", clue: "“I'm studying for a Bachelor's ___ in Information Technology.”" },
        { word: "penetration", clue: "___ testing: breaking into your own systems, safely and with permission" }
      ]
    },
    {
      type: "sort", name: "How is the -s said?", level: "Hard",
      intro: "Say each verb aloud, then sort it by the sound of its -s ending.",
      groups: ["/s/", "/z/", "/ɪz/"],
      items: [
        { t: "tests", g: 0, why: "After /t/ the ending is /s/." },
        { t: "supports", g: 0, why: "After /t/ the ending is /s/." },
        { t: "checks", g: 0, why: "After /k/ the ending is /s/." },
        { t: "designs", g: 1, why: "After the voiced sound /n/ the ending is /z/." },
        { t: "solves", g: 1, why: "After the voiced sound /v/ the ending is /z/." },
        { t: "configures", g: 1, why: "After a voiced vowel sound the ending is /z/." },
        { t: "manages", g: 2, why: "After the /dʒ/ sound the ending is /ɪz/." },
        { t: "fixes", g: 2, why: "The x in fix is /ks/; after an /s/ sound the ending is /ɪz/." },
        { t: "analyses", g: 2, why: "After a /z/ sound the ending is /ɪz/." }
      ]
    },
    {
      type: "choice", name: "Final round", level: "Extreme",
      intro: "Precise questions. Read every option before you choose.",
      items: [
        { q: "“I watch our systems for attacks and fix security weaknesses.” Who says this?", options: ["a systems analyst", "an information security analyst", "a network administrator", "a QA tester"], answer: 1,
          why: "An information security analyst protects networks and systems, monitors them for attacks and fixes weaknesses." },
        { q: "Which description of a <b>penetration test</b> is the most accurate?", options: ["Testing new software for bugs before it is released.", "Trying to break into your own systems, safely and with permission, to find weaknesses and make them stronger.", "Monitoring a network for slow connections.", "Backing up a database every night."], answer: 1,
          why: "Rana: “We try to break into our own systems, safely and with permission. It's called penetration testing.”" },
        { q: "Omar asks: “Sorry, what do you mean by ‘test them’?” What is he doing?", options: ["Closing the conversation politely", "Asking for clarification", "Showing disagreement", "Introducing himself"], answer: 1,
          why: "<i>Sorry, what do you mean by …?</i> asks for clarification; <i>So you mean …?</i> checks that he understood." },
        { q: "Which pair has the <b>same</b> -s sound?", options: ["tests / designs", "fixes / manages", "checks / solves", "supports / configures"], answer: 1,
          why: "Both are /ɪz/: after /ks/ (fix) and /dʒ/ (manage). The other pairs mix /s/ and /z/." },
        { q: "Which sentence uses the tenses correctly?", options: ["We are having labs on Mondays, and I take five courses now.", "We have labs on Mondays, and I'm taking five courses this semester.", "We have labs on Mondays, and I take five courses at the moment.", "We are having labs on Mondays, and I'm taking five courses this semester."], answer: 1,
          why: "Present simple for routines (<i>We have labs on Mondays</i>); present continuous for now / this semester (<i>I'm taking</i>)." },
        { q: "According to Rana, why is communication just as important as technical skills in her job?", options: ["Because she teaches programming to students.", "Because she writes reports and explains risks to managers who aren't technical.", "Because she answers customers' phone calls.", "Because all security documentation is in Arabic."], answer: 1,
          why: "“I write reports and explain risks to managers who aren't technical.” (Most security documentation is in English.)" }
      ]
    }
  ]
};
