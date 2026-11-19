window.EXTRA = {
  "code": "1.1",
  "rounds": [
    {
      "type": "choice",
      "name": "Warm-up",
      "level": "Easy",
      "intro": "Choose the best answer.",
      "items": [
        {
          "q": "A student fixes a mistake in a project's README file. Which area of computing English is this?",
          "options": [
            "Documentation",
            "Interfaces",
            "Communication",
            "Learning"
          ],
          "answer": 0,
          "why": "README files, user manuals and API references are documentation.",
          "topic": "where English"
        },
        {
          "q": "Which of these belongs to <b>communication</b> in computing?",
          "options": [
            "an error message",
            "a commit message",
            "a support ticket",
            "an API reference"
          ],
          "answer": 2,
          "why": "Tickets, emails, chats and meetings are communication. Commit messages are code; error messages are interfaces; API references are documentation.",
          "topic": "where English"
        },
        {
          "q": "Which message is a <b>short form</b> (small words left out)?",
          "options": [
            "Updates were installed.",
            "Update your apps.",
            "Update now?",
            "Update available."
          ],
          "answer": 3,
          "why": "Update available = An update is available. Update now? is a short question; Update your apps is an imperative.",
          "topic": "on-screen language"
        },
        {
          "q": "“Did you ___ the photos before the reset?”",
          "options": [
            "backup",
            "back up",
            "backed up",
            "back-up"
          ],
          "answer": 1,
          "why": "After did you we need the base verb, two words: back up.",
          "topic": "verb or noun"
        },
        {
          "q": "The opposite of <b>log in</b>:",
          "options": [
            "log away",
            "log down",
            "log out",
            "sign up"
          ],
          "answer": 2,
          "why": "log in starts a session; log out ends it. sign up means create an account.",
          "topic": "computer verbs"
        },
        {
          "q": "In <code># Check if the user is logged in</code>, the line is…",
          "options": [
            "a keyword of Python",
            "a function's name",
            "a message for users",
            "a comment for people"
          ],
          "answer": 3,
          "why": "In Python a comment starts with #. It explains the code to other people and is never shown to users.",
          "topic": "code"
        },
        {
          "q": "“Your password must contain at least 8 characters, including one number.” Which password is accepted?",
          "options": [
            "PASSWORD",
            "longpassword",
            "pass12",
            "lab2026room"
          ],
          "answer": 3,
          "why": "lab2026room has 11 characters and numbers. longpassword has no number; pass12 is too short; PASSWORD has neither.",
          "topic": "messages"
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
          "text": "Please download your assignment to Moodle as a PDF.",
          "wrong": "download",
          "accept": [
            "download your assignment to"
          ],
          "fix": "upload",
          "why": "Upload = copy a file to the Internet: <i>Upload your assignment as a PDF.</i> Download is the opposite direction."
        },
        {
          "text": "You need to login before you can see your grades.",
          "wrong": "login",
          "fix": "log in",
          "why": "The verb is two words: <i>log in</i>. <i>login</i> (one word) is the noun."
        },
        {
          "text": "Install the latest update in your laptop.",
          "wrong": "in",
          "accept": [
            "in your laptop"
          ],
          "fix": "on",
          "why": "We put new software <b>on</b> a device."
        },
        {
          "text": "Your changes has been saved.",
          "wrong": "has",
          "accept": [
            "has been",
            "changes has"
          ],
          "fix": "have",
          "why": "The subject <i>changes</i> is plural, so the passive is <i>have been saved</i>."
        },
        {
          "text": "Sorry, something went wrong. Please enters your password and try again.",
          "wrong": "enters",
          "accept": [
            "Please enters",
            "enters your"
          ],
          "fix": "enter",
          "why": "Imperatives give instructions with the base verb: <i>Please enter your password and try again.</i>"
        }
      ]
    },
    {
      "type": "crossword",
      "name": "Crossword",
      "level": "Hard",
      "intro": "Every answer is a word from this lecture. Tap a clue, then type.",
      "words": [
        {
          "word": "documentation",
          "clue": "Written information that explains how to use software"
        },
        {
          "word": "download",
          "clue": "To copy a file from the Internet"
        },
        {
          "word": "upload",
          "clue": "To copy a file to the Internet: “___ your assignment as a PDF.”"
        },
        {
          "word": "install",
          "clue": "To put new software on a device"
        },
        {
          "word": "keyword",
          "clue": "A reserved word with a fixed meaning in a programming language, such as if or else"
        },
        {
          "word": "ticket",
          "clue": "In the project-management system, each ___ describes a bug or a new feature"
        },
        {
          "word": "comment",
          "clue": "A short note in code that explains it to other people"
        },
        {
          "word": "audience",
          "clue": "Who reads your text: a technical or a non-technical ___"
        },
        {
          "word": "bug",
          "clue": "A problem or error in software"
        }
      ]
    },
    {
      "type": "sort",
      "name": "Sort the messages",
      "level": "Hard",
      "intro": "Put each on-screen message under the language feature it uses most clearly.",
      "groups": [
        "Imperative",
        "Short form",
        "Passive",
        "Short question"
      ],
      "items": [
        {
          "t": "Try again.",
          "g": 0,
          "why": "It gives the user an instruction."
        },
        {
          "t": "Enter your password.",
          "g": 0,
          "why": "It gives the user an instruction."
        },
        {
          "t": "File not found.",
          "g": 1,
          "why": "Small words are left out: <i>The file was not found</i>."
        },
        {
          "t": "No Internet connection.",
          "g": 1,
          "why": "Small words are left out: <i>There is no Internet connection</i>."
        },
        {
          "t": "Update available.",
          "g": 1,
          "why": "Small words are left out: <i>An update is available</i>."
        },
        {
          "t": "The file has been deleted.",
          "g": 2,
          "why": "It says what happened to something: <i>has been deleted</i>."
        },
        {
          "t": "Save changes?",
          "g": 3,
          "why": "It asks the user to decide."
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
          "q": "A user says “the app crashes”. Which line belongs in the <b>developer's</b> ticket?",
          "options": [
            "Crash on Save when the title field is empty; see #91.",
            "The app crashes sometimes, which annoys the users.",
            "URGENT!!! App broken, please fix it today if you can.",
            "Sorry, something went wrong. Please try again later."
          ],
          "answer": 0,
          "why": "A developer needs the exact action, the condition and a reference to reproduce it. The others are vague, written for users, or only emotional.",
          "topic": "audience"
        },
        {
          "q": "Which message reports a finished action in the passive, correctly?",
          "options": [
            "You have uploaded your file.",
            "Your file has been uploaded.",
            "Your file has uploaded now.",
            "Your file is upload."
          ],
          "answer": 1,
          "why": "Passive = be + past participle: has been uploaded. is upload is missing the participle; You have uploaded is active.",
          "topic": "on-screen language"
        },
        {
          "q": "You open a link; a file appears in Downloads, but the app is not in your Start menu. Why?",
          "options": [
            "It is uploaded but not yet downloaded.",
            "It is installed but not yet updated.",
            "It is downloaded but not yet installed.",
            "It is updated but not yet downloaded."
          ],
          "answer": 2,
          "why": "Downloading only copies the file from a server. Installing unpacks it and integrates it into the operating system, so it is ready to run.",
          "topic": "computer verbs"
        },
        {
          "q": "“This file is read-only. Save a copy to make changes.” You must fix one typo for a classmate. What do you do?",
          "options": [
            "Log out and in again for permission.",
            "Type the fix now; it will save later.",
            "Save a copy, then fix the typo in it.",
            "Close and reopen it to unlock editing."
          ],
          "answer": 2,
          "why": "read-only = you can open the file but not change it. The message gives the action: save a copy, then edit the copy.",
          "topic": "messages"
        },
        {
          "q": "Which part of the code must be spelled exactly, or the program itself breaks?",
          "options": [
            "the word user in the comment",
            "the keyword else",
            "the text in quotation marks",
            "the comment after #"
          ],
          "answer": 1,
          "why": "Keywords have a fixed meaning in the language; a misspelled keyword is an error. A typo in a comment or a string still runs (users would only see the string's typo).",
          "topic": "code"
        },
        {
          "q": "Your teacher, who is not technical, asks why your work is late. The site returned HTTP 500. Which sentence fits?",
          "options": [
            "The server's 500 response came from null input.",
            "The site showed an error, so my upload failed.",
            "Error!!! the site was broken, so I could not do it.",
            "The API returned HTTP 500 on POST; see ticket #482."
          ],
          "answer": 1,
          "why": "For a non-technical reader: everyday words and the effect on you. The error code and API detail are for a technical audience.",
          "topic": "audience"
        },
        {
          "q": "A job advert asks for “strong written English for documentation”. Which task is it most likely about?",
          "options": [
            "replying to friends in a group chat",
            "choosing names for variables in code",
            "translating the app menus into Arabic",
            "writing a user manual for a new app"
          ],
          "answer": 3,
          "why": "Documentation = manuals, help pages, API references and README files. Variable names are code; chats are communication.",
          "topic": "where English"
        },
        {
          "q": "Which turns “You do not have permission to open this file.” into a <b>short form</b>?",
          "options": [
            "Is permission given to open it?",
            "Open this file with permission.",
            "Do not try to open this file.",
            "No permission to open the file."
          ],
          "answer": 3,
          "why": "A short form keeps the content words and leaves out small ones (You, do, have). The others change the meaning: an order, a question, an instruction.",
          "topic": "on-screen language"
        }
      ],
      "draw": 6
    }
  ]
};
