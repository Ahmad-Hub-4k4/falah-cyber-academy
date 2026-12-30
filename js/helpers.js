const $ = (s) => document.querySelector(s),
  app = $('#app'),
  esc = (s) =>
    String(s ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
const md = (s) =>
    esc(s)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>'),
  bare = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/`/g, '');
const DAY = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  DL = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const WK = PARTS.flatMap((p, i) => p.w.map((w) => ({ ...w, part: i }))),
  wk = (n) => WK[n - 1];
/* The timetable: 28 units in 8 weeks. Each entry is the first and the last unit of a week. */
const PLAN = [
    [1, 4],
    [5, 8],
    [9, 11],
    [12, 14],
    [15, 18],
    [19, 21],
    [22, 25],
    [26, 28],
  ],
  planWeek = (n) => PLAN.findIndex(([a, b]) => n >= a && n <= b) + 1;
const SK = [
  ['Networks', [1, 2]],
  ['Linux', [3, 4]],
  ['Code and SQL', [5, 6, 7, 8]],
  ['Building an app', [9, 10, 11, 12, 13]],
  ['Attacks and fixes', [14, 15, 16, 17, 18]],
  ['Defence', [19, 20, 21, 22, 23]],
  ['Cloud', [24, 25]],
  ['AI security', [26, 27, 28]],
];
const DS = ['d1', 'd2', 'd3', 'd4', 'd5'],
  CORE = [...DS, 'l', 'p'],
  ALL = [...CORE, 'r', 'q'],
  MIN = { d: 45, l: 60, p: 150, r: 30, q: 10 },
  XP = { d: 20, l: 30, p: 100, r: 40, q: 15 },
  CXP = { m: 20, q: 30, p: 100 }; // courses: module, test, project
const DAYS = WK.flatMap((w) => DS.map((k) => 'w' + w.n + k)),
  chain = (k) => WK.map((w) => 'w' + w.n + k);
const pid = (id) => {
  const m = /^w(\d+)([a-z])(\d?)$/.exec(id);
  return m ? { n: +m[1], k: m[2], i: +m[3] } : null;
};
const KIND = { d: 'Lesson', l: 'Lab', p: 'Project', r: 'Real problem', q: 'Quick check' },
  COL = { d: '--g', l: '--c', p: '--a', r: '--r', q: '--g' };
const label = (id) => {
  const { n, k, i } = pid(id),
    w = wk(n);
  return k == 'd'
    ? w.d[i - 1][0]
    : k == 'l'
      ? 'Lab ' + n + ': ' + w.t
      : k == 'p'
        ? w.p.t
        : k == 'r'
          ? w.r.t
          : 'Quick check: unit ' + n;
};
const slug = (id) => {
  const { n, k, i } = pid(id);
  return `unit-${n}-${k == 'd' ? 'lesson-' + i : { l: 'lab', p: 'project', r: 'problem', q: 'check' }[k]}`;
};
const IC = {
  d: '<path d="M4 5h6a3 3 0 0 1 3 3v12a3 3 0 0 0-3-3H4zM22 5h-6a3 3 0 0 0-3 3"/><path d="M22 5v12h-6a3 3 0 0 0-3 3"/>',
  l: '<path d="M10 3h6M11 3v7L5 20a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-10V3M8 16h10"/>',
  p: '<path d="M14 5l7 7-9 9-7-7zM5 21l3-3M11 8l7 7"/>',
  r: '<path d="M13 3l10 18H3zM13 10v5M13 18v.5"/>',
  q: '<path d="M4 13l6 6L22 7"/>',
  b: '<path d="M5 11a8 8 0 0 1 16 0v5l-3 2v3H8v-3l-3-2z"/><path d="M10 12v1M16 12v1M12 21v-2M14 21v-2"/>',
  lock: '<rect x="6" y="11" width="14" height="10" rx="2"/><path d="M9 11V8a4 4 0 0 1 8 0v3"/>',
  t: '<path d="M4 5h18v16H4zM8 10l3 3-3 3M13 16h5"/>',
  star: '<path d="M13 3l3 7 7 .5-5.500 4.500 2 7-6.500-4-6.500 4 2-7L3 10.500 10 10z"/>',
};
const ic = (k, s = 24) =>
  `<svg width="${s}" height="${s}" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
