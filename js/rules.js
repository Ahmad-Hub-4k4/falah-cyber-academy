/* ---- rules: every kind has its own chain ---- */
const free = () => !!R('set').open;
const pw = (p) => PARTS[p].w.map((w) => w.n),
  bossOpen = (b) => free() || R('b' + b).s == 2 || pw(b - 1).every((n) => DS.every((k) => ok('w' + n + k)));
const gate = (p) => p < 1 || (R('b' + p).s == 2 && pw(p - 1).every((n) => ok('w' + n + 'p')));
const ACC = 'Create a free account to go on after unit 1. Your progress comes with you.';
function why(id) {
  return locked(id) || (!USER && !ok(id) && pid(id).n > 1 ? ACC : '');
}
function locked(id) {
  if (free() || ok(id)) return '';
  const { n, k } = pid(id);
  if (k == 'd') {
    const i = DAYS.indexOf(id);
    if (i == 0) return '';
    if (!ok(DAYS[i - 1])) return `Finish the lesson “${label(DAYS[i - 1])}” first.`;
    const p = wk(n).part;
    return n == pw(p)[0] && pid(id).i == 1 && !gate(p)
      ? `Finish all projects of Part ${p} and win its boss case first.`
      : '';
  }
  if (k == 'q')
    return R('w' + n + 'k').s || DS.every((x) => ok('w' + n + x))
      ? ''
      : `Finish the five lessons of unit ${n} first.`;
  return n == 1 || ok('w' + (n - 1) + k)
    ? ''
    : `Finish ${k == 'l' ? 'lab' : k == 'p' ? 'project' : 'problem'} ${n - 1} first.`;
}
const open = (id) => !why(id),
  nextOf = (k) => (k == 'd' ? DAYS.find((i) => !ok(i)) : chain(k).find((i) => !ok(i)));
const cnt = (n) => ALL.filter((k) => ok('w' + n + k)).length,
  full = (n) => CORE.every((k) => ok('w' + n + k)),
  TOTAL = WK.length * ALL.length;
const each = () => Object.keys(S.r).filter((k) => pid(k) && pid(k).k != 'k');
const dk = (t) => {
  const d = new Date(t);
  return (
    d.getFullYear() +
    '-' +
    String(d.getMonth() + 1).padStart(2, '0') +
    '-' +
    String(d.getDate()).padStart(2, '0')
  );
};
function stats() {
  let done = 0,
    skip = 0,
    min = 0,
    xp = 0,
    games = 0;
  const days = {},
    by = { d: 0, l: 0, p: 0, r: 0, q: 0 };
  for (const id of each()) {
    const r = R(id),
      k = pid(id).k;
    if (r.gm) {
      xp += 15;
      games++;
    }
    if (r.s == 2) {
      done++;
      by[k]++;
      xp += XP[k];
      min += +r.m || 0;
      if (r.t) {
        const x = dk(r.t);
        days[x] = (days[x] || 0) + 1;
      }
    } else if (r.s == 3) skip++;
  }
  for (const id of Object.keys(S.r)) {
    const c = /^c[1-8]([mqp])/.exec(id),
      r = R(id);
    if (!c || r.s != 2) continue;
    xp += CXP[c[1]];
    if (r.t) days[dk(r.t)] = (days[dk(r.t)] || 0) + 1;
  }
  const boss = [1, 2, 3, 4, 5].filter((b) => R('b' + b).s == 2);
  xp += boss.length * 150 + (R('daily').c || 0) * 5;
  let streak = 0;
  const d = new Date();
  if (!days[dk(d)]) d.setDate(d.getDate() - 1);
  while (days[dk(d)]) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  let best = 0,
    run = 0,
    pr = null;
  for (const x of Object.keys(days).sort()) {
    const t = new Date(x + 'T12:00');
    run = pr && Math.round((t - pr) / 864e5) == 1 ? run + 1 : 1;
    best = Math.max(best, run);
    pr = t;
  }
  return {
    done,
    skip,
    min,
    days,
    streak,
    best,
    xp,
    games,
    by,
    boss,
    pct: Math.floor(((done + skip) / TOTAL) * 100),
  };
}
const RANK = [
  [0, 'Newcomer'],
  [150, 'Explorer'],
  [500, 'Operator'],
  [1200, 'Builder'],
  [2200, 'Breaker'],
  [3600, 'Defender'],
  [5400, 'Engineer'],
  [8000, 'Pioneer'],
];
const rank = (x) => {
  let i = 0;
  while (RANK[i + 1] && x >= RANK[i + 1][0]) i++;
  return i;
};
const hrs = (m) => (m < 60 ? m + ' min' : Math.round(m / 6) / 10 + ' h');
const BADGE = [
  ['First step', 'Finish one thing', (s) => s.done > 0, 'q'],
  ['Three in a row', 'Study 3 days in a row', (s) => s.best >= 3, 'star'],
  ['Seven days', 'Study 7 days in a row', (s) => s.best >= 7, 'star'],
  ['Thirty days', 'Study 30 days in a row', (s) => s.best >= 30, 'star'],
  ['Player', 'Win 5 challenges', (s) => s.games >= 5, 't'],
  ['Terminal hand', 'Win all 8 terminal missions', () => Object.keys(MIS).every((i) => R(i).gm), 't'],
  ['Maker', 'Finish 3 projects', (s) => s.by.p >= 3, 'p'],
  ['Helper', 'Solve 5 real problems', (s) => s.by.r >= 5, 'r'],
  ['Lab rat', 'Finish 8 labs', (s) => s.by.l >= 8, 'l'],
  ['Boss beaten', 'Win your first boss case', (s) => s.boss.length > 0, 'b'],
  [
    'Portfolio',
    'Finish projects 13, 21 and 28',
    () => [13, 21, 28].every((n) => st('w' + n + 'p') == 2),
    'p',
  ],
  ['Graduate', 'Finish one course', () => COURSES.some((_, j) => ok('c' + (j + 1) + 'p')), 'p'],
  ['Pioneer', 'Finish all 28 units', () => WK.every((w) => full(w.n)), 'star'],
];
const seed = (t) => {
    let h = 2166136261;
    for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return h >>> 0;
  },
  rnd = (s) => () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  },
  mix = (a, s) => {
    a = [...a];
    const r = s == null ? Math.random : rnd(s);
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
