window.LECTURE = {
  "code": "1.3",
  "week": 1,
  "guide": true,
  "short": "IT study, skills, careers and roles",
  "title": "Talking about IT study, skills, careers, and professional roles",
  "intro": "Describe what you study, say who does what in IT, talk about your skills, and hold a short professional conversation at a careers day.",
  "words": [
    "web developer",
    "I'm good at…",
    "QA tester",
    "teamwork",
    "SQL",
    "What do you mean by…?",
    "degree",
    "analyst"
  ],
  "outcomes": [
    "<b>Describe</b> your IT studies using accurate academic vocabulary.",
    "<b>Match</b> common IT job titles to their main duties.",
    "<b>Describe</b> skills and personal qualities with <i>good at</i>, <i>can</i> and <i>be able to</i>.",
    "<b>Ask and answer</b> questions about IT careers, including a clarification question.",
    "<b>Introduce yourself</b> professionally in about 30 seconds."
  ],
  "prev": {
    "href": "../lecture-1-2/",
    "label": "Lecture 1.2"
  },
  "next": {
    "href": "../lecture-2-1/",
    "label": "Lecture 2.1"
  },
  "scenes": [
    {
      "extra": true,
      "nav": "Warm-up",
      "kicker": "Warm-up",
      "title": "Why IT?",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Answer the three questions.",
            "Listen and note one interesting answer.",
            "Tell the class about your partner: <i>Sara chose IT because…</i>"
          ]
        },
        {
          "t": "sub",
          "html": "Ask your partner"
        },
        {
          "t": "list",
          "items": [
            "Why did you choose to study IT?",
            "Which IT job sounds interesting to you? Why?",
            "What technology do you use most in your daily life?"
          ]
        }
      ]
    },
    {
      "nav": "Your studies",
      "kicker": "Academic vocabulary",
      "title": "Talking about your studies",
      "blocks": [
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "icon": "🎓",
              "title": "Vocabulary for your studies",
              "tone": "blue",
              "list": [
                "<b>degree</b> (a Bachelor's degree in IT) · <b>major / specialization</b>",
                "<b>course</b> (English for Computing, 1904102) · <b>credit hours</b> · <b>semester</b>",
                "<b>lecture</b> · <b>lab session</b> · <b>assignment</b> · <b>project</b> · <b>quiz</b> · <b>exam</b>",
                "<b>first-year student</b> [[/ freshman::Study guide: a first-year student is also called a <b>freshman</b>.]] · <b>instructor</b> · <b>classmate</b> · <b>e-learning portal</b>"
              ]
            },
            {
              "icon": "🗣️",
              "title": "Model sentences",
              "tone": "mint",
              "list": [
                "I'm a first-year student at the King Abdullah II School for Information Technology.",
                "I'm studying for a Bachelor's degree in Information Technology.",
                "This semester I'm taking English for Computing. It's a three-credit-hour course.",
                "I'm interested in web development, so I'm learning HTML in my free time."
              ]
            }
          ]
        },
        {
          "t": "callout",
          "tone": "warn",
          "icon": "🧠",
          "title": "Grammar",
          "html": "<b>Present simple</b> for routines (<i>We have labs on Mondays</i>); <b>present continuous</b> for now / this semester (<i>I'm taking five courses</i>). Say <span class='good'>I study IT</span>, not <span class='bad'>I study in IT</span>."
        }
      ]
    },
    {
      "nav": "Who does what?",
      "kicker": "IT roles",
      "title": "Who does what in IT?",
      "blocks": [
        {
          "t": "roles",
          "items": [
            {
              "icon": "💻",
              "role": "Software developer",
              "does": "Designs and builds computer applications or programs.",
              "says": "A software developer <b>designs</b> and <b>builds</b> programs."
            },
            {
              "icon": "🌐",
              "role": "Web developer",
              "does": "Creates and maintains websites, fixes bugs and works with designers.",
              "says": "A web developer <b>creates</b> and <b>maintains</b> websites."
            },
            {
              "icon": "🖧",
              "role": "Network &amp; systems administrator",
              "does": "Installs, sets up, configures and maintains computer systems and networks.",
              "says": "A network administrator <b>maintains</b> networks."
            },
            {
              "icon": "🗄️",
              "role": "Database administrator",
              "does": "Creates or organizes systems to store, back up and secure data against breaches.",
              "says": "A database administrator <b>is responsible for backing up</b> data."
            },
            {
              "icon": "🛡️",
              "role": "Information security analyst",
              "does": "Plans and carries out measures to protect networks and systems, monitors them for attacks and performs penetration tests.",
              "says": "A security analyst <b>protects</b> networks and systems."
            },
            {
              "icon": "🎧",
              "role": "IT support specialist",
              "does": "Helps computer users, solves technical problems and sets up accounts.",
              "says": "A support specialist <b>needs to be</b> patient."
            },
            {
              "icon": "📊",
              "role": "Systems analyst",
              "does": "Studies an organization's systems and designs ways to improve them.",
              "says": "A systems analyst <b>studies</b> systems and <b>designs</b> improvements."
            },
            {
              "icon": "🐞",
              "role": "QA analyst / tester",
              "does": "Tests applications and programs and reports defects (bugs).",
              "says": "A QA tester <b>tests</b> new software and <b>reports</b> bugs."
            }
          ]
        },
        {
          "t": "conceptsim",
          "kicker": "Team pipeline · IT careers",
          "title": "Watch how IT roles hand off real workplace problems",
          "nodes": [
            {
              "tag": "SUPPORT",
              "label": "IT Support Specialist",
              "sub": "Users & accounts"
            },
            {
              "tag": "SECURITY",
              "label": "Information Security Analyst",
              "sub": "Protection & pen tests"
            },
            {
              "tag": "DEV",
              "label": "Software Developer",
              "sub": "Designs & builds"
            },
            {
              "tag": "ADMIN",
              "label": "Network & Systems Admin",
              "sub": "Systems & networks"
            }
          ],
          "scenarios": [
            {
              "label": "Suspicious login spike",
              "steps": [
                {
                  "at": 0,
                  "from": 0,
                  "tone": "ok",
                  "badge": "FIRST CONTACT",
                  "say": "<b>IT Support Specialist</b> helps locked-out users, records the technical problem, and reports the pattern."
                },
                {
                  "at": 1,
                  "from": 0,
                  "tone": "bad",
                  "badge": "SECURITY CHECK",
                  "say": "<b>Information Security Analyst</b> monitors the network for attacks, runs a penetration test, and plans protection measures."
                },
                {
                  "at": 2,
                  "from": 1,
                  "tone": "ok",
                  "badge": "UPDATE BUILT",
                  "say": "<b>Software Developer</b> designs and builds the login update to close the security weakness."
                },
                {
                  "at": 3,
                  "from": 2,
                  "tone": "ok",
                  "badge": "CONFIGURED",
                  "say": "<b>Network &amp; Systems Administrator</b> installs, configures, and maintains the updated servers and network."
                }
              ]
            },
            {
              "label": "New university feature",
              "steps": [
                {
                  "at": 2,
                  "from": 2,
                  "tone": "ok",
                  "badge": "BUILD",
                  "say": "<b>Software Developer</b> designs and builds the new student portal feature."
                },
                {
                  "at": 1,
                  "from": 2,
                  "tone": "ok",
                  "badge": "PROTECT",
                  "say": "<b>Information Security Analyst</b> checks security measures so students can only access their own records."
                },
                {
                  "at": 3,
                  "from": 1,
                  "tone": "ok",
                  "badge": "CONFIGURE",
                  "say": "<b>Network &amp; Systems Administrator</b> sets up, configures, and maintains the campus servers running the feature."
                },
                {
                  "at": 0,
                  "from": 3,
                  "tone": "ok",
                  "badge": "ASSIST",
                  "say": "<b>IT Support Specialist</b> sets up new staff accounts and helps computer users who have questions."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "nav": "Describing jobs",
      "kicker": "Language focus",
      "title": "Language for describing jobs",
      "blocks": [
        {
          "t": "table",
          "head": [
            "Pattern",
            "Example"
          ],
          "rows": [
            [
              "job + verb<b>-s</b>",
              "A web developer <b>creates</b> and <b>maintains</b> websites."
            ],
            [
              "is responsible for + <b>-ing</b>",
              "A database administrator <b>is responsible for backing up</b> data."
            ],
            [
              "His / Her main job is to + verb",
              "<b>Her main job is to protect</b> the company's network."
            ],
            [
              "works with / works in",
              "He <b>works with</b> designers. She <b>works in</b> a small team."
            ],
            [
              "needs to + verb",
              "A support specialist <b>needs to be</b> patient."
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "tip",
          "icon": "🗣️",
          "title": "Pronounce the -s",
          "list": [
            "<b>/s/</b> after p, t, k, f: <i>tests, supports, checks</i>",
            "<b>/z/</b> after other voiced sounds: <i>designs, solves, configures</i>",
            "<b>/ɪz/</b> after s, z, sh, ch, j sounds: <i>manages, fixes, analyses</i>",
            "Common error: <span class='bad'>She develop apps</span> → <span class='good'>She develops apps.</span>"
          ]
        },
        {
          "t": "sub",
          "html": "Try it: how do you say the -s?"
        },
        {
          "t": "pick",
          "items": [
            {
              "q": "tests",
              "options": [
                "/s/",
                "/z/",
                "/ɪz/"
              ],
              "answer": 0,
              "why": "After /t/ the ending is /s/."
            },
            {
              "q": "solves",
              "options": [
                "/s/",
                "/z/",
                "/ɪz/"
              ],
              "answer": 1,
              "why": "After the voiced sound /v/ the ending is /z/."
            },
            {
              "q": "fixes",
              "options": [
                "/s/",
                "/z/",
                "/ɪz/"
              ],
              "answer": 2,
              "why": "After an /s/ sound (the <i>x</i> in <i>fix</i> is /ks/) the ending is /ɪz/."
            }
          ]
        }
      ]
    },
    {
      "nav": "Who says this?",
      "kicker": "Guided practice",
      "title": "Who says this?",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "Read each quote.",
            "Decide which job from “Who does what in IT?” it describes.",
            "Write a full sentence in the third person: <i>An IT support specialist helps staff when…</i>"
          ],
          "foot": "<b>Expected output:</b> six sentences with correct <i>-s</i> endings."
        },
        {
          "t": "pick",
          "items": [
            {
              "n": "a",
              "q": "“I help staff when their computers or printers don't work.”",
              "options": [
                "Network administrator",
                "IT support specialist",
                "Database administrator",
                "Systems analyst"
              ],
              "answer": 1,
              "why": "An IT support specialist helps computer users and solves technical problems."
            },
            {
              "n": "b",
              "q": "“I write code and build mobile apps.”",
              "options": [
                "Web developer",
                "Systems analyst",
                "Software developer",
                "QA analyst / tester"
              ],
              "answer": 2,
              "why": "A software developer (here, a mobile app developer) designs and builds applications."
            },
            {
              "n": "c",
              "q": "“I test new software and report bugs before it is released.”",
              "options": [
                "QA analyst / tester",
                "Software developer",
                "IT support specialist",
                "Systems analyst"
              ],
              "answer": 0,
              "why": "A QA analyst / tester finds problems in applications and reports defects."
            },
            {
              "n": "d",
              "q": "“I make sure our data is stored safely and can be found quickly.”",
              "options": [
                "Network administrator",
                "Systems analyst",
                "Database administrator",
                "Information security analyst"
              ],
              "answer": 2,
              "why": "A database administrator organizes systems to store and secure data."
            },
            {
              "n": "e",
              "q": "“I watch our systems for attacks and fix security weaknesses.”",
              "options": [
                "Network administrator",
                "Security analyst",
                "Systems analyst",
                "Database administrator"
              ],
              "answer": 1,
              "why": "An information security analyst protects networks and systems."
            },
            {
              "n": "f",
              "q": "“I set up and maintain the company's network.”",
              "options": [
                "Information security analyst",
                "IT support specialist",
                "Network administrator",
                "Database administrator"
              ],
              "answer": 2,
              "why": "A network and systems administrator installs, configures and maintains networks."
            }
          ]
        },
        {
          "t": "callout",
          "tone": "info",
          "title": "Third-person model",
          "html": "<i>A QA tester <b>tests</b> new software and <b>reports</b> bugs before it is released.</i>"
        }
      ]
    },
    {
      "nav": "Skills and qualities",
      "kicker": "Talking about yourself",
      "title": "Skills and personal qualities",
      "blocks": [
        {
          "t": "cards",
          "cols": 3,
          "items": [
            {
              "icon": "🛠️",
              "title": "Technical (hard) skills",
              "tone": "blue",
              "list": [
                "programming (e.g. Python, Java)",
                "web development (HTML, CSS, JavaScript)",
                "databases and SQL",
                "networking",
                "cybersecurity basics",
                "data analysis"
              ]
            },
            {
              "icon": "🤝",
              "title": "Soft (professional) skills",
              "tone": "mint",
              "list": [
                "communication (spoken and written)",
                "teamwork",
                "problem-solving",
                "time management",
                "ability to learn quickly"
              ]
            },
            {
              "icon": "🌟",
              "title": "[[Personal qualities::Memory trick from the study guide: <b>PO CARD</b> = <b>P</b>atient, <b>O</b>rganized, <b>C</b>reative, <b>A</b>nalytical, <b>R</b>eliable, <b>D</b>etail-oriented.]]",
              "tone": "sun",
              "list": [
                "patient",
                "organized",
                "creative",
                "analytical",
                "reliable",
                "detail-oriented"
              ]
            }
          ]
        },
        {
          "t": "sub",
          "html": "Sentence starters"
        },
        {
          "t": "chips",
          "items": [
            "I'm good at + noun / -ing",
            "I can + verb",
            "I'm able to + verb",
            "I have experience with …",
            "I'd like to work as a/an + job"
          ]
        },
        {
          "t": "callout",
          "tone": "plus",
          "plus": true,
          "title": "Examples for each sentence starter",
          "list": [
            "I'm <b>good at</b> + noun / -ing <i>(programm<b>ing</b>)</i>",
            "I <b>can</b> + verb <i>(carry out measures to protect networks)</i>",
            "I'm <b>able to</b> + verb <i>(configure the computer system)</i>",
            "I <b>have experience with</b> … <i>(C++ / cloud VMs)</i>",
            "I'd like to <b>work as a/an</b> + job <i>(QA tester)</i>"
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
              "q": "I'm good at ___ problems.",
              "options": [
                "solve",
                "solving",
                "to solve"
              ],
              "answer": 1,
              "why": "<i>good at</i> + noun / <b>-ing</b>."
            },
            {
              "q": "I ___ simple web pages.",
              "options": [
                "can build",
                "can built",
                "can to build",
                "can building"
              ],
              "answer": 0,
              "why": "<i>can</i> + the base verb: no <i>to</i>, no <i>-ing</i>, no past participle."
            },
            {
              "q": "I'm able ___ in a team.",
              "options": [
                "work",
                "working",
                "to work"
              ],
              "answer": 2,
              "why": "<i>be able to</i> + verb."
            }
          ]
        }
      ]
    },
    {
      "nav": "Model dialogue",
      "kicker": "Speaking",
      "title": "A careers day conversation",
      "blocks": [
        {
          "t": "chat",
          "right": "Rana",
          "lines": [
            [
              "Omar",
              "Excuse me, are you from the security team at TechNova?"
            ],
            [
              "Rana",
              "Yes, I am. I'm Rana Haddad. I'm an information security analyst."
            ],
            [
              "Omar",
              "Nice to meet you. I'm Omar, a first-year IT student. Could you tell me what you do?"
            ],
            [
              "Rana",
              "Sure. I protect our company's networks and systems. I monitor them for attacks, and I test them to find weaknesses."
            ],
            [
              "Omar",
              "[[Sorry, what do you mean by::Asking for clarification.]] “test them”?"
            ],
            [
              "Rana",
              "Good question. We try to break into our own systems, safely and with permission. It's called penetration testing."
            ],
            [
              "Omar",
              "I see. [[So you mean::Asking for clarification: checking that you understood.]] you attack your own systems to make them stronger?"
            ],
            [
              "Rana",
              "Exactly."
            ],
            [
              "Omar",
              "What skills do I need for a job like yours?"
            ],
            [
              "Rana",
              "You need good networking knowledge and some programming. But communication is just as important. I write reports and explain risks to managers who aren't technical."
            ],
            [
              "Omar",
              "That's really helpful. What do you recommend for a first-year student?"
            ],
            [
              "Rana",
              "Read a little in English every day and keep a glossary of new terms. Most security documentation is in English."
            ],
            [
              "Omar",
              "Thank you very much for your time."
            ],
            [
              "Rana",
              "You're welcome. Good luck with your studies!"
            ]
          ]
        },
        {
          "t": "callout",
          "tone": "plus",
          "plus": true,
          "title": "What to take from the dialogue",
          "list": [
            "<b>Penetration test:</b> trying to break into your own company's computer systems or networks, safely and with permission, to find defects and weaknesses and to make them <b>stronger</b>.",
            "<b>Skills required for an information security analyst</b> — hard (technical) skills: good <u>networking</u> knowledge and some <u>programming</u>. Soft skills: communication, for writing reports and explaining risks to managers who aren't technical.",
            "<b>Recommendations for becoming an information security analyst:</b> read a little in English every day, and keep a glossary of new terms — as most security documentation (U) <b>is</b> in English."
          ]
        }
      ]
    },
    {
      "extra": true,
      "nav": "Dialogue questions",
      "kicker": "Comprehension",
      "title": "Check your understanding of the dialogue",
      "blocks": [
        {
          "t": "p",
          "html": "Answer with your partner in full sentences and find the exact words in the dialogue. Then tap to check."
        },
        {
          "t": "reveal",
          "items": [
            {
              "q": "What is Rana's job?",
              "a": "She is an information security analyst."
            },
            {
              "q": "What is penetration testing, in your own words?",
              "a": "Trying to break into your own systems, safely and with permission, to find weaknesses."
            },
            {
              "q": "Which two technical areas does Rana mention?",
              "a": "Networking and programming."
            },
            {
              "q": "Why is communication important in her job?",
              "a": "She writes reports and explains risks to managers who aren't technical."
            },
            {
              "q": "Which question does Omar use to ask for clarification?",
              "a": "<i>“Sorry, what do you mean by ‘test them’?”</i> (He also checks: <i>“So you mean…?”</i>)"
            }
          ]
        }
      ]
    },
    {
      "nav": "Useful phrases",
      "kicker": "Phrase bank",
      "title": "Useful phrases for career conversations",
      "blocks": [
        {
          "t": "cards",
          "cols": 2,
          "items": [
            {
              "icon": "❓",
              "title": "Asking about a job",
              "list": [
                "Could you tell me what you do?",
                "What does a typical day look like?",
                "What skills do I need for this job?"
              ]
            },
            {
              "icon": "🙋",
              "title": "Talking about yourself",
              "list": [
                "I'm a first-year IT student.",
                "I'm interested in … because …",
                "I'm good at …, and I'm improving my …"
              ]
            },
            {
              "icon": "🔍",
              "title": "Asking for clarification",
              "tone": "sun",
              "list": [
                "Sorry, what do you mean by …?",
                "Could you say that again, please?",
                "So you mean that …?"
              ]
            },
            {
              "icon": "👋",
              "title": "Showing interest and closing",
              "tone": "mint",
              "list": [
                "That sounds interesting!",
                "That's really helpful, thank you.",
                "Thank you for your time."
              ]
            }
          ]
        }
      ]
    },
    {
      "nav": "Role-play",
      "kicker": "Role-play",
      "title": "Role-play: careers day",
      "blocks": [
        {
          "t": "callout",
          "tone": "todo",
          "title": "What to do",
          "steps": [
            "A is a first-year student. B chooses a role card.",
            "A asks at least three questions and one clarification question.",
            "B answers using the role card.",
            "After 3 minutes, swap roles and choose a new card."
          ]
        },
        {
          "t": "cards",
          "cols": 3,
          "items": [
            {
              "icon": "🌐",
              "title": "Role card 1 · Web developer",
              "tone": "blue",
              "list": [
                "<b>Duties:</b> create and maintain websites; fix bugs; work with designers",
                "<b>Skills:</b> HTML, CSS, JavaScript; teamwork",
                "<b>Qualities:</b> [[creative, detail-oriented::Memory trick: <b>CD</b>.]]",
                "<b>Advice:</b> build a small personal website"
              ]
            },
            {
              "icon": "🎧",
              "title": "Role card 2 · IT support specialist",
              "tone": "mint",
              "list": [
                "<b>Duties:</b> help users; solve computer and printer problems; set up accounts",
                "<b>Skills:</b> problem-solving; clear communication",
                "<b>Qualities:</b> [[patient, friendly::Memory trick: <b>PF</b>.]]",
                "<b>Advice:</b> practise explaining things simply"
              ]
            },
            {
              "icon": "🗄️",
              "title": "Role card 3 · Database administrator",
              "tone": "sun",
              "list": [
                "<b>Duties:</b> organize and secure data; back up databases; write queries",
                "<b>Skills:</b> SQL; attention to detail",
                "<b>Qualities:</b> [[reliable, organized::Memory trick: <b>RO</b>.]]",
                "<b>Advice:</b> start learning SQL early"
              ]
            }
          ]
        },
        {
          "t": "callout",
          "tone": "info",
          "icon": "☑️",
          "title": "Success checklist",
          "list": [
            "greeting and introduction",
            "3+ questions about the job",
            "1 clarification question",
            "correct <i>-s</i> on job verbs",
            "polite closing"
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
            "Describe your studies: <i>I'm a first-year student… I'm studying for a Bachelor's degree in IT…</i>",
            "Describe jobs with the present simple + <i>-s</i>: <i>A network administrator maintains networks.</i>",
            "Skills: hard (programming, SQL) and soft (communication, teamwork); qualities: patient, organized…",
            "In conversations: ask questions, ask for clarification, and close politely."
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
              "html": "Say your 30-second introduction:<br><i>I'm ___, a first-year IT student. I'm interested in ___ because ___. I'm good at ___. In the future, I'd like to work as a/an ___.</i>"
            },
            {
              "icon": "🏠",
              "title": "After class",
              "tone": "sun",
              "list": [
                "Write your introduction (60–80 words).",
                "Add 10 job and skill words to your glossary."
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
      "kicker": "Who does what?",
      "title": "Jobs in the <em>present simple</em>",
      "lead": "Describe jobs with the present simple + -s.",
      "items": [
        [
          "Software developer",
          "<b>designs</b> and <b>builds</b> programs."
        ],
        [
          "Network administrator",
          "<b>maintains</b> networks."
        ],
        [
          "Database administrator",
          "<b>is responsible for backing up</b> data."
        ],
        [
          "Security analyst",
          "<b>protects</b> networks and systems."
        ],
        [
          "QA tester",
          "<b>tests</b> new software and <b>reports</b> bugs."
        ]
      ]
    },
    {
      "t": "flip",
      "kicker": "Skills and qualities",
      "title": "Skills and personal <em>qualities</em>",
      "lead": "Skills: hard (programming, SQL) and soft (communication, teamwork); personal qualities: patient, organized… Tap to check.",
      "items": [
        [
          "SQL",
          "a technical (hard) skill",
          "databases and SQL"
        ],
        [
          "teamwork",
          "a soft (professional) skill",
          "communication, teamwork, problem-solving, time management"
        ],
        [
          "patient",
          "a personal quality",
          "PO CARD: patient, organized, creative, analytical, reliable, detail-oriented"
        ],
        [
          "communication",
          "a soft (professional) skill",
          "communication (spoken and written)"
        ]
      ]
    },
    {
      "t": "steps",
      "kicker": "Conversations",
      "title": "A careers-day <em>conversation</em>",
      "items": [
        "Introduce yourself: <i>I'm a first-year student…</i>",
        "Ask questions",
        "Ask for clarification",
        "Close politely"
      ]
    },
    {
      "t": "exit",
      "kicker": "Exit question",
      "title": "Describe the <em>job</em>",
      "q": "Which sentence describes the job correctly?",
      "options": [
        {
          "text": "A QA tester tests new software and reports bugs.",
          "right": true,
          "why": "Describe jobs with the present simple + <i>-s</i>: <i>tests, reports</i>."
        },
        {
          "text": "A QA tester test new software and report bugs.",
          "why": "The present simple + <i>-s</i>: <i>tests, reports</i>, not <i>test, report</i>."
        },
        {
          "text": "A QA tester is test new software and report bugs.",
          "why": "The present simple + <i>-s</i>: <i>tests</i>, not <i>is test</i>."
        },
        {
          "text": "A QA tester testing new software and reporting bugs.",
          "why": "The present simple + <i>-s</i>: <i>tests, reports</i>, not <i>testing, reporting</i>."
        }
      ],
      "answer": "Describe jobs with the present simple + <i>-s</i>: <i>A network administrator maintains networks.</i>"
    }
  ],
  "quizSize": 12,
  "quiz": [
    {
      "q": "A student says: “I study in IT at the university.” What is the correction?",
      "options": [
        "I study IT at the university.",
        "I am study IT at the university.",
        "I studying in IT at the university.",
        "I study on IT at the university."
      ],
      "answer": 0,
      "why": "study + subject, with no preposition: I study IT. am study and studying (without am) are not correct verb forms.",
      "topic": "your studies"
    },
    {
      "q": "“This semester I ___ five courses, and we ___ labs on Mondays.”",
      "options": [
        "'m taking · are having",
        "take · have",
        "take · are having",
        "'m taking · have"
      ],
      "answer": 3,
      "why": "Present continuous for now or this semester (I'm taking); present simple for a routine (we have labs on Mondays).",
      "topic": "your studies"
    },
    {
      "q": "“English for Computing (1904102) is one ___ in my ___.”",
      "options": [
        "lecture · semester",
        "course · degree",
        "degree · course",
        "major · lecture"
      ],
      "answer": 1,
      "why": "A degree (a Bachelor's in IT) is made of many courses; a lecture is one class meeting of a course.",
      "topic": "your studies"
    },
    {
      "q": "A bank's records keep disappearing after power cuts, and there is no recent backup. Whose core duty is this?",
      "options": [
        "Web developer",
        "Database administrator",
        "IT support specialist",
        "QA analyst / tester"
      ],
      "answer": 1,
      "why": "A database administrator organizes systems to store, back up and secure data. A tester finds defects in applications; support helps users.",
      "topic": "roles"
    },
    {
      "q": "A company's old systems slow everyone down. Someone must study them and design better ones. Who?",
      "options": [
        "Systems analyst",
        "Database administrator",
        "QA analyst / tester",
        "IT support specialist"
      ],
      "answer": 0,
      "why": "A systems analyst studies an organization's systems and designs ways to improve them.",
      "topic": "roles"
    },
    {
      "q": "A company asks an expert to break into its own network, safely and with permission. Which job and activity is this?",
      "options": [
        "a web developer fixing a bug on the website",
        "a QA tester checking a new app before release",
        "a security analyst running a penetration test",
        "a network administrator installing the network"
      ],
      "answer": 2,
      "why": "A penetration test means trying to break into your own systems, with permission, to find weaknesses: the work of an information security analyst.",
      "topic": "roles"
    },
    {
      "q": "On day one, a new employee needs a username and password for every system. Who sets these up?",
      "options": [
        "Software developer",
        "Systems analyst",
        "IT support specialist",
        "Web developer"
      ],
      "answer": 2,
      "why": "Helping users and setting up accounts is support work. Analysts and developers design and build systems.",
      "topic": "roles"
    },
    {
      "q": "“Her main job ___ the company's network.”",
      "options": [
        "to protects",
        "is protecting of",
        "is to protect",
        "is protect"
      ],
      "answer": 2,
      "why": "The pattern is main job is to + verb.",
      "topic": "describing jobs"
    },
    {
      "q": "“A database administrator is responsible ___ data.”",
      "options": [
        "to back up",
        "for backing up",
        "for back up",
        "of backing up"
      ],
      "answer": 1,
      "why": "responsible for + -ing: is responsible for backing up data.",
      "topic": "describing jobs"
    },
    {
      "q": "“She develop mobile apps.” What is wrong?",
      "options": [
        "develop should be developing.",
        "mobile should be mobiles.",
        "It needs the: the mobile apps.",
        "The verb needs -s: develops."
      ],
      "answer": 3,
      "why": "Present simple with he / she / it: verb + -s. This is the most common error when describing jobs.",
      "topic": "describing jobs"
    },
    {
      "q": "Which verb ends in the sound /ɪz/?",
      "options": [
        "designs",
        "supports",
        "configures",
        "manages"
      ],
      "answer": 3,
      "why": "After s, z, sh, ch and j sounds the ending is /ɪz/: manages, fixes, analyses. designs and configures end in /z/; supports in /s/.",
      "topic": "pronouncing -s"
    },
    {
      "q": "Why is the -s in <b>checks</b> pronounced /s/?",
      "options": [
        "Every -s after a consonant is /s/.",
        "It follows the voiceless sound /k/.",
        "It follows the voiced sound /k/.",
        "The word already ends in an s."
      ],
      "answer": 1,
      "why": "After voiceless sounds (p, t, k, f) the -s is /s/. After voiced sounds it is /z/ (designs), so it is not every consonant.",
      "topic": "pronouncing -s"
    },
    {
      "q": "Which list contains <b>only</b> soft (professional) skills?",
      "options": [
        "communication, cybersecurity basics, HTML",
        "data analysis, problem-solving, Python",
        "SQL, networking, teamwork",
        "teamwork, time management, communication"
      ],
      "answer": 3,
      "why": "Soft skills: communication, teamwork, problem-solving, time management. SQL, networking, Python, HTML and cybersecurity are hard (technical) skills.",
      "topic": "skills"
    },
    {
      "q": "A support specialist explains the same fix to a confused teacher for the third time, calmly. Which quality is this?",
      "options": [
        "detail-oriented",
        "analytical",
        "creative",
        "patient"
      ],
      "answer": 3,
      "why": "Patience is the key quality of support work (role card: patient, friendly).",
      "topic": "skills"
    },
    {
      "q": "“After my degree, I'd like to work ___ QA tester.”",
      "options": [
        "as",
        "for a",
        "as a",
        "like a"
      ],
      "answer": 2,
      "why": "I'd like to work as a / an + job.",
      "topic": "skills"
    },
    {
      "q": "Rana says, “We run pen tests every month.” Omar doesn't know the term. What is the best reply?",
      "options": [
        "Sorry, what do you mean by “pen tests”?",
        "Pen tests? I think that's not right.",
        "Why do you use such difficult words?",
        "Repeat that, I didn't hear you clearly."
      ],
      "answer": 0,
      "why": "To ask about one word, ask for clarification: Sorry, what do you mean by …? He heard her; he needs the meaning.",
      "topic": "conversation"
    },
    {
      "q": "Which question asks about a job's daily routine?",
      "options": [
        "Could you say that again, please?",
        "So you mean that you test systems?",
        "What skills do I need for this job?",
        "What does a typical day look like?"
      ],
      "answer": 3,
      "why": "A typical day = the routine. The others ask about skills, ask for repetition, and check understanding.",
      "topic": "conversation"
    },
    {
      "q": "Why does Rana, a security analyst, need good communication skills?",
      "options": [
        "She must answer customers' phone calls every day.",
        "She teaches programming courses at university.",
        "She explains risks to managers who aren't technical.",
        "She translates the documentation into Arabic."
      ],
      "answer": 2,
      "why": "She writes reports and explains risks to non-technical managers, so a technical job still needs soft skills.",
      "topic": "conversation"
    },
    {
      "topic": "roles",
      "q": "Both build things. According to the lecture, what does a web developer do that a software developer is not described as doing?",
      "options": [
        "designs and builds computer programs",
        "studies systems and designs improvements",
        "fixes bugs and works with designers",
        "monitors networks and systems for attacks and runs tests"
      ],
      "answer": 2,
      "why": "A web developer creates and maintains websites, fixes bugs and works with designers; a software developer designs and builds programs."
    },
    {
      "topic": "skills",
      "q": "Which sentence is correct?",
      "options": [
        "I'm good at solve problems.",
        "I can to build simple web pages.",
        "I'd like to work as QA tester in a large software company.",
        "I'm able to configure the computer system."
      ],
      "answer": 3,
      "why": "be able to + verb. The others need good at + -ing, can + base verb, and work as a/an + job."
    },
    {
      "topic": "pronouncing -s",
      "q": "In which sentence is the -s of the verb pronounced /z/?",
      "options": [
        "She supports it.",
        "She configures it.",
        "She analyses it.",
        "She tests and checks it."
      ],
      "answer": 1,
      "why": "/z/ after voiced sounds: configures. supports, tests and checks end in /s/; analyses ends in /ɪz/."
    },
    {
      "topic": "your studies",
      "q": "Which pair are both people in your studies?",
      "options": [
        "semester · credit hours",
        "lab session · quiz",
        "instructor · classmate",
        "degree · major"
      ],
      "answer": 2,
      "why": "An instructor and a classmate are people; the other words name parts of a course or a degree."
    },
    {
      "topic": "conversation",
      "q": "Omar wants to check that he has understood Rana. Which phrase does he use?",
      "options": [
        "Thank you for your time.",
        "So you mean that …?",
        "That sounds interesting!",
        "What does a typical day look like?"
      ],
      "answer": 1,
      "why": "Asking for clarification: So you mean that …? (Omar: “So you mean you attack your own systems…?”)"
    },
    {
      "topic": "describing jobs",
      "q": "“A support specialist needs ___ patient.”",
      "options": [
        "to be",
        "be",
        "being",
        "to being"
      ],
      "answer": 0,
      "why": "needs to + verb: A support specialist needs to be patient."
    },
    {
      "q": "During enrolment week at university, two issues happen at once: (1) power cuts corrupt a student records table and yesterday's backup must be restored; (2) a newly hired lecturer needs a staff account and email password set up. Which two IT professionals handle issue (1) and issue (2), in order?",
      "options": [
        "Systems analyst for (1) · Web developer for issue (2)",
        "Network administrator for (1) · QA analyst / tester for (2)",
        "Database administrator for (1) · IT support specialist for (2)",
        "Information security analyst for (1) · Software developer for (2)"
      ],
      "answer": 2,
      "why": "A database administrator (DBA) manages database backups, recovery, and data integrity; an IT support technician sets up user accounts, resets passwords, and helps staff and students.",
      "topic": "roles"
    },
    {
      "q": "At a university careers day, Rana (an information security analyst) tells Omar: <i>“In my team, we run pen tests on our client networks every month.”</i> Omar does not know what <i>pen tests</i> means. Which response uses natural clarification and confirmation language?",
      "options": [
        "“What does a typical day look like in your team, and what university degree do I need to apply?”",
        "“I'm good at SQL and teamwork, so I'd like to work as a network administrator after my degree.”",
        "“Why do you use difficult abbreviations in a talk? Please repeat your presentation from the start.”",
        "“Sorry, what do you mean by ‘pen tests’? So you mean that you test systems by trying to break in?”"
      ],
      "answer": 3,
      "why": "To ask for meaning politely, use “What do you mean by…?” or “Could you explain what a … is?”, and to confirm understanding, paraphrase with “So, in other words, …?”.",
      "topic": "conversation"
    },
    {
      "q": "Which job-description profile line follows every present-simple and preposition pattern without error?",
      "options": [
        "A QA tester is responsible to test new releases, and her main job is report software bugs.",
        "A QA tester is responsible for testing new releases, and her main job is to report bugs.",
        "A QA tester is responsible of testing new releases, and she work as QA tester on the team.",
        "A QA tester responsible for test new releases, and her main job is reporting of new bugs."
      ],
      "answer": 1,
      "why": "In job descriptions: “is responsible for + verb-ing” (monitoring), “works with + noun” (developers), “makes sure that + clause” (systems run), and third-person singular present simple takes “-s” (“designs”).",
      "topic": "describing jobs"
    },
    {
      "q": "Which group of third-person singular verbs matches the <b>-s</b> ending pronunciations <b>/s/ · /z/ · /ɪz/</b> in exact order?",
      "options": [
        "checks · designs · manages",
        "manages · checks · configures",
        "designs · supports · fixes",
        "supports · fixes · builds"
      ],
      "answer": 0,
      "why": "After voiceless consonants like /t/ in “tests”, -s is pronounced /s/; after voiced sounds like /n/ in “maintains”, it is /z/; after sibilants like /ʃ/ in “pushes” or /dʒ/ in “manages”, it is /ɪz/.",
      "topic": "pronouncing -s"
    },
    {
      "q": "A first-year student categorizes six items on her CV:<br>• <b>Group A:</b> <code>SQL, Python, Linux</code><br>• <b>Group B:</b> <code>teamwork, time management, communication</code><br>• <b>Group C:</b> <code>patient, detail-oriented, analytical</code><br>How are Group A, Group B, and Group C classified, and which grammar pattern fits Group C?",
      "options": [
        "A: soft skills · B: hard skills · C: job titles (used after the phrase 'I work as a…')",
        "A: personal qualities · B: hard skills · C: soft skills (used after 'I am good at…')",
        "A: technical skills · B: soft skills · C: personal qualities (adjectives after 'I am…')",
        "A: degree modules · B: personal qualities · C: technical skills (used after 'I can…')"
      ],
      "answer": 2,
      "why": "Tools and languages (SQL, Python, Linux) are technical skills; interpersonal/work habits (teamwork, time management) are soft skills; adjectives (patient, detail-oriented, analytical) are personal qualities used after “I am…”.",
      "topic": "skills"
    },
    {
      "q": "Read four self-introduction sentences written for a 30-second careers-day role-play:<br>1. <i>I'm a first-year student in the Department of Computer Science.</i><br>2. <i>I'm good at finding bugs and I'm able to write clear test reports.</i><br>3. <i>I'm good to solve problems and I can to configure Linux servers.</i><br>4. <i>After my degree, I'd like to work as a systems analyst.</i><br>Which sentence breaks the skill-expression grammar rules, and why?",
      "options": [
        "Sentence 1, because 'Department of' must be followed by a job title rather than an academic field.",
        "Sentence 2, because 'good at' can only be followed by a base verb, never by a gerund (-ing) form.",
        "Sentence 3, because 'good' requires 'at + -ing/noun' and modal 'can' takes a base verb without 'to'.",
        "Sentence 4, because 'work as a' is ungrammatical in English and must be replaced with 'work like a'."
      ],
      "answer": 2,
      "why": "“Good at” must be followed by a noun or verb-ing (“good at solving problems”), and the modal verb “can” is followed directly by a bare infinitive without “to” (“can configure”).",
      "topic": "your studies"
    }
  ]
};
