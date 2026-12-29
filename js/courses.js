/* ---- the eight courses: list, course, module, test, project ---- */
const cid = (id) => {
  const m = /^c([1-8])(?:m(\d+)|([qp]))$/.exec(id);
  return m ? { n: +m[1], i: +(m[2] || 0), k: m[2] ? 'm' : m[3] } : null;
};
const co = (n) => COURSES[n - 1],
  mods = (n) => co(n).m.map((_, i) => `c${n}m${i + 1}`),
  PASS = 8;
const cslug = (id) => {
  const { n, i, k } = cid(id);
  return `course-${n}-${k == 'm' ? 'module-' + i : k == 'q' ? 'test' : 'project'}`;
};
const clabel = (id) => {
  const { n, i, k } = cid(id);
  return k == 'm' ? co(n).m[i - 1][0] : k == 'q' ? 'Course test' : co(n).p[0];
};
/* the order: modules, test, project. The test opens the next course. */
function cwhy(id) {
  if (free() || ok(id)) return '';
  const { n, i, k } = cid(id);
  if (n > 1 && !ok(`c${n - 1}q`)) return `Pass the test of course ${n - 1} first.`;
  if (!USER && n > 1) return 'Create a free account to go on after course 1. Your progress comes with you.';
  if (k == 'm')
    return i == 1 || ok(`c${n}m${i - 1}`) ? '' : `Finish the module “${co(n).m[i - 2][0]}” first.`;
  if (k == 'q') return mods(n).every(ok) ? '' : 'Finish all modules of this course first.';
  return ok(`c${n}q`) ? '' : 'Pass the course test first.';
}
const callOf = (n) => [...mods(n), `c${n}q`, `c${n}p`],
  cdone = (n) => callOf(n).filter(ok).length;
const nextC = () => {
  for (let n = 1; n <= COURSES.length; n++) {
    const id = callOf(n).find((x) => !ok(x) && !cwhy(x));
    if (id) return id;
  }
};
/* weeks of the daily plan that teach a module, and if they are finished */
const taught = (m) => (m[5] || []).length > 0 && m[5].every((w) => DS.every((k) => ok('w' + w + k)));
const weekLinks = (m) =>
  (m[5] || []).map((w) => `<a class="btn" href="#week-${w}">Week ${w}: ${esc(wk(w).t)}</a>`).join('');
const CYCLE = [
  ['d', 'Learn', 'Read the idea, then one lesson from the list'],
  ['star', 'Understand', 'Look at an example or draw it yourself'],
  ['l', 'Practise', 'Do the task on your own computer or in a lab'],
  ['q', 'Test', 'Answer the question, and the test at the end'],
  ['p', 'Build', 'One project for each course'],
];
const cycle = () =>
  `<ol class="cyc">${CYCLE.map(([k, t, x]) => `<li>${ic(k, 24)}<b>${t}</b><span>${x}</span></li>`).join('')}</ol>`;
const cbar = (n) =>
  `<div class="rank" role="img" aria-label="${cdone(n)} of ${callOf(n).length} finished"><i style="width:${(cdone(n) / callOf(n).length) * 100}%"></i></div>`;

V.courses = () => {
  const nx = nextC();
  return `<h1>Eight courses, from the first computer to the cloud</h1><p style="max-width:68ch;margin:12px 0 0;font-size:17px">The 28 weeks are your daily plan. The courses are the whole map by subject: each one shows what to learn, in which order, where to learn it for free, and ends with a test and a project. Do one path first; what you learned in the weeks is marked here.</p>
 ${nx ? `<div class="pan row" style="justify-content:space-between;margin-top:22px"><div><p class="mut">Course ${cid(nx).n}: ${esc(co(cid(nx).n).t)}</p><h2 style="margin-top:4px">${esc(clabel(nx))}</h2></div><a class="btn go" href="#${cslug(nx)}">${cdone(1) ? 'Go on' : 'Start course 1'}</a></div>` : ''}
 <section><h2>How every module works</h2>${cycle()}</section>
 <section><div class="crs">${COURSES.map((c, j) => {
   const n = j + 1,
     lock = cwhy(`c${n}m1`),
     full2 = cdone(n) == callOf(n).length;
   return `<a href="#course-${n}" data-o="${lock ? 0 : 1}"><span class="cn">${full2 ? ic('q', 30) : lock ? ic('lock', 26) : n}</span><span><b>${esc(c.t)}</b><small>${esc(c.o)}</small>${cbar(n)}<small>${c.m.length} modules, ${c.m.reduce((x, m) => x + m[1].length, 0)} topics, test, project${lock ? '. ' + esc(lock) : ''}</small></span></a>`;
 }).join('')}</div></section>`;
};

V.course = (n) => {
  const c = co(n),
    row = (id, t, sub, k) => {
      const y = cwhy(id);
      return `<a href="#${cslug(id)}" data-s="${st(id)}" data-o="${y ? 0 : 1}"><span class="ic">${ic(y ? 'lock' : ok(id) ? 'q' : k, 22)}</span><span><b>${esc(t)}</b><small>${esc(sub)}</small></span><span class="mut">${ok(id) ? 'Done' : y ? '' : 'Open'}</span></a>`;
    };
  return `<p class="mut"><a href="#courses">All courses</a></p><h1 style="margin:8px 0 10px">Course ${n}: ${esc(c.t)}</h1><p style="max-width:66ch;font-size:17px">${esc(c.o)}</p>${c.warn ? `<p class="cwarn">${ic('r', 26)}<span>${esc(c.warn)}</span></p>` : ''}
 <div style="max-width:520px;margin:20px 0 0">${cbar(n)}<p class="mut" style="margin-top:8px">${cdone(n)} of ${callOf(n).length} finished</p></div>
 <section><h2>What to learn, in this order</h2><div class="path top" style="margin-top:12px">${c.m.map((m, i) => row(`c${n}m${i + 1}`, `${i + 1}. ${m[0]}`, m[1].join(', ') + (taught(m) ? '. You learned this in the weeks' : ''), 'd')).join('')}${row(`c${n}q`, 'Course test', `10 questions, ${PASS} right answers to pass`, 'q')}${row(`c${n}p`, 'Final project: ' + c.p[0], 'You build it yourself', 'p')}</div></section>
 <section><h2>Where and how to learn it</h2><div class="two" style="margin-top:14px"><div class="pan"><h3>Free places to learn</h3><ul class="src">${c.learn.map(([t, u, x]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a><span>${esc(x)}</span></li>`).join('')}</ul></div><div class="pan"><h3>How to go through it</h3><ol class="howto">${c.how.map((h) => `<li>${esc(h)}</li>`).join('')}</ol><h3 style="margin-top:20px">Tools</h3><p style="margin-top:6px">${esc(c.tools)}</p></div></div><p class="mut" style="margin-top:12px">These websites belong to others. Some of them offer paid plans too; you do not need one for this course.</p></section>`;
};

V.cmod = (id) => {
  const { n, i } = cid(id),
    c = co(n),
    m = c.m[i - 1],
    y = cwhy(id),
    top = `<p class="mut"><a href="#course-${n}">Course ${n}: ${esc(c.t)}</a></p><h1 style="margin:8px 0 14px">${esc(m[0])}</h1>`;
  if (y) return top + lockBox(y, n);
  const r = R(id),
    q = m[4][0],
    z = (QZ[id] ||= { o: mix(q.slice(1)), p: ok(id) || r.c ? q[1] : null }),
    did = r.tk || taught(m),
    nx = callOf(n)[i];
  return `<div class="les" style="max-width:76ch">${top}<p style="font-size:19px;line-height:1.55">${esc(m[2])}</p>
 <section><h2>1. Learn these topics</h2><ul class="tops">${m[1].map((t) => `<li>${esc(t)}</li>`).join('')}</ul>${m[5] ? `<p style="margin:14px 0 8px">${taught(m) ? 'You already finished these lessons of the academy:' : 'Full lessons in the academy:'}</p><div class="row">${weekLinks(m)}</div>` : ''}<p style="margin:16px 0 8px">Free places to read or watch:</p><ul class="src">${c.learn.map(([t, u, x]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a><span>${esc(x)}</span></li>`).join('')}</ul></section>
 <section><h2>2. Practise</h2><p style="margin:10px 0 14px;font-size:17px">${esc(m[3])}</p><label class="row"><input type="checkbox" data-a="ctick" data-id="${id}" ${did ? 'checked' : ''}>I did the practice</label></section>
 <section><h2>3. Test yourself</h2><p style="margin-top:10px;font-size:17px"><b>${esc(q[0])}</b></p>${copts(id, 0, q, z)}${z.p != null && z.p != q[1] ? '<p style="margin-top:12px">Not yet. Read the idea at the top again. <button data-a="cagain" data-id="' + id + '">Try again</button></p>' : ''}</section>
 <section>${note(id, 'n', 'My notes', 'What do I want to remember?')}</section>
 <div class="row" style="margin-top:22px">${ok(id) ? `<b style="color:var(--ok)">Finished</b><a class="btn go" href="#${cslug(nx)}">Next: ${esc(clabel(nx))}</a>` : `<button class="go" data-a="cfin" data-id="${id}">Finish this module, 20 XP</button>`}</div></div>`;
};
const lockBox = (y, n) =>
  `<div class="pan stack" style="max-width:640px"><p style="color:var(--mut)">${ic('lock', 34)}</p><h2>Still locked</h2><p>${esc(y)}</p><div class="row">${/account/.test(y) ? '<a class="btn go" href="#sign-up">Create a free account</a>' : nextC() ? `<a class="btn go" href="#${cslug(nextC())}">Go to ${esc(clabel(nextC()))}</a>` : ''}<a class="btn" href="#course-${n}">Back to the course</a></div></div>`;
const copts = (id, j, q, z, blind) =>
  `<div class="opt">${z.o.map((o, x) => `<button data-a="cpick" data-id="${id}" data-j="${j}" data-x="${x}" data-k="${id}${j}${x}" ${blind && z.p == o ? 'aria-pressed="true"' : ''} class="${blind ? (z.p == o ? 'sel' : '') : z.p == null ? '' : o == q[1] && z.p == q[1] ? 'y' : o == z.p ? 'n' : ''}">${esc(o)}</button>`).join('')}</div>`;

V.ctest = (id) => {
  const { n } = cid(id),
    y = cwhy(id),
    top = `<p class="mut"><a href="#course-${n}">Course ${n}: ${esc(co(n).t)}</a></p><h1 style="margin:8px 0 14px">Course test</h1>`;
  if (y) return top + lockBox(y, n);
  const t =
      V.ct?.id == id
        ? V.ct
        : (V.ct = {
            id,
            q: mix(co(n).m.flatMap((m) => m[4]))
              .slice(0, 10)
              .map((q) => ({ q, o: mix(q.slice(1)), p: null })),
          }),
    left = t.q.filter((x) => x.p == null).length;
  if (t.end) {
    const s = t.q.filter((x) => x.p == x.q[1]).length;
    return `<div class="les" style="max-width:76ch">${top}<h2>${s} of 10 right</h2><p style="margin:8px 0 18px;font-size:17px">${s >= PASS ? 'Passed. The final project and the next course are open.' : `You need ${PASS}. Look at the answers, read those modules again, and try new questions.`}</p>${t.q.map((x) => `<div class="pan" style="margin-top:10px"><b>${esc(x.q[0])}</b><p style="margin-top:6px;color:var(${x.p == x.q[1] ? '--ok' : '--r'})">${x.p == x.q[1] ? 'Right: ' + esc(x.p) : `Your answer: ${esc(x.p)}. Right is: ${esc(x.q[1])}`}</p></div>`).join('')}<div class="row" style="margin-top:20px">${s >= PASS ? `<a class="btn go" href="#course-${n}-project">Go to the project</a>` : ''}<button class="${s >= PASS ? '' : 'go'}" data-a="cnew">Try new questions</button></div></div>`;
  }
  return `<div class="les" style="max-width:76ch">${top}<p style="font-size:17px">10 questions. You see the result at the end. ${PASS} right answers pass.${ok(id) ? ' You already passed this test.' : ''}</p>${t.q.map((x, j) => `<section><p style="font-size:17px"><b>${j + 1}. ${esc(x.q[0])}</b></p>${copts(id, j, x.q, x, 1)}</section>`).join('')}<div class="row" style="margin-top:24px"><button class="go" data-a="cend" ${left ? 'disabled' : ''}>${left ? `${left} still open` : 'Show my result'}</button></div></div>`;
};

V.cproj = (id) => {
  const { n } = cid(id),
    [t, steps] = co(n).p,
    y = cwhy(id),
    r = R(id),
    top = `<p class="mut"><a href="#course-${n}">Course ${n}: ${esc(co(n).t)}</a></p><h1 style="margin:8px 0 14px">${esc(t)}</h1>`;
  if (y) return top + lockBox(y, n);
  return `<div class="les" style="max-width:76ch">${top}${co(n).warn ? `<p class="cwarn">${ic('r', 26)}<span>${esc(co(n).warn)}</span></p>` : ''}<p style="font-size:17px">You build this yourself. Ask for hints, not for the finished work, and write only what you really did.</p>
 <section><h2>What to do</h2><div class="stack" style="margin-top:12px">${steps.map((s, j) => `<label class="row" style="flex-wrap:nowrap;align-items:flex-start"><input type="checkbox" data-a="cstep" data-id="${id}" data-j="${j}" ${(r.x || [])[j] ? 'checked' : ''}><span>${esc(s)}</span></label>`).join('')}</div></section>
 <section><label>Link to my work, for example GitHub<input id="gh-${id}" type="url" data-f="gh" data-id="${id}" value="${esc(r.gh)}" placeholder="https://github.com/…"></label><div style="margin-top:14px">${note(id, 'lr', 'What I learned, and what I would do better', 'Two or three sentences')}</div></section>
 <div class="row" style="margin-top:20px">${ok(id) ? `<b style="color:var(--ok)">Course ${n} finished</b>${n < 8 ? `<a class="btn go" href="#course-${n + 1}">Next: ${esc(co(n + 1).t)}</a>` : ''}` : `<button class="go" data-a="cfin" data-id="${id}">Finish the project, 100 XP</button>`}</div></div>`;
};

/* ---- events of the courses ---- */
function cfinish(id, x) {
  const x0 = stats().xp;
  put(id, { ...x, s: 2, t: Date.now() });
  burst(app.querySelector(`[data-id="${id}"].go`) || app.querySelector('h1'));
  hadith();
  after(x0);
}
document.addEventListener('click', (e) => {
  const b = e.target.closest?.('[data-a]');
  if (!b || b.disabled) return;
  const { a, id } = b.dataset;
  if (a == 'ctick') put(id, { tk: b.checked ? 1 : 0, s: Math.max(1, st(id)) });
  if (a == 'cstep') {
    const x = [...(R(id).x || [])];
    x[+b.dataset.j] = b.checked ? 1 : 0;
    put(id, { x: Array.from(x, (q) => q || 0), s: Math.max(1, st(id)) });
  }
  if (a == 'cagain') {
    delete QZ[id];
    draw();
  }
  if (a == 'cnew') {
    V.ct = null;
    draw();
    scrollTo(0, 0);
  }
  if (a == 'cpick') {
    const { n, i, k } = cid(id);
    if (k == 'q') {
      const z = V.ct.q[+b.dataset.j];
      z.p = z.o[+b.dataset.x];
    } else {
      const z = QZ[id];
      if (z.p != null) return;
      z.p = z.o[+b.dataset.x];
      if (z.p == co(n).m[i - 1][4][0][1]) put(id, { c: 1, s: Math.max(1, st(id)) });
    }
    draw();
  }
  if (a == 'cend') {
    V.ct.end = 1;
    const s = V.ct.q.filter((x) => x.p == x.q[1]).length,
      t = V.ct.id;
    if (s >= PASS && !ok(t)) {
      cfinish(t, { best: s });
      say('Test passed, 30 XP.');
    } else put(t, { best: Math.max(s, R(t).best || 0), tr: (R(t).tr || 0) + 1 });
    draw();
    scrollTo(0, 0);
  }
  if (a == 'cfin') {
    const { n, i, k } = cid(id),
      r = R(id);
    if (k == 'm') {
      if (!r.tk && !taught(co(n).m[i - 1])) return say('Do the practice first, then tick the box.');
      if (!r.c) return say('Answer the question first.');
    } else {
      if (co(n).p[1].some((_, j) => !(r.x || [])[j])) return say('Some steps are still open.');
      if (!/^https:\/\/\S+\.\S+/.test(r.gh || ''))
        return say('Add the link to your work. It begins with https://');
      if ((r.lr || '').trim().length < 20) return say('Write two or three sentences about what you learned.');
    }
    cfinish(id, {});
    say(
      k == 'm' ? 'Module finished, 20 XP. The next one is open.' : `Course ${n} finished, 100 XP. Well done.`,
    );
    draw();
  }
});
