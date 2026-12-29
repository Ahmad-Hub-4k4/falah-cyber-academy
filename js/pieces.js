/* ---- pieces ---- */
const WORD = ['To do', 'Doing', 'Done', 'Skipped'],
  HINT = new Set(),
  QZ = {};
const seg = (n) =>
  `<div class="seg" aria-hidden="true">${ALL.map((k) => `<i class="${['', 'o', 'd', 'k'][st('w' + n + k)]}"></i>`).join('')}</div>`;
const step = (id) => {
  const { k, i } = pid(id),
    o = open(id);
  return `<a href="#${slug(id)}" data-s="${st(id)}" data-o="${+o}"><span class="ic">${ic(o ? k : 'lock', 22)}</span><span><b>${esc(label(id))}</b><small>${k == 'd' ? DAY[i - 1] : k == 'l' ? 'Sat' : k == 'p' ? 'Sun' : 'Any day'} · ${KIND[k]}${LES[id]?.g ? ' and challenge' : ''}${o ? '' : ' · ' + esc(why(id))}</small></span><span class="mut">${o ? WORD[st(id)] : ''}</span></a>`;
};
const note = (id, f, t, ph) =>
  `<label>${t}<textarea id="${f}-${id}" data-f="${f}" data-id="${id}" maxlength="6000" placeholder="${esc(ph)}">${esc(R(id)[f])}</textarea></label>`;
const mins = (id) =>
  `<label>Minutes<input id="m-${id}" type="number" min="0" max="900" inputmode="numeric" data-f="m" data-id="${id}" value="${esc(R(id).m ?? MIN[pid(id).k])}"></label>`;
const opts = (id, j, q, z) =>
  `<div class="opt">${z.o.map((o, x) => `<button data-a="pick" data-id="${id}" data-j="${j}" data-x="${x}" data-k="${id}${j}${x}" class="${z.p == null ? '' : o == q[1] ? 'y' : o == z.p ? 'n' : ''}" ${z.p == null ? '' : 'aria-disabled="true"'}>${md(o)}</button>`).join('')}</div>`;
const code = (c) => `<div class="cp"><pre>${esc(c)}</pre><button data-a="cp">Copy</button></div>`;

function lesson(id) {
  const { n, i } = pid(id),
    d = wk(n).d[i - 1],
    l = LES[id];
  if (!l)
    return `<section><p class="say">${md(d[1])}</p></section><section><h2>Learn</h2><p>${md(d[2])}</p></section><section><h2>Your task</h2><p>${md(d[3])}</p></section><section><p class="pan mut">You learn this topic best by doing it. Read the idea, open the free official lab behind the link, and write down two sentences: what the cause was and what the repair is.</p></section>`;
  const z = QZ[id] || (QZ[id] = { p: R(id).c ? l.k[1] : null, o: mix(l.k.slice(1, -1), seed(id)) });
  return `<section><h2>The idea</h2>${l.i.map((p) => `<p>${md(p)}</p>`).join('')}</section>
 <section><div class="say"><b>Picture it.</b> ${md(l.e)}</div></section>
 ${l.f ? `<section class="wide"><h2>Watch it move</h2><div class="pan" data-g="flow"></div></section>` : ''}
 <section><h2>Why security people care</h2><p>${md(l.m)}</p></section>
 <section><h2>Do it with me</h2><ol class="steps">${l.s.map((s) => `<li>${md(s[0])}${s[1] ? code(s[1]) : ''}${s[2] ? `<p class="mut">${md(s[2])}</p>` : ''}</li>`).join('')}</ol></section>
 <section class="wide"><h2>Challenge${R(id).gm ? ', won' : ' for 15 XP'}</h2><div class="game" data-g="main" ${R(id).gm ? 'data-w' : ''}></div></section>
 <section><h2>Your task today</h2><p>${md(d[3])}</p><p class="mut" style="margin-top:10px">Go deeper: ${md(d[2])}</p></section>
 <section class="two"><div class="say rd" style="font-size:16px"><h3 style="margin-bottom:8px">Common mistakes</h3><ul class="l">${l.w.map((x) => `<li>${md(x)}</li>`).join('')}</ul></div><div class="say cy" style="font-size:16px"><h3 style="margin-bottom:8px">Remember</h3><ul class="l">${l.r.map((x) => `<li>${md(x)}</li>`).join('')}</ul></div></section>
 <section id="ask"><h2>One question before you go</h2><p><b>${md(l.k[0])}</b></p>${opts(id, 0, l.k, z)}${z.p == null ? '' : `<p style="margin-top:10px">${z.p == l.k[1] ? 'Right.' : 'Not yet.'} ${md(l.k[4])}</p>${z.p == l.k[1] ? '' : `<button data-a="again" data-id="${id}" style="margin-top:10px">Try again</button>`}`}</section>`;
}
function main(id) {
  const { n, k } = pid(id),
    w = wk(n),
    r = R(id);
  if (k == 'd') return lesson(id);
  if (k == 'l') {
    const L = LABS[n];
    return `<section><h2>Your lab</h2><p style="font-size:17px">${md(w.lab)}</p></section><section><h2>Steps</h2>${(L || ['Open the lab and read the goal first.', 'Work slowly. Write down every command and what it showed.', 'Repeat one step without looking at the guide.']).map((x, j) => `<label class="row" style="flex-wrap:nowrap;align-items:flex-start;padding:9px 0;font-weight:400"><input type="checkbox" data-a="lb" data-id="${id}" data-j="${j}" data-k="${id}x${j}" ${(r.x || [])[j] ? 'checked' : ''}><span>${md(x)}</span></label>`).join('')}</section>${DS.every((x) => ok('w' + n + x)) ? '' : `<section><p class="pan mut">You may start now. It is easier after the lessons of <a href="#week-${n}">week ${n}</a>.</p></section>`}`;
  }
  if (k == 'p')
    return `<section><h2>What you build</h2><p style="font-size:17px">${md(w.p.b)}</p></section><section><h2>Finish line</h2><label class="row" style="align-items:flex-start;flex-wrap:nowrap;font-weight:400"><input type="checkbox" id="ok-${id}" data-a="ok" data-id="${id}" data-k="${id}ok" ${r.ok ? 'checked' : ''}><span>${md(w.p.d)}</span></label></section><section>${HINT.has(id) ? `<p class="say am">${md(w.p.h)}</p>` : `<button data-a="hint" data-id="${id}">Show a hint</button>`}</section><section class="stack"><h2>Your proof</h2><label>GitHub link<input id="gh-${id}" type="url" data-f="gh" data-id="${id}" placeholder="https://github.com/…" value="${esc(r.gh)}"></label>${note(id, 'lr', 'What I learned', 'Two or three lines in your own words')}</section>${DS.every((x) => ok('w' + n + x)) ? '' : `<section><p class="pan mut">You may start now. It is easier after the lessons of <a href="#week-${n}">week ${n}</a>.</p></section>`}`;
  if (k == 'r')
    return `<section><p style="font-size:18px">${md(w.r.s)}</p></section><section><div class="say am"><b>Your job.</b> ${md(w.r.j)}</div></section><section>${HINT.has(id) ? `<p class="say cy">${md(w.r.h)}</p>` : `<button data-a="hint" data-id="${id}">Show a hint</button>`}</section><section class="stack">${note(id, 'a', 'My answer', 'Write it as if a real person is waiting for your help')}${r.seen ? `<div class="say"><b>A good answer.</b> ${md(w.r.a)}</div><div class="row"><button class="${st(id) == 2 ? '' : 'go'}" data-a="st" data-id="${id}" data-v="2" data-k="${id}s2">${st(id) == 2 ? 'Solved' : 'I covered the main points'}</button><button data-a="st" data-id="${id}" data-v="1" data-k="${id}s1">I missed something</button></div>` : `<button class="go" id="cmp-${id}" data-a="seen" data-id="${id}" ${(r.a || '').trim().length >= 60 ? '' : 'disabled'}>Compare with a good answer</button><p class="mut">Write at least two sentences first.</p>`}</section>`;
  const z = QZ[id] || (QZ[id] = w.q.map((q) => ({ p: null, o: mix(q.slice(1, -1)) }))),
    all = z.every((x) => x.p != null),
    sc = z.filter((x, j) => x.p == w.q[j][1]).length;
  return (
    w.q
      .map(
        (q, j) =>
          `<section><p><b>${md(q[0])}</b></p>${opts(id, j, q, z[j])}${z[j].p == null ? '' : `<p style="margin-top:8px">${z[j].p == q[1] ? 'Right.' : 'Not yet.'} ${md(q[4])}</p>`}</section>`,
      )
      .join('') +
    (all
      ? `<section><p class="say"><b>${sc} of 3.</b> ${sc == 3 ? 'You are ready for more.' : 'Read the reasons, look at the lesson again, then try once more.'}</p><button data-a="again" data-id="${id}" style="margin-top:12px">Try again</button></section>`
      : '')
  );
}
/* the liquid button that finishes a lesson, lab or project */
const done = (id, wait, off) =>
  st(id) == 2
    ? FX.SLIDE(`data-k="${id}s2" aria-disabled="true"`, 'Finished', 'done' + (V.pop == id ? ' pop' : ''))
    : FX.SLIDE(
        `data-a="st" data-id="${id}" data-v="2" data-k="${id}s2" ${off ? 'disabled' : ''}`,
        'Slide to finish',
        wait ? 'wait' : '',
      );
function side(id) {
  const { n, k, i } = pid(id),
    r = R(id),
    s = st(id),
    need = k == 'd' && LES[id] && !r.c && s != 2,
    lneed = k == 'l' && LABS[n] && !(r.x && r.x.filter(Boolean).length >= LABS[n].length) && s != 2,
    can = r.ok && (r.lr || '').trim().length >= 20;
  const b =
    k == 'd' || k == 'l'
      ? `${done(id, need || lneed)}<div class="sw" role="group" aria-label="Status">${WORD.map((w, v) => (v == 2 ? '' : `<button data-a="st" data-id="${id}" data-v="${v}" data-k="${id}s${v}" aria-pressed="${s == v}">${v == 3 ? 'Skip' : w}</button>`)).join('')}</div>${need ? '<p class="mut" style="font-size:14.5px">Answer the question at the end, then slide.</p>' : lneed ? '<p class="mut" style="font-size:14.5px">Tick every step, then slide.</p>' : ''}${mins(id)}`
      : k == 'p'
        ? `${done(id, 0, !can && s != 2)}${s == 2 ? `<button style="width:100%" data-a="st" data-id="${id}" data-v="1">Open again</button>` : s == 1 ? '' : `<button style="width:100%" data-a="st" data-id="${id}" data-v="1">I started</button>`}${can || s == 2 ? '' : '<p class="mut" style="font-size:14.5px">Tick the finish line and write what you learned.</p>'}${mins(id)}`
        : `<p><b>${WORD[s]}</b></p>`;
  const nx = k == 'd' ? DAYS[DAYS.indexOf(id) + 1] : n < 28 ? 'w' + (n + 1) + k : null;
  return `<div class="pan stack"><p class="row" style="color:var(${COL[k]});font-weight:600">${ic(k, 20)} ${KIND[k]}, ${XP[k]} XP</p>${b}${k == 'd' ? note(id, 'n', 'My notes', 'What did I learn? What was hard?') + `<button style="width:100%" data-a="ask" data-id="${id}">Copy help prompt</button>` : k == 'l' ? note(id, 'n', 'Lab notes', 'Commands I used, and what they showed') : ''}${s >= 2 && nx && open(nx) ? `<a class="btn go" style="width:100%" href="#${slug(nx)}">Next ${KIND[k].toLowerCase()}</a>` : ''}</div>`;
}
