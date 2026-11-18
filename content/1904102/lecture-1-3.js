window.LECTURE = {
  code: "1.3", week: 1, guide: true,
  short: "IT study, skills, careers and roles",
  title: "Talking about IT study, skills, careers, and professional roles",
  intro: "Describe what you study, say who does what in IT, talk about your skills, and hold a short professional conversation at a careers day.",
  words: ["web developer", "I'm good at…", "QA tester", "teamwork", "SQL", "What do you mean by…?", "degree", "analyst"],
  outcomes: [
    "<b>Describe</b> your IT studies using accurate academic vocabulary.",
    "<b>Match</b> common IT job titles to their main duties.",
    "<b>Describe</b> skills and personal qualities with <i>good at</i>, <i>can</i> and <i>be able to</i>.",
    "<b>Ask and answer</b> questions about IT careers, including a clarification question.",
    "<b>Introduce yourself</b> professionally in about 30 seconds."
  ],
  prev: { href: "../lecture-1-2/", label: "Lecture 1.2" },
  next: { href: "../lecture-2-1/", label: "Lecture 2.1" },

  scenes: [
    {
      extra: true, nav: "Warm-up", kicker: "Warm-up · Pairs · 3 min", title: "Why IT?",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "Ask your partner the three questions.",
          "Listen and note one interesting answer.",
          "Tell the class about your partner: <i>Sara chose IT because…</i>" ],
          foot: "<b>Expected output:</b> one sentence about your partner, in the third person (<i>He wants to… / She likes…</i>)." },
        { t: "sub", html: "Ask your partner" },
        { t: "list", items: [
          "Why did you choose to study IT?",
          "Which IT job sounds interesting to you? Why?",
          "What technology do you use most in your daily life?" ] }
      ]
    },
    {
      nav: "Your studies", kicker: "Academic vocabulary", title: "Talking about your studies",
      blocks: [
        { t: "cards", cols: 2, items: [
          { icon: "🎓", title: "Vocabulary for your studies", tone: "blue", list: [
            "<b>degree</b> (a Bachelor's degree in IT) · <b>major / specialization</b>",
            "<b>course</b> (English for Computing, 1904102) · <b>credit hours</b> · <b>semester</b>",
            "<b>lecture</b> · <b>lab session</b> · <b>assignment</b> · <b>project</b> · <b>quiz</b> · <b>exam</b>",
            "<b>first-year student</b> [[/ freshman::Study guide: a first-year student is also called a <b>freshman</b>.]] · <b>instructor</b> · <b>classmate</b> · <b>e-learning portal</b>" ] },
          { icon: "🗣️", title: "Model sentences", tone: "mint", list: [
            "I'm a first-year student at the King Abdullah II School for Information Technology.",
            "I'm studying for a Bachelor's degree in Information Technology.",
            "This semester I'm taking English for Computing. It's a three-credit-hour course.",
            "I'm interested in web development, so I'm learning HTML in my free time." ] }
        ] },
        { t: "callout", tone: "warn", icon: "🧠", title: "Grammar", html: "<b>Present simple</b> for routines (<i>We have labs on Mondays</i>); <b>present continuous</b> for now / this semester (<i>I'm taking five courses</i>). Say <span class='good'>I study IT</span>, not <span class='bad'>I study in IT</span>." }
      ]
    },
    {
      nav: "Who does what?", kicker: "IT roles", title: "Who does what in IT?",
      blocks: [
        { t: "roles", items: [
          { icon: "💻", role: "Software developer", does: "Designs and builds computer applications or programs.", skills: ["programming (Python, Java)", "problem-solving", "teamwork"], says: "A software developer <b>designs</b> and <b>builds</b> programs." },
          { icon: "🌐", role: "Web developer", does: "Creates and maintains websites, fixes bugs and works with designers.", skills: ["HTML, CSS, JavaScript", "teamwork", "creative", "detail-oriented"], says: "A web developer <b>creates</b> and <b>maintains</b> websites." },
          { icon: "🖧", role: "Network &amp; systems administrator", does: "Installs, sets up, configures and maintains computer systems and networks.", skills: ["networking", "problem-solving", "reliable"], says: "A network administrator <b>maintains</b> networks." },
          { icon: "🗄️", role: "Database administrator", does: "Creates or organizes systems to store, back up and secure data against breaches.", skills: ["SQL", "attention to detail", "reliable", "organized"], says: "A database administrator <b>is responsible for backing up</b> data." },
          { icon: "🛡️", role: "Information security analyst", does: "Plans and carries out measures to protect networks and systems, monitors them for attacks and performs penetration tests.", skills: ["networking", "some programming", "communication"], says: "A security analyst <b>protects</b> networks and systems." },
          { icon: "🎧", role: "IT support specialist", does: "Helps computer users, solves technical problems and sets up accounts.", skills: ["problem-solving", "clear communication", "patient", "friendly"], says: "A support specialist <b>needs to be</b> patient." },
          { icon: "📊", role: "Systems analyst", does: "Studies an organization's systems and designs ways to improve them.", skills: ["data analysis", "analytical", "communication"], says: "A systems analyst <b>studies</b> systems and <b>designs</b> improvements." },
          { icon: "🐞", role: "QA analyst / tester", does: "Tests applications and programs and reports defects (bugs).", skills: ["detail-oriented", "analytical", "clear written reports"], says: "A QA tester <b>tests</b> new software and <b>reports</b> bugs." }
        ] },
        { t: "p", html: "<small><i>Duties paraphrased from the U.S. BLS Occupational Outlook Handbook (supplementary). Compare Infotech Unit 26 “Jobs in ICT” (p. 129); PEU ICT Unit 18A “Jobs in computing” (p. 46).</i></small>" }
      ]
    },
    {
      nav: "Describing jobs", kicker: "Language focus", title: "Language for describing jobs",
      blocks: [
        { t: "table", head: ["Pattern", "Example"], rows: [
          ["job + verb<b>-s</b>", "A web developer <b>creates</b> and <b>maintains</b> websites."],
          ["is responsible for + <b>-ing</b>", "A database administrator <b>is responsible for backing up</b> data."],
          ["His / Her main job is to + verb", "<b>Her main job is to protect</b> the company's network."],
          ["works with / works in", "He <b>works with</b> designers. She <b>works in</b> a small team."],
          ["needs to + verb", "A support specialist <b>needs to be</b> patient."]
        ] },
        { t: "callout", tone: "tip", icon: "🗣️", title: "Pronounce the -s", list: [
          "<b>/s/</b> after p, t, k, f: <i>tests, supports, checks</i>",
          "<b>/z/</b> after other voiced sounds: <i>designs, solves, configures</i>",
          "<b>/ɪz/</b> after s, z, sh, ch, j sounds: <i>manages, fixes, analyses</i>",
          "Common error: <span class='bad'>She develop apps</span> → <span class='good'>She develops apps.</span>" ] },
        { t: "sub", html: "Try it: how do you say the -s?" },
        { t: "pick", items: [
          { q: "tests", options: ["/s/", "/z/", "/ɪz/"], answer: 0, why: "After /t/ the ending is /s/." },
          { q: "solves", options: ["/s/", "/z/", "/ɪz/"], answer: 1, why: "After the voiced sound /v/ the ending is /z/." },
          { q: "fixes", options: ["/s/", "/z/", "/ɪz/"], answer: 2, why: "After an /s/ sound (the <i>x</i> in <i>fix</i> is /ks/) the ending is /ɪz/." }
        ] }
      ]
    },
    {
      extra: true, nav: "Who says this?", kicker: "Guided practice · Pairs · 3 min", title: "Who says this?",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "Read each quote.",
          "Decide which job from “Who does what in IT?” it describes.",
          "Write a full sentence in the third person: <i>An IT support specialist helps staff when…</i>" ],
          foot: "<b>Expected output:</b> six sentences with correct <i>-s</i> endings." },
        { t: "pick", items: [
          { n: "a", q: "“I help staff when their computers or printers don't work.”", options: ["Network administrator", "IT support specialist", "Database administrator", "Systems analyst"], answer: 1, why: "An IT support specialist helps computer users and solves technical problems." },
          { n: "b", q: "“I write code and build mobile apps.”", options: ["Web developer", "Systems analyst", "Software developer", "QA analyst / tester"], answer: 2, why: "A software developer (here, a mobile app developer) designs and builds applications." },
          { n: "c", q: "“I test new software and report bugs before it is released.”", options: ["QA analyst / tester", "Software developer", "IT support specialist", "Systems analyst"], answer: 0, why: "A QA analyst / tester finds problems in applications and reports defects." },
          { n: "d", q: "“I make sure our data is stored safely and can be found quickly.”", options: ["Network administrator", "Systems analyst", "Database administrator", "Information security analyst"], answer: 2, why: "A database administrator organizes systems to store and secure data." },
          { n: "e", q: "“I watch our systems for attacks and fix security weaknesses.”", options: ["Network administrator", "Security analyst", "Systems analyst", "Database administrator"], answer: 1, why: "An information security analyst protects networks and systems." },
          { n: "f", q: "“I set up and maintain the company's network.”", options: ["Information security analyst", "IT support specialist", "Network administrator", "Database administrator"], answer: 2, why: "A network and systems administrator installs, configures and maintains networks." }
        ] },
        { t: "callout", tone: "info", title: "Third-person model", html: "<i>A QA tester <b>tests</b> new software and <b>reports</b> bugs before it is released.</i>" }
      ]
    },
    {
      nav: "Skills and qualities", kicker: "Talking about yourself", title: "Skills and personal qualities",
      blocks: [
        { t: "cards", cols: 3, items: [
          { icon: "🛠️", title: "Technical (hard) skills", tone: "blue", list: [
            "programming (e.g. Python, Java)", "web development (HTML, CSS, JavaScript)", "databases and SQL", "networking", "cybersecurity basics", "data analysis" ] },
          { icon: "🤝", title: "Soft (professional) skills", tone: "mint", list: [
            "communication (spoken and written)", "teamwork", "problem-solving", "time management", "ability to learn quickly" ] },
          { icon: "🌟", title: "[[Personal qualities::Memory trick from the study guide: <b>PO CARD</b> = <b>P</b>atient, <b>O</b>rganized, <b>C</b>reative, <b>A</b>nalytical, <b>R</b>eliable, <b>D</b>etail-oriented.]]", tone: "sun", list: [
            "patient", "organized", "creative", "analytical", "reliable", "detail-oriented" ] }
        ] },
        { t: "sub", html: "Sentence starters" },
        { t: "chips", items: ["I'm good at + noun / -ing", "I can + verb", "I'm able to + verb", "I have experience with …", "I'd like to work as a/an + job"] },
        { t: "callout", tone: "plus", plus: true, title: "Examples for each sentence starter", list: [
          "I'm <b>good at</b> + noun / -ing <i>(programm<b>ing</b>)</i>",
          "I <b>can</b> + verb <i>(carry out measures to protect networks)</i>",
          "I'm <b>able to</b> + verb <i>(configure the computer system)</i>",
          "I <b>have experience with</b> … <i>(C++ / cloud VMs)</i>",
          "I'd like to <b>work as a/an</b> + job <i>(QA tester)</i>" ] },
        { t: "sub", html: "Try it" },
        { t: "pick", items: [
          { q: "I'm good at ___ problems.", options: ["solve", "solving", "to solve"], answer: 1, why: "<i>good at</i> + noun / <b>-ing</b>." },
          { q: "I ___ simple web pages.", options: ["can build", "can built", "can to build", "can building"], answer: 0, why: "<i>can</i> + the base verb: no <i>to</i>, no <i>-ing</i>, no past participle." },
          { q: "I'm able ___ in a team.", options: ["work", "working", "to work"], answer: 2, why: "<i>be able to</i> + verb." }
        ] }
      ]
    },
    {
      nav: "Model dialogue", kicker: "Speaking · Pairs · 4 min", title: "A careers day conversation",
      blocks: [
        { t: "p", html: "Teaching dialogue (original, written for this course). Read it aloud with a partner: <b>A = Omar</b>, <b>B = Rana</b>." },
        { t: "chat", right: "Rana", lines: [
          ["Omar", "Excuse me, are you from the security team at TechNova?"],
          ["Rana", "Yes, I am. I'm Rana Haddad. I'm an information security analyst."],
          ["Omar", "Nice to meet you. I'm Omar, a first-year IT student. Could you tell me what you do?"],
          ["Rana", "Sure. I protect our company's networks and systems. I monitor them for attacks, and I test them to find weaknesses."],
          ["Omar", "[[Sorry, what do you mean by::Asking for clarification.]] “test them”?"],
          ["Rana", "Good question. We try to break into our own systems, safely and with permission. It's called penetration testing."],
          ["Omar", "I see. [[So you mean::Asking for clarification: checking that you understood.]] you attack your own systems to make them stronger?"],
          ["Rana", "Exactly."],
          ["Omar", "What skills do I need for a job like yours?"],
          ["Rana", "You need good networking knowledge and some programming. But communication is just as important. I write reports and explain risks to managers who aren't technical."],
          ["Omar", "That's really helpful. What do you recommend for a first-year student?"],
          ["Rana", "Read a little in English every day and keep a glossary of new terms. Most security documentation is in English."],
          ["Omar", "Thank you very much for your time."],
          ["Rana", "You're welcome. Good luck with your studies!"]
        ] },
        { t: "callout", tone: "plus", plus: true, title: "What to take from the dialogue", list: [
          "<b>Penetration test:</b> trying to break into your own company's computer systems or networks, safely and with permission, to find defects and weaknesses and to make them <b>stronger</b>.",
          "<b>Skills required for an information security analyst</b> — hard (technical) skills: good <u>networking</u> knowledge and some <u>programming</u>. Soft skills: communication, for writing reports and explaining risks to managers who aren't technical.",
          "<b>Recommendations for becoming an information security analyst:</b> read a little in English every day, and keep a glossary of new terms — as most security documentation (U) <b>is</b> in English." ] }
      ]
    },
    {
      extra: true, nav: "Dialogue questions", kicker: "Comprehension · Pairs · 3 min", title: "Check your understanding of the dialogue",
      blocks: [
        { t: "p", html: "Answer with your partner in full sentences and find the exact words in the dialogue. Then tap to check." },
        { t: "reveal", items: [
          { q: "What is Rana's job?", a: "She is an information security analyst." },
          { q: "What is penetration testing, in your own words?", a: "Trying to break into your own systems, safely and with permission, to find weaknesses." },
          { q: "Which two technical areas does Rana mention?", a: "Networking and programming." },
          { q: "Why is communication important in her job?", a: "She writes reports and explains risks to managers who aren't technical." },
          { q: "Which question does Omar use to ask for clarification?", a: "<i>“Sorry, what do you mean by ‘test them’?”</i> (He also checks: <i>“So you mean…?”</i>)" }
        ] }
      ]
    },
    {
      nav: "Useful phrases", kicker: "Phrase bank", title: "Useful phrases for career conversations",
      blocks: [
        { t: "cards", cols: 2, items: [
          { icon: "❓", title: "Asking about a job", list: ["Could you tell me what you do?", "What does a typical day look like?", "What skills do I need for this job?"] },
          { icon: "🙋", title: "Talking about yourself", list: ["I'm a first-year IT student.", "I'm interested in … because …", "I'm good at …, and I'm improving my …"] },
          { icon: "🔍", title: "Asking for clarification", tone: "sun", list: ["Sorry, what do you mean by …?", "Could you say that again, please?", "So you mean that …?"] },
          { icon: "👋", title: "Showing interest and closing", tone: "mint", list: ["That sounds interesting!", "That's really helpful, thank you.", "Thank you for your time."] }
        ] }
      ]
    },
    {
      nav: "Role-play", kicker: "Role-play · Pairs · 8 min", title: "Role-play: careers day",
      blocks: [
        { t: "callout", tone: "todo", title: "What to do", steps: [
          "A is a first-year student. B chooses a role card.",
          "A asks at least three questions and one clarification question.",
          "B answers using the role card.",
          "After 3 minutes, swap roles and choose a new card." ] },
        { t: "cards", cols: 3, items: [
          { icon: "🌐", title: "Role card 1 · Web developer", tone: "blue", list: [
            "<b>Duties:</b> create and maintain websites; fix bugs; work with designers",
            "<b>Skills:</b> HTML, CSS, JavaScript; teamwork",
            "<b>Qualities:</b> [[creative, detail-oriented::Memory trick: <b>CD</b>.]]",
            "<b>Advice:</b> build a small personal website" ] },
          { icon: "🎧", title: "Role card 2 · IT support specialist", tone: "mint", list: [
            "<b>Duties:</b> help users; solve computer and printer problems; set up accounts",
            "<b>Skills:</b> problem-solving; clear communication",
            "<b>Qualities:</b> [[patient, friendly::Memory trick: <b>PF</b>.]]",
            "<b>Advice:</b> practise explaining things simply" ] },
          { icon: "🗄️", title: "Role card 3 · Database administrator", tone: "sun", list: [
            "<b>Duties:</b> organize and secure data; back up databases; write queries",
            "<b>Skills:</b> SQL; attention to detail",
            "<b>Qualities:</b> [[reliable, organized::Memory trick: <b>RO</b>.]]",
            "<b>Advice:</b> start learning SQL early" ] }
        ] },
        { t: "callout", tone: "info", icon: "☑️", title: "Success checklist", list: [
          "greeting and introduction", "3+ questions about the job", "1 clarification question", "correct <i>-s</i> on job verbs", "polite closing" ] }
      ]
    },
    {
      extra: true, nav: "Summary", kicker: "Wrap-up", title: "Summary and exit question",
      blocks: [
        { t: "list", items: [
          "Describe your studies: <i>I'm a first-year student… I'm studying for a Bachelor's degree in IT…</i>",
          "Describe jobs with the present simple + <i>-s</i>: <i>A network administrator maintains networks.</i>",
          "Skills: hard (programming, SQL) and soft (communication, teamwork); qualities: patient, organized…",
          "In conversations: ask questions, ask for clarification, and close politely." ] },
        { t: "cards", cols: 2, items: [
          { icon: "🚪", title: "Exit question", tone: "dark", html: "Say your 30-second introduction to a partner:<br><i>I'm ___, a first-year IT student. I'm interested in ___ because ___. I'm good at ___. In the future, I'd like to work as a/an ___.</i>" },
          { icon: "🏠", title: "After class", tone: "sun", list: [
            "Write your introduction (60–80 words) for Moodle.",
            "Add 10 job and skill words to your glossary.",
            "Optional: Infotech Unit 26 (p. 129); PEU ICT Unit 18 (p. 46)." ] }
        ] }
      ]
    }
  ],

  /* the final quiz: 12 questions per attempt, drawn from this bank across its topics */
  quizSize: 12,
  quiz: [
    { q: "A student introduces herself. Which sentence is correct?", options: ["I study in IT at the university.","I study IT at the university.","I am study IT at the university.","I studying IT at university."], answer: 1, why: "Say I study IT, not I study in IT; the present simple has no am.", topic: "studies" },
    { q: "“This semester I ___ English for Computing.” Which form fits best?", options: ["took","taken","am taking","take"], answer: 2, why: "Present continuous for now / this semester: I'm taking five courses.", topic: "studies" },
    { q: "Another word for a <b>first-year student</b> is…", options: ["a classmate","a graduate","a freshman","an instructor"], answer: 2, why: "A first-year student is also called a freshman.", topic: "studies" },
    { q: "Who <b>installs, configures and maintains</b> networks and computer systems?", options: ["a network administrator","a web developer","an IT support specialist","a software quality tester"], answer: 0, why: "A network & systems administrator installs, configures and maintains networks and computer systems.", topic: "job duties" },
    { q: "Whose main job is to <b>protect</b> networks and systems?", options: ["an IT support specialist","a database administrator","a security analyst","a mobile app web developer"], answer: 2, why: "An information security analyst plans and carries out measures to protect networks and systems.", topic: "job duties" },
    { q: "“I create and maintain websites.” Who is speaking?", options: ["a database administrator","a QA tester","a web developer","a systems analyst"], answer: 2, why: "A web developer creates and maintains websites.", topic: "job duties" },
    { q: "Which sentence uses the pattern correctly?", options: ["She responsible for backing up data.","She is responsible for backing up data.","She is responsible for back up the data.","She is responsible to back up all the data."], answer: 1, why: "be responsible for + -ing: is responsible for backing up data.", topic: "describing jobs" },
    { q: "“His main job ___ the company's network.”", options: ["to protecting","is protect","protecting","is to protect"], answer: 3, why: "His / Her main job is to + verb.", topic: "describing jobs" },
    { q: "Which verb ends in the sound /ɪz/?", options: ["tests","designs","solves","manages"], answer: 3, why: "/ɪz/ after s, z, sh, ch, j sounds: manages, fixes, analyses.", topic: "-s endings" },
    { q: "In a job description, which verb has an /s/ ending, as in “tests”?", options: ["designs","analyses","checks","configures"], answer: 2, why: "/s/ after p, t, k, f: checks. designs and configures end in /z/; analyses in /ɪz/.", topic: "-s endings" },
    { q: "Which is a <b>soft</b> skill?", options: ["networking","time management","web coding","SQL databases"], answer: 1, why: "Soft (professional) skills: communication, teamwork, problem-solving, time management.", topic: "skills" },
    { q: "Which list contains only <b>personal qualities</b>?", options: ["SQL, teamwork, creative, Java","patient, reliable, analytical","Python, organized, data analysis","networking, patient, HTML, CSS"], answer: 1, why: "Personal qualities: patient, organized, creative, analytical, reliable, detail-oriented.", topic: "skills" },
    { q: "Which sentence is correct?", options: ["I have experiences Python.","I have experience on the Python.","I have experience to working Python.","I have experience with Python."], answer: 3, why: "Sentence starter: I have experience with …", topic: "sentence starters" },
    { q: "In the careers-day dialogue, what is penetration testing?", options: ["measuring how fast the company network is","breaking into your own systems, with permission","checking that all staff passwords are long enough","testing every new app before it is released"], answer: 1, why: "Trying to break into your own systems, safely and with permission, to find weaknesses.", topic: "dialogue" },
    { q: "Why does Rana need good communication skills?", options: ["to teach programming to first-year students","to sell the company's products to banks","to answer customers on the phone politely","to write reports and explain risks"], answer: 3, why: "She writes reports and explains risks to managers who aren't technical.", topic: "dialogue" },
    { q: "You didn't understand a word the speaker used. What do you say?", options: ["That sounds great!","I'm good at networking and SQL.","Sorry, what do you mean by …?","Thank you very much for your time."], answer: 2, why: "Asking for clarification: Sorry, what do you mean by …?", topic: "clarification" },
    { q: "“So you mean you attack your own systems?” What is Omar doing?", options: ["talking about himself","asking about skills","checking he understood","closing politely"], answer: 2, why: "So you mean…? checks that you understood: a clarification phrase.", topic: "clarification" },
    { q: "Which question asks about someone's <b>routine</b> at work?", options: ["Could you say that again, more slowly, please?","Can I have your email?","What does a typical day look like?","What exactly do you mean by that word?"], answer: 2, why: "What does a typical day look like? asks about the job's routine.", topic: "career phrases" }
  ],

  refs: [
    "Esteras, S. R. (2008). <i>Infotech: English for Computer Users</i> (4th ed.). Cambridge University Press. Used: Unit 26 <i>Jobs in ICT</i> (p. 129).",
    "Esteras, S. R., &amp; Marco Fabre, E. (2007). <i>Professional English in Use ICT</i>. Cambridge University Press. Used: Unit 18 <i>Computers and work</i> (p. 46).",
    "Glendinning, E. H., &amp; McEwan, J. (2006). <i>Oxford English for Information Technology</i> (2nd ed.). Oxford University Press. Used: Unit 22 <i>People in Computing</i>.",
    "Markel, M., &amp; Selber, S. A. (2025). <i>Technical Communication</i> (14th ed.). Macmillan Learning. Used: Ch. 1; Ch. 15 <i>Applying for a Job</i>.",
    "Myers, T., &amp; Buchanan, J. (2025). <i>English for IT Communication</i>. Routledge. Used: Ch. 3 <i>Workplace Communication in IT</i>.",
    "U.S. Bureau of Labor Statistics. (n.d.). <i>Occupational Outlook Handbook: Computer and Information Technology Occupations</i>. Job summaries paraphrased. Supplementary."
  ],
  refsNote: "Reading texts, dialogues and exercises are original teaching materials written for this course."
};
