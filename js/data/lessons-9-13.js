/* Full lessons of units 9 to 13. The fields are explained at the top of lessons.js. */
Object.assign(LES, {
  w9d1: {
    i: [
      'An API is a door for programs. A person clicks buttons, a program sends requests. REST is a common way to order these requests: every thing has an address, such as `/notes/7`, and the verb says what you want to do with it.',
      'GET reads and changes nothing. POST creates something new. PUT replaces, PATCH changes a part, DELETE removes. The answer carries a number: 200 is fine, 201 is created, 404 is not found.',
    ],
    s: [
      [
        'Make a folder and install FastAPI.',
        'python -m venv .venv\n.venv\\Scripts\\activate\npip install "fastapi[standard]"',
        'On Linux the second line is source .venv/bin/activate.',
      ],
      [
        'Write the smallest API in main.py.',
        'from fastapi import FastAPI\napp = FastAPI()\n\n@app.get("/")\ndef hello():\n    return {"message": "Salam"}',
        'Six lines are a working API.',
      ],
      ['Start it.', 'fastapi dev main.py', 'It listens on http://127.0.0.1:8000.'],
      ['Open the address with /docs at the end.', '', 'A page with all your doors, made from your code.'],
    ],
    w: [
      'Using GET to change something. Search engines and browsers call GET on their own, and suddenly notes disappear.',
      'Leaving `/docs` open on a live site without thinking about it.',
    ],
    r: [
      'Address says what, verb says do.',
      'GET never changes anything.',
      '200 fine, 201 created, 404 not found.',
    ],
    g: {
      t: 'match',
      q: 'Which verb does the job?',
      p: [
        ['Read note 7', 'GET'],
        ['Create a note', 'POST'],
        ['Change only the title', 'PATCH'],
        ['Replace the whole note', 'PUT'],
        ['Remove note 7', 'DELETE'],
      ],
    },
    e: 'A library with a counter. “Show me book 7” is GET. “Please add this book” is POST. “Throw book 7 away” is DELETE. The counter is always the same, only the verb changes.',
    m: 'Attackers read APIs like a map. They try DELETE where only GET was planned, and they count the numbers in the address. If you know the verbs, you see these doors before they do.',
    f: {
      n: ['Browser', 'API', 'Notes'],
      s: [
        [0, 1, 'GET /notes/7'],
        [1, 2, 'Where is note 7?'],
        [2, 1, 'Here is the text'],
        [1, 0, '200 and the note as JSON'],
      ],
    },
    k: [
      'Which request must never change data?',
      'GET',
      'POST',
      'DELETE',
      'Browsers, caches and robots repeat GET without asking.',
    ],
  },
  w9d2: {
    i: [
      'A new note travels in the body of a POST request, usually as JSON. JSON is text that looks like a Python dictionary: `{"title": "Milk", "text": "Buy two"}`.',
      'Never trust the shape. The title can be missing, can be a number or can have a million letters. With FastAPI you describe the shape once in a class, and wrong requests are refused before your code runs.',
    ],
    s: [
      [
        'Describe the shape.',
        'from pydantic import BaseModel, Field\n\nclass NewNote(BaseModel):\n    title: str = Field(min_length=1, max_length=100)\n    text: str = Field(max_length=5000)',
        'Now a note has rules.',
      ],
      [
        'Use it in a POST function.',
        'notes = []\n\n@app.post("/notes", status_code=201)\ndef add(note: NewNote):\n    notes.append(note)\n    return {"id": len(notes)}',
        'FastAPI checks the body before this line runs.',
      ],
      [
        'Try it in /docs with a good and a bad body.',
        '',
        'The good one gives 201, the bad one 422 with a reason.',
      ],
    ],
    w: [
      'Checking only in the browser. Anyone can send a request without your page.',
      'Taking every field the client sends, also `is_admin`. List the allowed fields, drop the rest.',
    ],
    r: ['Describe the shape once.', 'Refuse early.', 'The server never trusts the browser.'],
    g: {
      t: 'py',
      q: 'Write `check(data)`. It returns `ok` when `title` is a text with 1 to 100 letters, otherwise `bad`. `data` is a dictionary.',
      c: 'def check(data):\n    title = data.get("title")\n    # your code here\n    return "ok"\n',
      a: [
        ['', 'print(check({"title": "Milk"}))', 'ok'],
        ['', 'print(check({}))', 'bad'],
        ['', 'print(check({"title": ""}))', 'bad'],
        ['', 'print(check({"title": 7}))', 'bad'],
        ['', 'print(check({"title": "a" * 101}))', 'bad'],
      ],
    },
    e: 'A passport office checks the form at the entrance. No photo, no signature? You go back at once. The officer inside sees only complete forms.',
    m: 'Most attacks start with input that nobody expected. A strict shape at the door stops many of them before they reach the database.',
    f: {
      n: ['Browser', 'Shape check', 'Your code'],
      s: [
        [0, 1, 'POST with a JSON body'],
        [1, 0, '422, the title is missing'],
        [0, 1, 'The same note with a title'],
        [1, 2, 'The shape fits'],
        [2, 0, '201, saved'],
      ],
    },
    k: [
      'Your page limits the title to 100 letters. Is a check in the API still needed?',
      'Yes, requests can come without your page',
      'No, the page already checks it for every visitor',
      'Only for mobile phones',
      'A program can call the API directly.',
    ],
  },
  w9d3: {
    i: [
      'Things go wrong: a note does not exist, a date is strange, the database sleeps. Each case gets its own number. 400 and 422 mean “your request is wrong”, 401 “who are you?”, 403 “you may not”, 404 “not here”, 500 “my mistake”.',
      'The user gets a short sentence that helps. The developer gets the details in the log. A stack trace on the screen helps only an attacker: it shows file names, versions and table names.',
    ],
    s: [
      [
        'Answer 404 when the note is missing.',
        'from fastapi import HTTPException\n\n@app.get("/notes/{note_id}")\ndef read(note_id: int):\n    if note_id < 1 or note_id > len(notes):\n        raise HTTPException(404, "This note does not exist")\n    return notes[note_id - 1]',
        'Short and clear.',
      ],
      [
        'Ask for a note that is not there.',
        'curl -i http://127.0.0.1:8000/notes/99',
        'HTTP/1.1 404 and your sentence.',
      ],
      ['Ask for nonsense.', 'curl -i http://127.0.0.1:8000/notes/abc', '422, because abc is not a number.'],
    ],
    w: [
      'Answering 200 with the text “error”. Programs believe the number.',
      'Catching every error and saying nothing. Then nobody can repair it.',
    ],
    r: [
      'The number tells who made the mistake.',
      'Short for the user, details for the log.',
      'A stack trace never leaves the server.',
    ],
    g: {
      t: 'spot',
      q: 'Mark every answer that tells an attacker too much.',
      x: [
        ['404 This note does not exist', 0],
        ['500 psycopg.OperationalError: password failed for user "notes_app" on 10.0.3.7', 1],
        ['422 The date must look like 2027-01-31', 0],
        ['500 File "/srv/app/main.py", line 88, in read_note', 1],
        ['401 The user omar exists, but the password is wrong', 1],
        ['500 Something went wrong. Error number 7f3a', 0],
      ],
      y: 'Right. The error number lets you find the details in your own log.',
    },
    e: 'At the doctor’s desk you hear “the doctor is not in today”. You do not hear why, whose patient cancelled, and where the keys are.',
    m: 'Error pages are free information for attackers. They send nonsense on purpose and read what comes back.',
    k: [
      'A user asks for a note of another person. Which answer gives away the least?',
      '404, not here',
      '403, this note belongs to Sana',
      '500 with details',
      'With 404 he does not even learn that the note exists.',
    ],
  },
  w9d4: {
    i: [
      'Until now your notes live in memory and die with a restart. A database keeps them. Your API sends a question in SQL and gets rows back.',
      'There is one iron rule. The question and the values travel separately. You write `%s` where a value belongs and hand over the values next to it. The database then knows: this is only text, never a command.',
    ],
    s: [
      [
        'Connect with an address from outside the code.',
        'import os, psycopg\nconn = psycopg.connect(os.environ["DATABASE_URL"])',
        'The password is not in the file.',
      ],
      [
        'Save with placeholders.',
        'conn.execute("INSERT INTO notes (title, text) VALUES (%s, %s)", (title, text))\nconn.commit()',
        'The values stand after the comma.',
      ],
      [
        'Read one note.',
        'row = conn.execute("SELECT title, text FROM notes WHERE id = %s", (note_id,)).fetchone()',
        'A row, or None. The comma after note_id is needed.',
      ],
    ],
    w: [
      'Writing quotes around `%s`. The library does this for you.',
      'Using the database owner for the app. Give the app its own user with few rights.',
    ],
    r: [
      'Question and values travel separately.',
      'Never build SQL with + or f-strings.',
      'The address of the database comes from outside.',
    ],
    g: {
      t: 'spot',
      q: 'Mark the lines where a value can become a command.',
      x: [
        ['"SELECT * FROM notes WHERE id = " + note_id', 1],
        ['conn.execute("SELECT * FROM notes WHERE id = %s", (note_id,))', 0],
        ['f"DELETE FROM notes WHERE title = \'{title}\'"', 1],
        ['conn.execute("INSERT INTO notes (title) VALUES (%s)", (title,))', 0],
        ['"SELECT * FROM users WHERE name = \'%s\'" % name', 1],
      ],
      y: 'Right. The last one looks safe, but Python fills it in before the database sees it.',
    },
    e: 'A form with empty boxes. Whatever you write in the box “name” stays a name, even if you write “burn this house down”. Without boxes, on a blank page, your sentence would become part of the letter.',
    m: 'Joined strings are the cause of SQL injection, one of the oldest and most expensive holes on the web. In unit 14 you will use it yourself in a lab.',
    f: {
      n: ['API', 'Database'],
      s: [
        [0, 1, 'The question: SELECT text FROM notes WHERE id = %s'],
        [0, 1, 'The value, sent separately: 7'],
        [1, 0, 'One row'],
      ],
    },
    k: [
      'Why is a placeholder safe?',
      'The value is sent as data, not as part of the question',
      'The database encrypts the value before it saves it for ever',
      'It hides the value',
      'The database reads the question first and never reads the value as a command.',
    ],
  },
  w9d5: {
    i: [
      'You could open `/docs` after every change and click through everything. After a week you stop doing it. A test does the clicking for you, in one second, every time.',
      'A good test has three parts: prepare something, do one thing, check the result. Test the happy case, then the ugly ones: missing title, wrong number, note of someone else.',
    ],
    s: [
      ['Install what you need.', 'pip install pytest httpx', 'pytest finds and runs the tests.'],
      [
        'Write the first test in test_notes.py.',
        'from fastapi.testclient import TestClient\nfrom main import app\nclient = TestClient(app)\n\ndef test_missing_note():\n    answer = client.get("/notes/9999")\n    assert answer.status_code == 404',
        'The name starts with test_.',
      ],
      ['Run all tests.', 'pytest -q', 'A dot for each test that passes, an F for each that fails.'],
      [
        'Break the code on purpose and run again.',
        '',
        'The test turns red. Now you know that it really checks something.',
      ],
    ],
    w: ['Testing only the happy case.', 'Tests that depend on each other. Each test prepares its own data.'],
    r: ['Prepare, do, check.', 'Test the ugly case.', 'See the test fail once.'],
    g: {
      t: 'py',
      q: 'Repair `status(note_id, notes)`. It returns 200 when the note exists, 404 when it does not, and 422 when `note_id` is not a whole number. `notes` is a dictionary.',
      c: 'def status(note_id, notes):\n    return 200\n',
      a: [
        ['', 'print(status(1, {1: "Milk"}))', '200'],
        ['', 'print(status(2, {1: "Milk"}))', '404'],
        ['', 'print(status("abc", {1: "Milk"}))', '422'],
        ['', 'print(status(0, {}))', '404'],
      ],
    },
    e: 'Before each flight the pilot reads a list, even after 20 years. Not because he is stupid, but because people forget.',
    m: 'Security holes come back. Someone cleans up the code, and the check is gone. A test that failed once and passes now is a guard who never sleeps.',
    k: [
      'A test is green, although you removed the check from the code. What does this mean?',
      'The test does not test the check',
      'The code is so good that it needs no check',
      'pytest is broken',
      'A test that cannot fail tells you nothing.',
    ],
  },
  w10d1: {
    i: [
      'A server never needs to know your password. It needs only a way to check it. So it stores a hash: a fingerprint that cannot be turned back. At login it makes the fingerprint again and compares.',
      'Two things make it strong. A salt is a random piece that is added for each user, so equal passwords get different hashes. And the hash is slow on purpose. Argon2 takes a part of a second and a lot of memory. You do not notice it, but someone who guesses billions of times does.',
    ],
    s: [
      ['Install the library.', 'pip install argon2-cffi', 'Never write your own hash function.'],
      [
        'Hash the same password twice.',
        'from argon2 import PasswordHasher\nph = PasswordHasher()\nprint(ph.hash("three-blue-rivers"))\nprint(ph.hash("three-blue-rivers"))',
        'Two different lines, because of the salt.',
      ],
      [
        'Check a password.',
        'h = ph.hash("three-blue-rivers")\nph.verify(h, "three-blue-rivers")',
        'True. A wrong password raises an error.',
      ],
      [
        'Look at the text of the hash.',
        '',
        'It holds the method, the settings, the salt and the hash. You store the whole line.',
      ],
    ],
    w: [
      'Encrypting passwords. Whoever steals the key has all of them.',
      'Using SHA-256 because it is “secure”. It is good for files and much too fast for passwords.',
    ],
    r: ['Hash, never store.', 'One salt for each user.', 'Slow is good here.'],
    g: {
      t: 'match',
      q: 'What does each word do?',
      p: [
        ['Hash', 'A fingerprint that cannot be turned back'],
        ['Salt', 'Makes equal passwords look different'],
        ['Slow method', 'Makes billions of guesses expensive'],
        ['Encryption', 'Can be turned back with a key'],
        ['MD5', 'Fast and old, wrong for passwords'],
      ],
    },
    e: 'A lock maker keeps no copy of your key, only a print of it in wax. With the wax he can check your key, but he cannot make one.',
    m: 'Databases leak. With MD5 or SHA-256 without a salt, most short passwords are found in hours. With Argon2 and a good password, the thief gives up.',
    k: [
      'Two users have the same password. What do you see in a good table?',
      'Two different hashes',
      'Two equal hashes',
      'The password itself',
      'Each user has an own salt.',
    ],
  },
  w10d2: {
    i: [
      'HTTP forgets you after every request. After login the server makes a random ticket, the session ID, writes down “ticket 8f3a… is Ali” and gives the ticket to the browser in a cookie. The browser shows it with every request.',
      'The cookie needs three flags. HttpOnly: scripts on the page cannot read it. Secure: it travels only over HTTPS. SameSite: other websites cannot use it to send things in your name.',
    ],
    s: [
      [
        'Make a ticket that nobody can guess.',
        'import secrets\nprint(secrets.token_urlsafe(32))',
        '32 random bytes. Never use random() for this.',
      ],
      [
        'Send it with all three flags.',
        'response.set_cookie("session", ticket, httponly=True, secure=True, samesite="lax", max_age=3600)',
        'One hour, then it ends.',
      ],
      [
        'Open any site where you are logged in. Press F12, Application, Cookies.',
        '',
        'Columns show HttpOnly, Secure and SameSite.',
      ],
    ],
    w: [
      'Numbers in a row as session IDs. 1041 is valid, so 1042 is someone else.',
      'Logging out only in the browser. The server must delete the ticket too.',
    ],
    r: [
      'Whoever holds the ticket is you.',
      'HttpOnly, Secure, SameSite.',
      'Logout ends the ticket on the server.',
    ],
    g: {
      t: 'match',
      q: 'Which protection stops which trick?',
      p: [
        ['A script reads document.cookie', 'HttpOnly'],
        ['Someone listens on open Wi-Fi', 'Secure'],
        ['Another site sends a request for you', 'SameSite'],
        ['A stolen ticket works for months', 'Short lifetime'],
        ['Someone guesses ticket numbers', 'Long random ID'],
      ],
    },
    e: 'At a wedding hall you hand in your coat and get number 47. Nobody asks for your name again. But whoever finds the paper with 47 gets your coat.',
    m: 'The attacker does not need your password when he has your ticket. Many real break-ins start with a stolen session, also at people with 2FA.',
    f: {
      n: ['Browser', 'Server', 'Session table'],
      s: [
        [0, 1, 'Name and password'],
        [1, 2, 'Remember: 8f3a is Ali'],
        [1, 0, 'Set-Cookie: session=8f3a'],
        [0, 1, 'GET /notes with the cookie'],
        [1, 2, 'Who is 8f3a?'],
        [2, 1, 'Ali'],
        [1, 0, 'The notes of Ali'],
      ],
    },
    k: [
      'Which flag stops JavaScript from reading the cookie?',
      'HttpOnly',
      'Secure',
      'SameSite',
      'The browser still sends the cookie, but scripts cannot see it.',
    ],
  },
  w10d3: {
    i: [
      'A JWT is a ticket that carries its own information. It has three parts with dots between them: header, content, signature. The first two are only Base64, a way of writing. Anyone can read them.',
      'The signature is made with a secret that only the server knows. Change one letter in the content, and the signature no longer fits. So a JWT is not secret, but it is hard to fake, if the server really checks it.',
    ],
    s: [
      ['Install the library for tokens.', 'pip install pyjwt', 'A small library for Python.'],
      [
        'Make a practice token and sign it.',
        'import jwt\nkey = "a-long-practice-key-with-32-letters!!"\nt = jwt.encode({"user": "ali", "role": "user"}, key, algorithm="HS256")\nprint(t)',
        'Three parts with dots.',
      ],
      [
        'Read it without the key.',
        'print(jwt.decode(t, options={"verify_signature": False}))',
        'Everything is visible. Do this only to look.',
      ],
      [
        'Check it properly.',
        'print(jwt.decode(t, key, algorithms=["HS256"]))',
        'You name the allowed method yourself. Never take it from the token.',
      ],
    ],
    w: [
      'Putting passwords or private data in a JWT. It is an open postcard.',
      'Tokens that live for months. You cannot easily take one back.',
    ],
    r: ['Readable for all, signed by the server.', 'Always check the signature.', 'Short life.'],
    g: {
      t: 'match',
      q: 'What does each part of a JWT do?',
      p: [
        ['Header', 'Names the method of the signature'],
        ['Content', 'Says who you are and until when'],
        ['Signature', 'Shows that nobody changed the token'],
        ['Secret key', 'Stays on the server and makes the signature'],
        ['Base64', 'A way of writing, not a protection'],
      ],
    },
    e: 'A bank note. Everyone can read the number on it. You could paint a zero behind it, but then the watermark is wrong. A cashier who never looks at the watermark loses money.',
    m: 'The classic mistakes are small: the server reads the content and forgets to check the signature, or it accepts a token that says “no signature needed”. Then everybody can be admin.',
    k: [
      'Can a user read the content of a JWT?',
      'Yes, it is only encoded',
      'No, it is encrypted',
      'Only with the secret key',
      'The key is needed to change it, not to read it.',
    ],
  },
  w10d4: {
    i: [
      'You click “Log in with Google”. The app never sees your Google password. It sends you to Google, you say yes there, and Google sends you back with a short code. The app swaps this code for a token, directly with Google.',
      'OAuth answers “what may this app do for me?”. The list is called scope, for example “read your email address”. OpenID Connect is a small addition that also answers “who is this person?”.',
    ],
    s: [
      [
        'Open the page of connected apps in your Google account: Security, then third-party connections.',
        '',
        'You see who has a key.',
      ],
      ['Remove one app that you do not use.', '', 'Its token stops working.'],
      [
        'Click “Log in with Google” on a site and read the address before you log in.',
        '',
        'Look for client_id, scope, redirect_uri and state.',
      ],
    ],
    w: [
      'Believing that OAuth protects you from a greedy app. You decided what it may do.',
      'Accepting any return address in your own app. Allow only your exact address.',
    ],
    r: ['The app never sees the password.', 'Scope is the list of rights.', 'Read before you press Allow.'],
    g: {
      t: 'order',
      q: 'Log in with Google, step by step.',
      a: [
        'You press “Log in with Google”',
        'The app sends you to Google',
        'Google asks for your permission',
        'Google sends you back with a short code',
        'The app swaps the code for a token',
        'The app asks Google for your name and email',
      ],
    },
    e: 'You give the car park attendant a key that only drives. It does not open the boot and not the house. You keep the main key.',
    m: 'Read the scope before you press Allow. Attackers build apps with nice names that ask for “read and send all your email”. No password is stolen, and still everything is lost.',
    f: {
      n: ['You', 'App', 'Google'],
      s: [
        [0, 1, 'I want to log in'],
        [1, 2, 'Please ask this person'],
        [2, 0, 'May the app see your name and email?'],
        [0, 2, 'Yes'],
        [2, 1, 'A short code'],
        [1, 2, 'The code and my own proof'],
        [2, 1, 'A token with few rights'],
      ],
    },
    k: [
      'What does the app get at the end?',
      'A token with limited rights',
      'Your Google password',
      'A copy of your account',
      'You can take the token back without changing your password.',
    ],
  },
  w10d5: {
    i: [
      'There are three kinds of proof: something you know (password), something you have (phone, key), something you are (finger, face). 2FA uses two different kinds. An app with codes that change every 30 seconds is good. An SMS is weaker, but better than nothing.',
      'A passkey goes further. Your device makes a pair of keys for one website. The private key never leaves the device. At login it signs a riddle from the server. There is nothing to type, so there is nothing to give away.',
    ],
    s: [
      ['Try a passkey on the demo page in the link below.', '', 'Your device asks for finger, face or PIN.'],
      ['Switch on 2FA for your email first.', '', 'Whoever has your email can reset everything else.'],
      ['Save the recovery codes on paper.', '', 'Without them a lost phone locks you out.'],
    ],
    w: [
      'Keeping the recovery codes in the same mailbox that they protect.',
      'Reading a code to someone on the phone. No bank asks for it.',
    ],
    r: ['Know, have, are.', 'App before SMS, passkey before both.', 'Protect the email first.'],
    g: {
      t: 'spot',
      q: 'Mark the pairs that are really two different kinds of proof.',
      x: [
        ['Password and a code from an app', 1],
        ['Password and the name of your first pet', 0],
        ['Bank card and PIN', 1],
        ['PIN and password', 0],
        ['Finger and a security key', 1],
      ],
      y: 'Right. Two secrets from your head are still one kind.',
    },
    e: 'A password is a word at the door: whoever hears it can use it. A passkey is a stamp that works only on paper of this one house.',
    m: 'Codes can be stolen by a fake site that passes them on at once. A passkey checks the address of the site itself, so the fake site gets nothing.',
    f: {
      n: ['Your device', 'Website'],
      s: [
        [0, 1, 'I am Ali'],
        [1, 0, 'Sign this riddle: 7c1e'],
        [0, 0, 'Finger or PIN, only on the device'],
        [0, 1, 'The signed riddle'],
        [1, 0, 'It fits your public key. Welcome'],
      ],
    },
    k: [
      'Why does a passkey not work on a fake site?',
      'It is bound to the real address',
      'The fake site is slower',
      'It is longer than a password',
      'The device compares the address, not your eyes.',
    ],
  },
  w11d1: {
    i: [
      'An API key is a password for a program. If it stands in the code, it goes into Git, and Git goes to GitHub. Robots search GitHub for keys all day. A leaked key is often used within minutes.',
      'So the code only says “take the key from outside”. On your laptop it lives in a file `.env`, which Git ignores. On the server it lives in the settings of the host.',
    ],
    s: [
      [
        'Put the secret in .env.',
        'DATABASE_URL=postgresql://notes_app:secret@localhost/safenotes',
        'One name and one value on each line.',
      ],
      [
        'Tell Git to ignore it, before the first commit.',
        'echo ".env" >> .gitignore\ngit status',
        '.env does not appear in the list.',
      ],
      [
        'Give others an example without secrets.',
        'DATABASE_URL=postgresql://USER:PASSWORD@localhost/safenotes',
        'Save it as .env.example. This file goes into Git.',
      ],
      ['Search the whole history.', 'gitleaks git .', 'No leaks found, or a list with file and line.'],
    ],
    w: [
      'Secrets in the JavaScript of the page. Every visitor can read them.',
      'One key for everything. If it leaks, you must stop everything.',
    ],
    r: [
      'Code outside, secrets outside the code.',
      'Ignore .env before the first commit.',
      'Leaked means: new key, now.',
    ],
    g: {
      t: 'regex',
      q: 'Write a pattern that finds the practice keys: `sk_live_` and then 16 letters or numbers.',
      p: 'sk_live_[A-Za-z0-9]{16}',
      y: ['STRIPE_KEY=sk_live_a8Kd03mNq2Zx71Rt', 'key: "sk_live_0011223344556677"'],
      x: ['sk_test_a8Kd03mNq2Zx71Rt is only for tests', 'see the page about sk_live_ keys'],
    },
    e: 'You do not write the PIN on the bank card. The card is the code, the PIN stays somewhere else.',
    m: 'A leaked cloud key can cost thousands in one night. The first step is always the same: make a new key and switch off the old one. Deleting the line is not enough, Git remembers.',
    k: [
      'You pushed a key to GitHub and deleted it one minute later. What now?',
      'Make a new key and switch off the old one',
      'Nothing, because the newest version has no key',
      'Make the repository private',
      'Someone may have copied it, and the history still has it.',
    ],
  },
  w11d2: {
    i: [
      'Your browser is logged in to many sites. Without a rule, a bad page could quietly ask your bank for your account and read the answer. The browser forbids this: a page may only read answers from its own address, its origin. An origin is scheme, host and port together.',
      'Sometimes you want to allow it, because your page and your API have different addresses. CORS is how your API tells the browser: “this page may read my answers”.',
    ],
    s: [
      [
        'Allow exactly one page.',
        'from fastapi.middleware.cors import CORSMiddleware\napp.add_middleware(CORSMiddleware,\n    allow_origins=["http://localhost:5500"],\n    allow_credentials=True, allow_methods=["GET", "POST"])',
        'Your page, nobody else.',
      ],
      [
        'Open another website, press F12 and try in the console.',
        'fetch("http://127.0.0.1:8000/notes").then(r => r.json()).then(console.log)',
        'The console shows a CORS error.',
      ],
      [
        'Try the same with curl.',
        'curl http://127.0.0.1:8000/notes',
        'It works. CORS lives only in the browser.',
      ],
    ],
    w: [
      'Writing `*` or copying back any origin, because the error is annoying.',
      'Believing that CORS is a login.',
    ],
    r: [
      'Origin is scheme, host and port.',
      'CORS is a list of allowed pages.',
      'It protects users, not the server.',
    ],
    g: {
      t: 'spot',
      q: 'Your page is `https://safenotes.pk`. Mark the addresses with a different origin.',
      x: [
        ['https://safenotes.pk/notes', 0],
        ['http://safenotes.pk', 1],
        ['https://api.safenotes.pk', 1],
        ['https://safenotes.pk/help?page=2', 0],
        ['https://safenotes.pk:8443', 1],
      ],
      y: 'Right. Scheme, host and port must all be the same.',
    },
    e: 'A postman delivers letters only to the person on the envelope. You can write him a list: “my brother may also take my mail”. Do not write “everyone”.',
    m: 'CORS protects the users of a browser. It does not protect your API. A program such as curl does not ask for CORS at all. You still need login and rights.',
    f: {
      n: ['Your page', 'Browser', 'API'],
      s: [
        [0, 1, 'fetch from api.safenotes.pk'],
        [1, 2, 'Origin: https://safenotes.pk'],
        [2, 1, 'Allow-Origin: https://safenotes.pk'],
        [1, 0, 'Here is the answer'],
        [1, 2, 'Origin: https://bad.example'],
        [2, 1, 'No permission in the answer'],
        [1, 1, 'The browser hides the answer from the bad page'],
      ],
    },
    k: [
      'Your API has strict CORS and no login. Is the data safe?',
      'No, curl can read everything',
      'Yes, CORS blocks strangers',
      'Only at night',
      'CORS is a rule for browsers only.',
    ],
  },
  w11d3: {
    i: [
      'In your app you write `WHERE user_id = me` in every query. One day you forget it in one place, and one user sees everything. Row-level security puts this rule into the table itself. The database adds it to every query, also to the one where you forgot it.',
      'First you switch it on, then nobody sees anything. Then you write policies: who may read, who may add, who may change which rows.',
    ],
    s: [
      [
        'Make a table with an owner.',
        'create table notes (\n  id bigint generated always as identity primary key,\n  user_id uuid not null default auth.uid(),\n  text text not null\n);',
        'Every row knows whose it is.',
      ],
      [
        'Switch the rule on.',
        'alter table notes enable row level security;',
        'Now the API returns zero rows, for everyone.',
      ],
      [
        'Allow only your own rows.',
        'create policy "own notes" on notes\n  for select to authenticated\n  using ((select auth.uid()) = user_id);',
        'You need one for insert, update and delete too.',
      ],
      ['Log in as a second user and read.', '', 'Zero rows of the first user.'],
    ],
    w: [
      'Testing as the owner of the database. The owner passes every rule and sees everything.',
      'A policy for reading only. Check insert, update and delete too.',
    ],
    r: ['The rule lives in the table.', 'On, then policies.', 'Test as a normal second user.'],
    g: {
      t: 'sql',
      q: 'The app forgot the rule. You are Ali, user 1. Show the `ip` and `hour` of only your own logins, earliest hour first.',
      c: 'SELECT ip, hour\nFROM logins;',
      a: 'SELECT ip, hour FROM logins WHERE user_id = 1 ORDER BY hour, id',
    },
    e: 'In a hotel every room card opens only its own room. The guest does not have to promise that he will not enter other rooms. The door knows.',
    m: 'Many apps built quickly with AI have a public key in the page and no RLS. Then everyone on the internet can read the whole table. It is one of the most common holes in new apps.',
    k: [
      'RLS is on and there is no policy. What does a normal user see?',
      'Nothing',
      'Everything',
      'Only new rows',
      'Switched on means closed. Policies open it.',
    ],
  },
  w11d4: {
    i: [
      'A computer can try a thousand passwords in a minute. A person tries three. A rate limit uses this difference: five tries a minute, then wait. The answer is 429, “too many requests”, with a header that says how long to wait.',
      'Count by the right thing. If you count only by address, a whole university behind one address is blocked. If you count only by account, an attacker can block a real user. Good limits use both.',
    ],
    s: [
      [
        'Remember the times of the last tries.',
        'from time import time\ntries = {}  # address -> list of times',
        'In memory is enough for practice.',
      ],
      [
        'Throw away old ones, then count.',
        'now = time()\nlast = [t for t in tries.get(ip, []) if now - t < 60]\ntries[ip] = last + [now]\nif len(last) >= 5:\n    raise HTTPException(429, "Too many tries. Wait a minute.")',
        'The sixth try in a minute is refused.',
      ],
      [
        'Test it.',
        'for i in 1 2 3 4 5 6; do curl -s -o /dev/null -w "%{http_code}\n" -X POST http://127.0.0.1:8000/login; done',
        'The last line says 429. Run this only against your own app.',
      ],
    ],
    w: [
      'Limiting only the login. Sign-up, password reset and search need it too.',
      'Counting in the memory of one server while three servers run.',
    ],
    r: ['429 means slow down.', 'Count by address and by account.', 'Limits save money too.'],
    g: {
      t: 'py',
      q: 'Write `allowed(times, now)`. `times` is a list of earlier tries in seconds. Return `True` when fewer than 5 of them happened in the last 60 seconds.',
      c: 'def allowed(times, now):\n    return True\n',
      a: [
        ['', 'print(allowed([], 100))', 'True'],
        ['', 'print(allowed([95, 96, 97, 98, 99], 100))', 'False'],
        ['', 'print(allowed([1, 2, 3, 98, 99], 100))', 'True'],
        ['', 'print(allowed([41, 42, 43, 44, 45], 100))', 'False'],
        ['', 'print(allowed([40, 42, 43, 44, 45], 100))', 'True'],
      ],
    },
    e: 'The water tap in summer: everybody gets two buckets, then goes to the end of the queue. Nobody is thrown out, but nobody empties the tank.',
    m: 'Limits also protect your wallet. A page that calls a paid AI service without a limit can produce a big bill in one night.',
    f: {
      n: ['Attacker', 'Limit', 'Login'],
      s: [
        [0, 1, 'Try 1 to 5'],
        [1, 2, 'Let through'],
        [2, 0, 'Wrong password'],
        [0, 1, 'Try 6'],
        [1, 0, '429, wait 60 seconds'],
      ],
    },
    k: [
      'Which answer fits after too many tries?',
      '429',
      '404',
      '200',
      'The client learns that it should wait.',
    ],
  },
  w11d5: {
    i: [
      'Disks die, people delete the wrong table, ransomware locks everything. A backup is a second copy at another place. A good old rule is 3-2-1: three copies, two kinds of storage, one far away. Today people add: one copy that nobody can change or delete.',
      'Two questions decide how you do it. How much may you lose, one hour or one day? And how long may the repair take? You know the second answer only after you have tried it.',
    ],
    s: [
      [
        'Make a dump of the database.',
        'pg_dump -Fc -d safenotes -f notes.dump',
        'One file with tables and data.',
      ],
      ['Look at its size.', 'ls -lh notes.dump', 'Zero bytes would be a warning.'],
      [
        'Restore it into a fresh database.',
        'createdb safenotes_test\npg_restore -d safenotes_test notes.dump',
        'Never test on the real one.',
      ],
      [
        'Count the rows on both sides.',
        'psql -d safenotes_test -c "SELECT COUNT(*) FROM notes"',
        'The same number as in the original.',
      ],
    ],
    w: [
      'A backup on the same disk or in the same account.',
      'Nobody notices that the job stopped months ago. Let it tell you when it fails.',
    ],
    r: ['Three copies, one far away.', 'Restore it, then trust it.', 'Know how long it takes.'],
    g: {
      t: 'order',
      q: 'From “we have backups” to “we can go on working”.',
      a: [
        'Dump the database',
        'Copy the file to another place',
        'Make an empty test database',
        'Restore the dump into it',
        'Compare the number of rows',
        'Write down how long it took',
      ],
    },
    e: 'A spare tyre in the car. You feel safe for years. Then you need it, and it is flat. Checking it takes one minute.',
    m: 'Attackers know this. Before they lock the data, they look for the backups and delete them. A copy that is reachable with the same password is not a backup against them.',
    k: [
      'When do you know that a backup works?',
      'After you restored it once',
      'When the job has said OK every night for a year',
      'When the file is big',
      'Only a restore proves that the data is complete.',
    ],
  },
  w12d1: {
    i: [
      'Asking the database for the same list a thousand times is a waste. A cache keeps the answer close by and gives it out again. There are caches everywhere: in your browser, in a CDN near you, in the server.',
      'TTL, time to live, says how long a copy may be used. A long TTL is fast but old. A short one is fresh but slower. The header `Cache-Control` tells browsers and CDNs what they may do.',
    ],
    s: [
      [
        'Read the header of a page.',
        'curl -sI https://example.com',
        'Look for cache-control, age and expires.',
      ],
      ['Do the same for a picture on a big site.', '', 'Often max-age=31536000, one year.'],
      [
        'Look at your own account page on any shop. Press F12, Network, first line.',
        '',
        'no-store or private is right here.',
      ],
    ],
    w: ['Thinking that no-cache means “do not save”. That is no-store.', 'Caching a page that shows a name.'],
    r: ['A cache trades fresh for fast.', 'TTL is the age limit.', 'Private pages: no-store.'],
    g: {
      t: 'match',
      q: 'What does each header say?',
      p: [
        ['max-age=60', 'Use the copy for one minute'],
        ['no-store', 'Never keep a copy'],
        ['private', 'Only this one browser may keep it'],
        ['public', 'Shared caches may keep it too'],
        ['no-cache', 'Ask the server before you use the copy'],
      ],
    },
    e: 'A shop keeps a few boxes behind the counter. That is faster than walking to the store. But if the price changed in the store, the boxes behind the counter still carry the old one.',
    m: 'The dangerous case is a private page in a shared cache. Then the next visitor gets the account page of the last one. Private pages need `Cache-Control: no-store`.',
    f: {
      n: ['Browser', 'CDN in Karachi', 'Server far away'],
      s: [
        [0, 1, 'GET /logo.png'],
        [1, 2, 'I do not have it yet'],
        [2, 1, 'Here, keep it for one day'],
        [1, 0, 'Your logo'],
        [0, 1, 'The next visitor asks'],
        [1, 0, 'At once, from the copy'],
      ],
    },
    k: [
      'Which page may a CDN keep for everyone?',
      'The logo',
      '“My orders”',
      'The page after login',
      'It is the same for all visitors.',
    ],
  },
  w12d2: {
    i: [
      '“It works on my computer” is an old joke. A container ends it. It packs the program with its Python, its libraries and its settings. The package is called an image. A running one is called a container.',
      'A container is not a whole computer. It shares the kernel of the host and has its own view of files, processes and network. That makes it light. It also means that the wall is thinner than with a virtual machine.',
    ],
    s: [
      ['Start the test container.', 'docker run hello-world', 'It downloads, runs and explains what it did.'],
      [
        'Go inside a small Linux.',
        'docker run -it --rm alpine sh',
        'A new prompt. Type cat /etc/os-release, then exit.',
      ],
      ['See what runs and what ran.', 'docker ps -a', 'A list with names and states.'],
      ['See your images.', 'docker images', 'Name, version and size.'],
    ],
    w: [
      'Saving data inside the container. Remove it, and the data is gone.',
      'Running any image from the internet with `--privileged`.',
    ],
    r: [
      'Image is the package, container is the running one.',
      'It shares the kernel.',
      'Data belongs in a volume.',
    ],
    g: {
      t: 'match',
      q: 'Which word fits?',
      p: [
        ['The packed recipe result, not running', 'Image'],
        ['The running program in its box', 'Container'],
        ['The shop for images', 'Registry'],
        ['The place that keeps data after the box is gone', 'Volume'],
        ['The door between box and laptop', 'Published port'],
      ],
    },
    e: 'Food in a lunch box. At home, at school, in the bus: the same meal, and you do not need a kitchen there.',
    m: 'You get images from strangers. An image can hold old bugs or bad programs. Take official ones, name the version and scan them.',
    f: {
      n: ['Docker Hub', 'Image on your laptop', 'Container'],
      s: [
        [0, 1, 'docker pull python:3.13-slim'],
        [1, 2, 'docker run'],
        [2, 2, 'Your program works in here'],
        [2, 1, 'docker rm, the image stays'],
      ],
    },
    k: [
      'You delete a container without a volume. What happens to its files?',
      'They are gone',
      'They stay in the image',
      'They move to your desktop',
      'The image is never changed by a running container.',
    ],
  },
  w12d3: {
    i: [
      'A Dockerfile is a recipe. Each line makes one layer: start from this image, copy these files, install those libraries, run this command. Docker keeps finished layers, so put things that rarely change at the top.',
      'Inside a container a program runs as root if you say nothing. If someone breaks into your app, he is root in the box. One line changes that: `USER app`.',
    ],
    s: [
      [
        'Write the recipe in a file called Dockerfile.',
        'FROM python:3.13-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nRUN useradd --no-create-home app\nUSER app\nCMD ["fastapi", "run", "main.py", "--port", "8000"]',
        'Eight lines. Read them from top to bottom.',
      ],
      ['Keep secrets and rubbish out.', '.env\n.git\n.venv\n__pycache__', 'Save this as .dockerignore.'],
      [
        'Build and start it.',
        'docker build -t safenotes .\ndocker run --rm -p 8000:8000 --env-file .env safenotes',
        'The app answers on port 8000.',
      ],
      ['Ask who runs it.', 'docker run --rm safenotes whoami', 'app, not root.'],
    ],
    w: [
      '`COPY . .` before `pip install`. Then every small change installs everything again.',
      '`ENV PASSWORD=...` in the Dockerfile. Everyone with the image can read it.',
    ],
    r: ['One line, one layer.', 'Rare changes at the top.', 'USER app before CMD.'],
    g: {
      t: 'order',
      q: 'Put the lines of the recipe in the right order.',
      a: [
        'FROM python:3.13-slim',
        'COPY requirements.txt .',
        'RUN pip install -r requirements.txt',
        'COPY . .',
        'USER app',
        'CMD ["fastapi", "run", "main.py"]',
      ],
    },
    e: 'A recipe card: take a pan, add oil, add onions. Anyone who follows it gets the same dish. And you do not give every guest the key to the kitchen.',
    m: 'Small images are safer images. A program that is not there has no bugs and cannot help an attacker. And secrets never belong in an image: every layer can be read.',
    k: [
      'Why `USER app`?',
      'A break-in gets less power',
      'The app starts faster',
      'The image gets smaller',
      'The attacker would only be a normal user in the box.',
    ],
  },
  w12d4: {
    i: [
      'Your app needs a database and later a cache. Three long docker commands are hard to remember. Compose writes them in one file, `compose.yaml`, and starts all with `docker compose up`.',
      'The services find each other by name. For the app, the address of the database is simply `db`. Only the app needs a door to the outside. The database should be reachable only from inside.',
    ],
    s: [
      [
        'Write compose.yaml.',
        'services:\n  app:\n    build: .\n    ports: ["8000:8000"]\n    env_file: .env\n    depends_on: [db]\n  db:\n    image: postgres:17\n    env_file: .env\n    volumes: ["data:/var/lib/postgresql/data"]\nvolumes:\n  data:',
        'Two services and one place for data.',
      ],
      ['Start everything.', 'docker compose up --build', 'Lines from both services, with names in front.'],
      ['Read only one of them.', 'docker compose logs db', 'Useful when something does not start.'],
      ['Stop it.', 'docker compose down', 'The data stays in the volume. With -v it would be deleted.'],
    ],
    w: [
      '`localhost` as the address of the database. Inside a container this is the container itself.',
      '`depends_on` waits for the start, not until the database is ready. Try again when the connection fails.',
    ],
    r: ['One file, one command.', 'Services find each other by name.', 'Only the app gets a door.'],
    g: {
      t: 'spot',
      q: 'Mark the lines that make this setup dangerous.',
      x: [
        ['image: postgres:17', 0],
        ['ports: ["5432:5432"] under db', 1],
        ['POSTGRES_PASSWORD: admin123', 1],
        ['volumes: ["data:/var/lib/postgresql/data"]', 0],
        ['privileged: true', 1],
        ['depends_on: [db]', 0],
      ],
      y: 'Right. An open database door, a password in the file and a box without walls.',
    },
    e: 'A band plays from one sheet of music. Nobody has to tell the drummer separately when to start.',
    m: 'A database with an open port is found by scanners within hours. In Compose this is one line too many: `ports` under `db`.',
    k: [
      'How does the app reach the database in Compose?',
      'By the name of the service, db',
      'By localhost, because all run on one laptop',
      'By its container number',
      'Compose gives the services a network with names.',
    ],
  },
  w12d5: {
    i: [
      'Redis keeps data in memory, not on disk. An answer takes less than a millisecond. People use it for caches, sessions and rate limits. Each key can have an end time: after 30 seconds it is gone by itself.',
      'The hard question is not how to save, but when to throw away. You can wait for the TTL, or you delete the copy when the original changes. The second way is fresher and easier to forget.',
    ],
    s: [
      [
        'Start Redis and open its console.',
        'docker run -d --name cache redis\ndocker exec -it cache redis-cli',
        'A prompt with 127.0.0.1:6379.',
      ],
      [
        'Save something for 30 seconds.',
        'SET notes:ali "12 notes" EX 30\nTTL notes:ali',
        'OK, then the seconds that are left.',
      ],
      ['Wait and read again.', 'GET notes:ali', '(nil). It is gone.'],
    ],
    w: [
      'The same key for everyone, such as `notes`. The name of the user belongs in the key.',
      'Redis without a password on a public address.',
    ],
    r: ['Fast, but maybe old.', 'Every key gets an end time.', 'The user belongs in the key.'],
    g: {
      t: 'py',
      q: 'Write `read(cache, key, now)`. `cache` maps a key to a pair: value and end time. Return the value while `now` is smaller than the end time, otherwise `None`.',
      c: 'def read(cache, key, now):\n    return cache[key][0]\n',
      a: [
        ['c = {"a": ("fresh", 130)}', 'print(read(c, "a", 100))', 'fresh'],
        ['c = {"a": ("fresh", 130)}', 'print(read(c, "a", 131))', 'None'],
        ['c = {"a": ("fresh", 130)}', 'print(read(c, "a", 130))', 'None'],
        ['c = {}', 'print(read(c, "b", 1))', 'None'],
      ],
    },
    e: 'A sticky note on the fridge: “milk is there”. It was true this morning. If you write the time on it, everyone knows how far to trust it.',
    m: 'A stale copy can be a security problem. You take away the rights of a user, but the cache says for ten more minutes that he is admin. For rights, keep the time very short.',
    f: {
      n: ['App', 'Redis', 'Database'],
      s: [
        [0, 1, 'GET notes:ali'],
        [1, 0, 'Nothing here'],
        [0, 2, 'SELECT the notes of Ali'],
        [2, 0, '12 rows'],
        [0, 1, 'Keep them for 30 seconds'],
        [0, 1, 'The next request'],
        [1, 0, 'At once, but maybe 29 seconds old'],
      ],
    },
    k: [
      'You edit a note and the list shows the old text for 20 seconds. Why?',
      'The copy in the cache is still valid',
      'Postgres needs 20 seconds to save a single note',
      'The note was not saved',
      'Delete the copy when you save, or choose a shorter time.',
    ],
  },
  w13d1: {
    i: [
      'CI means continuous integration. After every push, a fresh computer at GitHub fetches your code, installs it and runs your tests. You get a green tick or a red cross. Nobody can forget it.',
      'The recipe is a file in your repository, in the folder `.github/workflows`. It says when to start (on push), on what computer, and which steps to do.',
    ],
    s: [
      [
        'Make the file .github/workflows/tests.yml.',
        'name: tests\non: [push, pull_request]\npermissions:\n  contents: read\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v5\n      - uses: actions/setup-python@v6\n        with: { python-version: "3.13" }\n      - run: pip install -r requirements.txt\n      - run: pytest -q',
        'Spaces matter in YAML. Newer versions of the actions may exist, look at their pages.',
      ],
      [
        'Push and open the tab Actions on GitHub.',
        'git add .github\ngit commit -m "Run tests on every push"\ngit push',
        'A yellow point, then green or red.',
      ],
      ['Break a test on purpose and push again.', '', 'Red. Now you know that the guard is awake.'],
    ],
    w: [
      'Secrets in the YAML file. They belong in the settings of the repository.',
      'Ignoring red, because “it is always red”. Then nobody sees the real problem.',
    ],
    r: ['Every push is tested.', 'The recipe lives in the repository.', 'Few rights for the pipeline.'],
    g: {
      t: 'order',
      q: 'What happens after a push?',
      a: [
        'You push a commit',
        'GitHub reads the workflow file',
        'A fresh computer starts',
        'It fetches your code',
        'It installs the libraries',
        'It runs the tests',
        'You see green or red',
      ],
    },
    e: 'A bakery tastes one roll from every tray before the tray goes to the shop. Not only on Mondays.',
    m: 'The pipeline has power: it can read your code and sometimes deploy it. Attackers love it. Give it only the rights it needs, and use only actions you know.',
    f: {
      n: ['You', 'GitHub', 'Test computer'],
      s: [
        [0, 1, 'git push'],
        [1, 2, 'A fresh machine starts'],
        [2, 2, 'Install and run pytest'],
        [2, 1, '2 passed, 1 failed'],
        [1, 0, 'A red cross and an email'],
      ],
    },
    k: [
      'Where does the test run?',
      'On a fresh computer at GitHub',
      'On your own laptop, in the background',
      'In the browser',
      'That is why it also finds a file you forgot to commit.',
    ],
  },
  w13d2: {
    i: [
      'Your app is small, but it stands on a hundred libraries that others wrote. A scanner compares their versions with public lists of known holes. Each hole has a name, a CVE number, and a score for how bad it is.',
      'The list can be long. Ask three questions. Do I use this part at all? Can someone reach it from outside? Is there a new version? What is reachable and already used by attackers comes first.',
    ],
    s: [
      ['Scan your image.', 'trivy image safenotes', 'A table with library, CVE, severity and fixed version.'],
      [
        'Show only the serious ones that have a repair.',
        'trivy image --severity HIGH,CRITICAL --ignore-unfixed safenotes',
        'A shorter list that you can act on.',
      ],
      ['Search the code for secrets.', 'gitleaks git .', 'No leaks found.'],
      ['Write one decision.', '', '“CVE-…, not reachable, update next week.” That is professional work.'],
    ],
    w: [
      'Trusting only the score. A 9.8 in a part you never use can wait.',
      'Turning the scanner off, because it is loud.',
    ],
    r: [
      'You own your libraries too.',
      'Reachable and attacked comes first.',
      'Write down why something waits.',
    ],
    g: {
      t: 'spot',
      q: 'You have one hour. Mark the findings that come first.',
      x: [
        ['Critical, in the web framework, reachable from the internet, repair exists', 1],
        ['Medium, in a tool that is only used for tests', 0],
        ['High, on the KEV list, in the login library', 1],
        ['Low, no repair yet, not reachable', 0],
        ['A live API key in the history of the repository', 1],
      ],
      y: 'Right. Reachable, used by attackers, or a key that is already out.',
    },
    e: 'A house check: the smoke alarm is missing, a tap drips, a tile is broken. You do not fix them in the order of the list. You start with the alarm.',
    m: 'Most break-ins do not need a secret trick. They use a known hole for which a repair has existed for months. CISA keeps a public list of holes that are really used in attacks, called KEV.',
    k: [
      'What does the KEV list show?',
      'Holes that attackers really use',
      'All bugs that were found this year',
      'The best scanners',
      'It is kept by CISA and is a good first filter.',
    ],
  },
  w13d3: {
    i: [
      'Deploying means that a public computer runs your app. A host such as Render fetches your repository, builds it and gives you an address with HTTPS. The next push starts the same thing again.',
      'What is different now? The whole world can knock. Debug mode must be off, secrets live in the settings of the host, the database is not public, and you know how to go back to the last version.',
    ],
    s: [
      [
        'Add a small page that says “I am alive”.',
        '@app.get("/health")\ndef health():\n    return {"ok": True}',
        'The host asks here after each start.',
      ],
      [
        'Read the limits of the free plan before you start.',
        '',
        'Free apps often sleep when nobody visits, and free databases can end after some weeks.',
      ],
      [
        'Connect the repository and write the secrets in the settings page of the host.',
        '',
        'DATABASE_URL and SESSION_KEY, not in Git.',
      ],
      [
        'Check your live site from outside.',
        'curl -sI https://YOUR-APP.onrender.com/health',
        '200, over HTTPS.',
      ],
    ],
    w: [
      'Testing on the live site with real data of real people.',
      'No way back. Know the button for the last version before you need it.',
    ],
    r: ['Public means everybody.', 'Secrets in the settings of the host.', 'Know the way back.'],
    g: {
      t: 'spot',
      q: 'It is five minutes before the launch. Mark everything that must not go online.',
      x: [
        ['debug=True', 1],
        ['A page /health that answers ok', 0],
        ['The test user admin with the password admin', 1],
        ['HTTPS only', 0],
        ['allow_origins=["*"] with cookies', 1],
        ['The database port open for the whole internet', 1],
      ],
      y: 'Right. Everything that helped you at home helps strangers now.',
    },
    e: 'You cooked for the family. Now you open a restaurant. The recipe is the same, but there are strangers at the door and an inspector.',
    m: 'In the first hour you will see requests in the log for `/.env`, `/wp-login.php` and `/admin`. Nobody hates you. These are robots that try every new address.',
    f: {
      n: ['Your push', 'Host', 'Visitor'],
      s: [
        [0, 1, 'New code on main'],
        [1, 1, 'Build and start'],
        [1, 1, 'Is /health fine?'],
        [1, 2, 'The new version is live'],
        [2, 1, 'GET https://safenotes…'],
      ],
    },
    k: [
      'Your log shows requests for `/.env` from unknown addresses. What is this?',
      'Robots that try every site',
      'A bug in your own login page',
      'A friend',
      'It is normal noise. Make sure that the answer is 404.',
    ],
  },
  w13d4: {
    i: [
      'When something happens, the log is your only witness. A good line answers four questions: who, what, when, from where. “Error” alone answers none of them.',
      'But a log is read by many people and copied to many places. So some things never go in: passwords, session tickets, tokens, card numbers, private notes. If you must connect things, use an ID.',
    ],
    s: [
      [
        'Write one line for each login, good or bad.',
        'import logging, json\nlog = logging.getLogger("safenotes")\nlog.warning(json.dumps({"event": "login", "user": "ali", "ip": ip, "ok": False}))',
        'JSON is easy to search later.',
      ],
      ['Use UTC for the time.', '', 'Then lines from Lahore and London fit together.'],
      [
        'Search your own log for secrets.',
        'grep -iE "password|token|secret" app.log',
        'Nothing should appear.',
      ],
    ],
    w: [
      'Logging the whole request “just in case”. The password is in it.',
      'Users can write line breaks into your log. Clean the text, or use JSON.',
    ],
    r: ['Who, what, when, from where.', 'No secrets, ever.', 'UTC and JSON.'],
    g: {
      t: 'spot',
      q: 'Mark the lines that must never be in a log.',
      x: [
        ['2027-01-08T03:14:00Z login failed user=ali ip=203.0.113.9', 0],
        ['login user=ali password=lahore123', 1],
        ['GET /reset?token=9f2c77ab', 1],
        ['note 42 deleted by user=7', 0],
        ['payment card=4111 1111 1111 1111 ok', 1],
        ['5 failed logins for user=omar, waiting 60 seconds', 0],
      ],
      y: 'Right. A password, a reset token and a card number are treasure for a thief.',
    },
    e: 'A visitor book at the gate: name, time, reason. The guard does not write down what is in your handbag, and never your PIN.',
    m: 'In unit 19 you become the reader. You will be thankful for every clear line, and angry about every line without a time.',
    k: [
      'Which line helps most after an attack?',
      '03:14Z login failed user=ali ip=203.0.113.9',
      'Something strange happened in the login again last night',
      'Something is strange',
      'It says who, what, when and from where.',
    ],
  },
  w13d5: {
    i: [
      'Your live site comes from the branch main. If everyone can push to main, one tired evening is enough. A protected branch says: no direct push, only through a pull request, only when the tests are green.',
      'When a release goes wrong, you do not search for the bug on the live site. First you go back to the last good version, so people can work again. Then you search in peace.',
    ],
    s: [
      [
        'On GitHub open Settings, Rules, Rulesets and make one for main.',
        '',
        'Require a pull request, require the check “test”.',
      ],
      ['Try to push to main anyway.', 'git push origin main', 'Refused. This is success.'],
      [
        'Practise the way back.',
        'git revert HEAD\ngit push',
        'Revert makes a new commit that undoes the last one. The history stays honest.',
      ],
    ],
    w: [
      'Repairing on the live site while 200 people wait.',
      'Making an exception for yourself. The rule is for tired people, and that is you.',
    ],
    r: ['Nothing goes to main without green.', 'First go back, then search.', 'Every accident gets a test.'],
    g: {
      t: 'order',
      q: 'It is Friday, the new version is broken. What first?',
      a: [
        'See that logins fail since the release',
        'Go back to the last good version',
        'Check that people can log in again',
        'Tell the users in one sentence',
        'Look for the bug in your test copy',
        'Add a test that finds it',
        'Release the repair on Monday',
      ],
    },
    e: 'A bridge with a gate for heavy trucks. The gate is annoying on 99 days. On day 100 it saves the bridge.',
    m: 'Many supply-chain attacks end with one quiet commit to main. A rule that a second person must agree stops the thief with one stolen password.',
    f: {
      n: ['Your branch', 'Pull request', 'main', 'Live'],
      s: [
        [0, 1, 'Please take my change'],
        [1, 1, 'Tests are red, the gate stays closed'],
        [0, 1, 'Fixed'],
        [1, 2, 'Green, merge'],
        [2, 3, 'Deploy'],
        [3, 2, 'Trouble? Back to the last version'],
      ],
    },
    k: [
      'The release broke the login. What do you do first?',
      'Go back to the last version',
      'Search for the bug on the live site',
      'Write a long email',
      'People can work again in minutes, and you can think.',
    ],
  },
});
Object.assign(LABS, {
  9: [
    'Read the documentation page of the lab first and write down every endpoint you find.',
    'Send one normal request and look at verb, address and answer.',
    'Change only the verb or only the address and watch what happens.',
    'Write one sentence: what should the developer have checked?',
  ],
  10: [
    'In the JWT lab, decode the token and write down its content before you change anything.',
    'Change one value and see whether the server checks the signature.',
    'In the 2FA lab, write down which pages open after the first step only.',
    'Write one rule for each lab that you will use in SafeNotes.',
  ],
  11: [
    'In the CORS lab, look at which header comes back when you change the Origin.',
    'In the second lab, think of file names that people leave behind: backup, old, copy.',
    'Solve both and write the cause in one sentence each.',
    'Search your own project for old copies and delete them.',
  ],
  12: [
    'Start SafeNotes with a wrong database password and read the log until you see the reason.',
    'Change the port in the app only and find out why the page stays empty.',
    'Remove one variable from .env and note the first line of the error.',
    'Repair all three and write a table: sign, cause, fix.',
  ],
  13: [
    'Open the room and write down the words that are new to you.',
    'Draw the pipeline of the room as boxes from left to right.',
    'Mark in your drawing where a test, a scan and a secret belong.',
    'Compare the drawing with your own workflow file and add one missing thing.',
  ],
});
