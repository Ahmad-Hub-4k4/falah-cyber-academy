/* Full lessons of weeks 19 to 23. The fields are explained at the top of lessons.js. */
Object.assign(LES, {
  w19d1: {
    i: [
      'SOC means security operations center: people who watch the logs of a company, day and night. A rule sees something strange and makes an alert. A person on the first level, L1, looks at it: is it real, how bad is it, who must know?',
      'Most alerts are harmless. The skill is not to panic and not to fall asleep. You collect facts, you decide, and you write down why. Difficult cases go to L2, with your notes.',
    ],
    s: [
      [
        'Write down the four questions for every alert.',
        'Who? What? When? From where?',
        'They fit almost every case.',
      ],
      [
        'Write a decision in one line.',
        '',
        '“True, serious, passed to L2 at 03:20 UTC, because a success followed the failures.”',
      ],
      [
        'Do the same for a harmless case.',
        '',
        '“False alarm, backup account with an old password, owner informed.”',
      ],
    ],
    w: [
      'Closing an alert without writing a reason.',
      'Passing everything on, because you are not sure. Collect facts first.',
    ],
    r: ['Who, what, when, from where.', 'Decide and write why.', 'Notes save the next person an hour.'],
    g: {
      t: 'order',
      q: 'The path of one alert.',
      a: [
        'An event is written to a log',
        'A rule matches and makes an alert',
        'L1 collects the facts',
        'L1 decides: harmless or real',
        'L2 investigates the real case',
        'The team stops the attack',
        'The rule is improved',
      ],
    },
    e: 'The emergency desk of a hospital. The nurse does not operate. She looks, asks three questions and decides who goes first.',
    m: 'Working through alerts is a common first job in security. AI now does a part of the simple sorting, so people who can explain a decision become more important, not less.',
    f: {
      n: ['Log', 'Rule', 'L1', 'L2'],
      s: [
        [0, 1, '15 failed logons in 7 minutes'],
        [1, 2, 'Alert: many failed logons'],
        [2, 0, 'Which account? From where? Was there a success?'],
        [2, 3, 'Yes, one success. Please take over, here are my notes'],
        [3, 3, 'Account closed, password changed'],
      ],
    },
    k: [
      'What makes a good L1 note?',
      'Facts, decision and reason',
      'A long story',
      'Only the word “closed”',
      'The next person must be able to check your thinking.',
    ],
  },
  w19d2: {
    i: [
      'Windows writes a diary called the event log. Every kind of event has a number. 4624 is a successful logon, 4625 a failed one, 4720 a new user, 1102 means that someone emptied the security log.',
      'Inside the event is a logon type. Type 2 is a person at the keyboard, type 3 comes over the network, type 10 is remote desktop. The same number can be boring or alarming, depending on the type, the hour and the address.',
    ],
    s: [
      [
        'Lock your PC with Windows + L, type one wrong password, then the right one.',
        '',
        'You made one 4625 and one 4624.',
      ],
      [
        'Open Event Viewer: Windows Logs, Security, then Filter Current Log.',
        '4625',
        'Type the number in the field for event IDs.',
      ],
      [
        'If nothing appears, switch on the recording of failed logons in a terminal as administrator.',
        'auditpol /set /subcategory:"Logon" /failure:enable',
        'Then try the wrong password again.',
      ],
      ['Read three fields of the event.', '', 'Account name, logon type, failure reason.'],
    ],
    w: [
      'Thinking that every 4625 is an attack. People mistype all day.',
      'Looking only at failures. The success after many failures is the important line.',
    ],
    r: ['4624 in, 4625 not in.', 'The type tells how.', '1102 deserves a question, always.'],
    g: {
      t: 'match',
      q: 'What does the number say?',
      p: [
        ['4624', 'Someone logged on'],
        ['4625', 'A logon failed'],
        ['4720', 'A new user was created'],
        ['4732', 'Someone was added to a local group'],
        ['1102', 'The security log was emptied'],
      ],
    },
    e: 'The door of a shop has a bell and a notebook. “Door opened” is normal at noon. At three in the morning, by the back door, it is not.',
    m: 'These few numbers appear in almost every Windows investigation and in many interviews. You do not need hundreds. Ten are a very good start.',
    k: [
      '40 times 4625 and then one 4624 for the same account from the same address. What is this?',
      'Perhaps a guessed password',
      'A normal morning with a new keyboard',
      'A broken keyboard',
      'The success after many failures is what you must check.',
    ],
  },
  w19d3: {
    i: [
      'Clicking through 30,000 events is no work for a person. PowerShell asks the log a precise question: `Get-WinEvent` with a filter. You say which log, which number, since when, and you get only those.',
      'The result is not text but objects with fields. You can sort them, group them and save them as a CSV file. That is the bridge to your Python tools.',
    ],
    s: [
      [
        'Open PowerShell as administrator and get the last failed logons.',
        "Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625} -MaxEvents 20",
        'The newest is on top.',
      ],
      [
        'Only the last 24 hours.',
        "Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4624; StartTime=(Get-Date).AddDays(-1)} | Measure-Object",
        'One number: how many.',
      ],
      [
        'Count per hour.',
        "Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4624} -MaxEvents 500 | Group-Object {$_.TimeCreated.Hour} | Sort-Object Count -Descending",
        'Your busiest hours.',
      ],
      [
        'Save a small list.',
        "Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4624} -MaxEvents 50 | Select-Object TimeCreated, Id | Export-Csv logons.csv -NoTypeInformation",
        'Your own data. Do not put it on GitHub.',
      ],
    ],
    w: [
      'Loading everything and filtering afterwards with Where-Object. It works, but it is very slow.',
      'Forgetting to start PowerShell as administrator. Then the security log stays closed.',
    ],
    r: ['Filter first.', 'Objects have fields.', 'Your own logs are private.'],
    g: {
      t: 'py',
      q: '`events` is a list of pairs: event number and hour. Write `night(events)`. It returns how many successful logons (4624) happened from 0 to 5 o’clock.',
      c: 'def night(events):\n    return 0\n',
      a: [
        ['', 'print(night([(4624, 3), (4625, 3), (4624, 14)]))', '1'],
        ['', 'print(night([(4624, 0), (4624, 5), (4624, 6)]))', '2'],
        ['', 'print(night([]))', '0'],
      ],
    },
    e: 'You do not read the whole phone book to find Sana. You open it at S.',
    m: 'On a company computer you often have no extra tools. PowerShell is always there. Attackers know this too, so its use is worth logging.',
    k: [
      'Why use -FilterHashtable?',
      'Windows filters before it sends the data',
      'It deletes the old events that you do not need',
      'It deletes old events',
      'On a big log this saves minutes.',
    ],
  },
  w19d4: {
    i: [
      'Windows alone tells you little about programs. Sysmon is a free tool from Microsoft that adds the missing part: which program started which other program, with what command, and where it connected.',
      'Its events have their own numbers. 1 is a new process, 3 a network connection, 11 a new file, 22 a DNS question. A settings file decides what is written, otherwise you drown in it.',
    ],
    s: [
      [
        'Download Sysmon from Microsoft and the settings file from the link in your task.',
        '',
        'Read what the settings leave out.',
      ],
      [
        'Install it in a terminal as administrator, best in a virtual machine.',
        '.\\Sysmon64.exe -accepteula -i sysmonconfig-export.xml',
        'Sysmon64 started.',
      ],
      [
        'Start Notepad, then look for it.',
        "Get-WinEvent -FilterHashtable @{LogName='Microsoft-Windows-Sysmon/Operational'; Id=1} -MaxEvents 5 | Format-List TimeCreated, Message",
        'Look for Image and ParentImage.',
      ],
      ['Remove it again if you want.', '.\\Sysmon64.exe -u', 'Clean.'],
    ],
    w: [
      'Installing it without a settings file. The log fills up with noise.',
      'Looking at a program name only. A name is easy to copy, look at the path too.',
    ],
    r: ['Event 1 is a new process.', 'Look at the parent.', 'The path matters more than the name.'],
    g: {
      t: 'spot',
      q: 'Parent and child. Mark the pairs that need a second look.',
      x: [
        ['explorer.exe starts notepad.exe', 0],
        ['WINWORD.EXE starts powershell.exe', 1],
        ['explorer.exe starts chrome.exe', 0],
        ['A web server process starts cmd.exe', 1],
        ['services.exe starts svchost.exe', 0],
        ['EXCEL.EXE starts a program from the Temp folder', 1],
      ],
      y: 'Right. Office programs and web servers rarely need a command line.',
    },
    e: 'A camera at the door shows who came in. Sysmon is a camera in every room that also writes down who opened which cupboard.',
    m: 'Many attacks use normal programs in a strange family. Word starting a command line is such a picture. One program alone looks innocent, the parent gives it away.',
    f: {
      n: ['Word', 'Command line', 'Sysmon'],
      s: [
        [0, 1, 'Word starts a command line'],
        [1, 2, 'Event 1: parent is WINWORD.EXE'],
        [2, 2, 'A rule compares: Word does not do this'],
      ],
    },
    k: [
      'Why is the parent process interesting?',
      'It shows who started the program',
      'It shows how much memory the program needs',
      'It is always malware',
      'Normal programs in a strange family are a classic sign.',
    ],
  },
  w19d5: {
    i: [
      'How do you learn what an attack looks like, without being attacked? Researchers run attack methods in their own labs, save the logs and give them away. You read the traces like a doctor who studies X-ray pictures.',
      'A tool such as Hayabusa reads these files and marks known patterns. It gives you a timeline with levels. Your job begins after that: why is this line bad, and what would a harmless one look like?',
    ],
    s: [
      [
        'Work in your Kali VM and get the sample files from the link in the task.',
        '',
        'These are log files, not programs.',
      ],
      [
        'Let Hayabusa make a timeline.',
        './hayabusa csv-timeline -d ./samples -o timeline.csv',
        'A table with time, computer, level and rule.',
      ],
      ['Open the table and look only at the levels high and critical.', '', 'Choose one.'],
      ['Explain it in three sentences.', '', 'What happened, why is it strange, what would you check next?'],
    ],
    w: [
      'Believing the tool without looking at the event itself.',
      'Mixing facts and guesses in one sentence.',
    ],
    r: ['Samples are safe training.', 'Know normal.', 'Separate facts from guesses.'],
    g: {
      t: 'order',
      q: 'How do you read an unknown attack log?',
      a: [
        'Note where the file comes from',
        'Bring everything into time order',
        'Look at the highest alerts',
        'Find the first strange event',
        'Follow it forwards in time',
        'Write what you know and what you guess',
      ],
    },
    e: 'Bank staff learn with real false notes in a frame on the wall. Afterwards their fingers notice one in the pile.',
    m: 'Knowing normal is half of the work. Look at your own quiet logs as often as at the bad ones.',
    k: [
      'A tool marks an event as critical. What do you do first?',
      'Read the event itself',
      'Switch off the network',
      'Close the alert',
      'Tools give hints. You check them.',
    ],
  },
  w20d1: {
    i: [
      'A company has laptops, servers, a firewall, a cloud, an email system. Each writes its own log. A SIEM collects them all in one place, in one time, and lets you ask one question to everything.',
      'The question needs a language. In Microsoft Sentinel and Defender it is KQL. You start with a table and pass it through a row of steps with the sign `|`, like in the Linux terminal.',
    ],
    s: [
      [
        'Open the free practice page from the link and look at a table.',
        'StormEvents\n| take 10',
        'Ten example rows.',
      ],
      ['Count them all.', 'StormEvents\n| count', 'One number.'],
      ['Choose rows.', 'StormEvents\n| where State == "TEXAS"\n| take 5', 'Only Texas.'],
    ],
    w: [
      'Collecting everything because you can. Storage costs money, and noise hides signals.',
      'Computers with wrong clocks. Then the story is in the wrong order.',
    ],
    r: [
      'One place, one time, one question.',
      'KQL is a row of steps.',
      'Start with a question, not with data.',
    ],
    g: {
      t: 'match',
      q: 'What does each part of a SIEM do?',
      p: [
        ['Collector', 'Brings the logs in'],
        ['Parser', 'Gives every field the same name'],
        ['Rule', 'Makes an alert when a pattern appears'],
        ['Dashboard', 'Shows the picture at a glance'],
        ['Retention', 'Says how long logs are kept'],
      ],
    },
    e: 'Ten shops of one chain, ten notebooks. Only when someone puts them side by side do you see that the same man paid with a false note in all ten.',
    m: 'One failed logon on each of 500 computers looks harmless on every single one. Together it is an attack on 500 doors. Only the SIEM sees it.',
    f: {
      n: ['Laptop', 'Firewall', 'SIEM', 'Analyst'],
      s: [
        [0, 2, 'Logon failed, user ali'],
        [1, 2, 'Connection from 203.0.113.9'],
        [3, 2, 'Show everything about 203.0.113.9'],
        [2, 3, '500 lines, from 500 computers'],
      ],
    },
    k: [
      'What can a SIEM see that a single computer cannot?',
      'A pattern across many machines',
      'The passwords of all users in clear text',
      'The future',
      'Small signs on many computers become one picture.',
    ],
  },
  w20d2: {
    i: [
      'Three words do most of the work. `where` keeps rows. `project` keeps columns. `summarize` makes groups and counts them. You already know this from SQL: WHERE, SELECT and GROUP BY.',
      'Read a query from top to bottom, like a recipe. After each line, fewer rows are left. If the result surprises you, remove the last line and look again.',
    ],
    s: [
      [
        'Failed logins of one day, with three columns.',
        'logins\n| where time > ago(1d)\n| where ok == false\n| project time, user, ip',
        'Rows first, then columns.',
      ],
      [
        'Count per address.',
        'logins\n| where ok == false\n| summarize tries = count() by ip',
        'One line for each address.',
      ],
      [
        'The biggest first, only from 5 on.',
        '| where tries >= 5\n| order by tries desc',
        'This is already a detection.',
      ],
      [
        'The same in SQL, to compare.',
        'SELECT ip, COUNT(*) AS tries FROM logins WHERE ok = 0\nGROUP BY ip HAVING COUNT(*) >= 5 ORDER BY tries DESC',
        'Two languages, one idea.',
      ],
    ],
    w: [
      'Forgetting the time. Then you search through a whole year.',
      '`==` compares exactly, `=~` ignores big and small letters. Usernames often need the second.',
    ],
    r: ['where, project, summarize.', 'Time first.', 'Remove a line to understand a line.'],
    g: {
      t: 'sql',
      q: 'Practise the thinking in SQL. Show the `ip` and the number of failed logins, only for addresses with at least 2, biggest first.',
      c: 'SELECT ip, COUNT(*)\nFROM logins\nWHERE ok = 0\nGROUP BY ip;',
      a: 'SELECT ip, COUNT(*) FROM logins WHERE ok = 0 GROUP BY ip HAVING COUNT(*) >= 2 ORDER BY COUNT(*) DESC',
      o: 1,
    },
    e: 'Washing rice: first take out the stones (where), then put the rest in the pot you need (project), then count the cups (summarize).',
    m: 'The order decides how fast it is. Filter by time first. On a big system this is the difference between two seconds and two minutes.',
    k: ['Which word counts per group?', 'summarize', 'project', 'take', 'It is the GROUP BY of KQL.'],
  },
  w20d3: {
    i: [
      'An attack has a rhythm. `bin(time, 1h)` puts events into boxes of one hour. Counted and drawn, a quiet line suddenly has a mountain at three in the morning.',
      '`join` connects two tables through a shared field. One table knows the address, the other knows which person sits behind an account. Together they tell the story.',
    ],
    s: [
      ['Events per hour.', 'logins\n| summarize n = count() by bin(time, 1h)\n| render timechart', 'A line.'],
      [
        'Two lines: good and failed.',
        'logins\n| summarize n = count() by bin(time, 1h), ok\n| render timechart',
        'Look for the place where only one of them grows.',
      ],
      [
        'Connect two tables.',
        'logins\n| where ok == false\n| join kind=inner users on $left.user_id == $right.id\n| project time, name, role, ip',
        'Now you see whether an admin is among them.',
      ],
    ],
    w: [
      'Boxes that are too big. One attack of five minutes disappears in a box of one day.',
      'A join without filters on two big tables. Filter both sides first.',
    ],
    r: ['bin makes time boxes.', 'render makes a picture.', 'join connects through a shared field.'],
    g: {
      t: 'sql',
      q: 'Connect the tables. Show the `role` and the number of failed logins (`ok` is 0) for each role, biggest first.',
      c: 'SELECT users.role, COUNT(*)\nFROM logins\nJOIN users ON users.id = logins.user_id\nGROUP BY users.role;',
      a: 'SELECT users.role, COUNT(*) FROM logins JOIN users ON users.id=logins.user_id WHERE logins.ok=0 GROUP BY users.role ORDER BY COUNT(*) DESC',
      o: 1,
    },
    e: 'The electricity meter of a house. One number at the end of the month says little. A line per hour shows that something runs at night.',
    m: 'People see shapes faster than numbers. A chart per hour is often the quickest way to find the start of an attack.',
    k: [
      'You want to see an attack that lasted ten minutes. Which box fits?',
      '1 minute',
      '1 day',
      '1 month',
      'The box must be smaller than the thing you look for.',
    ],
  },
  w20d4: {
    i: [
      'Sample data is clean. Your own data is honest: strange names, missing fields, three ways to write the time. Bringing it into shape is a big part of the real job.',
      'You know what happened in your own app. You logged in at nine, you typed a wrong password at ten. So you can check whether your question gives the true answer. With foreign data you can only believe.',
    ],
    s: [
      [
        'Write the log of SafeNotes as one JSON object per line.',
        '{"time": "2027-01-08T03:14:00Z", "event": "login", "user": "ali", "ip": "192.168.1.20", "ok": false}',
        'Every line has the same fields.',
      ],
      [
        'Look at the file before you send it.',
        'head -3 app.log\ngrep -c login app.log',
        'No passwords, no real names of other people.',
      ],
      [
        'Upload it to the free cluster from the link and look at the types.',
        'logins\n| getschema',
        'time must be datetime, ok must be bool.',
      ],
      [
        'Ask something whose answer you know.',
        'logins\n| where user == "ali" and ok == false',
        'Your own wrong password from ten o’clock.',
      ],
    ],
    w: ['Uploading real data of other people to a free service.', 'Local time without the zone. Use UTC.'],
    r: ['One line, one event, same fields.', 'Check the types.', 'Test with an answer you know.'],
    g: {
      t: 'spot',
      q: 'Mark the lines that will cause trouble in a SIEM.',
      x: [
        ['{"time":"2027-01-08T03:14:00Z","user":"ali","ok":false}', 0],
        ['{"time":"yesterday night","user":"ali","ok":false}', 1],
        ['ali tried again, wrong password, strange', 1],
        ['{"time":"2027-01-08T03:15:00Z","user":"sana","ok":true}', 0],
        ['{"Zeit":"08.01.2027 03:14","benutzer":"ali","ok":"nein"}', 1],
      ],
      y: 'Right. One format, one set of names, one kind of time.',
    },
    e: 'Learning to cook with a kit is nice. But only in your own kitchen do you learn that the oven is too hot on the left side.',
    m: 'A field with the wrong type breaks a rule quietly. If the time is stored as text, “last hour” finds nothing, and nobody notices.',
    k: [
      'Your rule for “the last hour” finds nothing, but there are new lines. What do you check first?',
      'Whether the time is stored as a time',
      'Whether the chart uses the right colour for it',
      'The password',
      'As text it cannot be compared with now.',
    ],
  },
  w20d5: {
    i: [
      'A rule waits. A hunter asks. You start with an idea: if someone had stolen a password here, what would I see? Then you look for exactly this.',
      'Good questions compare with normal. An account that is used at an hour when it was never used. A country that never appeared. One address that knocks on many accounts. You need no virus name for that.',
    ],
    s: [
      [
        'Write the idea in one sentence.',
        '',
        '“If one address tries many accounts, someone is testing a list of passwords.”',
      ],
      [
        'Turn it into a question for the data.',
        'logins\n| where ok == false\n| summarize accounts = dcount(user) by ip\n| where accounts >= 5',
        'dcount counts different values.',
      ],
      [
        'Look at the normal cases too.',
        '',
        'A school with one address for 300 people looks the same. Write this down.',
      ],
      ['Decide: is this worth a rule?', '', 'If yes, week 21 shows you how.'],
    ],
    w: [
      'Hunting without a question. You scroll for hours and find nothing.',
      'Finding nothing and calling it a failure. A clean answer is also an answer.',
    ],
    r: ['Idea, question, data, decision.', 'Compare with normal.', 'Write down harmless reasons.'],
    g: {
      t: 'py',
      q: 'One address, many accounts. `tries` is a list of pairs: address and user, all failed. Write `sprayers(tries)`: a sorted list of addresses that tried at least 3 different users.',
      c: 'def sprayers(tries):\n    seen = {}\n    # seen[ip] should hold the different users\n    return []\n',
      a: [
        [
          'a = [("1.1.1.1","ali"),("1.1.1.1","sana"),("1.1.1.1","omar"),("2.2.2.2","ali")]',
          'print(sprayers(a))',
          "['1.1.1.1']",
        ],
        ['b = [("3.3.3.3","ali")] * 9', 'print(sprayers(b))', '[]'],
        ['', 'print(sprayers([]))', '[]'],
      ],
    },
    e: 'A teacher knows her class. She does not check every child every minute. She notices when the loud one is suddenly quiet.',
    m: 'Many break-ins are found by a person who thought “that is odd”. Curiosity with a clear question is a real skill, and it is what machines do worst.',
    k: [
      'Which question is best for a hunt?',
      'Which account logged in at an hour it never used before?',
      'Are all of our systems completely safe at this moment?',
      'How many logs do we have?',
      'It is precise, and the data can answer it.',
    ],
  },
  w21d1: {
    i: [
      'MITRE ATT&CK is a big public list of things that attackers really did. The columns are tactics, the goal: get in, stay, steal. The boxes are techniques, the way to reach it. Each has a number, for example T1110 for brute force.',
      'The number is a common language. A report from Japan and your rule in Pakistan can mean the same thing without a long explanation.',
    ],
    s: [
      [
        'Open the page and look at the columns from left to right.',
        '',
        'It reads like the story of an attack.',
      ],
      [
        'Search for T1110 and read “Detection” and “Mitigations”.',
        '',
        'What to look for and what helps against it.',
      ],
      [
        'Choose the numbers for three things you have learned.',
        '',
        'Phishing T1566, valid accounts T1078, brute force T1110.',
      ],
    ],
    w: [
      'Trying to cover every box. Start with what fits your company.',
      '“We have a rule for T1110” does not mean that you catch every way of doing it.',
    ],
    r: [
      'Tactic is the goal, technique is the way.',
      'One number, one meaning.',
      'White boxes show blind spots.',
    ],
    g: {
      t: 'match',
      q: 'Match the event to the technique.',
      p: [
        ['200 wrong passwords in five minutes', 'T1110 Brute Force'],
        ['An email with a false login page', 'T1566 Phishing'],
        ['A login with a stolen but correct password', 'T1078 Valid Accounts'],
        ['The security log was emptied', 'T1070 Indicator Removal'],
        ['All files are locked for ransom', 'T1486 Data Encrypted for Impact'],
      ],
    },
    e: 'Football has names for moves: corner, offside, free kick. The commentator says one word and everyone sees the picture.',
    m: 'You can colour the boxes that you can detect. The white ones show where you are blind. That is a better plan than buying one more tool.',
    k: [
      'What is a tactic?',
      'The goal of the attacker',
      'The name of the program he uses',
      'A kind of virus',
      'The technique is how he reaches the goal.',
    ],
  },
  w21d2: {
    i: [
      'Every SIEM has its own language. Sigma is a neutral one. You write a rule once in a small YAML file, and a converter makes KQL, Splunk or something else of it.',
      'A rule has a title, a log source, a detection part and a list of known false alarms. The detection part names the fields and values. The condition says how they belong together.',
    ],
    s: [
      [
        'Read the bones of a rule.',
        'title: Security log was cleared\nstatus: test\nlogsource:\n  product: windows\n  service: security\ndetection:\n  selection:\n    EventID: 1102\n  condition: selection\nfalsepositives:\n  - An administrator during maintenance\nlevel: high',
        'You know the number 1102 already.',
      ],
      ['Ask three questions of any rule.', '', 'Which log? Which fields? Who would trigger it by accident?'],
      [
        'Find a public rule about failed logons and explain it in one sentence.',
        '',
        'If you cannot, look up the fields first.',
      ],
    ],
    w: [
      'Copying a hundred rules at once. You will get a thousand alerts on the first day.',
      'Leaving out the false alarms. The next analyst needs them most.',
    ],
    r: ['Write once, convert many times.', 'Log, fields, condition.', 'Name the false alarms.'],
    g: {
      t: 'order',
      q: 'Put the parts of a Sigma rule in the usual order.',
      a: [
        'title: Many failed logons',
        'status: test',
        'logsource: windows, security',
        'detection: EventID 4625',
        'falsepositives: old password in a script',
        'level: medium',
      ],
    },
    e: 'A recipe with grams instead of “one cup of my grandmother”. Everyone in the world can cook it.',
    m: 'Thousands of rules are public. Reading them is the fastest way to learn what experienced people look for. Not all of them fit your network.',
    k: [
      'What is the advantage of Sigma?',
      'One rule works for many systems',
      'It blocks the attack before it happens',
      'It is faster than KQL',
      'It describes a rule, the SIEM does the search.',
    ],
  },
  w21d3: {
    i: [
      'Write a rule in four steps. What do I want to see? Which log shows it? Which field and value? How many in what time? Start wide, look at the results, then make it more precise.',
      'A threshold is a decision, not a truth. Five failures in ten minutes catches a lot and also finds tired people. Fifty is quiet and misses a patient attacker. You choose, and you write down why.',
    ],
    s: [
      [
        'Write the idea and the log.',
        '',
        '“One address fails at least five times in ten minutes. Log: the logins of SafeNotes.”',
      ],
      [
        'Try it as a query.',
        'logins\n| where ok == false\n| summarize tries = count() by ip, bin(time, 10m)\n| where tries >= 5',
        'Look at every line of the result.',
      ],
      [
        'Convert a finished Sigma rule.',
        'pip install sigma-cli\nsigma plugin install kusto\nsigma list targets',
        'The list shows the names for the converter.',
      ],
      ['Write two test files.', '', 'attack.json must give one alert, normal.json must give none.'],
    ],
    w: [
      'Fixed time boxes only. An attack across the border of two boxes is cut in half.',
      'Changing the number until the alerts stop, without looking at them.',
    ],
    r: [
      'Idea, log, field, number.',
      'One test that must fire, one that must not.',
      'Write down why this number.',
    ],
    g: {
      t: 'py',
      q: 'Write the rule yourself. `events` is a list of pairs: minute and address, all failed and in time order. Return a sorted list of addresses that failed at least 5 times within any 10 minutes (last minus first is less than 10).',
      c: 'def alerts(events):\n    times = {}\n    found = set()\n    # your code here\n    return sorted(found)\n',
      a: [
        ['a = [(m, "9.9.9.9") for m in range(5)]', 'print(alerts(a))', "['9.9.9.9']"],
        ['b = [(m * 10, "8.8.8.8") for m in range(8)]', 'print(alerts(b))', '[]'],
        ['c = [(0,"x"),(20,"x"),(21,"x"),(22,"x"),(23,"x"),(24,"x")]', 'print(alerts(c))', "['x']"],
        ['', 'print(alerts([(1,"a"),(2,"b"),(3,"a"),(4,"b")]))', '[]'],
      ],
    },
    e: 'A smoke alarm above the stove. Too sensitive, and it screams at every toast. Too dull, and it wakes nobody.',
    m: 'A rule without a test is a hope. You need one example that must trigger it and one that must not.',
    k: [
      'Your rule finds the attack and 40 harmless cases a day. What now?',
      'Make it more precise and test again',
      'Switch it off until the noise has stopped',
      'Make it catch everything',
      'Look what the 40 have in common, and exclude exactly that.',
    ],
  },
  w21d4: {
    i: [
      'Every rule makes two kinds of mistakes. A false alarm shouts at something harmless. A miss stays quiet during an attack. If you reduce one, the other usually grows.',
      'So measure. Take events whose truth you know, run the rule, count four numbers: right alarms, false alarms, misses, right silence. Precision says how many of the alarms are real. Recall says how many of the attacks you catch.',
    ],
    s: [
      ['Make ten harmless and ten bad events with your own app.', '', 'Write the truth beside each one.'],
      [
        'Run your rule and count.',
        '',
        'Alarm and bad, alarm and harmless, quiet and bad, quiet and harmless.',
      ],
      [
        'Calculate.',
        'precision = right_alarms / all_alarms\nrecall = right_alarms / all_attacks',
        '8 right of 10 alarms is a precision of 0.8.',
      ],
      ['Change one thing and count again.', '', 'Both numbers, before and after.'],
    ],
    w: [
      'Showing only the attacks you caught.',
      'Excluding a whole server because it is loud. Exclude the one harmless reason.',
    ],
    r: [
      'False alarm or miss: know both.',
      'Precision: are the alarms real?',
      'Recall: do I catch the attacks?',
    ],
    g: {
      t: 'py',
      q: 'Write `score(pairs)`. Each pair is `(alarm, attack)`, both `True` or `False`. Return precision and recall as a tuple, rounded to 2 digits. Use 0 when you would divide by zero.',
      c: 'def score(pairs):\n    return (0, 0)\n',
      a: [
        [
          'p = [(True, True)] * 8 + [(True, False)] * 2 + [(False, True)] * 8',
          'print(score(p))',
          '(0.8, 0.5)',
        ],
        ['p = [(True, True)] * 3', 'print(score(p))', '(1.0, 1.0)'],
        ['p = [(False, False)] * 5', 'print(score(p))', '(0, 0)'],
      ],
    },
    e: 'The boy who cried wolf. After twenty false calls nobody came, and then the wolf was real.',
    m: 'Tired analysts are a security problem. A team with 300 alerts a day clicks them away. A team with 10 good ones reads them.',
    k: [
      '100 alarms, 5 were real. What is the precision?',
      '5%',
      '95%',
      '100%',
      '5 right alarms out of 100 alarms.',
    ],
  },
  w21d5: {
    i: [
      'Rules find what someone has already described. Hunting looks for the rest. You assume that someone is already inside and ask: where would I see him?',
      'A hunt has a beginning and an end. Idea, data, search, result. The result is one of three: we found something, we found nothing, or we cannot see it because a log is missing. The third is often the most valuable.',
    ],
    s: [
      [
        'Write a hunting card.',
        'Idea:\nLog and fields:\nTime:\nWhat would be normal:\nResult:\nNew rule or missing log:',
        'Six lines are enough.',
      ],
      [
        'Take a first sign, for example a scheduled task that nobody knows.',
        '',
        'Attackers use tasks to come back after a restart.',
      ],
      [
        'Look at your own Windows.',
        "Get-ScheduledTask | Where-Object State -ne 'Disabled' | Select-Object TaskName, TaskPath -First 30",
        'Look up the ones that you do not know.',
      ],
    ],
    w: [
      'Jumping from one trace to the next without notes.',
      'Calling something evil because you do not know it. Look it up first.',
    ],
    r: ['Assume, ask, check, write.', 'An empty result is a result.', 'Every hunt leaves something behind.'],
    g: {
      t: 'order',
      q: 'A clean hunt from start to end.',
      a: [
        'Write one idea',
        'Choose the log that would show it',
        'Learn what is normal there',
        'Search for the difference',
        'Check each hit by hand',
        'Write the result, also if it is empty',
        'Turn it into a rule or ask for a missing log',
      ],
    },
    e: 'The guard at the gate checks tickets. The other guard walks around with a torch and looks behind the doors.',
    m: 'A hunt that ends with a new rule makes the machine smarter. The next hunter can look for something new.',
    k: [
      'Your hunt fails because the log does not exist. What is the result?',
      'A list of what must be logged',
      'Proof that nobody has broken in there',
      'A false alarm',
      'Now you know where you are blind.',
    ],
  },
  w22d1: {
    i: [
      'The worst moment to look for a phone number is during the attack. Good response is prepared: who decides, who may switch off a server, where the logs are, who talks to customers.',
      'NIST, the American standards institute, orders the work in six words: govern, identify, protect, detect, respond, recover. The first three happen before the bad day. During the bad day you detect, respond and recover.',
    ],
    s: [
      [
        'Write your emergency card for SafeNotes.',
        'Who decides:\nWho is called:\nWhere are the logs:\nWhere is the backup:\nHow do I stop the app:\nWho must be told:',
        'One page, also on paper.',
      ],
      [
        'Practise one line of it.',
        '',
        'Stop your app and start it again with the last version. Take the time.',
      ],
      ['Write the first sentence that you would tell your users.', '', 'Honest, short, without guessing.'],
    ],
    w: [
      'Switching off or reinstalling at once. The evidence is gone, and the hole stays.',
      'Talking about the case in the mailbox that the attacker may be reading.',
    ],
    r: ['Prepare on a quiet day.', 'Stop the spread, keep the proof.', 'Honest and early.'],
    g: {
      t: 'order',
      q: 'The shop has been broken into. What comes in which order?',
      a: [
        'Notice and confirm that it is real',
        'Write down the time and what you see',
        'Stop it from spreading',
        'Save the logs as evidence',
        'Remove the cause',
        'Restore from a clean backup',
        'Learn and change something',
      ],
    },
    e: 'A fire drill at school. Nobody learns the way out while the room is burning.',
    m: 'The two big mistakes are panic and silence. Someone deletes everything in fear, or someone hides it for three days. A short plan prevents both.',
    k: [
      'What helps most on the bad day?',
      'A plan made before',
      'An expensive tool',
      'Luck',
      'You decide better when the decisions are already written down.',
    ],
  },
  w22d2: {
    i: [
      'After an incident everyone has an opinion. A timeline has facts. You collect lines from every log, bring them into one time zone and sort them. Suddenly the cause stands at the top.',
      'Evidence must stay unchanged. Make a copy, calculate its hash and work only on the copy. Later you can prove that nothing was changed.',
    ],
    s: [
      [
        'Copy the log and make its fingerprint.',
        'cp app.log case/app.log\nsha256sum case/app.log > case/app.log.sha256',
        'Check later with sha256sum -c.',
      ],
      ['Bring times to UTC.', '', '08:14 in Pakistan is 03:14 UTC.'],
      [
        'Write the table.',
        'time (UTC) | source | what happened | proof',
        'One event in each line, with file and line number.',
      ],
      ['Mark what you do not know.', '', '“03:20 to 03:45: no log.” A gap is a fact too.'],
    ],
    w: [
      'Working on the original file.',
      'Writing “the attacker then stole the data” without a line that proves it.',
    ],
    r: ['One time zone.', 'Copy, hash, then work.', 'Every line has a proof.'],
    g: {
      t: 'py',
      q: 'Pakistan is 5 hours ahead of UTC. Write `utc(t)` that turns a time such as `08:14` in Pakistan into UTC. Before 05:00 you land on the day before, so go back to 24.',
      c: 'def utc(t):\n    h, m = t.split(":")\n    return t\n',
      a: [
        ['', 'print(utc("08:14"))', '03:14'],
        ['', 'print(utc("03:05"))', '22:05'],
        ['', 'print(utc("05:00"))', '00:00'],
        ['', 'print(utc("23:59"))', '18:59'],
      ],
    },
    e: 'A police officer photographs the room before anyone tidies up. And he writes the time on every photo.',
    m: 'Computers write in different zones: the firewall in UTC, the laptop in Pakistan time, which is five hours ahead. If you mix them, the effect seems to come before the cause.',
    k: [
      'Why do you calculate a hash of the copied log?',
      'To prove that nothing changed',
      'To make the file smaller for the archive',
      'To hide it',
      'The same hash means the same file.',
    ],
  },
  w22d3: {
    i: [
      'A suspicious link is like a strange parcel. You do not open it to see what is inside. First you read the address, slowly, from right to left: the part before the first single slash, and there the last two words, are the real owner. With endings such as .com.pk it is the last three.',
      'If you want to know more, look it up on a service such as VirusTotal or urlscan. They visit it for you. When you pass it on, break it so nobody clicks by accident: `hxxps://bad[.]example`.',
    ],
    s: [
      [
        'Read an address from right to left.',
        'https://bank.pk.login-check.example/verify',
        'The owner is login-check.example, not the bank.',
      ],
      [
        'Decode hidden signs in CyberChef with “URL Decode”.',
        'https%3A%2F%2Fexample%2Ecom%2Fhelp',
        'https://example.com/help',
      ],
      ['Pass it on safely.', 'hxxps://login-check[.]example/verify', 'Nobody can click it by accident.'],
      ['Do not upload private links or files to public services.', '', 'Others can see what you uploaded.'],
    ],
    w: [
      '“I only look quickly.” Opening the page is already the visit.',
      'Trusting the lock. A false site can have HTTPS too.',
    ],
    r: ['Read from right to left.', 'Decode, do not open.', 'Break it before you share it.'],
    g: {
      t: 'spot',
      q: 'Your bank is `mybank.pk`. Mark the addresses that do not belong to it.',
      x: [
        ['https://www.mybank.pk/login', 0],
        ['https://mybank.pk.secure-login.example/', 1],
        ['https://mybank-pk.example/login', 1],
        ['https://help.mybank.pk/contact', 0],
        ['https://login.example/mybank.pk', 1],
      ],
      y: 'Right. Only what stands directly before the first slash counts, read from the end.',
    },
    e: 'An envelope says “From: your bank”, but the postmark is from another country. You notice without opening it.',
    m: 'Shorteners, long numbers and signs such as %2E hide the true address. Decoding is harmless. Opening is not.',
    k: [
      'Who owns `https://paypal.com.pay-help.example/login`?',
      'pay-help.example',
      'paypal.com, because it stands first',
      'login',
      'The end of the name, directly before the slash, counts.',
    ],
  },
  w22d4: {
    i: [
      'A playbook is a recipe for one bad day: stolen password, lost laptop, ransomware. It is short, each step begins with a verb, and it says who does it.',
      'The first step is usually to contain: stop it from getting worse. Then remove the cause, then repair, then tell the people who must know. Checking comes before you say that it is over.',
    ],
    s: [
      [
        'Write the first line: when does this playbook start?',
        '',
        '“A user says that someone else used the account, or a rule reports it.”',
      ],
      [
        'Write the steps with verbs.',
        '1 End all sessions\n2 Change the password\n3 Check 2FA and recovery email\n4 Look for forwarding rules in the mailbox\n5 Read the log: what was opened?\n6 Tell the user and the person responsible',
        'Six steps.',
      ],
      ['Let a friend play it through while you only watch.', '', 'Every question he asks is a missing line.'],
    ],
    w: ['A playbook of 20 pages. Nobody reads it at night.', 'Never testing it. Phone numbers get old.'],
    r: ['One page, verbs, names.', 'End the sessions too.', 'Practise it once.'],
    g: {
      t: 'order',
      q: 'A stolen password. Put the steps in order.',
      a: [
        'End all open sessions',
        'Set a new password',
        'Check 2FA and the recovery email',
        'Look for new forwarding rules',
        'Read the log: what did the thief see?',
        'Tell the people who are affected',
        'Write down what you will change',
      ],
    },
    e: 'The card on the wall of the kitchen: burn, cold water, 20 minutes, doctor. Nobody has to think.',
    m: 'Under stress people forget the simplest things. After a stolen password they change it, but forget to end the open sessions. The thief stays logged in.',
    k: [
      'The password was changed, but the thief still reads the mail. Why?',
      'His session is still open, or a forwarding rule exists',
      'The new password has not reached all mail servers in the world yet',
      'Email is slow',
      'Ending sessions and checking rules belong together.',
    ],
  },
  w22d5: {
    i: [
      'Every month brings thousands of new holes. Nobody can repair all of them at once. So you sort. Is it used in real attacks? Can it be reached from the internet? What stands behind it?',
      'CISA keeps the KEV list: holes that attackers use right now. EPSS is a second help, a number for how likely an attack is in the next 30 days. The CVSS score only says how bad it could be.',
    ],
    s: [
      [
        'Open the KEV list and choose one entry.',
        '',
        'Read vendor, product, date added and the demanded action.',
      ],
      [
        'Ask four questions.',
        'Do we have it?\nCan it be reached from outside?\nIs there a patch?\nWhat can we do until then?',
        'The answer decides the date.',
      ],
      [
        'Write one decision.',
        '',
        '“VPN box, on KEV, reachable: patch today, look in the logs for the last 30 days.”',
      ],
    ],
    w: [
      'Only patching. If the hole was open for weeks, check whether someone is already inside.',
      'A list without names and dates. Then nobody does it.',
    ],
    r: [
      'Attacked, reachable, important.',
      'CVSS says how bad, KEV says it happens.',
      'Patch, then look back.',
    ],
    g: {
      t: 'spot',
      q: 'Mark what must be repaired today.',
      x: [
        ['VPN gateway, on the KEV list, reachable from the internet', 1],
        ['Drawing program on one PC, score 7.8, no known attacks', 0],
        ['Mail server, on the KEV list, reachable from the internet', 1],
        ['Printer in the closed office network, score 9.1, no known attacks', 0],
        ['Website plugin, attacks reported since yesterday, patch exists', 1],
      ],
      y: 'Right. Attacked and reachable beats a high number.',
    },
    e: 'A doctor in the emergency room does not treat by the order of arrival. Chest pain goes before a cut finger.',
    m: 'For attacked holes in things that face the internet, the time is counted in days, sometimes in hours. For a printer in a cellar you have more time.',
    k: [
      'Which one comes first?',
      'Score 7.5, on the KEV list, reachable',
      'Score 9.8, not reachable, no attacks',
      'Score 5, on a test PC',
      'Real attacks count more than a high score.',
    ],
  },
  w23d1: {
    i: [
      'Three words that people mix up. Encoding changes the form so that a machine can carry it, for example Base64. Anyone can turn it back. Encryption hides the content, and you need a key to read it. A hash makes a fingerprint, and there is no way back.',
      'Ask one question: do I ever need the original again? No, only compare: hash. Yes, but secret: encrypt. Yes, and not secret: encode if you must.',
    ],
    s: [
      [
        'Encode and decode in the terminal.',
        'echo -n "salam" | base64\necho -n "c2FsYW0=" | base64 -d',
        'c2FsYW0= and back again, without any key.',
      ],
      [
        'Make a hash.',
        'echo -n "salam" | sha256sum\necho -n "Salam" | sha256sum',
        'One letter changed, everything is different.',
      ],
      [
        'Open CyberChef and do the same with “To Base64”, “AES Encrypt” and “SHA2”.',
        '',
        'Only AES asks for a key.',
      ],
    ],
    w: ['Calling Base64 a protection.', 'Encrypting passwords. You never need them back, so hash them.'],
    r: [
      'Encode: form. Encrypt: secret. Hash: fingerprint.',
      'Do I need it back?',
      'A key makes the difference.',
    ],
    g: {
      t: 'match',
      q: 'What fits?',
      p: [
        ['Check a password at login', 'Slow hash'],
        ['Protect a private message', 'Encryption'],
        ['Put a picture into JSON text', 'Encoding'],
        ['See whether a download is complete', 'SHA-256'],
        ['Read a stored ID number again later', 'Encryption with a safe key'],
      ],
    },
    e: 'Encoding is writing in Morse. Encryption is a safe. Hashing is the ash of a letter: you can compare two heaps, but you cannot read the letter.',
    m: '“The passwords are encrypted with Base64” is a real sentence from real reports. It means that they were not protected at all.',
    k: [
      'You see `cGFzc3dvcmQ=` in a file. What is it?',
      'Base64, anyone can read it',
      'A strong hash that cannot be read',
      'AES encryption',
      'The letters and the = at the end are typical. No key is needed.',
    ],
  },
  w23d2: {
    i: [
      'If a hash cannot be turned back, how do thieves get passwords out of a stolen table? They guess: take a word, hash it, compare. With a fast method one graphics card tries billions in a second. Common passwords fall at once.',
      'The defence works on three sides. A slow method makes every guess expensive. A salt forces the thief to start again for every user. And a long password makes the number of guesses endless.',
    ],
    s: [
      [
        'Feel the difference in speed.',
        'import time, hashlib\nfrom argon2 import PasswordHasher\nt = time.time()\nfor i in range(100000): hashlib.md5(b"x").hexdigest()\nprint("100000 x MD5", time.time() - t)\nt = time.time(); PasswordHasher().hash("x"); print("1 x Argon2", time.time() - t)',
        'One Argon2 costs as much as a great many MD5.',
      ],
      [
        'Look at how long a password must be.',
        '',
        'Each extra random word multiplies the work by thousands.',
      ],
      [
        'Plan the change of an old table.',
        '',
        'At the next login of each user, check the old hash, then save a new Argon2 hash.',
      ],
    ],
    w: [
      '“Our users have strong passwords.” Many use the name of their city and a year.',
      'Inventing your own mix of hashes. Use Argon2 or bcrypt.',
    ],
    r: ['Slow, salted, tested.', 'Long beats complicated.', 'Decide it on day one.'],
    g: {
      t: 'spot',
      q: 'Mark the weak ways to store passwords.',
      x: [
        ['MD5 without a salt', 1],
        ['Argon2id with a salt for each user', 0],
        ['SHA-256, one salt for all users', 1],
        ['Base64', 1],
        ['bcrypt with a high cost', 0],
        ['AES, with the key in the same database', 1],
      ],
      y: 'Right. Fast, shared or reversible is weak.',
    },
    e: 'A lock with three wheels is opened by trying. With twelve wheels, and ten seconds of waiting after each try, nobody lives long enough.',
    m: 'As a builder you decide how expensive guessing is. This one decision, made on day one, protects users years later when the table leaks.',
    k: [
      'Why is a fast hash bad for passwords?',
      'It makes guessing cheap',
      'It needs too much memory on the server',
      'It has no colour',
      'Every guess must cost the thief time.',
    ],
  },
  w23d3: {
    i: [
      'Symmetric encryption uses one key to lock and to unlock. It is fast and strong, AES is the usual name. The hard part is not the mathematics but the key: where is it, who has it, what if it leaks?',
      'Good modern encryption does two things. It hides the content, and it notices every change. If someone flips a single bit, the unlocking fails, instead of giving you wrong text.',
    ],
    s: [
      ['Install the library.', 'pip install cryptography', 'Then in Python:'],
      [
        'Make a key, lock a text and unlock it.',
        'from cryptography.fernet import Fernet\nkey = Fernet.generate_key()\nbox = Fernet(key).encrypt(b"meet at five")\nprint(box)\nprint(Fernet(key).decrypt(box))',
        'First unreadable, then your text again.',
      ],
      [
        'Change one sign and try again.',
        'bad = box[:-2] + b"AA"\nFernet(key).decrypt(bad)',
        'InvalidToken. The change was noticed.',
      ],
      [
        'Decide where the key lives.',
        '',
        'Not in the code, not in the same database. In the settings of the host or in a key service.',
      ],
    ],
    w: ['The key in the same backup as the data.', 'Losing the key. Then the data is gone for you too.'],
    r: ['Use a library.', 'Hide and seal.', 'The key lives elsewhere.'],
    g: {
      t: 'match',
      q: 'Which part has which job?',
      p: [
        ['Key', 'Opens and closes the box'],
        ['Encryption', 'Hides the content'],
        ['Seal (authentication)', 'Notices every change'],
        ['Random start value', 'Makes equal texts look different'],
        ['Key service', 'Keeps the key away from the data'],
      ],
    },
    e: 'A box with a lock and a seal. The lock keeps people out. The seal shows that someone tried.',
    m: 'Never invent your own encryption. Use a library that makes the decisions for you. Most real breaks are not in the mathematics, but in a key that lay beside the box.',
    f: {
      n: ['You', 'Library', 'Storage'],
      s: [
        [0, 1, 'Text and key'],
        [1, 2, 'Closed text with a seal'],
        [2, 1, 'Someone changed one byte'],
        [1, 0, 'The seal is broken, I give you nothing'],
      ],
    },
    k: [
      'Someone copies your encrypted database and finds the key in the same folder. What is protected?',
      'Nothing',
      'Everything',
      'Only the numbers',
      'The lock is as good as the place of the key.',
    ],
  },
  w23d4: {
    i: [
      'HTTPS must answer two questions: is the line secret, and is this really the right server? For the second one there is the certificate. It says “this key belongs to example.com”, and an authority has signed it.',
      'Your browser knows a small list of root authorities. They sign intermediate authorities, and these sign the website. If the chain is complete, the name fits and the date is good, the browser says nothing. Silence is success.',
    ],
    s: [
      [
        'Look at the chain.',
        'openssl s_client -connect example.com:443 -showcerts </dev/null',
        'Lines with s: (subject) and i: (issuer).',
      ],
      [
        'Read the dates.',
        'openssl s_client -connect example.com:443 </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates',
        'Valid from, valid until.',
      ],
      [
        'Compare with the browser: click the sign beside the address, then the certificate.',
        '',
        'The same names.',
      ],
    ],
    w: [
      'Believing that the lock means “honest shop”. It means only “the right address and a secret line”.',
      'Clicking a warning away, or switching the check off in your code with verify=False.',
    ],
    r: ['Secret line and right server.', 'Site, intermediate, root.', 'Automatic renewal.'],
    g: {
      t: 'order',
      q: 'How does the browser check a website?',
      a: [
        'Connect and ask for the certificate',
        'Compare the name with the address',
        'Check the dates',
        'Follow the signatures up to a root',
        'Look whether the root is on its own list',
        'Agree on a secret key',
      ],
    },
    e: 'You do not know the policeman, but you know the seal on his card, and you know the office that prints the seal.',
    m: 'Certificates run out, and their lifetime is getting shorter and shorter. Expired certificates have stopped big services. Let a program renew them.',
    f: {
      n: ['Browser', 'example.com', 'Root list'],
      s: [
        [0, 1, 'Hello, who are you?'],
        [1, 0, 'My certificate and the one above it'],
        [0, 2, 'Do I know the root of this chain?'],
        [2, 0, 'Yes'],
        [0, 1, 'Good, let us agree on a secret key'],
      ],
    },
    k: [
      'What does a valid certificate prove?',
      'That the server belongs to this address',
      'That the owner of the shop is an honest person',
      'That there is no virus',
      'A false shop can have a valid certificate for its own name.',
    ],
  },
  w23d5: {
    i: [
      'RSA and elliptic curves rest on problems that are very hard for today’s computers. A large quantum computer could solve them. It does not exist yet. But someone can record secret traffic today and open it later. For data that must stay secret for many years, that counts now.',
      'So there are new methods. ML-KEM is a NIST standard for agreeing on a key. Browsers already use it, usually together with an old method, so that one of the two holds. AES and SHA-256 are much less affected.',
    ],
    s: [
      [
        'Open Chrome, F12, tab Security (or Privacy and security), on a big website.',
        '',
        'Look for the key exchange, for example X25519MLKEM768.',
      ],
      ['Check three sites and write a table.', '', 'Site, key exchange, new or old.'],
      [
        'Start the list for SafeNotes.',
        '',
        'HTTPS of the host, Argon2 for passwords, signatures of the sessions. Who can change each one?',
      ],
    ],
    w: [
      'Panic and throwing everything away. Make the list first.',
      'Buying “quantum-safe” products without asking which standard is inside.',
    ],
    r: ['Record today, open later.', 'ML-KEM is the new key exchange.', 'First the list, then the change.'],
    g: {
      t: 'match',
      q: 'How is each one affected by a big quantum computer?',
      p: [
        ['RSA', 'Would be broken'],
        ['Elliptic curves', 'Would be broken too'],
        ['ML-KEM', 'Built to resist it'],
        ['AES-256', 'Stays strong enough'],
        ['Argon2 for passwords', 'Not the main problem'],
      ],
    },
    e: 'You bury a letter in a box that nobody can open today. If you know that a new drill will come in ten years, you choose another box now.',
    m: 'The work for companies is not mathematics but a list: where do we use which method, and how do we change it? Whoever can write this list is useful for years.',
    k: [
      'Why change something before the quantum computer exists?',
      'Recorded data can be opened later',
      'Quantum computers will soon be in every laptop',
      'AES is broken',
      'Data that must stay secret for years needs protection today.',
    ],
  },
});
Object.assign(LABS, {
  19: [
    'Work through the registry part of the room slowly and note every path you look at.',
    'For each path write one sentence: what does this tell an investigator?',
    'Look up one of these places on your own PC without changing anything.',
    'Write three facts you could learn about a PC from the registry.',
  ],
  20: [
    'Take the log from your own local practice in week 16.',
    'Bring it into one format with UTC time and upload it.',
    'Write one query that shows the peak and one that shows the address.',
    'Save both queries with a sentence that says what normal looks like.',
  ],
  21: [
    'Read the task of the room and note which traffic you want to see.',
    'Write the simplest rule that finds it.',
    'Check whether the rule also reports harmless traffic.',
    'Make it more precise and write down what you changed.',
  ],
  22: [
    'Work only inside your Kali VM and open the capture file in Wireshark. Run nothing from it.',
    'Write down the address and name of the affected computer and the first strange time.',
    'Make a timeline with five lines in UTC.',
    'Write three sentences for a boss: what happened, what is affected, what comes next.',
  ],
  23: [
    'Solve the first puzzle and say whether it is encoding, encryption or a hash.',
    'Write a few lines of Python for each puzzle instead of using a website.',
    'When you are stuck, write down what you know about the numbers.',
    'After five puzzles write one rule that you learned about keys.',
  ],
});
