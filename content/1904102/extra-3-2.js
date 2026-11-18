window.EXTRA = {
  "code": "3.2",
  "rounds": [
    {
      "type": "choice",
      "name": "Warm-up",
      "level": "Easy",
      "intro": "Choose the best answer.",
      "items": [
        {
          "q": "In second place worldwide:",
          "options": [
            "Windows",
            "iOS",
            "Ubuntu Linux",
            "macOS"
          ],
          "answer": 0,
          "why": "Android 42.5%, Windows 29.0%, iOS 19.5%, macOS 6.4%.",
          "topic": "OS share"
        },
        {
          "q": "Moodle runs in a browser: a ___ app.",
          "options": [
            "desktop",
            "native",
            "mobile",
            "web"
          ],
          "answer": 3,
          "why": "A web app runs in a browser.",
          "topic": "apps and platforms"
        },
        {
          "q": "A row of buttons for common commands:",
          "options": [
            "title bar",
            "status bar",
            "toolbar",
            "taskbar"
          ],
          "answer": 2,
          "why": "toolbar: a row of buttons for common commands.",
          "topic": "GUI"
        },
        {
          "q": "“___ on Dark mode.”",
          "options": [
            "Enter",
            "Clear",
            "Turn",
            "Drag"
          ],
          "answer": 2,
          "why": "turn on / off: a toggle switch.",
          "topic": "UI verbs"
        },
        {
          "q": "toggle =",
          "options": [
            "a search box",
            "a pop-up message",
            "a drop-down list",
            "an on/off switch"
          ],
          "answer": 3,
          "why": "toggle = an on/off switch.",
          "topic": "help page"
        },
        {
          "q": "“It is installed ___ the lab PCs.”",
          "options": [
            "at",
            "to",
            "on",
            "in"
          ],
          "answer": 2,
          "why": "installed on the lab PCs.",
          "topic": "apps and platforms"
        },
        {
          "q": "“This file can't be opened. The format is not supported.”",
          "options": [
            "confirmation",
            "information",
            "error",
            "permission"
          ],
          "answer": 2,
          "why": "Something failed: an error message.",
          "topic": "system messages"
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
          "text": "The app is compatible to iOS 17 or later.",
          "wrong": "to",
          "accept": [
            "compatible to"
          ],
          "fix": "with",
          "why": "<i>compatible with</i>."
        },
        {
          "text": "The app is installed in the lab PCs.",
          "wrong": "in",
          "accept": [
            "installed in"
          ],
          "fix": "on",
          "why": "From the slide: <i>It is installed on the lab PCs.</i>"
        },
        {
          "text": "Enter the Remember me checkbox to remove the tick.",
          "wrong": "Enter",
          "accept": [
            "Enter the"
          ],
          "fix": "Clear",
          "why": "We <i>clear</i> a checkbox to remove the tick; we <i>enter</i> a value in a box."
        },
        {
          "text": "The app was downloaded in the app store.",
          "wrong": "in",
          "accept": [
            "downloaded in"
          ],
          "fix": "from",
          "why": "<i>downloaded from</i> an app store."
        },
        {
          "text": "This action can't be undo, so select Cancel if you are not sure.",
          "wrong": "undo",
          "accept": [
            "be undo",
            "can't be undo"
          ],
          "fix": "undone",
          "why": "Passive: <i>can't be undone</i> (be + past participle)."
        }
      ]
    },
    {
      "type": "crossword",
      "name": "Crossword",
      "level": "Hard",
      "intro": "Interface and operating-system words from this lecture. Write a two-word answer without the space.",
      "words": [
        {
          "word": "toolbar",
          "clue": "A row of buttons for common commands"
        },
        {
          "word": "checkbox",
          "clue": "Turns an option on or off; you can select several"
        },
        {
          "word": "permission",
          "clue": "The right to do something, e.g. an app's right to use the camera"
        },
        {
          "word": "toggle",
          "clue": "An on/off switch"
        },
        {
          "word": "taskbar",
          "clue": "The bar at the bottom of the screen with app icons"
        },
        {
          "word": "dialog",
          "clue": "A small window that asks the user for information: a ___ box"
        },
        {
          "word": "native",
          "clue": "An app built for one platform"
        },
        {
          "word": "statusbar",
          "clue": "Shows the page, word count and language"
        },
        {
          "word": "priority",
          "clue": "More important: calls from ___ contacts still appear in Focus mode"
        }
      ]
    },
    {
      "type": "sort",
      "name": "What kind of message?",
      "level": "Hard",
      "intro": "Sort each system message by its type.",
      "groups": [
        "Information",
        "Warning",
        "Error",
        "Confirmation",
        "Permission"
      ],
      "items": [
        {
          "t": "Your password was changed successfully.",
          "g": 0,
          "why": "Information: no action needed."
        },
        {
          "t": "Updates are ready. Your device will restart at 11:30 p.m.",
          "g": 0,
          "why": "Information (it can also be read as a warning): save your work before then."
        },
        {
          "t": "Low disk space. Delete files you don't need.",
          "g": 1,
          "why": "Warning: act before it becomes a problem."
        },
        {
          "t": "This file can't be opened. The format is not supported.",
          "g": 2,
          "why": "Error: something failed."
        },
        {
          "t": "Permanently delete 3 items? This can't be undone.",
          "g": 3,
          "why": "Confirmation: the user must confirm an action."
        },
        {
          "t": "StudyPlanner wants to use your camera.",
          "g": 4,
          "why": "Permission request: Allow or Don't allow."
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
          "q": "Which notifications still appear in Focus mode?",
          "options": [
            "alarms and priority calls",
            "system updates only",
            "new chat messages",
            "every app's alerts"
          ],
          "answer": 0,
          "why": "Alarms, calls from priority contacts and critical alerts from security software still appear.",
          "topic": "help page"
        },
        {
          "q": "How do you stop Focus mode before it ends?",
          "options": [
            "Select End session.",
            "Clear the Focus checkbox.",
            "Restart the computer.",
            "Drag it to the taskbar."
          ],
          "answer": 0,
          "why": "To stop Focus mode early, select End session.",
          "topic": "help page"
        },
        {
          "q": "“Go to Settings > Apps, select StudyPlanner, and clear the Run at startup checkbox.” Result?",
          "options": [
            "The app is uninstalled.",
            "It runs every hour.",
            "The computer restarts.",
            "It won't start at startup."
          ],
          "answer": 3,
          "why": "Clearing the checkbox stops the app running when the computer starts.",
          "topic": "UI verbs"
        },
        {
          "q": "“Low disk space. Delete files you don't need.” What should the user do?",
          "options": [
            "install an update",
            "restart the device",
            "free up some space",
            "enter a password"
          ],
          "answer": 2,
          "why": "Warning: delete or move files, e.g. to cloud storage or an external drive.",
          "topic": "system messages"
        },
        {
          "q": "Microsoft Teams works on Windows, macOS, Android, iOS and the web. It is…",
          "options": [
            "native",
            "a command line",
            "cross-platform",
            "firmware"
          ],
          "answer": 2,
          "why": "A cross-platform app works on several platforms.",
          "topic": "apps and platforms"
        },
        {
          "q": "How do apps get resources such as memory?",
          "options": [
            "They take them from the firmware.",
            "They buy them from the store.",
            "They request them from the OS.",
            "They copy them from other apps."
          ],
          "answer": 2,
          "why": "The OS loads programs into memory and starts them; apps request resources from the OS.",
          "topic": "OS functions"
        },
        {
          "q": "A small window that asks for information or a decision:",
          "options": [
            "a dialog box",
            "a status bar",
            "a text box",
            "a menu bar"
          ],
          "answer": 0,
          "why": "dialog box: a small window that asks the user for information or a decision.",
          "topic": "GUI"
        },
        {
          "q": "macOS's 6.4% combines two StatCounter entries. Which?",
          "options": [
            "Linux and macOS",
            "iPadOS and macOS",
            "macOS and iOS",
            "OS X and macOS"
          ],
          "answer": 3,
          "why": "StatCounter lists “OS X” (4.05%) and “macOS” (2.32%) separately; together they make 6.4%.",
          "topic": "OS share"
        }
      ],
      "draw": 6
    }
  ]
};
