/* The practice terminal: an invented Linux server in memory. It never touches your real computer.
   Term() makes a new one, MIS holds the check for each mission. */
/* ---- practice terminal: an invented Linux, nothing leaves the page ---- */
const AUTH = (() => {
  const o = [],
    u = ['root', 'root', 'admin', 'root', 'test', 'root', 'oracle', 'root'];
  let s = 1;
  const p = (t, x) => o.push('Dec 25 ' + t + ' shop sshd[' + (800 + s++) + ']: ' + x);
  p('00:41:09', 'Failed password for sana from 192.168.1.31 port 51002 ssh2');
  p('00:41:20', 'Accepted password for sana from 192.168.1.31 port 51004 ssh2');
  for (let i = 0; i < 14; i++)
    p(
      '02:1' + Math.floor(i / 6) + ':' + String(10 + ((i * 3) % 50)).padStart(2, '0'),
      'Failed password for ' + u[i % 8] + ' from 203.0.113.9 port ' + (40100 + i) + ' ssh2',
    );
  for (let i = 0; i < 5; i++)
    p('02:4' + i + ':05', 'Failed password for root from 198.51.100.23 port ' + (33000 + i) + ' ssh2');
  p('03:12:44', 'Accepted password for backup from 203.0.113.9 port 40188 ssh2');
  for (let i = 0; i < 2; i++)
    p('08:5' + (5 + i) + ':17', 'Failed password for ali from 192.168.1.20 port ' + (52000 + i) + ' ssh2');
  p('08:58:02', 'Accepted publickey for ali from 192.168.1.20 port 52010 ssh2');
  return o.join('\n') + '\n';
})();
function Term() {
  const D = (c = {}, o = 'student', m = '755') => ({ d: 1, c, o, g: o, m }),
    F = (t = '', o = 'student', m = '644', g = o) => ({ t, o, g, m });
  const fs = D(
    {
      home: D(
        {
          student: D({
            'notes.txt': F('Learn one thing a day.\n'),
            '.secret': F(
              'You found a hidden file. Settings and keys often live in files like this.\n',
              'student',
              '600',
            ),
            'salary.csv': F('name,salary\nali,90000\nsana,140000\n', 'student', '666'),
            'run.sh': F('#!/bin/bash\necho "It runs"\n', 'student', '644'),
            'old.tmp': F('junk\n'),
            logs: D({
              'auth.log': F(AUTH),
              'web.log': F(
                '10.0.0.5 GET / 200\n10.0.0.5 GET /admin 403\n203.0.113.9 GET /wp-login.php 404\n203.0.113.9 GET /.env 404\n10.0.0.7 GET /notes 200\n',
              ),
              'readme.txt': F('These logs are invented. Use them to practise.\n'),
            }),
            etc: D({
              'app.conf': F('debug=false\n'),
              'sshd.conf': F('PasswordAuthentication yes\n'),
              'old.conf.bak': F('x\n'),
            }),
            maze: D({
              a: D({ b: D({ 'nothing.txt': F('not here\n') }) }),
              c: D({ d: D({ e: D({ 'flag.txt': F('FLAG{small_tools_find_big_things}\n') }) }) }),
            }),
          }),
          sana: D({ 'private.txt': F('Only for Sana.\n', 'sana', '600') }, 'sana', '700'),
        },
        'root',
      ),
      etc: D({ hostname: F('shop\n', 'root') }, 'root'),
      root: D({}, 'root', '700'),
      tmp: D({}, 'root', '777'),
      var: D({ log: D({}, 'root') }, 'root'),
    },
    'root',
  );
  const T = {
    fs,
    cwd: '/home/student',
    users: {
      root: { id: 0, g: ['root'] },
      student: { id: 1000, g: ['student', 'sudo'] },
      sana: { id: 1001, g: ['sana', 'accounts'] },
      ali: { id: 1002, g: ['ali'] },
    },
    groups: ['root', 'sudo', 'student', 'sana', 'ali', 'accounts'],
    svc: { ssh: { run: 1, en: 1 }, telnet: { run: 1, en: 1 }, nginx: { run: 1, en: 1 } },
    hist: [],
    h: '',
    out: '',
    su: 0,
  };
  const norm = (p) => {
    if (p === '~' || p.startsWith('~/')) p = '/home/student' + p.slice(1);
    const a = p[0] == '/' ? [] : T.cwd.split('/').filter(Boolean);
    for (const x of p.split('/')) {
      if (!x || x == '.') continue;
      x == '..' ? a.pop() : a.push(x);
    }
    return '/' + a.join('/');
  };
  const get = (T.get = (p) => {
    let n = fs;
    for (const x of norm(p).split('/').filter(Boolean)) {
      if (!n.d || !Object.hasOwn(n.c, x)) return null;
      n = n.c[x];
    }
    return n;
  });
  const split = (p) => {
    const q = norm(p),
      i = q.lastIndexOf('/');
    return [get(q.slice(0, i) || '/'), q.slice(i + 1)];
  };
  const can = (n, b) => {
    if (T.su) return true;
    const m = n.m.slice(-3),
      i = n.o == 'student' ? 0 : T.users.student.g.includes(n.g) ? 1 : 2;
    return !!(+m[i] & b);
  };
  const bits = (n) =>
    (n.d ? 'd' : '-') +
    [...n.m.slice(-3)].map((x) => (x & 4 ? 'r' : '-') + (x & 2 ? 'w' : '-') + (x & 1 ? 'x' : '-')).join('');
  const E = (m) => {
    throw m;
  };
  const rd = (p) => {
    const n = get(p);
    if (!n) E(p + ': No such file or directory');
    if (n.d) E(p + ': Is a directory');
    if (!can(n, 4)) E(p + ': Permission denied');
    return n.t;
  };
  const wr = (p, t, add) => {
    const [d, n] = split(p);
    if (!d || !d.d) E(p + ': No such file or directory');
    const x = d.c[n];
    if (x) {
      if (x.d) E(p + ': Is a directory');
      if (!can(x, 2)) E(p + ': Permission denied');
      x.t = add ? x.t + t : t;
    } else {
      if (!can(d, 2)) E(p + ': Permission denied');
      d.c[n] = F(t, T.su ? 'root' : 'student');
    }
  };
  const lines = (t) => {
      const a = t.split('\n');
      if (a.at(-1) === '') a.pop();
      return a;
    },
    J = (a) => (a.length ? a.join('\n') + '\n' : '');
  const glob = (w) => {
    if (!/[*?]/.test(w)) return [w];
    const i = w.lastIndexOf('/'),
      dir = i < 0 ? '.' : w.slice(0, i) || '/',
      re = G(w.slice(i + 1)),
      n = get(dir);
    if (!n || !n.d) return [w];
    const m = Object.keys(n.c)
      .filter((k) => re.test(k) && (k[0] != '.' || w[i + 1] == '.'))
      .sort();
    return m.length ? m.map((k) => (i < 0 ? k : w.slice(0, i + 1) + k)) : [w];
  };
  const G = (p) =>
    new RegExp(
      '^' +
        p
          .replace(/[.+^${}()|[\]\\]/g, '\\$&')
          .replace(/\*/g, '.*')
          .replace(/\?/g, '.') +
        '$',
    );
  const clone = (n) =>
    n.d ? { ...n, c: Object.fromEntries(Object.entries(n.c).map(([k, v]) => [k, clone(v)])) } : { ...n };
  const opt = (a, withv = '') => {
    const f = {},
      r = [];
    for (let i = 0; i < a.length; i++) {
      const x = a[i];
      if (/^-\d+$/.test(x)) {
        f.n = x.slice(1);
        continue;
      }
      if (x[0] == '-' && x[1] != '-' && x.length > 1) {
        for (let j = 1; j < x.length; j++) {
          if (withv.includes(x[j])) {
            f[x[j]] = x.slice(j + 1) || a[++i];
            break;
          }
          f[x[j]] = 1;
        }
      } else if (x.startsWith('--')) {
        const [k, v] = x.slice(2).split('=');
        f[k] = v ?? 1;
        if (k == 'since' && v == null) f.since = a[++i];
      } else r.push(x);
    }
    return [f, r];
  };
  const inp = (r, s) => (r.length ? r.map(rd).join('') : (s ?? E('Give me a file name, or use a pipe.')));
  const MAN = {
    ls: 'list files. -l long, -a hidden too',
    cd: 'change folder. cd .. goes up',
    cat: 'show a file',
    grep: 'find lines with a word. -i ignore case, -v invert, -c count, -r folders',
    find: 'find files. find . -name "*.txt"',
    chmod: 'change rights. chmod 640 file, chmod u+x file',
    chown: 'change owner. sudo chown user:group file',
    sort: 'sort lines. -n by number, -r reverse',
    uniq: 'join equal neighbours. -c counts them',
    awk: "print one word of each line. awk '{print $1}'",
    cut: "cut columns. cut -d' ' -f1",
    head: 'first lines. -n 3',
    tail: 'last lines. -n 3',
    wc: 'count. -l lines',
    journalctl: 'read the log. -u ssh, -n 5',
    systemctl: 'services. status, start, stop, enable, disable',
    useradd: 'new user. sudo useradd -m name',
    usermod: 'change user. sudo usermod -aG group name',
    id: 'user, number and groups',
    ps: 'processes. ps aux',
  };
  const C = {
    pwd: () => T.cwd + '\n',
    whoami: () => (T.su ? 'root' : 'student') + '\n',
    hostname: () => 'shop\n',
    date: () => new Date().toString() + '\n',
    uname: () => 'Linux shop 6.12.0 x86_64 GNU/Linux\n',
    clear: () => {
      T.cls = 1;
      return '';
    },
    history: () => J(T.hist.map((x, i) => String(i + 1).padStart(4) + '  ' + x)),
    true: () => '',
    help: () =>
      'Commands here: pwd ls cd cat mkdir touch cp mv rm echo head tail wc sort uniq grep find awk cut\nchmod chown whoami id useradd usermod ps systemctl journalctl history clear man\nJoin them with |  and write to a file with >  or >>.  Try: man grep\n',
    man: (a) =>
      MAN[a[0]]
        ? a[0] + ': ' + MAN[a[0]] + '\n'
        : E('No short manual for ' + (a[0] || 'nothing') + '. Try help.'),
    echo: (a) => {
      const e = a[0] == '-n';
      return (e ? a.slice(1) : a).join(' ') + (e ? '' : '\n');
    },
    cd: (a) => {
      const p = a[0] || '~',
        n = get(p);
      if (!n) E('cd: ' + p + ': No such file or directory');
      if (!n.d) E('cd: ' + p + ': Not a directory');
      if (!can(n, 1)) E('cd: ' + p + ': Permission denied');
      T.cwd = norm(p);
      return '';
    },
    ls: (a) => {
      const [f, r] = opt(a),
        out = [],
        L = r.length ? r : ['.'];
      const row = (k, n) =>
        f.l
          ? bits(n) +
            ' 1 ' +
            n.o.padEnd(8) +
            n.g.padEnd(9) +
            String(n.d ? 4096 : n.t.length).padStart(5) +
            ' Dec 25 10:00 ' +
            k
          : k;
      const files = L.filter((p) => {
        const n = get(p);
        if (!n) E("ls: cannot access '" + p + "': No such file or directory");
        return !n.d || f.d;
      });
      files.forEach((p) => out.push(row(p, get(p))));
      L.filter((p) => !files.includes(p)).forEach((p) => {
        const n = get(p);
        if (!can(n, 4)) E("ls: cannot open '" + p + "': Permission denied");
        if (L.length > 1) out.push(p + ':');
        let k = Object.keys(n.c).sort((x, y) => x.replace('.', '').localeCompare(y.replace('.', '')));
        if (!f.a && !f.A) k = k.filter((x) => x[0] != '.');
        const all = k.map((x) => [x, n.c[x]]);
        if (f.a) {
          all.unshift(['.', n], ['..', n]);
        }
        f.l
          ? out.push('total ' + all.length * 4, ...all.map(([x, m]) => row(x, m)))
          : all.length && out.push(all.map(([x, m]) => x + (m.d ? '/' : '')).join('  '));
      });
      return J(out);
    },
    cat: (a, s) => inp(opt(a)[1], s),
    mkdir: (a) => {
      const [f, r] = opt(a);
      if (!r.length) E('mkdir: give a name');
      for (const p of r) {
        if (get(p)) {
          if (f.p) continue;
          E("mkdir: cannot create '" + p + "': File exists");
        }
        if (f.p) {
          let q = '';
          for (const x of norm(p).split('/').filter(Boolean)) {
            q += '/' + x;
            if (!get(q)) {
              const [d, n] = split(q);
              if (!can(d, 2)) E('mkdir: Permission denied');
              d.c[n] = D();
            }
          }
          continue;
        }
        const [d, n] = split(p);
        if (!d || !d.d) E("mkdir: cannot create '" + p + "': No such file or directory");
        if (!can(d, 2)) E("mkdir: cannot create '" + p + "': Permission denied");
        d.c[n] = D();
      }
      return '';
    },
    touch: (a) => {
      for (const p of a) if (!get(p)) wr(p, '');
      return '';
    },
    cp: (a) => {
      const [f, r] = opt(a);
      if (r.length < 2) E('cp: give from and to');
      const to = r.pop(),
        t = get(to);
      for (const p of r) {
        const n = get(p);
        if (!n) E("cp: cannot stat '" + p + "': No such file or directory");
        if (n.d && !f.r && !f.R) E("cp: -r not given, leaving out '" + p + "'");
        if (!can(n, 4)) E("cp: '" + p + "': Permission denied");
        const [d, k] = t && t.d ? [t, norm(p).split('/').pop()] : split(to);
        if (!d || !d.d) E("cp: '" + to + "': No such file or directory");
        if (!can(d, 2)) E('cp: Permission denied');
        d.c[k] = Object.assign(clone(n), { o: 'student', g: 'student' });
      }
      return '';
    },
    mv: (a) => {
      const r = opt(a)[1];
      if (r.length < 2) E('mv: give from and to');
      const to = r.pop(),
        t = get(to);
      for (const p of r) {
        const n = get(p),
          [sd, sk] = split(p);
        if (!n) E("mv: cannot stat '" + p + "': No such file or directory");
        const [d, k] = t && t.d ? [t, sk] : split(to);
        if (!d || !d.d) E("mv: '" + to + "': No such file or directory");
        if (!can(d, 2) || !can(sd, 2)) E('mv: Permission denied');
        if (norm(to + (t && t.d ? '/' + sk : '')) == norm(p))
          E("mv: '" + p + "' and '" + to + "' are the same file");
        delete sd.c[sk];
        d.c[k] = n;
      }
      return '';
    },
    rm: (a) => {
      const [f, r] = opt(a);
      if (!r.length) E('rm: give a name');
      for (const p of r) {
        const n = get(p);
        if (!n) {
          if (f.f) continue;
          E("rm: cannot remove '" + p + "': No such file or directory");
        }
        if (n.d && !f.r && !f.R) E("rm: cannot remove '" + p + "': Is a directory");
        if (['/', '/home', '/home/student'].includes(norm(p)))
          E('rm: this practice terminal protects your home folder. A real one would not.');
        const [d, k] = split(p);
        if (!can(d, 2)) E("rm: cannot remove '" + p + "': Permission denied");
        delete d.c[k];
      }
      return '';
    },
    head: (a, s) => {
      const [f, r] = opt(a, 'n');
      return J(lines(inp(r, s)).slice(0, +(f.n ?? 10)));
    },
    tail: (a, s) => {
      const [f, r] = opt(a, 'n');
      const k = +(f.n ?? 10);
      return k ? J(lines(inp(r, s)).slice(-k)) : '';
    },
    wc: (a, s) => {
      const [f, r] = opt(a),
        t = inp(r, s),
        l = lines(t).length,
        w = t.split(/\s+/).filter(Boolean).length;
      return (
        (f.l ? l : f.w ? w : f.c ? t.length : l + ' ' + w + ' ' + t.length) + (r[0] ? ' ' + r[0] : '') + '\n'
      );
    },
    sort: (a, s) => {
      const [f, r] = opt(a);
      let l = lines(inp(r, s));
      l.sort(
        f.n
          ? (x, y) => (parseFloat(x) || 0) - (parseFloat(y) || 0) || (x < y ? -1 : 1)
          : (x, y) => (x < y ? -1 : x > y ? 1 : 0),
      );
      if (f.r) l.reverse();
      if (f.u) l = [...new Set(l)];
      return J(l);
    },
    uniq: (a, s) => {
      const [f, r] = opt(a),
        o = [];
      for (const x of lines(inp(r, s))) {
        const k = o.at(-1);
        k && k[0] === x ? k[1]++ : o.push([x, 1]);
      }
      return J(
        (f.d ? o.filter((x) => x[1] > 1) : o).map(([x, n]) => (f.c ? String(n).padStart(7) + ' ' + x : x)),
      );
    },
    grep: (a, s) => {
      const [f, r] = opt(a, 'e');
      const p = f.e ?? r.shift();
      if (p == null) E('grep: give a word');
      let re;
      try {
        re = new RegExp(
          f.F ? p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') : p.replace(/\\\|/g, '|'),
          f.i ? 'i' : '',
        );
      } catch (e) {
        E('grep: this pattern is not valid');
      }
      let src = [];
      if (f.r || f.R) {
        const go = (q, n) =>
          n.d ? Object.keys(n.c).forEach((k) => go(q + '/' + k, n.c[k])) : can(n, 4) && src.push([q, n.t]);
        (r.length ? r : ['.']).forEach((q) =>
          go(q, get(q) || E('grep: ' + q + ': No such file or directory')),
        );
      } else src = r.length ? r.map((q) => [q, rd(q)]) : [['', s ?? E('grep: give a file, or use a pipe')]];
      const o = [];
      for (const [q, t] of src) {
        const m = lines(t)
            .map((x, i) => [x, i + 1])
            .filter(([x]) => re.test(x) != !!f.v),
          pre = src.length > 1 ? q + ':' : '';
        if (f.c) o.push(pre + m.length);
        else if (f.l) {
          if (m.length) o.push(q);
        } else m.forEach(([x, i]) => o.push(pre + (f.n ? i + ':' : '') + x));
      }
      return J(o);
    },
    find: (a) => {
      const st = a[0] && a[0][0] != '-' ? a.shift() : '.',
        o = [];
      let nm, ty, ic;
      for (let i = 0; i < a.length; i++) {
        if (a[i] == '-name' || a[i] == '-iname') {
          ic = a[i] == '-iname';
          nm = G(a[++i] || '');
          if (ic) nm = new RegExp(nm.source, 'i');
        } else if (a[i] == '-type') ty = a[++i];
        else E('find: this practice terminal knows -name and -type');
      }
      const n = get(st);
      if (!n) E("find: '" + st + "': No such file or directory");
      const go = (p, k, x) => {
        if ((!nm || nm.test(k)) && (!ty || (ty == 'd') == !!x.d)) o.push(p);
        if (x.d) {
          if (!can(x, 4)) {
            o.push("find: '" + p + "': Permission denied");
            return;
          }
          Object.keys(x.c)
            .sort()
            .forEach((c) => go((p == '/' ? '' : p) + '/' + c, c, x.c[c]));
        }
      };
      go(st, st.split('/').pop(), n);
      return J(o);
    },
    awk: (a, s) => {
      const [f, r] = opt(a, 'F'),
        pr = r.shift() || '',
        m = /^\s*(?:\/(.+)\/)?\s*\{\s*print\s*(.*?)\s*;?\s*\}\s*$/.exec(pr);
      if (!m) E("awk: here only the form awk '{print $1}' works");
      const sep = f.F || null;
      return J(
        lines(inp(r, s))
          .filter((x) => !m[1] || new RegExp(m[1]).test(x))
          .map((x) => {
            const w = sep ? x.split(sep) : x.trim().split(/\s+/);
            return (m[2] || '$0')
              .split(',')
              .map((t) => t.trim())
              .map((t) =>
                /^".*"$/.test(t)
                  ? t.slice(1, -1)
                  : t == '$0'
                    ? x
                    : t == '$NF'
                      ? (w.at(-1) ?? '')
                      : /^\$\d+$/.test(t)
                        ? (w[+t.slice(1) - 1] ?? '')
                        : /^\$\(NF-(\d+)\)$/.test(t)
                          ? (w[w.length - 1 - +/\d+/.exec(t)[0]] ?? '')
                          : t == 'NF'
                            ? w.length
                            : E('awk: I do not understand ' + t),
              )
              .join(' ');
          }),
      );
    },
    cut: (a, s) => {
      const [f, r] = opt(a, 'df');
      const d = f.d ?? '\t',
        k = String(f.f ?? E('cut: tell me the field with -f'))
          .split(',')
          .map(Number);
      return J(
        lines(inp(r, s)).map((x) => {
          const w = x.split(d);
          return k.map((i) => w[i - 1] ?? '').join(d);
        }),
      );
    },
    chmod: (a) => {
      const r = a.filter((x) => x != '-R'),
        m = r.shift();
      if (!m || !r.length) E('chmod: give rights and a file');
      for (const p of r) {
        const n = get(p);
        if (!n) E("chmod: cannot access '" + p + "': No such file or directory");
        if (!T.su && n.o != 'student') E("chmod: changing rights of '" + p + "': Operation not permitted");
        if (/^0?[0-7]{3}$/.test(m)) n.m = m.slice(-3);
        else {
          const x = /^([ugoa]*)([+\-=])([rwx]+)$/.exec(m);
          if (!x) E('chmod: invalid mode: ' + m);
          const v = [...x[3]].reduce((s, c) => s | { r: 4, w: 2, x: 1 }[c], 0),
            w = x[1] && !x[1].includes('a') ? x[1] : 'ugo';
          n.m = [...n.m.slice(-3)]
            .map((d, i) => (w.includes('ugo'[i]) ? (x[2] == '+' ? d | v : x[2] == '-' ? d & ~v : v) : +d))
            .join('');
        }
      }
      return '';
    },
    chown: (a) => {
      const r = a.filter((x) => x != '-R'),
        w = r.shift();
      if (!w || !r.length) E('chown: give owner and file');
      if (!T.su) E("chown: changing owner of '" + r[0] + "': Operation not permitted");
      const [u, g] = w.split(':');
      if (u && !T.users[u]) E("chown: invalid user: '" + u + "'");
      if (g && !T.groups.includes(g)) E("chown: invalid group: '" + g + "'");
      for (const p of r) {
        const n = get(p);
        if (!n) E("chown: cannot access '" + p + "': No such file or directory");
        if (u) n.o = u;
        if (g) n.g = g;
      }
      return '';
    },
    id: (a) => {
      const u = a[0] || (T.su ? 'root' : 'student'),
        x = T.users[u];
      if (!x) E("id: '" + u + "': no such user");
      const g = (n) => (n == 'root' ? 0 : 1000 + T.groups.indexOf(n)) + '(' + n + ')';
      return 'uid=' + x.id + '(' + u + ') gid=' + g(x.g[0]) + ' groups=' + x.g.map(g).join(',') + '\n';
    },
    groups: (a) => {
      const x = T.users[a[0] || 'student'];
      return x ? x.g.join(' ') + '\n' : E('groups: no such user');
    },
    useradd: (a) => {
      const u = opt(a, 'sG')[1][0];
      if (!T.su) E('useradd: Permission denied. Borrow power with sudo.');
      if (!u) E('useradd: give a name');
      if (T.users[u]) E("useradd: user '" + u + "' already exists");
      T.users[u] = { id: 1000 + Object.keys(T.users).length, g: [u] };
      T.groups.push(u);
      if (a.some((x) => /^-\w*m/.test(x))) fs.c.home.c[u] = D({}, u, '700');
      return '';
    },
    usermod: (a) => {
      if (!T.su) E('usermod: Permission denied. Borrow power with sudo.');
      const ap = a.some((x) => /^-\w*a/.test(x)),
        i = a.findIndex((x) => /^-\w*G$/.test(x));
      if (i < 0) E('usermod: use -aG group user');
      const g = a[i + 1],
        u = a.filter((x, j) => x[0] != '-' && j != i + 1)[0];
      if (!T.users[u]) E("usermod: user '" + u + "' does not exist");
      for (const q of (g || '').split(','))
        if (!T.groups.includes(q)) E("usermod: group '" + q + "' does not exist");
      T.users[u].g = ap
        ? [...new Set([...T.users[u].g, ...g.split(',')])]
        : [T.users[u].g[0], ...g.split(',')];
      return '';
    },
    ps: () =>
      J([
        'USER       PID %CPU %MEM COMMAND',
        'root         1  0.0  0.4 /sbin/init',
        ...Object.entries(T.svc)
          .filter(([, s]) => s.run)
          .map(
            ([k], i) =>
              'root      ' +
              (410 + i * 37) +
              '  0.0  0.6 ' +
              { ssh: '/usr/sbin/sshd -D', telnet: '/usr/sbin/in.telnetd', nginx: 'nginx: master process' }[k],
          ),
        'student   1204  0.0  0.3 -bash',
        'student   1377  0.0  0.1 ps aux',
      ]),
    systemctl: (a) => {
      const [v, s0] = a.filter((x) => x[0] != '-'),
        s = (s0 || '').replace(/\.service$/, '').replace(/^sshd$/, 'ssh'),
        x = T.svc[s];
      if (v == 'list-units' || !v)
        return J(Object.entries(T.svc).map(([k, q]) => k.padEnd(10) + (q.run ? 'running' : 'dead')));
      if (!x) E('Unit ' + (s || '?') + '.service could not be found.');
      if (v == 'status')
        return J([
          (x.run ? '● ' : '○ ') + s + '.service',
          '     Loaded: loaded (' + (x.en ? 'enabled' : 'disabled') + ')',
          '     Active: ' + (x.run ? 'active (running)' : 'inactive (dead)'),
        ]);
      if (!['start', 'stop', 'restart', 'enable', 'disable'].includes(v)) E('Unknown command ' + v);
      if (!T.su) E('Access denied. Services belong to root: use sudo.');
      if (v == 'stop') x.run = 0;
      if (v == 'start' || v == 'restart') x.run = 1;
      if (v == 'enable') x.en = 1;
      if (v == 'disable') {
        x.en = 0;
        if (a.includes('--now')) x.run = 0;
      }
      return v == 'disable' ? 'Removed ' + s + '.service from the start list.\n' : '';
    },
    journalctl: (a) => {
      const [f] = opt(a, 'un');
      const u = (f.u || '').replace(/\.service$/, '').replace(/^sshd$/, 'ssh');
      let l = lines(AUTH);
      if (u && u != 'ssh')
        l =
          u == 'telnet' || u == 'nginx'
            ? ['Dec 25 00:00:01 shop ' + u + '[400]: Started']
            : ['-- No entries --'];
      if (!u)
        l = [
          'Dec 25 00:00:01 shop systemd[1]: Started nginx',
          'Dec 25 00:00:01 shop systemd[1]: Started ssh',
          ...l,
        ];
      if (f.n) l = l.slice(-+f.n);
      return J(l);
    },
  };
  C.adduser = (a) => C.useradd(['-m', ...a]);
  C.ll = (a) => C.ls(['-l', ...a]);
  C.egrep = C.grep;
  const tok = (s) => {
    const o = [];
    let c = '',
      q = '',
      on = 0,
      lit = 0;
    for (let i = 0; i < s.length; i++) {
      const x = s[i];
      if (q) {
        if (x == q) q = '';
        else {
          c += x;
        }
        continue;
      }
      if (x == '"' || x == "'") {
        q = x;
        on = 1;
        lit = 1;
        continue;
      }
      if (x == '\\' && i + 1 < s.length) {
        c += s[++i];
        on = 1;
        continue;
      }
      if (/\s/.test(x)) {
        if (on || c) o.push([c, lit]);
        c = '';
        on = 0;
        lit = 0;
        continue;
      }
      if (x == '|' || x == '>') {
        if (on || c) o.push([c, lit]);
        c = '';
        on = 0;
        lit = 0;
        if (x == '>' && s[i + 1] == '>') {
          o.push(['>>', 2]);
          i++;
        } else o.push([x, 2]);
        continue;
      }
      c += x;
      on = 1;
    }
    if (q) E('A quote is still open.');
    if (on || c) o.push([c, lit]);
    return o;
  };
  T.run = (line) => {
    line = line.trim();
    T.cls = 0;
    if (!line) return '';
    T.hist.push(line);
    T.h = line;
    T.err = 0;
    let out = '';
    try {
      const parts = [[]];
      let to = null,
        add = 0;
      const tk = tok(line);
      for (let i = 0; i < tk.length; i++) {
        const [x, l] = tk[i];
        if (l == 2) {
          if (x == '|') parts.push([]);
          else {
            to = tk[++i]?.[0] ?? E('Write a file name after >');
            add = x == '>>';
          }
        } else parts.at(-1).push([x, l]);
      }
      let s = null;
      for (const p of parts) {
        let a = p.flatMap(([x, l]) => (l ? [x] : glob(x)));
        if (!a.length) E('Something is missing beside the pipe.');
        T.su = 0;
        if (a[0] == 'sudo') {
          T.su = 1;
          a.shift();
          if (!a.length) E('sudo: which command?');
        }
        const c = a.shift(),
          fn = Object.hasOwn(C, c) ? C[c] : null;
        if (!fn) {
          if (/^\.\//.test(c) || c == 'bash' || c == 'sh') {
            const f = c == 'bash' || c == 'sh' ? a[0] : c,
              n = f && get(f);
            if (!n) E(c + ': No such file or directory');
            if (/^\.\//.test(c) && !can(n, 1)) E(c + ': Permission denied');
            const m = [...n.t.matchAll(/^echo "?([^"\n]*)"?$/gm)];
            s = J(m.map((x) => x[1]));
            continue;
          }
          if (['nano', 'vim', 'vi'].includes(c))
            E(c + ' is not in this practice terminal. Write with: echo "text" > file');
          E(c + ': command not found. Try help.');
        }
        s = fn(a, s);
      }
      T.su = 0;
      out = s ?? '';
      if (to) {
        wr(to, out, add);
        out = '';
      }
    } catch (e) {
      T.su = 0;
      T.err = 1;
      out = (typeof e == 'string' ? e : 'That did not work: ' + e.message) + '\n';
    }
    T.out = out;
    return out;
  };
  T.tab = (line) => {
    const m = /(\S*)$/.exec(line),
      w = m[1],
      i = w.lastIndexOf('/'),
      dir = w.slice(0, i + 1),
      n = get(dir || '.');
    let k =
      n && n.d
        ? Object.keys(n.c)
            .filter((x) => x.startsWith(w.slice(i + 1)))
            .map((x) => dir + x + (n.c[x].d ? '/' : ' '))
        : [];
    if (!/\s/.test(line.trimStart()))
      k = Object.keys(C)
        .filter((x) => x.startsWith(w))
        .map((x) => x + ' ');
    return k.length == 1 ? line.slice(0, line.length - w.length) + k[0] : line;
  };
  return T;
}
const ip = /^\d+\.\d+\.\d+\.\d+$/,
  nl = (t) => t.out.split('\n').filter(Boolean),
  FC = AUTH.split('\n').filter((x) => x.includes('Failed')).length,
  no = (t) => !t.err;
const MIS = {
  w3d1: [
    (t) => no(t) && /^pwd$/.test(t.h),
    (t) => no(t) && /^(ls|ll)\b.*-\w*[aA]/.test(t.h),
    (t) => t.cwd == '/home/student/logs',
    (t) => no(t) && t.out.includes('These logs are invented'),
  ],
  w3d2: [
    (t) => t.get('/home/student/case1')?.d,
    (t) => t.get('/home/student/case1/auth.log') || t.get('/home/student/case1/evidence.log'),
    (t) => t.get('/home/student/case1/evidence.log') && !t.get('/home/student/case1/auth.log'),
    (t) => !t.get('/home/student/old.tmp'),
  ],
  w3d3: [
    (t) =>
      /^find/.test(t.h) &&
      t.out.includes('app.conf') &&
      t.out.includes('sshd.conf') &&
      !t.out.includes('.bak'),
    (t) => /grep/.test(t.h) && nl(t).length == FC && nl(t).every((x) => x.includes('Failed')),
    (t) => new RegExp('^\\s*' + FC + '\\b').test(t.out),
    (t) => t.out.includes('FLAG{'),
  ],
  w3d4: [
    (t) => no(t) && /^(ls\b.*-\w*l|ll)/.test(t.h) && t.out.includes('salary.csv'),
    (t) => t.get('/home/student/salary.csv')?.m == '640',
    (t) => !!(+(t.get('/home/student/run.sh')?.m || '0')[0] & 1),
    (t) => {
      const f = t.get('/home/student/salary.csv');
      return f && f.o == 'sana' && f.g == 'accounts';
    },
  ],
  w3d5: [
    (t) => no(t) && /^(whoami|id)$/.test(t.h),
    (t) => t.users.omar && t.get('/home/omar'),
    (t) => t.users.omar?.g.includes('accounts') && t.users.omar.g.includes('omar'),
    (t) => no(t) && /^(sudo )?(id|groups) omar$/.test(t.h),
  ],
  w4d1: [
    (t) => no(t) && /^ps\b/.test(t.h),
    (t) => no(t) && /systemctl status sshd?/.test(t.h),
    (t) => !t.svc.telnet.run,
    (t) => !t.svc.telnet.en,
  ],
  w4d2: [
    (t) => /^(sudo )?journalctl\b.*-u ?sshd?/.test(t.h) && nl(t).length > 5,
    (t) => /journalctl/.test(t.h) && nl(t).length == 5 && t.out.includes('sshd'),
    (t) => /journalctl/.test(t.h) && nl(t).length > 1 && nl(t).every((x) => x.includes('Failed')),
    (t) => /journalctl/.test(t.h) && nl(t).length > 1 && nl(t).every((x) => x.includes('Accepted')),
  ],
  w4d5: [
    (t) => nl(t).length == FC && nl(t).every((x) => ip.test(x.trim())),
    (t) => /^\s*14 203\.0\.113\.9$/.test(nl(t)[0] || '') && nl(t).length == 4,
    (t) => {
      const a = nl(t);
      return /^\s*\d+ root$/.test(a[0] || '') && a.length > 4 && a.every((x) => /^\s*\d+ [a-z]+$/.test(x));
    },
  ],
};
