/* The full lessons. A key such as w1d1 means week 1, day 1. The other weeks are in the files lessons-9-13.js and so on.
   i: idea (paragraphs), e: everyday example, m: why it matters,
   f: moving picture { n: boxes, s: steps [from box, to box, text] } (may be left out),
   s: steps to do [text, code, what you see], g: challenge, w: common mistakes, r: remember,
   k: last question [question, right answer, wrong, wrong, reason]
   Challenge kinds (g.t): order, match, sniff, subnet, spot, term, py, regex, hash, sql, web.
   LABS holds the steps to tick for each lab. */
/* i idea, e everyday example, m why it matters, f animated flow, s steps [text, code, what you see], g challenge, w mistakes, r remember, k question */
const LES = {
  w1d1: {
    i: [
      'When you type an address and press Enter, four things happen in less than a second. The browser finds out which computer to ask. It opens a connection to that computer. It asks for a page. The computer answers with text, and the browser draws that text as a page.',
      'The computer that answers is called a server. It is not magic. It is a normal computer that waits for questions all day. The page itself is plain text written in HTML, and the browser then asks again for every picture, style and script it needs.',
    ],
    e: 'You sit in a restaurant. You are the browser, the waiter is the internet, the kitchen is the server. You order, the waiter carries the order, the kitchen cooks, the waiter brings the plate. You never see the kitchen, but you can describe exactly what was asked and what came back.',
    m: 'Every web attack lives in one of these steps: a wrong address, a listened connection, a bad request or a bad answer. If you know the steps, you know where to look.',
    f: {
      n: ['Browser', 'DNS', 'Server'],
      s: [
        [0, 1, 'Where is example.com?'],
        [1, 0, 'It is at 198.51.100.7'],
        [0, 2, 'Hello, can we talk safely?'],
        [2, 0, 'Yes, here is my certificate'],
        [0, 2, 'GET / please'],
        [2, 0, '200 OK, here is the page'],
      ],
    },
    s: [
      [
        'Open any website and press F12. Choose the tab Network, then reload the page.',
        '',
        'A long list appears. Every line is one question and one answer.',
      ],
      [
        'Click the very first line and look at the general part.',
        '',
        'You see the address, the method (GET) and the status code (200).',
      ],
      [
        'Count how many requests one page needs.',
        '',
        'Often more than 50. One page is a whole conversation.',
      ],
    ],
    g: {
      t: 'order',
      q: 'Put the journey of a page in the right order.',
      a: [
        'You type the address',
        'DNS gives the number of the server',
        'The browser and the server open a safe connection',
        'The browser sends GET',
        'The server answers 200 with HTML',
        'The browser asks for pictures and styles',
      ],
    },
    w: [
      'Thinking the page is stored in the browser. It comes fresh from a server, or from a saved copy called a cache.',
      'Mixing up the internet and the web. The internet is the road. The web is one kind of traffic on it.',
    ],
    r: [
      'Browser asks, server answers.',
      'A page is text plus many extra requests.',
      'F12 and Network show the whole conversation.',
    ],
    k: [
      'What does the server send first?',
      'HTML text',
      'A finished picture of the page',
      'A video of the page',
      'The browser builds the page itself from the text.',
    ],
  },
  w1d2: {
    i: [
      'People remember names. Computers need numbers. DNS translates one into the other. When you type example.com, your computer asks a DNS resolver, usually at your internet provider or a public one such as 1.1.1.1.',
      'If the resolver does not know the answer, it asks around. A root server says who knows about .com, the .com server says who knows about example.com, and that last server gives the number. The answer is saved for some time, called the TTL, so the next visit is faster.',
    ],
    e: 'You want to call a new doctor. You ask your friend, she does not know but she knows who does. After a few calls you have the number, and you save it in your phone. Next time you do not ask anyone.',
    m: 'If an attacker can change the answer, you go to his computer while the address bar shows the right name. DNS records also show a defender which strange domains a PC has been asking for.',
    f: {
      n: ['You', 'Resolver', 'Root', '.com', 'example.com'],
      s: [
        [0, 1, 'Number of example.com?'],
        [1, 2, 'Who knows .com?'],
        [2, 1, 'Ask the .com server'],
        [1, 3, 'Who knows example.com?'],
        [3, 1, 'Ask its own server'],
        [1, 4, 'What is the number?'],
        [4, 1, '198.51.100.7'],
        [1, 0, 'Here it is. I will remember it'],
      ],
    },
    s: [
      [
        'Open PowerShell and ask for an address.',
        'nslookup example.com',
        'The first lines name the resolver. The lines below give one or more addresses.',
      ],
      [
        'Ask who receives the mail of a domain.',
        'nslookup -type=MX gmail.com',
        'A list of mail servers. The lower number is tried first.',
      ],
      [
        'See what your PC remembers.',
        'ipconfig /displaydns',
        'All the names your computer looked up lately. A defender reads this list with great interest.',
      ],
    ],
    g: {
      t: 'match',
      q: 'Which record answers which question?',
      p: [
        ['A', 'Which IPv4 address?'],
        ['AAAA', 'Which IPv6 address?'],
        ['MX', 'Who receives the mail?'],
        ['CNAME', 'Which other name is this?'],
        ['TXT', 'Any extra notes, such as mail rules?'],
      ],
    },
    w: [
      'Believing that DNS sends the page. It only gives the number.',
      'Testing a DNS change and seeing the old answer. Your computer still remembers it until the TTL ends.',
    ],
    r: [
      'DNS turns names into numbers.',
      'Answers are saved for the length of the TTL.',
      'MX records are for mail.',
    ],
    k: [
      'You changed a DNS record, but you still reach the old server. Most likely reason?',
      'The old answer is still saved',
      'The new server is switched off',
      'The browser is broken',
      'Wait for the TTL, or clear the DNS cache.',
    ],
  },
  w1d3: {
    i: [
      'HTTP is a very polite language with fixed sentences. A request has a method, a path and headers. GET means give me something. POST means here is something for you. The answer has a status code, headers and usually a body.',
      'The first digit of the code tells the story. 2 means fine. 3 means go somewhere else. 4 means you made a mistake. 5 means the server made a mistake.',
    ],
    e: 'At a post office you fill in a form: what you want, from where, and some notes. The clerk answers with a stamp: done, wrong counter, form incomplete, or our system is down.',
    m: 'Logs are full of status codes. A hundred 404 in one minute can be someone searching for hidden pages. Many 401 or 403 can be someone trying doors.',
    f: {
      n: ['Browser', 'Server'],
      s: [
        [0, 1, 'GET /shop'],
        [1, 0, '200, here it is'],
        [0, 1, 'GET /shpo'],
        [1, 0, '404, no such page'],
        [0, 1, 'POST /login'],
        [1, 0, '302, go to /home'],
      ],
    },
    s: [
      [
        'Ask only for the headers of a page.',
        'curl.exe -I https://example.com',
        'The first line holds the status code. The lines below are headers.',
      ],
      [
        'Ask for a page that does not exist.',
        'curl.exe -I https://example.com/nothing-here',
        'Now the first line says 404.',
      ],
      [
        'Ask for the old, unprotected address.',
        'curl.exe -I http://github.com',
        'You get a 301 and a Location header that sends you to https.',
      ],
    ],
    g: {
      t: 'match',
      q: 'Match each code to its meaning.',
      p: [
        ['200', 'Everything is fine'],
        ['301', 'The page has moved'],
        ['401', 'Log in first'],
        ['403', 'I know you, but you may not'],
        ['404', 'No such page'],
        ['500', 'The server broke'],
      ],
    },
    w: [
      'Thinking 403 and 401 are the same. 401 asks who you are. 403 says you are not allowed.',
      'Sending private data with GET. The address ends up in logs and in the browser history.',
    ],
    r: [
      'GET asks, POST sends.',
      '2 fine, 3 moved, 4 your mistake, 5 server mistake.',
      'Codes in a log tell a story.',
    ],
    k: [
      'A log shows 500 many times after one strange request. What does it suggest?',
      'The server crashed on that input',
      'The user forgot the password',
      'The page has moved',
      'A crash on strange input is worth a close look.',
    ],
  },
  w1d4: {
    i: [
      'Plain HTTP travels as readable text. Everyone who carries it can read it: the Wi-Fi in the café, the provider, any router on the way. They can even change it.',
      'HTTPS wraps HTTP in TLS. First the server shows a certificate, signed by an authority that your browser trusts. Then both sides agree on a secret key that nobody on the road can calculate. From then on, only scrambled bytes travel.',
    ],
    e: 'HTTP is a postcard: the postman reads it with a smile. HTTPS is a steel box. You check the seal of the sender first, and only the two of you have the key.',
    m: 'The lock protects the road, not the destination. A thief can also buy a certificate for a fake site. So read the name in the address bar, not only the lock.',
    s: [
      [
        'Click the icon beside the address of three websites and open the certificate.',
        '',
        'You see for which name it was issued, by whom, and until when.',
      ],
      [
        'Look for the name of the site inside the certificate.',
        '',
        'If the name does not match the address, the browser warns you.',
      ],
      [
        'Try the simulator below. Send the same message twice, once with each method.',
        '',
        'Compare what the stranger on the Wi-Fi sees.',
      ],
    ],
    g: {
      t: 'sniff',
      q: 'Send one message over HTTP and one over HTTPS. Watch what the stranger on the Wi-Fi can read.',
    },
    w: [
      'Believing the lock means the shop is honest.',
      'Clicking past a certificate warning because the page looks normal.',
    ],
    r: [
      'HTTP is a postcard, HTTPS is a locked box.',
      'A certificate connects a name to a key.',
      'The network can still see which site you visit.',
    ],
    k: [
      'A site has a lock, but the address is paypa1.com. What is true?',
      'The connection is safe, the site is fake',
      'Everything is safe because of the lock',
      'The certificate must be stolen',
      'The number 1 replaces the letter l. The lock only says that you talk privately with the thief.',
    ],
  },
  w1d5: {
    i: [
      'Headers are small notes at the top of every request and answer. They say things such as the language you like, the kind of file, or how long a copy may be kept.',
      'HTTP forgets you after every answer. A cookie fixes that. The server says Set-Cookie, your browser saves the note, and sends it back with every later request to that site. That is how a shop remembers your basket and your login.',
    ],
    e: 'You leave your coat at a theatre and get a small ticket with a number. Nobody asks for your name again. Whoever shows the ticket gets the coat.',
    m: 'The login cookie is that ticket. A thief who gets the ticket does not need your password. That is why cookies have protection flags: HttpOnly, Secure and SameSite.',
    f: {
      n: ['Browser', 'Server'],
      s: [
        [0, 1, 'POST /login with name and password'],
        [1, 0, 'Set-Cookie: session=8f2a'],
        [0, 1, 'GET /basket, Cookie: session=8f2a'],
        [1, 0, 'Hello again, here is your basket'],
      ],
    },
    s: [
      [
        'Look at the headers of three sites.',
        'curl.exe -I https://github.com',
        'Find set-cookie and read the words after the value: HttpOnly, Secure, SameSite.',
      ],
      [
        'Press F12, open Application (or Storage), then Cookies.',
        '',
        'Every cookie of this site, with its flags in columns.',
      ],
      [
        'Delete the session cookie of a site where you are logged in and reload.',
        '',
        'You are logged out. The server does not recognise you without the ticket.',
      ],
    ],
    g: {
      t: 'match',
      q: 'Match the header to its job.',
      p: [
        ['Set-Cookie', 'Please remember this note'],
        ['Cookie', 'Here is the note you gave me'],
        ['Content-Type', 'This is HTML, or an image'],
        ['Location', 'Go to this other address'],
        ['User-Agent', 'This is the program I use'],
      ],
    },
    w: [
      'Thinking cookies are programs. They are only small texts.',
      'Sending your cookie to a friend for help. You just gave away your login.',
    ],
    r: [
      'HTTP has no memory, cookies give it one.',
      'A session cookie is as valuable as a password.',
      'Headers tell you a lot about a server.',
    ],
    k: [
      'Why is a stolen session cookie dangerous?',
      'It works without the password',
      'It contains a virus that opens your files',
      'It shows your screen',
      'The server only checks the ticket.',
    ],
  },

  w2d1: {
    i: [
      'A network is a group of devices that can send data to each other. At home your phone, laptop and TV are connected to one box, usually called the router. That box does several jobs: it connects your devices, gives each one an address, and passes traffic to the internet.',
      'Data travels in small pieces called packets. Each packet carries the address of the sender and the receiver, like an envelope. Big files are cut into thousands of envelopes and put together again at the end.',
    ],
    e: 'Your street has houses, and one gate to the city. Letters between neighbours never leave the street. A letter to another city goes to the gate first. The router is that gate, and its address is called the default gateway.',
    m: 'You can only protect what you know. The first question after an attack is often: which devices do we have, and who is allowed to talk to whom?',
    f: {
      n: ['Phone', 'Router', 'Internet'],
      s: [
        [0, 1, 'Packet for a website'],
        [1, 2, 'Passed on, with the address of the house'],
        [2, 1, 'The answer comes back'],
        [1, 0, 'Delivered to the phone'],
      ],
    },
    s: [
      [
        'See your own address.',
        'ipconfig /all',
        'Find IPv4 Address, Default Gateway, DNS Servers and Physical Address.',
      ],
      [
        'Ask the router if it is there.',
        'ping 192.168.1.1',
        'Use the gateway address you found. Replies mean the road to the router works.',
      ],
      [
        'Follow the road to a website.',
        'tracert example.com',
        'Each line is one router on the way. Some do not answer, and that is normal.',
      ],
    ],
    g: {
      t: 'match',
      q: 'Who does which job in your home?',
      p: [
        ['Router', 'Connects the home to the internet'],
        ['Switch', 'Connects devices inside one network'],
        ['DHCP', 'Gives each device an address'],
        ['Firewall', 'Decides what may pass'],
        ['DNS server', 'Turns names into numbers'],
      ],
    },
    w: [
      'Thinking Wi-Fi and internet are the same. Wi-Fi is only the last few metres.',
      'Believing that a silent ping means a dead device. Many devices are told not to answer.',
    ],
    r: [
      'Packets are envelopes with two addresses.',
      'The gateway is the door to other networks.',
      'ipconfig is your first tool when something fails.',
    ],
    k: [
      'Your laptop reaches the router but no website. Where is the problem probably?',
      'Between the router and the internet',
      'In the keyboard or the screen of the laptop',
      'In the Wi-Fi card',
      'The first part of the road works.',
    ],
  },
  w2d2: {
    i: [
      'An IPv4 address has four numbers from 0 to 255, such as 192.168.1.25. The mask says how much of it names the network. With /24, the first three numbers are the network and the last one is the device.',
      'The number after the slash counts bits. There are 32 in total. A /24 leaves 8 bits for devices, which gives 256 addresses. Two are reserved, the first for the network and the last for everyone at once (broadcast), so 254 are usable. Each step up in the slash cuts the size in half: /25 has 128, /26 has 64, /27 has 32, /28 has 16.',
    ],
    e: 'A street name and a house number. /24 is a street with 256 plots, but plot 0 is the street sign and plot 255 is the loudspeaker for the whole street.',
    m: 'Companies cut their network into pieces so that a virus on a reception PC cannot reach the payroll server. Firewall rules are written with these numbers too.',
    s: [
      [
        'Work out the size: 2 to the power of 32 minus the slash.',
        '/26 → 32 - 26 = 6 → 2^6 = 64',
        '64 addresses, 62 usable.',
      ],
      [
        'Find the start of the block. Blocks of 64 start at 0, 64, 128 and 192.',
        '192.168.1.70/26',
        '70 lies between 64 and 127, so the network is 192.168.1.64.',
      ],
      ['Find the last address of the block.', '192.168.1.127', 'That is the broadcast address.'],
    ],
    g: { t: 'subnet', q: 'Answer five questions about subnets.', n: 5 },
    w: [
      'Forgetting to subtract two for usable addresses.',
      'Thinking a bigger slash means a bigger network. It is smaller.',
    ],
    r: [
      'Size is 2 to the power of (32 minus slash).',
      'Usable is size minus 2.',
      'Private ranges start with 10., 172.16 to 172.31, or 192.168.',
    ],
    k: [
      'Are 192.168.1.10 and 192.168.2.10 in the same /24?',
      'No, the third number differs',
      'Yes, both start with 192.168',
      'Only on Wi-Fi',
      'In a /24 the first three numbers must be equal.',
    ],
  },
  w2d3: {
    i: [
      'The IP address brings a packet to the right computer. The port brings it to the right program. One server can run a website on port 443 and SSH on port 22 at the same time.',
      'TCP is careful. It numbers the pieces, asks for missing ones again and keeps the order. Web, mail and SSH use it. UDP sends and does not look back. It is quick, which suits calls, games and DNS questions.',
    ],
    e: 'The IP address is the building, the port is the flat number. TCP is a registered letter with a signature. UDP is shouting across the street: fast, and sometimes a word is lost.',
    m: 'Every open port is a door. Attackers knock on all of them. Defenders ask why each door exists, and close the ones nobody can explain.',
    f: {
      n: ['You', 'Port 443', 'Port 22'],
      s: [
        [0, 1, 'I want the website'],
        [1, 0, 'Here is the page'],
        [0, 2, 'I want to log in with SSH'],
        [2, 0, 'Show me your key'],
      ],
    },
    s: [
      ['List the connections of your PC.', 'netstat -ano', 'The last column is the process number (PID).'],
      [
        'Find the program behind a number.',
        'tasklist | findstr 4312',
        'Use a number from your list. You see the name of the program.',
      ],
      [
        'Look only at waiting ports.',
        'netstat -ano | findstr LISTENING',
        'These are doors that are open on your PC right now.',
      ],
    ],
    g: {
      t: 'match',
      q: 'Match the port to its service.',
      p: [
        ['22', 'SSH'],
        ['53', 'DNS'],
        ['80', 'HTTP'],
        ['443', 'HTTPS'],
        ['3389', 'Remote desktop'],
        ['25', 'Mail between servers'],
      ],
    },
    w: [
      'Thinking a closed port is a mistake. Closed is the healthy state.',
      'Believing a service always uses its usual port. An administrator can choose another one.',
    ],
    r: [
      'Address finds the computer, port finds the program.',
      'TCP is careful, UDP is quick.',
      'Know every listening port on your machine.',
    ],
    k: [
      'Port 3389 of a shop PC is open to the whole internet. Why is that bad?',
      'Anyone can try to log in to its desktop',
      'It makes the internet slower for all customers',
      'It breaks the printer',
      'Open remote desktop is a favourite way in for ransomware groups.',
    ],
  },
  w2d4: {
    i: [
      'Wireshark copies every packet that passes your network card and shows it to you. It looks frightening at first because there is so much. The secret is to follow one conversation only.',
      'Every TCP conversation starts with three packets. SYN means I want to talk. SYN-ACK means I hear you, I want to talk too. ACK means good, let us start. After that the data flows.',
    ],
    e: 'A phone call: Hello, can you hear me? Yes, can you hear me? Yes. Only then do you tell your story.',
    m: 'If you see many SYN packets and no answers, someone may be knocking on doors, which is a port scan. If you see a SYN and then a reset, the door is closed.',
    f: {
      n: ['Your PC', 'Server'],
      s: [
        [0, 1, 'SYN: can we talk?'],
        [1, 0, 'SYN-ACK: yes, can you hear me?'],
        [0, 1, 'ACK: yes, go on'],
        [0, 1, 'Now the real request'],
      ],
    },
    s: [
      [
        'Start Wireshark, choose the card that shows a moving line, press the blue fin.',
        '',
        'Packets start to run down the screen.',
      ],
      ['Open one website, then press the red square.', '', 'A few hundred packets are enough.'],
      [
        'Type a filter and press Enter.',
        'tcp.flags.syn == 1',
        'Only the first two packets of each conversation stay.',
      ],
    ],
    g: {
      t: 'order',
      q: 'A browser opens a page on port 80. Put the packets in order.',
      a: [
        'SYN from the browser',
        'SYN-ACK from the server',
        'ACK from the browser',
        'GET / from the browser',
        '200 OK from the server',
        'FIN, the conversation ends',
      ],
    },
    w: [
      'Recording for an hour. Thirty seconds with one clear action teach more.',
      'Recording other people’s traffic. Use only your own network and your own devices.',
    ],
    r: [
      'SYN, SYN-ACK, ACK.',
      'Follow one conversation, ignore the rest.',
      'Many SYN without answers can be a scan.',
    ],
    k: [
      'You send SYN and get RST back. What does it mean?',
      'The port is closed',
      'The page is loading',
      'The password is wrong',
      'RST means reset: nobody listens at that door.',
    ],
  },
  w2d5: {
    i: [
      'A filter is a question to Wireshark. Write a protocol name and you see only that: dns, http, tls, icmp. Write a field and a value and you get exact: ip.addr == 192.168.1.10.',
      'You can join questions. Use && for and, || for or, ! for not. Start wide, look at the result, then make the question sharper. That habit is the heart of all investigation work, also later in a SIEM.',
    ],
    e: 'You search one friend at a wedding with 500 guests. First you look only at the men, then at those with a blue shirt, then at those near the door.',
    m: 'In a real case you get a file with a million packets and one question. The person who asks good questions finds the answer before lunch.',
    s: [
      ['Show only DNS.', 'dns', 'Names your computer asked for.'],
      [
        'Show one site you visited. First find its address in the DNS answer, then use it.',
        'ip.addr == 198.51.100.7 && tcp',
        'The whole conversation with that server.',
      ],
      [
        'Right-click a packet and choose Follow, then TCP Stream.',
        '',
        'The conversation as one text. With HTTPS you see only scrambled bytes.',
      ],
    ],
    g: {
      t: 'spot',
      q: 'You typed the filter `dns`. Click every packet that stays on the screen.',
      x: [
        ['192.168.1.7 → 1.1.1.1  DNS  Standard query A example.com', 1],
        ['192.168.1.7 → 198.51.100.7  TCP  50122 → 443 [SYN]', 0],
        ['1.1.1.1 → 192.168.1.7  DNS  Standard query response A 198.51.100.7', 1],
        ['198.51.100.7 → 192.168.1.7  TLSv1.3  Server Hello', 0],
        ['192.168.1.7 → 192.168.1.1  ICMP  Echo request', 0],
        ['192.168.1.7 → 1.1.1.1  DNS  Standard query MX gmail.com', 1],
      ],
      y: 'Only packets of the DNS protocol stay. TCP, TLS and ICMP disappear, but they are still in the file.',
    },
    w: [
      'Writing one = in place of two. Comparison needs ==.',
      'Deleting packets to clean up. A filter only hides, and hiding is enough.',
    ],
    r: ['A filter is a question.', '&& and, || or, ! not.', 'Start wide, then sharpen.'],
    k: [
      'Which filter shows web traffic of one device only?',
      'ip.addr == 192.168.1.7 && tls',
      'port 443 and every device in the network',
      '!ip.addr == 192.168.1.7',
      'The address picks the device, tls picks the protected web traffic.',
    ],
  },
  w3d1: {
    i: [
      'The terminal is a conversation. You type one order, Linux does it and waits for the next. It feels old, but it is fast, exact and works on a server on the other side of the world.',
      'Linux has one tree of folders that starts at /. Your own place is /home/yourname, written as ~. The three questions you ask all day are: where am I (`pwd`), what is here (`ls`), and take me there (`cd`).',
    ],
    e: 'You walk through a big house in the dark with a very obedient friend. You ask where you are, he answers. You ask what is in this room, he lists it. You say go to the kitchen, he takes you there.',
    m: 'Most servers, cloud machines and security tools run on Linux and have no windows to click. A defender who is slow in the terminal is slow in an attack.',
    s: [
      ['Ask where you are.', 'pwd', '/home/student'],
      [
        'List everything, hidden files too.',
        'ls -la',
        'Names that start with a dot are hidden. A d at the start of the line means directory.',
      ],
      ['Go into a folder and come back.', 'cd logs\ncd ..', 'Two dots mean one level up.'],
      ['Read a short file.', 'cat notes.txt', 'The text appears on the screen.'],
    ],
    g: {
      t: 'term',
      q: 'Four small missions in a safe practice terminal. Nothing here can break your computer.',
      m: [
        'Show where you are.',
        'List all files, hidden ones too.',
        'Go into the folder logs.',
        'Read the file readme.txt in this folder.',
      ],
    },
    w: [
      'Typing the $ sign from a guide. It only shows where the command starts.',
      'Forgetting that Linux sees Notes.txt and notes.txt as two different files.',
    ],
    r: ['pwd, ls, cd, cat.', '~ is your home, .. is one level up.', 'Press Tab to complete a name.'],
    k: [
      'What does `ls -a` show that `ls` does not?',
      'Files that start with a dot',
      'Deleted files',
      'Files of other computers',
      'Settings and keys often live in such hidden files.',
    ],
  },
  w3d2: {
    i: [
      'Four commands do most of the work. `mkdir` makes a folder, `cp` copies, `mv` moves or renames, `rm` deletes. The pattern is always the same: command, from, to.',
      'There is no recycle bin. `rm` is final. Before you delete with a star, such as `rm *.log`, first run `ls *.log` and see what the star would catch.',
    ],
    e: 'A librarian: she builds a shelf, copies a book, puts it on another shelf with a new title, and burns the old one. The last step has no way back.',
    m: 'In an investigation you never work on the original. You copy the evidence first, then you look at the copy. The same commands, with more care.',
    s: [
      ['Make a folder for a case.', 'mkdir case1', 'No answer means success.'],
      ['Copy a log into it.', 'cp logs/auth.log case1/', 'The original stays where it is.'],
      [
        'Give the copy a clear name.',
        'mv case1/auth.log case1/evidence.log',
        'Move and rename are the same command.',
      ],
      ['Delete a file you do not need.', 'rm old.tmp', 'Gone. Read the line twice before Enter.'],
    ],
    g: {
      t: 'term',
      q: 'Prepare a case folder.',
      m: [
        'Make a folder called case1.',
        'Copy logs/auth.log into case1.',
        'Rename the copy to evidence.log.',
        'Delete the file old.tmp in your home folder.',
      ],
    },
    w: [
      'Using `rm -rf` because a website said so. It deletes folders without asking.',
      'Copying onto an existing file. `cp` replaces it silently, `cp -i` asks first.',
    ],
    r: ['Command, from, to.', 'rm has no way back.', 'Look with ls before you delete with a star.'],
    k: [
      'Which command renames a file?',
      'mv',
      'cp',
      'rename-file',
      'Moving a file to a new name in the same place is renaming.',
    ],
  },
  w3d3: {
    i: [
      '`find` searches for files by name, size, time or rights. `grep` searches for words inside files. Together they answer most questions: where is it, and what does it say.',
      'The pipe `|` is the best idea of Linux. The output of the left command becomes the input of the right one. So you build a big tool from small ones.',
    ],
    e: 'A factory line: the first worker picks all letters from the pile, the second keeps only those with the word urgent, the third counts them.',
    m: 'An investigator’s day is grep. One line such as `grep Failed auth.log | wc -l` can answer the first question of a case in two seconds.',
    s: [
      [
        'Find files by name from here downwards.',
        'find . -name "*.conf"',
        'Put the pattern in quotes, or the shell changes it first.',
      ],
      ['Find lines with a word.', 'grep Failed logs/auth.log', 'Add -i to ignore capital letters.'],
      ['Count them with a pipe.', 'grep Failed logs/auth.log | wc -l', 'wc -l counts lines.'],
      ['Show the lines without a word.', 'grep -v Failed logs/auth.log', '-v turns the question around.'],
    ],
    g: {
      t: 'term',
      q: 'Find the needle.',
      m: [
        'Find every file that ends in .conf.',
        'Show the lines of logs/auth.log that contain Failed.',
        'Count those lines with a pipe or with grep -c.',
        'A file named flag.txt is hidden in the folder maze. Find it and read it.',
      ],
    },
    w: [
      'Mixing the two up. find looks at names, grep looks inside.',
      'Forgetting the dot after find. It says where to start.',
    ],
    r: ['find for names, grep for words.', 'The pipe joins small tools.', 'wc -l counts lines.'],
    k: [
      'What does `grep -v error app.log` show?',
      'Lines without the word error',
      'Only the lines that contain the word error',
      'The number of errors',
      '-v means invert.',
    ],
  },
  w3d4: {
    i: [
      'Run `ls -l` and look at the start of the line: -rw-r-----. The first character is the type. Then come three groups of three: owner, group, others. r is read, w is write, x is run.',
      'Each group can be written as one number. Read is 4, write is 2, run is 1. Add what you need. rw is 6, r is 4, nothing is 0, so -rw-r----- is 640. For a folder, x means you may enter it.',
    ],
    e: 'A flat with three keys: one for the owner, one for the family, one for strangers. You decide for each key: may look, may change, may use.',
    m: 'Wrong rights are among the most common mistakes on servers. A private key that everyone can read is public. A script that everyone can change will one day be changed by the wrong person.',
    s: [
      ['Read the rights of a file.', 'ls -l salary.csv', '-rw-rw-rw- means everyone may read and change it.'],
      [
        'Give owner read and write, group read, others nothing.',
        'chmod 640 salary.csv',
        '6 is 4+2, 4 is read, 0 is nothing.',
      ],
      [
        'Make a script runnable for its owner.',
        'chmod u+x run.sh',
        'u is the owner (user), + adds, x is run.',
      ],
      ['Change owner and group.', 'sudo chown sana:accounts salary.csv', 'First the owner, then the group.'],
    ],
    g: {
      t: 'term',
      q: 'Close the open file.',
      m: [
        'Show the rights of salary.csv.',
        'Set salary.csv so the owner can read and write, the group can read, and others get nothing.',
        'Make run.sh runnable for its owner.',
        'Give salary.csv to the user sana and the group accounts.',
      ],
    },
    w: [
      'Using 777 to make an error go away. It opens the door for everyone.',
      'Forgetting the rights of the folder. Someone who may write in the folder can replace the file.',
    ],
    r: ['Owner, group, others.', '4 read, 2 write, 1 run.', '640 for private data, 755 for programs.'],
    k: [
      'Which number fits a private SSH key?',
      '600',
      '644',
      '755',
      'Only the owner may read and write it. SSH refuses to use a key that others can read.',
    ],
  },
  w3d5: {
    i: [
      'Linux knows every person and every service as a user with a number. A group is a list of users who share rights. The user root may do everything.',
      'You do not work as root. You work as yourself and borrow the power for one command with `sudo`. The system writes down who did it, and you think for one second longer.',
    ],
    e: 'In a hospital everyone has a badge. Doctors open the medicine room, visitors do not. The director has a master key in a safe and takes it out only when needed, and signs for it.',
    m: 'After a break-in, one of the first checks is the list of users. A new user that nobody created, or a normal user who is suddenly in the group sudo, is a loud alarm.',
    s: [
      ['Who am I, and in which groups?', 'id', 'Your number, your group, and all other groups.'],
      ['Create a user with a home folder.', 'sudo useradd -m omar', 'No answer means success.'],
      [
        'Add the user to a group.',
        'sudo usermod -aG accounts omar',
        'The small a is important. Without it, all other groups are lost.',
      ],
      ['Prove it.', 'id omar', 'accounts is now in the list.'],
    ],
    g: {
      t: 'term',
      q: 'A new colleague starts today.',
      m: [
        'Ask who you are.',
        'Create the user omar with a home folder.',
        'Add omar to the group accounts without removing other groups.',
        'Prove it with the command id.',
      ],
    },
    w: [
      '`usermod -G` without a. The user loses all other groups.',
      'Working as root all day. One wrong key and the system is gone.',
    ],
    r: [
      'Users have numbers, groups share rights.',
      'sudo borrows power for one command.',
      'Check new users after an incident.',
    ],
    k: [
      'Why use sudo and not log in as root?',
      'Each action is logged and power is short',
      'The root account has no password in Linux at all',
      'Root has no password',
      'Less power for less time means fewer accidents.',
    ],
  },

  w4d1: {
    i: [
      'A program that is running is called a process. Each one has a number, the PID, an owner, and uses some memory and processor time. `ps aux` lists them all, `top` shows them live.',
      'A service is a process that starts by itself and waits in the background, such as a web server. On most Linux systems systemd manages them, and you talk to it with `systemctl`.',
    ],
    e: 'A restaurant kitchen: each cook who is working now is a process. The dishwasher who starts every morning without being asked is a service.',
    m: 'Malware must run to do harm, so it is always in the process list, often with a boring name. And every service you do not need is one more door to guard.',
    s: [
      ['List all processes.', 'ps aux', 'User, PID, processor, memory, start time and command.'],
      [
        'Ask one service how it feels.',
        'systemctl status ssh',
        'active (running) or inactive (dead), and the last log lines.',
      ],
      ['Stop a service now.', 'sudo systemctl stop telnet', 'It is off until the next start.'],
      [
        'Keep it off after a restart too.',
        'sudo systemctl disable telnet',
        'stop is for now, disable is for tomorrow.',
      ],
    ],
    g: {
      t: 'term',
      q: 'Clean up a server.',
      m: [
        'List all processes.',
        'Check the state of the service ssh.',
        'Stop the old service telnet.',
        'Make sure telnet stays off after a restart.',
      ],
    },
    w: [
      'Killing a process because you do not know its name. Look it up first.',
      'Stopping a service and forgetting to disable it. It is back after the next restart.',
    ],
    r: [
      'Process runs now, service waits.',
      'stop is now, disable is later.',
      'Know every service on your machine.',
    ],
    k: [
      'You stopped a service, but after a restart it runs again. What did you forget?',
      'disable',
      'chmod',
      'kill',
      'disable removes it from the start list.',
    ],
  },
  w4d2: {
    i: [
      'Linux writes a diary. Every login, every service start and every error gets a line with time, machine, program and message. On modern systems the diary is read with `journalctl`. Many programs also write text files in /var/log.',
      'Do not read it like a book. Ask it questions: which service, since when, which word. Then read slowly around the interesting place, because the line before is often more important than the line itself.',
    ],
    e: 'A security guard writes everything in a book. After a theft you do not read ten years. You open last night and look at the hour before the alarm.',
    m: 'A log is the memory of a system. It answers who, when and from where. Attackers know this and try to delete it, so important logs are copied to another machine at once.',
    s: [
      ['Read the log of one service.', 'journalctl -u ssh', 'Every line starts with the time.'],
      ['Only the last lines.', 'journalctl -u ssh -n 5', 'Good for a quick look.'],
      [
        'Only what happened lately.',
        'journalctl --since "1 hour ago"',
        'Time limits save you from reading for days.',
      ],
      ['Combine it with grep.', 'journalctl -u ssh | grep Failed', 'Your first real security question.'],
    ],
    g: {
      t: 'term',
      q: 'Something happened last night.',
      m: [
        'Read the log of the service ssh.',
        'Show only its last 5 lines.',
        'Show only the lines with Failed.',
        'Show only the lines with Accepted. Did someone get in?',
      ],
    },
    w: [
      'Reading only the error line. Look at what happened just before it.',
      'Forgetting the time zone when you compare two machines.',
    ],
    r: ['journalctl -u service.', 'Limit by service, time and word.', 'Read the lines before the error.'],
    k: [
      'Sixty Failed lines, then one Accepted from the same address. What now?',
      'Treat it as a possible break-in',
      'Delete the log',
      'Nothing, the user remembered the password',
      'Check the address, the time and what the account did next.',
    ],
  },
  w4d3: {
    i: [
      'A Bash script is a text file with commands. The first line, `#!/bin/bash`, says who should read it. Variables keep a value, `if` decides, `for` repeats.',
      'Spaces matter. Write `name="Ali"` without spaces around =, and `[ "$x" -gt 5 ]` with spaces inside the brackets. Put variables in quotes, so a name with a space does not break your script.',
    ],
    e: 'A recipe card for a cook who does exactly what is written, never more. If you forget to write take the pan off the fire, the kitchen burns.',
    m: 'Security work repeats: check, count, compare, report. If you do it a third time by hand, write a script. The script does not get tired on Friday evening.',
    s: [
      [
        'Create a file check.sh with these lines.',
        '#!/bin/bash\nfile="$1"\nif [ -f "$file" ]; then\n  echo "$file exists"\nelse\n  echo "$file is missing"\nfi',
        '$1 is the first word after the name of the script.',
      ],
      ['Make it runnable.', 'chmod +x check.sh', 'Now it is a program.'],
      ['Run it with a name.', './check.sh notes.txt', 'notes.txt exists'],
      ['Repeat for many files.', 'for f in *.log; do echo "$f"; done', 'One line for each log file.'],
    ],
    g: {
      t: 'order',
      q: 'Build a script that warns when more than five logins failed.',
      a: [
        '#!/bin/bash',
        'n=$(grep -c Failed auth.log)',
        'if [ "$n" -gt 5 ]; then',
        '  echo "Warning: $n failed logins"',
        'fi',
      ],
    },
    w: ['Spaces around the = sign.', 'Running a script from the internet without reading it first.'],
    r: ['First line: #!/bin/bash.', 'No spaces around =, spaces inside [ ].', 'Quotes around variables.'],
    k: [
      'What is `$1` in a script?',
      'The first word after the script name',
      'The name of the user who started it',
      'The number of files',
      './check.sh notes.txt puts notes.txt into $1.',
    ],
  },
  w4d4: {
    i: [
      'SSH gives you a terminal on another machine, through a protected connection. A password can be guessed. A key pair cannot, in practice. You make two files that belong together: the private key stays with you, the public key goes to the server.',
      'When you connect, the server sends a riddle that only the private key can solve. The key itself never travels.',
    ],
    e: 'You give a friend an open padlock. He puts it on his door. Only you have the key. You can give the same kind of padlock to a hundred friends, and nobody can copy your key from a padlock.',
    m: 'Servers on the internet get password guesses all day, starting minutes after they go online. With keys only, all this noise becomes harmless.',
    f: {
      n: ['You', 'Server'],
      s: [
        [0, 1, 'Hello, I am student'],
        [1, 0, 'Solve this riddle for the padlock you gave me'],
        [0, 1, 'Here is the answer, made with my private key'],
        [1, 0, 'Correct. Come in'],
      ],
    },
    s: [
      [
        'Make a key pair on your own PC.',
        'ssh-keygen -t ed25519',
        'Two files: id_ed25519 (private) and id_ed25519.pub (public). Set a passphrase.',
      ],
      [
        'Send the public half to your Kali VM.',
        'ssh-copy-id student@192.168.56.10',
        'On Windows, copy the text of the .pub file into ~/.ssh/authorized_keys.',
      ],
      ['Test the login.', 'ssh student@192.168.56.10', 'No password question from the server.'],
      [
        'Then switch off passwords in the settings of the server.',
        'PasswordAuthentication no',
        'File /etc/ssh/sshd_config. Restart the service afterwards.',
      ],
    ],
    g: {
      t: 'order',
      q: 'Change a server from passwords to keys without locking yourself out.',
      a: [
        'Make a key pair on your PC',
        'Copy the public key to the server',
        'Test the login with the key',
        'Keep one session open as a safety line',
        'Switch off password login',
        'Restart SSH and test again in a new window',
      ],
    },
    w: [
      'Sending someone the private key. Only the .pub file may leave your PC.',
      'Switching off passwords before testing the key. You lock yourself out.',
    ],
    r: [
      'Private stays, public goes.',
      'Test first, then close the password door.',
      'Protect the key with a passphrase.',
    ],
    k: [
      'Which file do you put on the server?',
      'id_ed25519.pub',
      'id_ed25519',
      'Both',
      'The one that ends in .pub is public.',
    ],
  },
  w4d5: {
    i: [
      'Logs have thousands of lines, but questions want one number or a top ten. The recipe is always the same: choose the lines, cut out one column, sort, count equal lines, sort by the count.',
      "`awk '{print $11}'` prints the eleventh word of each line. `sort` puts equal things together, `uniq -c` counts them, `sort -nr` puts the biggest first, `head` keeps the top.",
    ],
    e: 'You empty a bag of coins on the table. You make piles of the same coin, count each pile, and put the biggest pile first.',
    m: 'This one line finds the address that attacks you most. You will use the same five steps later in SQL and in a SIEM, only with other words.',
    s: [
      ['Choose the lines.', 'grep Failed logs/auth.log', 'Only failures.'],
      [
        'Cut out the address, which is word 11.',
        "grep Failed logs/auth.log | awk '{print $11}'",
        'A long column of addresses.',
      ],
      [
        'Sort, count, sort by number.',
        "grep Failed logs/auth.log | awk '{print $11}' | sort | uniq -c | sort -nr",
        'The biggest attacker is on top.',
      ],
      ['Keep only the top three.', '... | head -n 3', 'A report in one line.'],
    ],
    g: {
      t: 'term',
      q: 'Who attacks us most?',
      m: [
        'Print only the addresses (word 11) of the Failed lines in logs/auth.log.',
        'Count how often each address appears, with the biggest number first.',
        'Do the same for the attacked usernames, which are word 9.',
      ],
    },
    w: [
      'Forgetting the first sort. uniq only joins neighbours.',
      'Counting columns without looking. Print one line first and count its words.',
    ],
    r: ['Choose, cut, sort, count, sort.', 'uniq -c needs sorted lines.', 'The same recipe works in SQL.'],
    k: [
      'Why do you need `sort` before `uniq -c`?',
      'Equal lines must stand together',
      'uniq can only read files that end with .txt',
      'To remove capital letters',
      'uniq compares each line only with the one before it.',
    ],
  },
  w5d1: {
    i: [
      'Git takes photos of your project. Each photo is a commit: what changed, who did it, when, and a message that says why. You can always go back to any photo.',
      'There are three places. Your folder, where you work. The staging area, where you put the changes for the next photo (`git add`). The history, where the photo is kept (`git commit`). GitHub is a copy of the history on the internet.',
    ],
    e: 'You pack a parcel. Things lie on the table (your folder), you put some in the box (add), then you close the box and write a label on it (commit). The post brings it to the store (push).',
    m: 'Git remembers everything, also the password you committed by mistake two years ago. That is why secrets never go into a repository, not even for a minute.',
    f: {
      n: ['Folder', 'Staging', 'History', 'GitHub'],
      s: [
        [0, 1, 'git add'],
        [1, 2, 'git commit -m "Add login test"'],
        [2, 3, 'git push'],
        [3, 0, 'git pull brings the work of others'],
      ],
    },
    s: [
      ['Start a repository in your project folder.', 'git init', 'A hidden folder .git appears.'],
      ['See what Git sees.', 'git status', 'Red is not staged, green is ready.'],
      [
        'Stage and commit.',
        'git add permcheck.sh\ngit commit -m "Add permission checker"',
        'One photo with a clear label.',
      ],
      ['Read the history.', 'git log --oneline', 'One line for each commit.'],
    ],
    g: {
      t: 'order',
      q: 'From a new file to GitHub.',
      a: [
        'git init',
        'git status',
        'git add permcheck.sh',
        'git commit -m "Add permission checker"',
        'git push',
      ],
    },
    w: [
      'Messages such as “update” or “fix”. In a month you will not know what they mean.',
      '`git add .` without looking. Check git status first, so no secret slips in.',
    ],
    r: ['Folder, staging, history.', 'A commit is a photo with a reason.', 'Git never forgets.'],
    k: [
      'You deleted a password in a new commit. Is it gone?',
      'No, it is still in the history',
      'Yes, the newest version of the file is clean',
      'Only GitHub keeps it',
      'Change the password. Then think about the history.',
    ],
  },
  w5d2: {
    i: [
      'main is the version that works. When you want to change something, you make a branch, which is a copy of the line of photos where you may break things. When it is ready, you open a pull request: please take my change into main.',
      'In the pull request others read the change, robots run the tests, and you talk about it. When all is green, you merge. Even when you work alone, this habit saves you.',
    ],
    e: 'A cook tries a new soup in a small pot, not in the big pot for the guests. The others taste it. If it is good, it goes on the menu.',
    m: 'A pull request is a security gate. Someone else looks before code goes live, and automatic scanners stop secrets and known bugs.',
    f: {
      n: ['main', 'Your branch', 'Pull request'],
      s: [
        [0, 1, 'git switch -c better-readme'],
        [1, 2, 'Push and open a pull request'],
        [2, 1, 'Please fix one word'],
        [1, 2, 'Fixed, tests are green'],
        [2, 0, 'Merge'],
      ],
    },
    s: [
      ['Make a branch and go there.', 'git switch -c better-readme', 'You are on the new branch now.'],
      [
        'Change the README, then commit.',
        'git add README.md\ngit commit -m "Explain how to run the tool"',
        'main does not know about it yet.',
      ],
      [
        'Send the branch to GitHub.',
        'git push -u origin better-readme',
        'GitHub offers a button to open a pull request.',
      ],
      [
        'After the merge, go back and update.',
        'git switch main\ngit pull',
        'Now your main has the change too.',
      ],
    ],
    g: {
      t: 'order',
      q: 'The life of one change.',
      a: [
        'Make a branch',
        'Commit your change',
        'Push the branch',
        'Open a pull request',
        'Someone reviews it and the tests run',
        'Merge into main',
      ],
    },
    w: [
      'Working on main because it is only a small change.',
      'A pull request with 40 files. Small ones are read, big ones are only approved.',
    ],
    r: ['main always works.', 'One idea, one branch.', 'Review before merge.'],
    k: [
      'What is the main purpose of a pull request?',
      'Let others check before it joins main',
      'Make a backup copy of the whole project',
      'Speed up the program',
      'It is a conversation about a change.',
    ],
  },
  w5d3: {
    i: [
      'Python reads almost like English. A variable gives a name to a value: `password = "lahore123"`. `len(password)` tells its length. `if` chooses what to do.',
      'Python uses the space at the start of a line to know what belongs together. Everything under the `if` is moved four spaces to the right. This is not decoration, it is the grammar.',
    ],
    e: 'A guard at a door: if the ticket is valid, let the person in, otherwise send him away. The guard follows the rule for everyone, a thousand times, without getting bored.',
    m: 'Python is the everyday language of security: read logs, call APIs, test tools. It is also one of the five skills that appear again and again in job adverts for security with AI.',
    s: [
      ['Give a name to a value and print it.', 'name = "Ali"\nprint("Hello", name)', 'Hello Ali'],
      ['Ask for the length.', 'print(len("lahore123"))', '9'],
      ['Decide.', 'age = 17\nif age >= 18:\n    print("adult")\nelse:\n    print("not yet")', 'not yet'],
      ['Repeat.', 'for i in range(3):\n    print("try", i + 1)', 'try 1, try 2, try 3'],
    ],
    g: {
      t: 'py',
      q: 'The variable `password` is already filled in. Print `too short` if it has fewer than 12 characters, otherwise print `ok`.',
      c: '# password is already given\nif len(password) < 12:\n    print("...")\n',
      a: [
        ['password = "lahore123"', '', 'too short'],
        ['password = "three-blue-rivers"', '', 'ok'],
        ['password = "abcdefghijkl"', '', 'ok'],
      ],
    },
    w: ['= gives a value, == compares two values.', 'Forgetting the colon at the end of the if line.'],
    r: ['Names hold values.', 'Four spaces show what belongs together.', 'len() counts characters.'],
    k: ['What does `len("abc") == 3` give?', 'True', '3', 'abc', 'A comparison answers True or False.'],
  },
  w5d4: {
    i: [
      'A list keeps things in order: `ips = ["10.0.0.5", "10.0.0.7"]`. A dictionary connects a key to a value: `count = {"10.0.0.5": 2}`. With `count[ip]` you get the value, with `count[ip] = 3` you set it.',
      'A function is a recipe with a name. You write it once with `def`, give it something, and it returns something. Good functions do one thing.',
    ],
    e: 'A list is a queue at the bank. A dictionary is the coat room: you show the number and get exactly that coat, without looking at all the others.',
    m: 'Counting per address, per user or per hour is the basis of almost every detection. In Python it is four lines, and you will write them many times.',
    s: [
      ['Walk through a list.', 'for ip in ["10.0.0.5", "10.0.0.7"]:\n    print(ip)', 'One address per line.'],
      [
        'Count with a dictionary.',
        'count = {}\nfor ip in ips:\n    count[ip] = count.get(ip, 0) + 1',
        'get(ip, 0) means: the old number, or 0 if it is new.',
      ],
      [
        'Write a function.',
        'def is_private(ip):\n    return ip.startswith("192.168.")',
        'It answers True or False.',
      ],
      ['Use it.', 'print(is_private("192.168.1.4"))', 'True'],
    ],
    g: {
      t: 'py',
      q: 'The list `ips` is given. Build a dictionary `count` that says how often each address appears.',
      c: '# ips is already given\ncount = {}\nfor ip in ips:\n    pass  # replace this line\n',
      a: [
        [
          'ips = ["10.0.0.5", "10.0.0.7", "10.0.0.5"]',
          'print(count == {"10.0.0.5": 2, "10.0.0.7": 1})',
          'True',
        ],
        ['ips = []', 'print(count == {})', 'True'],
        ['ips = ["1.1.1.1"] * 4', 'print(count == {"1.1.1.1": 4})', 'True'],
      ],
    },
    w: [
      'Reading a key that does not exist. Use get with a default value.',
      'A function that prints but does not return. Then nobody can use its result.',
    ],
    r: ['List for order, dictionary for lookup.', 'get(key, 0) avoids errors.', 'def, return, one job.'],
    k: [
      'What does `count.get("x", 0)` do if x is not there?',
      'Gives 0',
      'Stops with an error',
      'Adds x',
      'That is why it is so useful for counting.',
    ],
  },
  w5d5: {
    i: [
      'Files are read line by line, so even a log of ten gigabytes fits. `with open("auth.log") as f:` opens the file and closes it again when you are done. Then `for line in f:` gives you one line at a time.',
      'Each line ends with an invisible newline. `line.strip()` removes it. `line.split()` cuts the line into words, and `"Failed" in line` asks if a word is there.',
    ],
    e: 'You read a long letter with a ruler under one line. You do not need the whole letter in your head, only the line you are on.',
    m: 'Most log tools in the world are, deep inside, this loop: read a line, decide if it matters, keep it or drop it.',
    s: [
      [
        'Open and read.',
        'with open("auth.log") as f:\n    for line in f:\n        print(line.strip())',
        'Every line without the extra empty space.',
      ],
      ['Keep only some lines.', 'if "Failed" in line:', 'True if the word is somewhere in the line.'],
      [
        'Cut into words.',
        'parts = line.split()\nprint(parts[10])',
        'Counting starts at 0, so word 11 is number 10.',
      ],
      [
        'Write a result.',
        'with open("report.txt", "w") as out:\n    out.write("done\\n")',
        '"w" starts a new file and deletes the old content.',
      ],
    ],
    g: {
      t: 'py',
      q: 'The list `lines` holds a log. Print only the lines that contain `Failed`.',
      c: '# lines is already given\nfor line in lines:\n    print(line)\n',
      a: [
        [
          'lines = ["Failed password for root", "Accepted key for ali", "Failed password for test"]',
          '',
          'Failed password for root\nFailed password for test',
        ],
        ['lines = ["Accepted key for ali"]', '', ''],
      ],
    },
    w: [
      'Opening with "w" when you wanted to add. Use "a" to append.',
      'Counting words from 1. Python counts from 0.',
    ],
    r: ['with open closes the file for you.', 'strip, split, in.', 'Python counts from 0.'],
    k: ['What is `"a b c".split()[1]`?', 'b', 'a', 'a b', 'Position 1 is the second word.'],
  },

  w6d1: {
    i: [
      'A regular expression describes a shape, not a word. `\\d` is one digit, `+` means one or more, `\\.` is a real dot. So `\\d+\\.\\d+\\.\\d+\\.\\d+` fits every IP address you will meet in a log.',
      'Learn eight pieces and you can read most patterns: `.` any character, `\\d` digit, `\\w` letter or digit, `*` zero or more, `+` one or more, `?` maybe, `[abc]` one of these, `^` and `$` start and end.',
    ],
    e: 'You ask a shopkeeper for a key: about this long, two teeth on the left, round head. You do not know the exact key, but you know its shape.',
    m: 'Attack tools, log searches and detection rules are full of patterns. A pattern that is too wide wakes everyone at night. One that is too narrow misses the thief.',
    s: [
      ['Find all numbers.', 're.findall(r"\\d+", "port 443 and 22")', "['443', '22']"],
      [
        'Find an address.',
        're.search(r"\\d+\\.\\d+\\.\\d+\\.\\d+", line).group()',
        'The first match in the line.',
      ],
      [
        'Catch only a part with brackets.',
        're.search(r"for (\\w+) from", line).group(1)',
        'The username between for and from.',
      ],
      ['Write r before the quotes.', 'r"\\d"', 'Python then leaves the backslash alone.'],
    ],
    g: {
      t: 'regex',
      q: 'Write a pattern that finds an IPv4 address in the green lines and nothing in the grey ones.',
      y: ['Failed login from 203.0.113.9 port 22', '10.0.0.5 asked for /admin', 'blocked 192.168.1.254'],
      x: ['version 2.5 installed', 'time 09:12:44', 'order 1.2.3 shipped'],
    },
    w: [
      'Writing a dot when you mean a real dot. A bare . means any character.',
      'Trying to check everything with one giant pattern. Two small ones are easier to trust.',
    ],
    r: [
      '\\d digit, + one or more, \\. real dot.',
      'Brackets catch a part.',
      'Test with good and bad examples.',
    ],
    k: [
      'Which text does `^admin$` match?',
      'admin',
      'superadmin',
      'admin1',
      '^ and $ allow nothing before or after.',
    ],
  },
  w6d2: {
    i: [
      'CSV is a table in plain text: one line per row, commas between the fields. It is simple and opens in Excel, but it only knows rows and columns.',
      'JSON keeps names with values and can be nested: `{"user": "ali", "ips": ["10.0.0.5"]}`. In Python it becomes dictionaries and lists. `json.loads` reads text into Python, `json.dumps` writes Python into text.',
    ],
    e: 'CSV is a shopping list. JSON is a form with labelled boxes, and inside a box there can be another small form.',
    m: 'Almost every security tool and API speaks JSON. If you can turn messy lines into clean records, every later tool becomes easy to use.',
    s: [
      ['Cut a CSV line.', '"09:12,ali,10.0.0.5".split(",")', "['09:12', 'ali', '10.0.0.5']"],
      [
        'Make a record with names.',
        'row = {"time": p[0], "user": p[1], "ip": p[2]}',
        'Now everyone knows what each value means.',
      ],
      [
        'Write JSON.',
        'import json\nprint(json.dumps(row, indent=2))',
        'Clean text that any program can read.',
      ],
      ['Read JSON.', 'data = json.loads(text)\nprint(data["user"])', 'ali'],
    ],
    g: {
      t: 'py',
      q: 'The list `lines` has rows such as `09:12,ali,10.0.0.5`. Build a list `rows` of dictionaries with the keys time, user and ip.',
      c: '# lines is already given\nrows = []\nfor line in lines:\n    p = line.split(",")\n    # add a dictionary to rows\n',
      a: [
        [
          'lines = ["09:12,ali,10.0.0.5", "09:15,sana,10.0.0.7"]',
          'print(len(rows), rows[0]["user"], rows[1]["ip"], rows[0]["time"])',
          '2 ali 10.0.0.7 09:12',
        ],
        [
          'lines = ["23:59,omar,1.1.1.1"]',
          'print(rows == [{"time": "23:59", "user": "omar", "ip": "1.1.1.1"}])',
          'True',
        ],
      ],
    },
    w: [
      'Splitting a CSV by commas when a field contains a comma. Real files need Python’s csv module.',
      'Single quotes in JSON. JSON allows only double quotes.',
    ],
    r: [
      'CSV is a table, JSON is labelled boxes.',
      'loads reads, dumps writes.',
      'Clean records make later work easy.',
    ],
    k: [
      'What does a JSON object become in Python?',
      'A dictionary',
      'A string',
      'A file',
      'Curly brackets with names and values.',
    ],
  },
  w6d3: {
    i: [
      'An API is a door for programs. You send a request to an address and get data, usually JSON. In Python the library `requests` does the work: `r = requests.get(url)`. Look at `r.status_code` first, then at the data.',
      'Pwned Passwords is a clever example. You want to know if a password has leaked, but you do not want to tell anyone the password. So you calculate its hash, send only the first five characters, and get back all endings that start this way. You compare at home.',
    ],
    e: 'You ask the police for all stolen cars whose number starts with LEA. They give you a list. You look for your car on it yourself, and they never learn which one you meant.',
    m: 'Asking without revealing is a skill. Every question to an outside service tells someone something about you, your company or your case.',
    f: {
      n: ['Your PC', 'Pwned Passwords'],
      s: [
        [0, 0, 'SHA-1 of the password: 5BAA6 1E4C9…'],
        [0, 1, 'Give me all endings for 5BAA6'],
        [1, 0, 'About a thousand endings'],
        [0, 0, 'Is mine on the list? Checked at home'],
      ],
    },
    s: [
      [
        'Make the hash in Python.',
        'import hashlib\nh = hashlib.sha1(b"password").hexdigest().upper()',
        '5BAA61E4C9B93F3F0682250B6CF8331B7EE68FD8',
      ],
      [
        'Send only five characters.',
        'r = requests.get("https://api.pwnedpasswords.com/range/" + h[:5])',
        'The service sees 5BAA6 and nothing more.',
      ],
      ['Look for your ending.', 'print(h[5:] in r.text)', 'True means the password has leaked.'],
    ],
    g: {
      t: 'hash',
      q: 'Type an invented password. Then click the part of the hash that may leave your computer.',
    },
    w: [
      'Testing with your real password while you learn. Use an invented one.',
      'Ignoring the status code. An error page is also text, and your program may believe it.',
    ],
    r: ['Check status_code first.', 'Send the least you can.', 'Never test with real secrets.'],
    k: [
      'Why is it safe to send five characters of the hash?',
      'Many passwords share them',
      'The internet deletes them',
      'They are encrypted twice',
      'The service cannot know which of the many you hold.',
    ],
  },
  w6d4: {
    i: [
      'A test is a small program that uses your function and checks the answer. With pytest you write a function that starts with `test_` and one line with `assert`. If the line is not true, pytest shows you exactly where and what.',
      'Test the normal case, the edge and the ugly case. For a rule of at least 12 characters, test 11, 12 and the empty text. Bugs love edges.',
    ],
    e: 'Before you drive, you try the brakes in the yard, not on the mountain road.',
    m: 'Security rules are full of edges: more than five, at least 12, before midnight. One wrong sign, > in place of >=, and the rule has a hole.',
    s: [
      ['Write a function in tool.py.', 'def is_long(p):\n    return len(p) >= 12', 'At least 12 characters.'],
      [
        'Write tests in test_tool.py.',
        'from tool import is_long\n\ndef test_edge():\n    assert is_long("a" * 12)\n\ndef test_short():\n    assert not is_long("a" * 11)',
        'Each test has one idea.',
      ],
      ['Run them.', 'pytest', '2 passed. Or a clear message about what is wrong.'],
    ],
    g: {
      t: 'py',
      q: 'This function has a bug. A password with exactly 12 characters must be accepted, and one with only spaces must be refused. Repair it.',
      c: 'def is_long(p):\n    return len(p) > 12\n',
      a: [
        ['', 'print(is_long("a" * 12))', 'True'],
        ['', 'print(is_long("a" * 11))', 'False'],
        ['', 'print(is_long(" " * 20))', 'False'],
        ['', 'print(is_long("three-blue-rivers"))', 'True'],
      ],
    },
    w: [
      'Writing only the test that you know will pass.',
      'Changing the test until it is green. Change the code, or explain why the rule changed.',
    ],
    r: ['assert says what must be true.', 'Test the edge.', 'A bug found becomes a test.'],
    k: [
      'The rule is “more than 5 failures”. Which number is the edge to test?',
      '5 and 6',
      '1 and 100',
      '0 only',
      'At 5 nothing happens, at 6 the alarm rings.',
    ],
  },
  w6d5: {
    i: [
      'An SSH log line has a fixed order: date, time, machine, program with its number, then the message. The message says Failed or Accepted, the user, the address and the port.',
      'Do not look for the evil line. Look for the pattern: one address with many users, many addresses with one user, a strange hour, or a success after many failures.',
    ],
    e: 'A teacher does not find the noisy pupil by looking at one second. She watches for five minutes and sees who always starts.',
    m: 'This is the daily work in a SOC. Good analysts write down facts first and conclusions second, and they can show the lines that prove them.',
    s: [
      [
        'Read one line slowly.',
        'Dec 25 02:10:14 shop sshd[811]: Failed password for root from 203.0.113.9 port 40122 ssh2',
        'When, where, which program, what, who, from where.',
      ],
      [
        'Ask who tries most.',
        "grep Failed auth.log | awk '{print $11}' | sort | uniq -c | sort -nr",
        'You know this line from week 4.',
      ],
      [
        'Ask if the attacker got in.',
        'grep Accepted auth.log | grep 203.0.113.9',
        'No result is a good result.',
      ],
    ],
    g: {
      t: 'spot',
      q: 'One address is attacking. Click every line that belongs to the attack.',
      x: [
        ['09:01 Failed password for ali from 192.168.1.20', 0],
        ['02:10 Failed password for root from 203.0.113.9', 1],
        ['02:10 Failed password for admin from 203.0.113.9', 1],
        ['09:02 Accepted password for ali from 192.168.1.20', 0],
        ['02:11 Failed password for backup from 203.0.113.9', 1],
        ['08:55 Accepted publickey for sana from 192.168.1.31', 0],
        ['02:11 Accepted password for backup from 203.0.113.9', 1],
      ],
      y: 'All lines from 203.0.113.9 belong together: three names in one minute at night, and the last one is Accepted. The attacker got in as backup. Ali only mistyped once.',
    },
    w: [
      'Calling every failure an attack. People mistype.',
      'Stopping at the failures. The important line is often the success after them.',
    ],
    r: [
      'Facts first, conclusions second.',
      'Look for patterns, not for one line.',
      'Always ask: did it work?',
    ],
    k: [
      'Which pattern looks like password spraying?',
      'One address, many usernames, few tries each',
      'One user mistypes the own password three times',
      'Many users with success at 9 am',
      'Few tries per name avoid the lockout.',
    ],
  },
  w7d1: {
    i: [
      "A database keeps data in tables, like sheets with strict columns. SQL is the language you ask in. `SELECT name FROM users WHERE role = 'admin'` reads almost like a sentence: show the names, from users, where the role is admin.",
      '`SELECT` chooses columns, `FROM` names the table, `WHERE` chooses rows, `ORDER BY` sorts, `LIMIT` keeps only the first few. Text goes in single quotes.',
    ],
    e: 'You ask an archive clerk: from the staff files, show me the names of everyone in Lahore, sorted by age, only the first ten. She knows where to look, you only say what you want.',
    m: 'Customer data, orders and logs live in databases. If you can ask a database, you can investigate. If you know how a question is built, you will also understand SQL injection.',
    s: [
      ['Show a whole table.', 'SELECT * FROM users;', 'The star means all columns.'],
      [
        'Choose columns and rows.',
        "SELECT name FROM users WHERE role = 'admin';",
        'Only names, only admins.',
      ],
      ['Join two conditions.', 'SELECT * FROM logins WHERE ok = 0 AND hour < 6;', 'Failed logins at night.'],
      ['Sort and limit.', 'SELECT * FROM logins ORDER BY hour DESC LIMIT 5;', 'DESC means biggest first.'],
    ],
    g: {
      t: 'sql',
      q: 'A real database runs in this page. Show the `name` of every user whose `role` is `admin`.',
      c: 'SELECT * FROM users;',
      a: "SELECT name FROM users WHERE role='admin'",
    },
    w: ['Double quotes around text. SQL wants single quotes.', '`= NULL` never works. Use `IS NULL`.'],
    r: [
      'SELECT columns, FROM table, WHERE rows.',
      'Text in single quotes.',
      'LIMIT protects you from a million rows.',
    ],
    k: ['Which part chooses the rows?', 'WHERE', 'SELECT', 'FROM', 'SELECT chooses columns.'],
  },
  w7d2: {
    i: [
      'Good tables do not repeat things. The table logins stores only user_id, not the name. If Sana changes her name, you change it in one place. The number that points to another table is called a foreign key.',
      '`JOIN` brings them together when you ask: `FROM logins JOIN users ON users.id = logins.user_id`. The part after ON says which rows belong together.',
    ],
    e: 'In a hospital the bed card shows only the patient number. The nurse takes the number, opens the patient file, and now she sees the name next to the bed.',
    m: 'One table says that user 7 failed twenty times. Only the join tells you that user 7 is the accountant. Investigations are joins.',
    s: [
      [
        'Look at both tables first.',
        'SELECT * FROM users;\nSELECT * FROM logins;',
        'users.id and logins.user_id fit together.',
      ],
      [
        'Join them.',
        'SELECT users.name, logins.ip\nFROM logins\nJOIN users ON users.id = logins.user_id;',
        'Names beside addresses.',
      ],
      ['Add a condition.', '... WHERE logins.ok = 0;', 'Only failures, now with names.'],
      [
        'Keep users without logins too.',
        '... FROM users LEFT JOIN logins ON ...',
        'LEFT JOIN keeps every row of the left table.',
      ],
    ],
    g: {
      t: 'sql',
      q: 'Show the user’s `name` and the `ip` of every failed login (`ok` is 0).',
      c: 'SELECT users.name, logins.ip\nFROM logins\nJOIN users ON users.id = logins.user_id;',
      a: 'SELECT users.name, logins.ip FROM logins JOIN users ON users.id=logins.user_id WHERE logins.ok=0',
    },
    w: [
      'Forgetting ON. Then every row meets every row and you get thousands.',
      'Two columns with the same name. Write table.column.',
    ],
    r: [
      'Store once, join when you ask.',
      'ON says what fits together.',
      'LEFT JOIN keeps everyone on the left.',
    ],
    k: [
      'Why store user_id and not the name in logins?',
      'The name is kept in one place only',
      'Numbers are secret, so nobody can read them',
      'SQL cannot store names',
      'One change, one place, no contradictions.',
    ],
  },
  w7d3: {
    i: [
      '`COUNT(*)` counts rows. With `GROUP BY ip` you make one pile per address, and COUNT tells the size of each pile. This is `sort | uniq -c` from week 4 in another language.',
      '`WHERE` works before the piles are made, `HAVING` works after. So: WHERE ok = 0 takes only failures, HAVING COUNT(*) > 5 keeps only big piles.',
    ],
    e: 'You sort all votes into piles, one per candidate, and count each pile. WHERE throws away invalid votes before. HAVING shows only candidates with more than a hundred.',
    m: 'More than five failures per address in one hour: that sentence is a GROUP BY with a HAVING. Most detection rules are exactly this.',
    s: [
      ['Count everything.', 'SELECT COUNT(*) FROM logins;', 'One number.'],
      ['Count per address.', 'SELECT ip, COUNT(*) FROM logins GROUP BY ip;', 'One row per address.'],
      ['Biggest first.', '... GROUP BY ip ORDER BY COUNT(*) DESC;', 'The top attacker is on top.'],
      ['Only big piles.', '... GROUP BY ip HAVING COUNT(*) > 2;', 'The threshold of a detection rule.'],
    ],
    g: {
      t: 'sql',
      q: 'Count the failed logins per `ip`. Show the address and the number, biggest first.',
      c: 'SELECT ip, COUNT(*)\nFROM logins\nGROUP BY ip;',
      a: 'SELECT ip, COUNT(*) FROM logins WHERE ok=0 GROUP BY ip ORDER BY COUNT(*) DESC',
      o: 1,
    },
    w: [
      'Using WHERE with COUNT. For piles you need HAVING.',
      'Selecting a column that is not in GROUP BY. Postgres refuses it.',
    ],
    r: ['GROUP BY makes piles.', 'WHERE before, HAVING after.', 'A threshold is a detection rule.'],
    k: [
      'Which one keeps only addresses with more than 5 failures?',
      'HAVING COUNT(*) > 5',
      'WHERE COUNT(*) > 5',
      'LIMIT 5',
      'WHERE cannot see the piles yet.',
    ],
  },
  w7d4: {
    i: [
      'Postgres is a database that you install and run yourself. You make a database, then tables. Each column has a type: `integer`, `text`, `timestamp`, `boolean`. The type protects you, because text cannot slip into a number column.',
      'A primary key is a number that names each row once. `NOT NULL` says a value must be there. `UNIQUE` says it may appear only once. These rules are called constraints, and they work even when the program has a bug.',
    ],
    e: 'You print a form with fixed boxes. In the box for the date nobody can draw a flower, and the form without a signature is not accepted.',
    m: 'Rules in the database are the last wall. If your app forgets a check, the database still says no.',
    s: [
      [
        'Install and start it in your Kali VM.',
        'sudo apt install postgresql\nsudo systemctl start postgresql',
        'The service runs in the background.',
      ],
      [
        'Create a database and open it.',
        'sudo -u postgres createdb lab\nsudo -u postgres psql lab',
        'The prompt changes to lab=#.',
      ],
      [
        'Create a table.',
        'CREATE TABLE notes (\n  id integer PRIMARY KEY,\n  text text NOT NULL\n);',
        'CREATE TABLE is the answer.',
      ],
      [
        'Add and read a row.',
        "INSERT INTO notes VALUES (1, 'my first note');\nSELECT * FROM notes;",
        'Leave psql with \\q.',
      ],
    ],
    g: {
      t: 'sql',
      q: 'Create a table `notes` with the columns `id` and `text`, add one row, and show it.',
      c: 'CREATE TABLE notes (\n  \n);\n',
      x: 'notes',
    },
    w: [
      'Forgetting the semicolon in psql. It waits for you, silently.',
      'Storing dates as text. Then sorting goes wrong.',
    ],
    r: [
      'Each column has a type.',
      'A primary key names each row once.',
      'Constraints protect you from your own bugs.',
    ],
    k: [
      'What does NOT NULL do?',
      'Refuses a row without that value',
      'Deletes all empty rows once every night',
      'Makes the column secret',
      'The database guards the rule for you.',
    ],
  },
  w7d5: {
    i: [
      'A database user is not a person. It is an account with rights. `GRANT SELECT ON sales TO report;` lets the user report read the table sales and nothing else.',
      'Least privilege means: give what the job needs, not one right more. Your web app does not need to delete tables. A report does not need to write. If one account is stolen, the damage stays small.',
    ],
    e: 'You give the cleaner the key for the office, not for the safe. Not because you distrust her, but because her key can be lost.',
    m: 'When a website has a bug, the attacker gets the rights of the database user behind it. With a read-only user he can look. With an admin user he can destroy.',
    s: [
      [
        'Create a user that can log in.',
        "CREATE USER report PASSWORD 'choose-a-long-one';",
        'It has no rights on your tables yet.',
      ],
      ['Give one right.', 'GRANT SELECT ON notes TO report;', 'Read, nothing else.'],
      ['Test it as that user.', 'psql -U report -h localhost lab', 'Reading works.'],
      ['Try to do harm.', 'DELETE FROM notes;', 'ERROR: permission denied for table notes. That is success.'],
    ],
    g: {
      t: 'match',
      q: 'Which right does each account need?',
      p: [
        ['Monthly report', 'SELECT'],
        ['Cash register', 'SELECT and INSERT on sales'],
        ['Shop manager', 'SELECT and UPDATE on prices'],
        ['Backup job', 'SELECT on everything'],
        ['Fired employee', 'No rights at all'],
      ],
    },
    w: [
      'Running the app with the admin user because it is easier.',
      'Giving rights and never looking again. Check the list twice a year.',
    ],
    r: [
      'GRANT gives, REVOKE takes away.',
      'One job, one account, few rights.',
      'Test that the forbidden thing fails.',
    ],
    k: [
      'How do you prove least privilege works?',
      'Try a forbidden action and see it refused',
      'Read the manual and trust that it is right',
      'Ask the user',
      'A refused DELETE is the best proof.',
    ],
  },

  w8d1: {
    i: [
      'JavaScript runs in every browser. `const` makes a name that does not change, `let` one that does. Functions look like this: `function add(a, b) { return a + b }`. Curly brackets show what belongs together, not spaces.',
      'Compare with three equal signs: `===`. Two signs try to be helpful and change types, and then `0 == ""` is true, which surprises everybody.',
    ],
    e: 'You speak Python and now learn JavaScript. It is like Urdu and Hindi: the thinking is the same, the writing is different.',
    m: 'Web attacks such as XSS are JavaScript. You cannot stop what you cannot read. And half of the web is built with it.',
    s: [
      ['Open the console with F12 and calculate.', '2 + 3', '5'],
      ['Make a name and use it.', 'const price = 250\nprice * 2', '500'],
      ['Write a function.', "function greet(n) { return 'Salam ' + n }\ngreet('Ali')", "'Salam Ali'"],
      ['Decide.', "if (price > 200) { 'expensive' } else { 'fine' }", "'expensive'"],
    ],
    g: {
      t: 'web',
      q: 'Write a function `total(price, qty)` that returns the price of an order. For 10 pieces or more, take 10% off.',
      c: '<script>\nfunction total(price, qty) {\n  return 0\n}\n<\/script>\n<p>Two phones cost <b id="r"></b></p>\n<script>\ndocument.getElementById(\'r\').textContent = total(500, 2)\n<\/script>',
      a: 'total(500,2)===1000 && total(100,9)===900 && Math.abs(total(100,10)-900)<0.001 && Math.abs(total(10,20)-180)<0.001',
    },
    w: ['= gives a value, === compares.', 'Forgetting return. The function then answers undefined.'],
    r: ['const and let make names.', 'Use ===.', 'Curly brackets hold things together.'],
    k: ['What does `"5" === 5` give?', 'false', 'true', '5', 'One is text, the other is a number.'],
  },
  w8d2: {
    i: [
      "When the browser reads HTML, it builds a tree of objects, the DOM. JavaScript can find any element and change it: `document.querySelector('#title').textContent = 'New'`.",
      "You wait for the user with an event: `button.addEventListener('click', ...)`. The function inside runs each time someone clicks.",
    ],
    e: 'A puppet theatre. The HTML builds the puppets, CSS paints them, and JavaScript holds the strings.',
    m: 'Everything on the page can be changed by a script, also the bank account number shown to the customer. So the question of who may run scripts on your page is a security question.',
    s: [
      ['Find an element.', "const b = document.querySelector('#go')", 'The # means id, a dot means class.'],
      ['Change its text.', "b.textContent = 'Clicked'", 'The page changes at once.'],
      [
        'React to a click.',
        "b.addEventListener('click', () => { b.textContent = 'Thanks' })",
        'The arrow => is a short way to write a function.',
      ],
      [
        'Make a new element.',
        "const li = document.createElement('li')\nli.textContent = 'New'\nlist.append(li)",
        'A new line in the list.',
      ],
    ],
    g: {
      t: 'web',
      q: 'When someone clicks the button, the text “Closed” must change to “Open”.',
      c: '<h2 id="door">Closed</h2>\n<button id="go">Open the door</button>\n<script>\nconst b = document.querySelector(\'#go\')\n// your code here\n<\/script>',
      a: "(()=>{const d=document.querySelector('#door');if(d.textContent.trim()!=='Closed')return false;document.querySelector('#go').click();return d.textContent.trim()==='Open'})()",
    },
    w: [
      'The script runs before the element exists. Put it at the end of the page.',
      'Calling the function too early: write a function, not its result, in addEventListener.',
    ],
    r: ['querySelector finds.', 'textContent changes text.', 'addEventListener waits for people.'],
    k: ['Which selector finds `<p id="msg">`?', '#msg', '.msg', 'msg', '# is for id, a dot is for class.'],
  },
  w8d3: {
    i: [
      'A form collects data. With JavaScript you can check it before it is sent, and tell the user at once that the email is missing. That is friendly.',
      'But the browser belongs to the user. He can switch off JavaScript, change the page with F12, or send the request with another tool. So the server must check everything again and must calculate prices itself.',
    ],
    e: 'A shop has a sign: please pay before you leave. Honest people obey. But the shop still needs a cashier.',
    m: '“The client is never trusted” is perhaps the most important sentence in web security. Many real thefts were only a changed number in a form.',
    s: [
      [
        'Check in the browser.',
        "form.addEventListener('submit', e => {\n  if (!name.value) { e.preventDefault(); msg.textContent = 'Please write your name' }\n})",
        'preventDefault stops the sending.',
      ],
      [
        'Now cheat on your own page. Press F12, find the input, delete the word required.',
        '',
        'The browser no longer complains.',
      ],
      [
        'Think like the server.',
        'price = PRICES[order.id]',
        'Take the price from your own list, never from the message.',
      ],
    ],
    g: {
      t: 'web',
      q: 'The server believes the price from the browser. Repair `server(order)` so it uses its own price list and refuses unknown products and strange quantities by returning 0.',
      c: "<script>\nconst PRICES = { phone: 50000, cable: 500 }\n\nfunction server(order) {\n  return order.price * order.qty\n}\n<\/script>\n<p>The thief pays: <b id=\"r\"></b></p>\n<script>\ndocument.getElementById('r').textContent =\n  server({ id: 'phone', price: 1, qty: 1 })\n<\/script>",
      a: "server({id:'phone',price:1,qty:1})===50000 && server({id:'cable',price:1,qty:3})===1500 && !server({id:'car',price:1,qty:1}) && !server({id:'phone',price:1,qty:-2})",
    },
    w: [
      'Hiding a field and calling it secure. Hidden is still visible in F12.',
      'Checking on the server but showing a different rule in the browser. Users get angry.',
    ],
    r: [
      'Browser checks are for comfort.',
      'Server checks are for safety.',
      'Never take a price from the client.',
    ],
    k: [
      'A hidden field contains the price. Who can change it?',
      'Every user',
      'Only the admin',
      'Nobody, it is hidden',
      'Hidden means not drawn, not protected.',
    ],
  },
  w8d4: {
    i: [
      '`fetch` asks a server without reloading the page. The answer needs time, so you get a promise: a ticket that says the result will come. `await` waits for it. Then `await response.json()` turns the text into objects.',
      'Things go wrong: no internet, a wrong address, a slow server. Check `response.ok`, catch errors, and show the user a sentence, not an empty page.',
    ],
    e: 'You order food and get a buzzer. You can talk with friends until it buzzes. If the kitchen burns down, someone should come and tell you.',
    m: 'Pages load data from many places. Each one is a place you trust. And whatever comes back is text from outside, so you show it with textContent.',
    f: {
      n: ['Page', 'API'],
      s: [
        [0, 1, "fetch('/api/repos')"],
        [1, 0, '200 with JSON'],
        [0, 0, 'await response.json()'],
        [0, 0, 'Show each name with textContent'],
      ],
    },
    s: [
      [
        'Ask and wait.',
        "const r = await fetch('https://api.github.com/users/octocat/repos')",
        'r.status is 200.',
      ],
      ['Turn it into objects.', 'const repos = await r.json()', 'A list of objects.'],
      ['Show only names.', 'repos.forEach(x => console.log(x.name))', 'One name per line.'],
      [
        'Plan for trouble.',
        "try { ... } catch (e) { msg.textContent = 'No connection. Try again.' }",
        'The user knows what to do.',
      ],
    ],
    g: {
      t: 'web',
      q: '`load()` returns a promise with a list of repositories. Add one `<li>` for each `name`. One name contains HTML, so show it as plain text.',
      c: "<ul id=\"list\"></ul>\n<script>\nfunction load() {\n  return Promise.resolve([{ name: 'permcheck' }, { name: 'sshwatch' }, { name: '<b>evil</b>' }])\n}\nasync function show() {\n  const repos = await load()\n  const list = document.querySelector('#list')\n  // your code here\n}\nshow()\n<\/script>",
      a: "document.querySelectorAll('#list li').length===3 && document.querySelectorAll('#list li')[2].textContent==='<b>evil</b>' && !document.querySelector('#list li b')",
    },
    w: [
      'Forgetting await. You then hold the ticket, not the food.',
      'Using innerHTML for names from outside.',
    ],
    r: ['fetch, check ok, then json().', 'Always plan for errors.', 'Outside data goes into textContent.'],
    k: [
      'What does `await` do?',
      'Waits until the promise has a result',
      'Makes the internet connection faster for the page',
      'Stops the whole browser',
      'The rest of the page keeps working.',
    ],
  },
  w8d5: {
    i: [
      'The server sets a cookie with a header, and the browser sends it back. In JavaScript, `document.cookie` shows the cookies that scripts may read. If a script can read your session cookie, an injected script can steal it.',
      'Three flags protect it. HttpOnly hides it from scripts. Secure sends it only over HTTPS. SameSite stops it from travelling with requests that other websites start.',
    ],
    e: 'Your house key: do not leave it where every guest can see it (HttpOnly), do not send it by postcard (Secure), and do not give it to a stranger who says your friend sent him (SameSite).',
    m: 'These three words in one header stop whole families of attacks. Checking them is one of the fastest useful tests you can do on your own site.',
    s: [
      ['Set a cookie in the console.', "document.cookie = 'colour=green'", 'The text appears.'],
      ['Read all readable cookies.', 'document.cookie', 'Only those without HttpOnly.'],
      [
        'Look at a good example.',
        'Set-Cookie: session=8f2a; HttpOnly; Secure; SameSite=Lax',
        'This is how your SafeNotes cookie will look in week 10.',
      ],
    ],
    g: {
      t: 'match',
      q: 'Which protection stops which problem?',
      p: [
        ['HttpOnly', 'A script on the page reads the cookie'],
        ['Secure', 'The cookie travels over plain HTTP'],
        ['SameSite', 'Another site sends a request with your cookie'],
        ['Short lifetime', 'A stolen cookie works for months'],
      ],
    },
    w: [
      'Storing a session in localStorage. Every script on the page can read it.',
      'Thinking HttpOnly encrypts the cookie. You can still see it in F12.',
    ],
    r: [
      'HttpOnly, Secure, SameSite.',
      'document.cookie shows what scripts can steal.',
      'Check your own site first.',
    ],
    k: [
      '`document.cookie` does not show the session cookie, but you are logged in. Why?',
      'It is HttpOnly',
      'It is deleted',
      'The site has no cookies',
      'Good. That is what you want to see.',
    ],
  },
};
const LABS = {
  1: [
    'Open the room and join it with your free account.',
    'Read each task, then answer without scrolling back.',
    'Write down two words that were new to you.',
    'Explain the difference between front end and back end in one sentence.',
  ],
  2: [
    'Open the room and start the simulation at the end.',
    'Before each answer, say aloud what you expect.',
    'Write down the difference between flow analysis and packet analysis.',
    'Repeat one step without the guide.',
  ],
  3: [
    'Connect to Bandit with the password of level 7.',
    'Read the goal of the level and guess the command first.',
    'Save each password in your notes, with the command that found it.',
    'Do level 8 again from memory.',
  ],
  4: [
    'Continue Bandit from level 11.',
    'Level 12 has many steps. Make a folder in /tmp and work there.',
    'Level 13 gives you a private key in place of a password. Use `ssh -i`.',
    'Write one sentence on why level 13 needs no password.',
  ],
  5: [
    'Choose two problems from week 1 of CS50 Python.',
    'Write your plan in plain words before any code.',
    'Test with normal, strange and empty input.',
    'Commit each solution to GitHub with a clear message.',
  ],
  6: [
    'Download the small OpenSSH sample from Loghub.',
    'Answer: total failures, top address, top username, first time, last time.',
    'Do it once with the terminal and once with Python.',
    'Do both ways give the same numbers? If not, find out why.',
  ],
  7: [
    'Open PostgreSQL Exercises and choose the section Joins and Subqueries.',
    'Draw the two tables on paper before each query.',
    'Solve five problems. Compare with their answer only at the end.',
    'Write down the one you found hardest, and why.',
  ],
  8: [
    'Make a page with two boxes, one uses innerHTML and one uses textContent.',
    'Put the text `<img src=x onerror=alert(1)>` into both.',
    'Explain in your notes why only one shows a message.',
    'Try it in the web page workshop in Practice if you like.',
  ],
};
