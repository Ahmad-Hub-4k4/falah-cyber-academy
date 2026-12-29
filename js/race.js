/* ---- the weekly race and the daily reminder ---- */
const RACE = { who: null, at: 0, b: null, bad: false, busy: false };
const MARKS = [
  [40, 'First steps'],
  [100, 'Steady'],
  [200, 'Strong'],
  [285, 'Full week'],
];
const sum = (a) => a.reduce((x, y) => x + y, 0);

/* reads the race again when the last answer is older than this many seconds */
async function loadRace(old) {
  if (!USER || !sb || !ready || RACE.busy) return;
  if (RACE.who == USER.id && Date.now() - RACE.at < old * 1000) return;
  const who = USER.id;
  RACE.busy = true;
  let data, error;
  try {
    ({ data, error } = await sb.rpc('race_board'));
  } catch (e) {
    error = e;
  }
  RACE.busy = false;
  if (USER?.id != who) return;
  Object.assign(RACE, {
    who,
    at: Date.now(),
    bad: !!error,
    b: error ? (RACE.who == who ? RACE.b : null) : data,
  });
  if (['race', 'today'].includes(route().p)) later();
}
const board = () => (RACE.who && RACE.who == USER?.id ? RACE.b : null);

/* my own points of the week before: only I see them, they are counted in this browser */
function myWeek(back) {
  const a = new Date();
  a.setHours(0, 0, 0, 0);
  a.setDate(a.getDate() - ((a.getDay() + 6) % 7) - 7 * back);
  const z = new Date(a);
  z.setDate(z.getDate() + 7);
  return sum(
    Object.keys(S.r)
      .filter((k) => R(k).s == 2 && R(k).t >= +a && R(k).t < +z)
      .map((k) => (/^b\d$/.test(k) ? 150 : cid(k) ? CXP[cid(k).k] : (pid(k) && XP[pid(k).k]) || 0)),
  );
}

/* what to tell the student. A low place is never said, only the next step up. */
function cheer(b) {
  const i = b.rows.findIndex((r) => r.me),
    p = sum(b.rows[i].days),
    up = b.rows[i - 1] && sum(b.rows[i - 1].days) - p;
  if (!p) return ['The start line is yours', 'Finish one lesson and your line appears. That is 20 points.'];
  const next =
    i == 0
      ? 'Nobody in your group has more points this week.'
      : up == 0
        ? 'You are level with the student ahead of you. One lesson puts you in front.'
        : `${up + 1 <= 20 ? 'One lesson' : up + 1 <= 30 ? 'One lab' : `${Math.ceil((up + 1) / 20)} lessons`} and you pass the next student.`;
  if (i == 0) return ['You lead the race', next];
  if (b.place) return [`Place ${b.place} of ${b.started}`, next];
  return [`${p} points this week`, next];
}

/* cumulative points, Monday to today. Red is me, the others stay grey. */
function raceChart(b) {
  const W = Math.max(320, Math.min(1040, app.clientWidth - 44 || 900)),
    small = W < 620,
    H = small ? 300 : 400,
    l = 40,
    r = small ? 92 : 130,
    t = 16,
    bt = 34,
    now = Math.min(
      6,
      Math.max(0, Math.floor((Date.now() + 5 * 36e5 - Date.parse(b.week + 'T00:00Z')) / 864e5)),
    );
  const L = b.rows.map((q) => {
    let s = 0;
    return { ...q, y: [0, ...q.days.slice(0, now + 1).map((d) => (s += d))] };
  });
  const top = Math.max(100, ...L.map((q) => q.y.at(-1))),
    step = [25, 50, 100, 200, 500, 1000].find((s) => top / s <= 5) || 2000,
    max = Math.ceil(top / step) * step,
    X = (i) => l + ((W - l - r) * i) / 7,
    Y = (v) => H - bt - ((H - t - bt) * v) / max;
  const path = (q) => q.y.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join('');
  const ends = L.filter((q) => q.name)
    .map((q) => ({ q, y: Y(q.y.at(-1)) }))
    .sort((a, c) => a.y - c.y);
  for (let i = 1; i < ends.length; i++) ends[i].y = Math.max(ends[i].y, ends[i - 1].y + 18);
  const over = ends.length ? ends.at(-1).y - (H - bt) : 0;
  if (over > 0)
    for (let i = ends.length - 1, y = H - bt; i >= 0; i--, y -= 18) ends[i].y = Math.min(ends[i].y, y);
  const cut = (s) => (small && s.length > 9 ? s.slice(0, 8) + '…' : s);
  V.rl = { L, now };
  return `<svg class="rg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Points of your group from Monday to today">
 ${Array.from({ length: max / step + 1 }, (_, i) => `<line x1="${l}" x2="${W - r}" y1="${Y(i * step)}" y2="${Y(i * step)}"/><text x="${l - 8}" y="${Y(i * step) + 4}" text-anchor="end">${i * step}</text>`).join('')}
 ${[...DAY, 'Sat', 'Sun'].map((d, i) => `<text x="${X(i + 1)}" y="${H - 10}" text-anchor="middle" ${i == now ? 'class="td"' : ''}>${i == now ? 'Today' : d}</text>`).join('')}
 ${L.filter((q) => !q.me)
   .map((q) => `<path class="${q.name ? 'nm' : ''}" pathLength="1" d="${path(q)}"/>`)
   .join('')}
 ${L.filter((q) => q.me)
   .map((q) => `<path class="me" pathLength="1" d="${path(q)}"/>`)
   .join('')}
 ${ends
   .map(
     ({ q, y }) =>
       `<circle class="${q.me ? 'me' : ''}" cx="${X(now + 1)}" cy="${Y(q.y.at(-1))}" r="${q.me ? 7 : 4.5}"/><text class="nn ${q.me ? 'me' : ''}" x="${X(now + 1) + 13}" y="${y + 4}">${q.pos ? q.pos + '. ' : ''}${q.me ? 'You' : esc(cut(q.name))}</text>`,
   )
   .join('')}
 ${Array.from({ length: now + 1 }, (_, i) => `<rect data-day="${i}" x="${X(i + 0.5)}" y="${t}" width="${(W - l - r) / 7}" height="${H - t - bt}"/>`).join('')}</svg>`;
}
const dayText = (i) => {
  const { L } = V.rl,
    me = L.find((q) => q.me),
    top = Math.max(...L.map((q) => q.y[i + 1]));
  return `${[...DL, 'Saturday', 'Sunday'][i]}: you had ${me.y[i + 1]} points${top > me.y[i + 1] ? `, the front had ${top}` : ', and you were at the front'}.`;
};
app.addEventListener('pointermove', (e) => {
  const d = e.target.dataset?.day,
    o = $('#rd');
  if (o && d != null) o.textContent = dayText(+d);
});

const joinForm = (n, old) =>
  `<form id="join" class="row" novalidate><label style="flex:1 1 220px">Your name in the race<input name="nick" maxlength="20" autocomplete="nickname" value="${esc(n)}" placeholder="A nickname is fine"></label><button class="go" type="submit">${old ? 'Save the name' : 'Join the race'}</button></form><p class="note" id="jn" role="alert"></p>`;

V.race = () => {
  const head = '<h1>The race of this week</h1>';
  if (!USER)
    return `${head}<p style="max-width:62ch;margin:12px 0 20px;font-size:17px">You run with a small group of students. Each finished lesson, lab and project gives points. For the race you need a free account.</p><div class="row"><a class="btn go" href="#sign-up">Create a free account</a><a class="btn" href="#sign-in">Sign in</a></div>`;
  setTimeout(() => loadRace(60));
  const b = board();
  if (!b)
    return `${head}<p class="mut" style="margin-top:14px">${RACE.bad ? 'The race could not be loaded. Your progress is safe. Try again in a minute.' : 'One moment…'}</p>`;
  if (!b.in)
    return `${head}<p style="max-width:62ch;margin:12px 0 20px;font-size:17px">You run with a small group of students from Monday to Sunday. Every Monday all start again from zero, so everybody can win.</p>
 <div class="pan stack" style="max-width:640px"><h2>Join your group</h2><p class="mut">The first three names of a group are shown to the group, and so are the two just ahead of you. Your email is never shown. You can leave at any time.</p>${joinForm((R('me').name || '').trim().split(/\s+/)[0].slice(0, 20))}</div>`;
  const mine = sum(b.rows.find((r) => r.me).days),
    [h, p] = cheer(b),
    last = myWeek(1),
    nx = MARKS.find(([n]) => mine < n);
  return `${head}<p class="mut" style="margin:8px 0 22px">Group ${b.group}, ${b.students} of ${b.size} places taken. A new race starts on Monday.</p>
 <div class="rtop"><div><h2>${h}</h2><p>${p}</p></div><a class="btn go" href="#${nextOf('d') ? slug(nextOf('d')) : 'today'}">Next lesson, 20 points</a></div>
 <div class="pan rbox">${raceChart(b)}<p id="rd" class="mut">${b.started < 2 ? 'The other lines appear when your group starts to learn.' : 'Point at a day to see the points.'}</p></div>
 <div class="two sec"><section class="pan" style="margin:0"><h2>Your marks this week</h2><p class="mut" style="margin:6px 0 16px">Everybody can reach all four, whatever the others do.</p><ol class="marks">${MARKS.map(([n, t]) => `<li class="${mine >= n ? 'on' : ''}">${ic(mine >= n ? 'q' : 'star', 20)}<b>${t}</b><span>${n}</span></li>`).join('')}</ol><p style="margin-top:14px">${nx ? `${nx[0] - mine} points to “${nx[1]}”.` : 'You finished a full week.'}</p></section>
 <section class="pan" style="margin:0"><h2>You and last week</h2><p class="big2">${mine}<small> points now, ${last} in all of last week</small></p><p>${!last ? 'This is your first week with points to compare.' : mine > last ? 'You are already ahead of your last week.' : `${last - mine + 1} more points and this week is your better one.`}</p><p style="margin-top:14px">Your group has <b>${b.points}</b> points together.</p></section></div>
 <details style="margin-top:18px"><summary>The numbers of the graph</summary><div class="tw"><table><thead><tr><th>Student</th>${[...DAY, 'Sat', 'Sun'].map((d) => `<th>${d}</th>`).join('')}<th>Sum</th></tr></thead><tbody>${b.rows
   .filter((r) => r.name)
   .map(
     (r) =>
       `<tr ${r.me ? 'class="me"' : ''}><td>${r.me ? 'You' : esc(r.name)}</td>${r.days.map((d) => `<td>${d}</td>`).join('')}<td><b>${sum(r.days)}</b></td></tr>`,
   )
   .join('')}</tbody></table></div></details>
 <details style="margin-top:10px"><summary>Rules and settings</summary><p style="margin:10px 0">Lesson 20, lab 30, project 100, real problem 40, quick check 15, boss case 150 points. In the courses: module 20, test 30, project 100. One day counts 200 points at most. The week begins on Monday, Pakistan time.</p>${joinForm(b.rows.find((r) => r.me).name, 1)}<button data-a="leave" style="margin-top:12px">Leave the race</button></details>`;
};
document.addEventListener('submit', async (e) => {
  if (e.target.id != 'join') return;
  e.preventDefault();
  const n = e.target.elements.nick.value.trim().replace(/\s+/g, ' '),
    out = $('#jn');
  if (!/^[\p{L}\p{N}][\p{L}\p{N} ._-]{1,19}$/u.test(n))
    return (out.textContent = 'Write 2 to 20 letters or numbers.');
  const { error } = await sb.rpc('race_join', { p_name: n }).then(
    (x) => x,
    (error) => ({ error }),
  );
  if (error) return (out.textContent = 'That did not work. Check your internet, or try a simpler name.');
  e.target.elements.nick.blur();
  await flush();
  RACE.at = 0;
  say(`You are in the race, ${n}.`);
  loadRace(0);
});

/* ---- the daily reminder: a calendar entry that repeats, so it also rings when the website is closed ---- */
const remTime = () => (/^\d\d:\d\d$/.test(R('set').rem || '') ? R('set').rem : '19:00');
function remind() {
  const s = stats(),
    td = s.days[today()];
  return `<section class="pan rem"><div><h2>${td ? 'Done for today' : s.streak ? `Keep your ${s.streak} day streak` : 'One small step today'}</h2><p class="mut">${td ? `You finished ${td} ${td == 1 ? 'thing' : 'things'} today. See you tomorrow.` : 'One lesson is enough for today.'} ${R('set').remOn ? `Your reminder is planned for ${remTime()} every day.` : 'Let your phone remind you every day at the same time.'}</p></div>
 <div class="row"><label>Time<input type="time" data-f="rem" data-id="set" value="${remTime()}"></label><button class="${R('set').remOn ? '' : 'go'}" data-a="rem" data-v="g">Google Calendar</button><button data-a="rem" data-v="i">iPhone or Outlook</button></div></section>`;
}
function remLink(v) {
  const [h, m] = remTime().split(':').map(Number),
    a = new Date();
  a.setHours(h, m, 0, 0);
  if (a < new Date()) a.setDate(a.getDate() + 1);
  const z = new Date(+a + 45 * 6e4),
    p = (n) => String(n).padStart(2, '0'),
    f = (d) =>
      `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}T${p(d.getHours())}${p(d.getMinutes())}00`,
    t = CONFIG.name + ': today’s lesson',
    url = HOME ? HOME + '#today' : '',
    rule = 'FREQ=DAILY;COUNT=196',
    go = document.createElement('a');
  if (v == 'g') {
    go.href = `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: 'TEMPLATE', text: t, dates: f(a) + '/' + f(z), ctz: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Karachi', recur: 'RRULE:' + rule, details: 'One lesson is enough for today. ' + url })}`;
    go.target = '_blank';
    go.rel = 'noopener';
  } else {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Falah Cyber Academy//Reminder//EN',
      'BEGIN:VEVENT',
      `UID:daily-${Date.now()}@falah-cyber-academy`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`,
      `DTSTART:${f(a)}`,
      `DTEND:${f(z)}`,
      `RRULE:${rule}`,
      `SUMMARY:${t}`,
      `DESCRIPTION:One lesson is enough for today. ${url}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${t}`,
      'TRIGGER:PT0M',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
      '',
    ].join('\r\n');
    go.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    go.download = 'falah-daily-reminder.ics';
  }
  document.body.append(go);
  go.click();
  go.remove();
}
document.addEventListener('click', async (e) => {
  const b = e.target.closest?.('[data-a]');
  if (b?.dataset.a == 'rem') {
    remLink(b.dataset.v);
    put('set', { rem: remTime(), remOn: 1 });
    say(
      b.dataset.v == 'g'
        ? 'Google Calendar opens. Press Save there, then it reminds you every day.'
        : 'Open the downloaded file and add it to your calendar.',
    );
    draw();
  }
  if (b?.dataset.a == 'leave') {
    const { error } = await sb.rpc('race_leave').then(
      (x) => x,
      (error) => ({ error }),
    );
    if (error) return say('That did not work. Check your internet.');
    RACE.at = 0;
    say('You left the race. Your progress stays.');
    loadRace(0);
  }
});
/* the short version on the page Today */
function raceCard() {
  if (!USER) return '';
  setTimeout(() => loadRace(600));
  const b = board();
  if (!b) return '';
  const [h, p] = b.in
    ? cheer(b)
    : ['Your group is running', 'Join the race of this week. All start from zero every Monday.'];
  return `<section class="pan row" style="justify-content:space-between"><div><h2>${h}</h2><p class="mut">${p}</p></div><a class="btn go" href="#race">${b.in ? 'See the race' : 'Join the race'}</a></section>`;
}
