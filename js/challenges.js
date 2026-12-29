/* ---- challenges ---- */
const el = (h) => {
  const t = document.createElement('template');
  t.innerHTML = h.trim();
  return t.content.firstElementChild;
};
const MEM = {}; /* work in progress of a challenge, kept while the page is open */
function mount(r, old) {
  [...app.querySelectorAll('[data-g]')].forEach((e, i) => {
    /* a challenge in progress survives a redraw */ if (old[i]) {
      e.replaceWith(old[i]);
      const t = old[i].querySelector('.tm');
      if (t) t.scrollTop = 1e6;
    } else if (e.dataset.g == 'free') FREE[e.dataset.v](e);
    else if (e.dataset.g == 'flow') flow(e, LES[r.a].f);
    else {
      const g = LES[r.a].g;
      e.innerHTML = `<p style="font-size:17px"><b>${md(g.q)}</b></p>`;
      GAME[g.t](e, g, r.a, () => won(r.a, e));
    }
  });
}
function won(id, e) {
  e.dataset.w = '';
  let m = e.querySelector('.wmsg');
  if (!m) {
    m = el('<p class="wmsg say" style="margin-top:14px"></p>');
    e.append(m);
  }
  if (!R(id).gm) {
    const a = stats().xp;
    put(id, { gm: 1 });
    m.innerHTML = '<b>Challenge won.</b> 15 XP.';
    burst(e);
    after(a);
    $('#xp').textContent = `${RANK[rank(stats().xp)][1]}, ${stats().xp} XP`;
  } else m.innerHTML = '<b>Right again.</b>';
}
const miss = (b) => {
  b.classList.remove('bad');
  void b.offsetWidth;
  b.classList.add('bad');
  setTimeout(() => b.classList.remove('bad'), 500);
};
function flow(e, f) {
  let i = 0,
    t = 0;
  const N = f.n.length,
    x = (k) => ((k + 0.5) / N) * 100;
  e.innerHTML = `<div class="flow"><div class="ns">${f.n.map((n) => `<b>${esc(n)}</b>`).join('')}</div><div class="tr"><i></i></div></div><p style="min-height:3.200em;font-size:17px" aria-live="polite"></p><div class="row"><button class="go">Next step</button><button>Play all</button></div>`;
  const dot = e.querySelector('i'),
    p = e.querySelector('p'),
    [a, b] = e.querySelectorAll('button'),
    B = e.querySelectorAll('b');
  const show = () => {
    const [s, d, w] = f.s[i];
    dot.style.transition = 'none';
    dot.style.left = x(s) + '%';
    void dot.offsetWidth;
    dot.style.transition = '';
    dot.style.left = x(d) + '%';
    B.forEach((q, j) => q.classList.toggle('on', j == s || j == d));
    p.textContent = `${i + 1}. ${w}`;
    a.textContent = i == f.s.length - 1 ? 'Start again' : 'Next step';
  };
  a.onclick = () => {
    clearInterval(t);
    i = (i + 1) % f.s.length;
    show();
  };
  b.onclick = () => {
    clearInterval(t);
    i = 0;
    show();
    t = setInterval(() => {
      if (!e.isConnected || i >= f.s.length - 1) return clearInterval(t);
      i++;
      show();
    }, 1900);
  };
  show();
}
const loadJS = (u) =>
  (loadJS[u] ??= new Promise((y, n) => {
    const s = document.createElement('script');
    s.src = u;
    s.onload = y;
    s.onerror = () => {
      delete loadJS[u];
      n(Error('net'));
    };
    document.head.append(s);
  }));
const NET = 'The workshop files are missing. Check your internet and press Run again.';
function editor(e, c, id, ph) {
  const t = el(
    '<textarea class="ed" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off" aria-label="Code editor" maxlength="8000"></textarea>',
  );
  t.value = (id && R(id).cd) ?? MEM[ph] ?? c;
  let k = 0;
  t.addEventListener('keydown', (v) => {
    if (v.key == 'Tab' && !v.shiftKey && !t.dataset.esc) {
      v.preventDefault();
      t.setRangeText('    ', t.selectionStart, t.selectionEnd, 'end');
    }
    if (v.key == 'Escape') t.dataset.esc = 1;
    else if (v.key != 'Tab') delete t.dataset.esc;
    if (v.key == 'Enter' && (v.ctrlKey || v.metaKey)) e.querySelector('[data-run]')?.click();
  });
  t.addEventListener('input', () => {
    clearTimeout(k);
    if (id) k = setTimeout(() => put(id, { cd: t.value }), 500);
    else MEM[ph] = t.value;
  });
  e.append(t);
  return t;
}
const bar = (e, check) => {
  const r = el(
    `<div class="row" style="margin-top:10px"><button data-run>Run</button>${check ? '<button class="go" data-ck>Check my answer</button>' : ''}<button data-rs>Start over</button></div>`,
  );
  e.append(r);
  return r;
};
/* The student's own code runs in closed boxes (folder run). A box cannot see the account or the saved data. */
const listen = (f, want, ms) =>
  new Promise((y) => {
    const h = (v) => {
      if (v.source != f.contentWindow || !v.data || !want(v.data)) return;
      removeEventListener('message', h);
      clearTimeout(t);
      y(v.data);
    };
    const t = setTimeout(() => {
      removeEventListener('message', h);
      y(null);
    }, ms);
    addEventListener('message', h);
  });
const box = (src, title) => {
  const f = document.createElement('iframe');
  // Opened by double-click there is no server, and a closed box could not load its own files.
  f.setAttribute(
    'sandbox',
    location.protocol == 'file:' ? 'allow-scripts allow-same-origin' : 'allow-scripts',
  );
  f.title = title;
  if (src) f.src = src;
  return f;
};
/* python */
let PY = null;
async function pyStart() {
  const f = box('run/python.html', 'Python');
  f.hidden = true;
  f.style.display = 'none';
  document.body.append(f);
  const r = await listen(f, (d) => 'ready' in d, 20000);
  if (!r?.ready) {
    f.remove();
    PY = null;
    throw Error('net');
  }
  return f;
}
async function py(code) {
  const f = await (PY ??= pyStart()),
    k = Math.random() + '',
    p = listen(f, (d) => d.k == k, 9000);
  f.contentWindow.postMessage({ k, code }, '*');
  const r = await p;
  if (r) return r;
  f.remove();
  PY = null;
  return { o: '', e: 'This ran too long and was stopped.' };
}
function pyBox(e, c, id, g, win) {
  const t = editor(e, c, id, 'py'),
    b = bar(e, !!g),
    out = el('<pre class="out" aria-live="polite">Press Run to see the result.</pre>');
  e.append(
    out,
    el(
      '<p class="mut" style="font-size:14px">A small Python for learning. It has no files, no internet, no json and only a part of re. On your own computer you have all of it.</p>',
    ),
  );
  const go = async (f) => {
    out.textContent = 'Running…';
    try {
      await f();
    } catch (x) {
      out.textContent = x.message == 'net' ? NET : x.message;
    }
  };
  b.querySelector('[data-run]').onclick = () =>
    go(async () => {
      const r = await py((g ? g.a[0][0] + '\n' : '') + t.value);
      out.textContent =
        r.o +
          (r.e
            ? (r.o ? '\n' : '') +
              (g && g.a[0][0] ? r.e.replace(/on line (\d+)/, (m, l) => 'on line ' + (l - 1)) : r.e)
            : '') || '(It ran and printed nothing.)';
    });
  b.querySelector('[data-rs]').onclick = () => {
    t.value = c;
    t.dispatchEvent(new Event('input'));
  };
  if (g)
    b.querySelector('[data-ck]').onclick = () =>
      go(async () => {
        for (const [a, z, w] of g.a) {
          const r = await py([a, t.value, z].join('\n')),
            o = r.o.trim();
          if (r.e || o !== w) {
            out.textContent = r.e
              ? 'Python stopped: ' + r.e.replace(/ on line \d+/, '') + (a ? '\nWith: ' + a : '')
              : `Not yet.${a ? '\nWith: ' + a : ''}${z ? '\nTest: ' + z : ''}\nExpected: ${w || '(nothing)'}\nYou got: ${o || '(nothing)'}`;
            return;
          }
        }
        out.textContent = `All ${g.a.length} tests passed.`;
        win();
      });
}
/* sql */
const SQV = 'lib/sqljs/sql-asm.js';
let SQ;
const SEED =
  "CREATE TABLE users(id INTEGER PRIMARY KEY,name TEXT,role TEXT);INSERT INTO users VALUES(1,'Ali','clerk'),(2,'Sana','accountant'),(3,'Omar','admin'),(4,'Hira','admin'),(5,'Zain','clerk');CREATE TABLE logins(id INTEGER PRIMARY KEY,user_id INTEGER,ip TEXT,ok INTEGER,hour INTEGER);INSERT INTO logins VALUES(1,1,'192.168.1.20',1,9),(2,3,'203.0.113.9',0,2),(3,3,'203.0.113.9',0,2),(4,4,'203.0.113.9',0,2),(5,2,'192.168.1.31',1,8),(6,1,'192.168.1.20',0,9),(7,4,'203.0.113.9',0,3),(8,3,'198.51.100.23',0,4),(9,5,'192.168.1.44',1,10),(10,3,'198.51.100.23',0,4),(11,4,'203.0.113.9',1,3),(12,2,'192.168.1.31',1,17);";
async function db() {
  await loadJS(SQV);
  SQ ??= await initSqlJs();
  const d = new SQ.Database();
  d.run(SEED);
  return d;
}
const tbl = (r) =>
  r.length
    ? r
        .slice(-3)
        .map(
          (q) =>
            `<div class="tbl"><table><thead><tr>${q.columns.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${q.values
              .slice(0, 100)
              .map(
                (v) =>
                  `<tr>${v.map((x) => `<td>${x === null ? '<span class="mut">NULL</span>' : esc(x)}</td>`).join('')}</tr>`,
              )
              .join(
                '',
              )}</tbody></table></div>${q.values.length > 100 ? '<p class="mut">Only the first 100 rows are shown.</p>' : ''}`,
        )
        .join('')
    : '<p class="mut" style="margin-top:10px">It worked. There are no rows to show.</p>';
function sqlBox(e, c, id, g, win) {
  e.append(
    el(
      '<p class="mut" style="margin-top:8px">Tables: <code>users(id, name, role)</code> and <code>logins(id, user_id, ip, ok, hour)</code>. In <code>ok</code>, 1 means success and 0 means failed.</p>',
    ),
  );
  const t = editor(e, c, id, 'sql'),
    b = bar(e, !!g),
    out = el('<div aria-live="polite"></div>'),
    m = el('<p style="margin-top:10px"></p>');
  e.append(m, out);
  const go = async (f) => {
    m.textContent = 'Running…';
    try {
      const d = await db();
      try {
        await f(d);
      } finally {
        d.close();
      }
    } catch (x) {
      out.innerHTML = '';
      m.textContent = x.message == 'net' ? NET : 'The database says: ' + x.message;
    }
  };
  b.querySelector('[data-run]').onclick = () =>
    go((d) => {
      const r = d.exec(t.value);
      m.textContent = '';
      out.innerHTML = tbl(r);
    });
  b.querySelector('[data-rs]').onclick = () => {
    t.value = c;
    t.dispatchEvent(new Event('input'));
  };
  if (g)
    b.querySelector('[data-ck]').onclick = () =>
      go((d) => {
        const r = d.exec(t.value);
        out.innerHTML = tbl(r);
        if (g.x) {
          const q = d.exec('SELECT id,text FROM notes');
          if (!q.length) return void (m.textContent = 'The table is there, but it has no row yet.');
          if (!r.length) return void (m.textContent = 'Now show the row with SELECT.');
          m.textContent = 'The table works.';
          return win();
        }
        const last = r.at(-1),
          K = (q) => q.values.map((v) => JSON.stringify(v.map(String))),
          W = (() => {
            const n = new SQ.Database();
            n.run(SEED);
            const q = n.exec(g.a)[0];
            n.close();
            return q;
          })();
        if (!last) return void (m.textContent = 'Your question gave no rows.');
        if (last.columns.length != W.columns.length)
          return void (m.textContent = `Show ${W.columns.length == 1 ? 'one column' : W.columns.length + ' columns'}. You show ${last.columns.length}.`);
        const A = K(last),
          B = K(W);
        if ([...A].sort().join() !== [...B].sort().join())
          return void (m.textContent =
            A.length != B.length
              ? `Not yet. The answer has ${B.length} rows, yours has ${A.length}.`
              : 'Not yet. The number of rows fits, but the values differ. Check the order of the columns.');
        if (g.o && last.values.some((v, i, a) => i && +v[1] > +a[i - 1][1]))
          return void (m.textContent = 'The numbers are right. Now put the biggest first.');
        m.textContent = 'Correct.';
        win();
      });
}
/* web page */
function webBox(e, c, id, g, win) {
  const t = editor(e, c, id, 'web'),
    b = bar(e, !!g),
    m = el('<p style="margin-top:10px" aria-live="polite"></p>'),
    f = box('', 'Your page');
  e.append(m, f);
  let N = 0;
  const run = async () => {
    const up = listen(f, (d) => d.ready, 8000);
    f.src = 'run/web.html?' + ++N;
    if (!(await up)) return;
    const drawn = listen(f, (d) => d.drawn, 2000);
    f.contentWindow.postMessage({ html: t.value }, '*');
    await drawn;
  };
  b.querySelector('[data-run]').onclick = () => {
    m.textContent = '';
    run();
  };
  b.querySelector('[data-rs]').onclick = () => {
    t.value = c;
    t.dispatchEvent(new Event('input'));
    run();
  };
  if (g)
    b.querySelector('[data-ck]').onclick = async () => {
      m.textContent = 'Checking…';
      await run();
      const k = Math.random() + '';
      const ok = await new Promise((y) => {
        const h = (v) => {
          if (v.source == f.contentWindow && v.data?.k == k) {
            removeEventListener('message', h);
            y(v.data.ok);
          }
        };
        addEventListener('message', h);
        setTimeout(() => {
          removeEventListener('message', h);
          y(false);
        }, 2500);
        f.contentWindow.postMessage({ t: g.a, k }, '*');
      });
      m.textContent = ok ? 'It works.' : 'Not yet. Look at the page below, change the code and check again.';
      if (ok) win();
    };
  run();
}
/* terminal */
function termBox(e, g, id, win) {
  const T = Term(),
    M = g ? MIS[id] : null;
  let i = 0,
    hi = 0;
  const goal = g
    ? el(`<ol class="goal">${g.m.map((x) => `<li>${md(x)}</li>`).join('')}</ol>`)
    : el(
        '<p class="mut" style="margin-top:8px">Type <code>help</code> to see the commands. Try <code>cat .secret</code>, <code>ls -la</code>, <code>grep Failed logs/auth.log</code>.</p>',
      );
  const scr = el(
      '<div class="tm"><div role="log"></div><form><span class="p"></span><input aria-label="Type a command" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="go"></form></div>',
    ),
    log = scr.firstChild,
    inp = scr.querySelector('input'),
    P = scr.querySelector('.p');
  const pr = () => 'student@shop:' + T.cwd.replace('/home/student', '~') + '$',
    mark = () =>
      g && [...goal.children].forEach((l, j) => (l.className = j < i ? 'ok' : j == i ? 'now' : '')),
    say = (t, c) => {
      const p = document.createElement('pre');
      if (c) p.className = c;
      p.textContent = t;
      log.append(p);
    };
  P.textContent = pr();
  mark();
  scr.querySelector('form').onsubmit = (v) => {
    v.preventDefault();
    const c = inp.value;
    say(pr() + ' ' + c, 'in');
    const o = T.run(c);
    if (T.cls) log.textContent = '';
    else if (o) say(o.replace(/\n$/, ''));
    inp.value = '';
    hi = T.hist.length;
    P.textContent = pr();
    if (g && i < M.length && c.trim() && M[i](T)) {
      i++;
      mark();
      if (i == M.length) {
        say('All missions done.', 'in');
        win();
      }
    }
    while (log.childElementCount > 300) log.firstChild.remove();
    scr.scrollTop = 1e6;
  };
  inp.onkeydown = (v) => {
    if (v.key == 'ArrowUp' && hi > 0) {
      v.preventDefault();
      inp.value = T.hist[--hi];
    } else if (v.key == 'ArrowDown') {
      v.preventDefault();
      hi = Math.min(T.hist.length, hi + 1);
      inp.value = T.hist[hi] || '';
    } else if (v.key == 'Tab' && inp.value && !v.shiftKey) {
      v.preventDefault();
      inp.value = T.tab(inp.value);
    } else if (v.key == 'l' && v.ctrlKey) {
      v.preventDefault();
      log.textContent = '';
    }
  };
  scr.onclick = () => {
    if (!String(getSelection())) inp.focus({ preventScroll: true });
  };
  e.append(goal, scr);
}
/* small games */
function quizRun(e, make, n, win, seq) {
  let c = 0,
    no = 0;
  const b = el('<div></div>');
  e.append(b);
  const nx = () => {
    const q = make();
    b.innerHTML = `<p class="mut" style="margin-top:10px">${c} of ${n} right</p><p style="font-size:18px;margin-top:6px"><b>${md(q.q)}</b></p><div class="opt">${mix(
      q.o,
    )
      .map((o) => `<button>${esc(o)}</button>`)
      .join('')}</div><p style="margin-top:10px" aria-live="polite"></p>`;
    b.querySelectorAll('button').forEach(
      (x) =>
        (x.onclick = () => {
          if (b.dataset.d) return;
          const p = b.lastElementChild;
          if (x.textContent == q.a) {
            x.className = 'y';
            c++;
            p.textContent = q.y || 'Right.';
          } else {
            x.className = 'n';
            no++;
            [...b.querySelectorAll('button')].find((y) => y.textContent == q.a).className = 'y';
            p.textContent = (q.y || '') + ' Look at the green one.';
          }
          b.dataset.d = 1;
          setTimeout(
            () => {
              delete b.dataset.d;
              if (!b.isConnected) return;
              if (c >= n) {
                b.innerHTML = `<p style="margin-top:12px"><b>${n} right.</b> ${no ? no + ' wrong on the way.' : 'No mistake.'}</p><button style="margin-top:10px">Play again</button>`;
                b.querySelector('button').onclick = () => {
                  c = no = 0;
                  nx();
                };
                win && win(no);
              } else nx();
            },
            x.className == 'y' ? 650 : 2600,
          );
        }),
    );
  };
  nx();
}
const ri = (n) => Math.floor(Math.random() * n),
  I = (n) => [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
function subQ() {
  const p = [24, 25, 26, 27, 28][ri(5)],
    z = 2 ** (32 - p),
    h = ((192 << 24) | (168 << 16) | (ri(5) << 8) | (1 + ri(253))) >>> 0,
    net = (h - (h % z)) >>> 0,
    bc = net + z - 1,
    t = ri(3),
    A = t == 0 ? String(z - 2) : t == 1 ? I(net) : I(bc);
  const W =
    t == 0
      ? [z, z / 2 - 2, z * 2 - 2, z - 1].map(String)
      : t == 1
        ? [I(bc), I(net + 1), I(net >= z ? net - z : net + z), I(net + z)]
        : [I(net), I(bc - 1), I(bc + 1), I(net + z * 2 - 1)];
  return {
    q:
      t == 0
        ? `How many usable addresses has a /${p}?`
        : t == 1
          ? `What is the network address of ${I(h)}/${p}?`
          : `What is the broadcast address of ${I(h)}/${p}?`,
    a: A,
    o: [A, ...[...new Set(W)].filter((x) => x != A).slice(0, 3)],
    y: `A /${p} has ${z} addresses, so blocks start at multiples of ${z == 256 ? '256 (one per street)' : z}.`,
  };
}
const rw = (m) => [...m].map((d) => (d & 4 ? 'r' : '-') + (d & 2 ? 'w' : '-') + (d & 1 ? 'x' : '-')).join('');
function modQ() {
  const L = ['600', '640', '644', '700', '750', '755', '660', '664', '400', '777', '666', '711'],
    m = L[ri(L.length)],
    o = mix(L.filter((x) => x != m)).slice(0, 3);
  return ri(2)
    ? {
        q: `Which number is \`${rw(m)}\`?`,
        a: m,
        o: [m, ...o],
        y: 'Read 4, write 2, run 1, for owner, group, others.',
      }
    : {
        q: `Which rights are \`${m}\`?`,
        a: rw(m),
        o: [rw(m), ...o.map(rw)],
        y: 'Read 4, write 2, run 1, for owner, group, others.',
      };
}
const PORT = [
  ['20-21', 'FTP'],
  ['22', 'SSH'],
  ['23', 'Telnet'],
  ['25', 'SMTP mail'],
  ['53', 'DNS'],
  ['80', 'HTTP'],
  ['110', 'POP3 mail'],
  ['143', 'IMAP mail'],
  ['443', 'HTTPS'],
  ['445', 'SMB file sharing'],
  ['3306', 'MySQL'],
  ['3389', 'Remote desktop'],
  ['5432', 'Postgres'],
  ['6379', 'Redis'],
];
function sniff(e, win) {
  const did = {};
  e.append(
    el(
      '<label style="margin-top:12px">Your message<input id="sn" value="My password is mango77" maxlength="80"></label>',
    ),
  );
  const b = el(
      '<div class="row" style="margin-top:10px"><button>Send with HTTP</button><button class="go">Send with HTTPS</button></div>',
    ),
    o = el('<pre class="out" aria-live="polite">The stranger on the Wi-Fi is waiting.</pre>');
  e.append(b, o);
  const [h, s] = b.children,
    t = () => e.querySelector('input').value || 'hello';
  h.onclick = () => {
    did.h = 1;
    o.textContent =
      'The stranger sees:\n\nPOST /login HTTP/1.1\nHost: shop.example\n\n' +
      t() +
      '\n\nEvery word is readable, and he could change it on the way.';
    did.s && win?.();
  };
  s.onclick = () => {
    did.s = 1;
    const a = new Uint8Array(t().length + 29);
    crypto.getRandomValues(a);
    o.textContent =
      'The stranger sees:\n\nTLS 1.3 to shop.example, port 443\n' +
      [...a].map((x) => x.toString(16).padStart(2, '0')).join(' ') +
      '\n\nHe knows which site you visit and about how much you sent. Nothing more.';
    did.h && win?.();
  };
}
const GAME = {
  order(e, g, id, win) {
    const m = (MEM[id] ??= {
        o: mix(
          g.a.map((_, i) => i),
          seed(id),
        ),
        n: 0,
      }),
      code = /[$[#]|git /.test(g.a.join());
    const l = el(`<ol class="sorted ${code ? 'mono' : ''}"></ol>`),
      p = el(`<div class="pick ${code ? 'mono' : ''}"></div>`),
      h = el('<p class="mut" style="margin-top:10px">Tap the first step, then the next one.</p>');
    e.append(h, l, p);
    const d = () => {
      l.innerHTML = g.a
        .slice(0, m.n)
        .map((x) => `<li>${esc(x)}</li>`)
        .join('');
      p.innerHTML = '';
      m.o
        .filter((i) => i >= m.n)
        .forEach((i) => {
          const b = document.createElement('button');
          b.textContent = g.a[i];
          b.onclick = () => {
            if (i == m.n) {
              m.n++;
              d();
              if (m.n == g.a.length) win();
            } else {
              miss(b);
              h.textContent = 'Not this one yet. What must happen before it?';
            }
          };
          p.append(b);
        });
      if (m.n == g.a.length) {
        h.textContent = '';
        p.append(
          Object.assign(document.createElement('button'), {
            textContent: 'Play again',
            onclick: () => {
              m.n = 0;
              m.o = mix(m.o);
              d();
            },
          }),
        );
      }
    };
    d();
  },
  match(e, g, id, win) {
    const c = el('<div class="cols"><div></div><div></div></div>'),
      [A, B] = c.children;
    let s = null,
      n = 0;
    e.append(
      el('<p class="mut" style="margin-top:8px">Tap one on the left, then its partner on the right.</p>'),
      c,
    );
    mix(g.p).forEach(([a, b]) => {
      const x = document.createElement('button');
      x.textContent = a;
      x.onclick = () => {
        if (x.classList.contains('y')) return;
        s?.removeAttribute('data-sel');
        s = x;
        x.dataset.sel = '';
        x.p = b;
      };
      A.append(x);
    });
    mix(g.p, 7).forEach(([a, b]) => {
      const y = document.createElement('button');
      y.textContent = b;
      y.onclick = () => {
        if (y.classList.contains('y')) return;
        if (!s) return miss(y);
        if (s.p == b) {
          s.className = y.className = 'y';
          s.removeAttribute('data-sel');
          s = null;
          if (++n == g.p.length) win();
        } else miss(y);
      };
      B.append(y);
    });
  },
  spot(e, g, id, win) {
    const b = el('<div class="opt mono"></div>'),
      c = el(
        '<div style="margin-top:12px"><button class="go">Check</button><p style="margin-top:10px" aria-live="polite"></p></div>',
      );
    g.x.forEach(([t]) => {
      const x = document.createElement('button');
      x.textContent = t;
      x.setAttribute('aria-pressed', 'false');
      x.onclick = () => {
        const o = x.toggleAttribute('data-sel');
        x.setAttribute('aria-pressed', o);
      };
      b.append(x);
    });
    e.append(b, c);
    c.firstChild.onclick = () => {
      const L = [...b.children],
        w = L.filter((x, i) => x.hasAttribute('data-sel') != !!g.x[i][1]).length;
      c.lastChild.textContent = w
        ? `${w} ${w == 1 ? 'line is' : 'lines are'} not right yet. Look again.`
        : g.y;
      if (!w) win();
    };
  },
  subnet(e, g, id, win) {
    quizRun(e, subQ, g.n, win);
  },
  sniff(e, g, id, win) {
    sniff(e, win);
  },
  term(e, g, id, win) {
    termBox(e, g, id, win);
  },
  py(e, g, id, win) {
    pyBox(e, g.c, id, g, win);
  },
  sql(e, g, id, win) {
    sqlBox(e, g.c, id, g, win);
  },
  web(e, g, id, win) {
    webBox(e, g.c, id, g, win);
  },
  regex(e, g, id, win) {
    const t = el(
        '<label style="margin-top:12px">Your pattern<input id="rx" spellcheck="false" autocapitalize="off" autocomplete="off" style="font-family:ui-monospace,Consolas,monospace" placeholder="\\d+"></label>',
      ),
      b = el('<div style="margin-top:12px"></div>'),
      m = el('<p style="margin-top:10px" aria-live="polite"></p>');
    e.append(t, b, m);
    const i = t.querySelector('input');
    i.value = R(id).cd || '';
    let done = 0;
    const d = () => {
      let r = null,
        er = '';
      try {
        r = i.value ? new RegExp(i.value, 'g') : null;
      } catch (x) {
        er = 'This pattern is not finished yet.';
      }
      let w = 0;
      const L = (a, c) =>
        a
          .map((s) => {
            let h = '',
              p = 0,
              n = 0,
              hit = '';
            if (r) {
              r.lastIndex = 0;
              for (const q of s.matchAll(r)) {
                if (!q[0]) continue;
                n++;
                hit = q[0];
                h += esc(s.slice(p, q.index)) + '<mark>' + esc(q[0]) + '</mark>';
                p = q.index + q[0].length;
              }
            }
            const full = (s.match(new RegExp(g.p || '\\d+\\.\\d+\\.\\d+\\.\\d+')) || [])[0];
            if (c ? n != 1 || hit != full : n) w++;
            return `<div class="rx ${c ? '' : 'x'}">${h + esc(s.slice(p))}</div>`;
          })
          .join('');
      b.innerHTML = L(g.y, 1) + L(g.x, 0);
      m.textContent =
        er ||
        (r
          ? w
            ? `${w} ${w == 1 ? 'line does' : 'lines do'} not fit yet. ${g.p ? 'The whole key' : 'The whole address'} must be marked.`
            : 'Every line fits.'
          : '');
      if (r && !w && !done) {
        done = 1;
        win();
      }
    };
    i.oninput = () => {
      put(id, { cd: i.value.slice(0, 300) });
      d();
    };
    d();
  },
  hash(e, g, id, win) {
    const t = el(
        '<label style="margin-top:12px">An invented password<input id="hs" value="password" maxlength="60" autocomplete="off"></label>',
      ),
      b = el('<div class="row mono" style="margin-top:12px;gap:4px"></div>'),
      m = el(
        '<p style="margin-top:12px" aria-live="polite">Click the part that may leave your computer.</p>',
      );
    e.append(t, b, m);
    const i = t.querySelector('input');
    const d = async () => {
      if (!crypto.subtle) {
        m.textContent =
          'Your browser does not allow hashing here. Open the page over HTTPS or as a file in Chrome.';
        return;
      }
      const h = [...new Uint8Array(await crypto.subtle.digest('SHA-1', new TextEncoder().encode(i.value)))]
        .map((x) => x.toString(16).padStart(2, '0'))
        .join('')
        .toUpperCase();
      b.innerHTML = '';
      [h.slice(0, 5), h.slice(5)].forEach((x, j) => {
        const q = document.createElement('button');
        q.textContent = x;
        q.style.cssText = 'overflow-wrap:anywhere;font-family:ui-monospace,Consolas,monospace';
        q.onclick = () => {
          if (j) {
            miss(q);
            m.textContent = 'With these 35 characters someone could find your password. They stay at home.';
          } else {
            q.style.borderColor = 'var(--g)';
            m.textContent =
              'Right. Hundreds of passwords share ' + x + '. The service cannot know which one is yours.';
            win();
          }
        };
        b.append(q);
      });
    };
    i.oninput = d;
    d();
  },
};
const FREE = {
  terminal: (e) => termBox(e),
  python: (e) => pyBox(e, '# Count to five, then change it\nfor i in range(1, 6):\n    print("try", i)\n'),
  sql: (e) =>
    sqlBox(
      e,
      'SELECT users.name, logins.ip, logins.hour\nFROM logins\nJOIN users ON users.id = logins.user_id\nWHERE logins.ok = 0\nORDER BY logins.hour;',
    ),
  web: (e) =>
    webBox(
      e,
      '<h2>Two boxes</h2>\n<p id="a"></p>\n<p id="b"></p>\n<script>\nconst text = "<img src=x onerror=alert(1)>"\ndocument.querySelector("#a").textContent = text\ndocument.querySelector("#b").innerHTML = text\n<\/script>',
    ),
  wifi: (e) => {
    e.append(
      el('<p>You sit in a café. Someone on the same Wi-Fi is listening. Send a message in both ways.</p>'),
    );
    sniff(e);
  },
  subnet: (e) => quizRun(e, subQ, 10),
  chmod: (e) => quizRun(e, modQ, 10),
  ports(e) {
    const go = () => {
      e.innerHTML = '';
      let t0 = Date.now(),
        L = mix(PORT),
        i = 0;
      const q = () => {
        const [p, s] = L[i++ % L.length],
          o = mix(PORT.filter((x) => x[0] != p)).slice(0, 3);
        return i % 2
          ? { q: `Port ${p}`, a: s, o: [s, ...o.map((x) => x[1])] }
          : { q: s, a: p, o: [p, ...o.map((x) => x[0])] };
      };
      quizRun(e, q, 10, () => {
        const s = Math.round((Date.now() - t0) / 1000),
          b = R('play').ports;
        if (!b || s < b) put('play', { ports: s });
        const p = el(
          `<p style="margin-top:10px"><b>${s} seconds.</b> ${!b || s < b ? 'This is your best time.' : 'Your best is ' + b + '.'}</p>`,
        );
        e.append(p);
        t0 = Date.now();
        e.querySelector('button').onclick = go;
      });
    };
    e.append(
      el('<p>Ten right answers against the clock. A wrong answer costs you time.</p>'),
      Object.assign(el('<button class="go" style="margin-top:12px">Start</button>'), { onclick: go }),
    );
  },
};
