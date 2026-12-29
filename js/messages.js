/* ---- messages ---- */
let mt;
function say(t, undo) {
  const m = $('#msg');
  m.querySelector('.t')?.remove();
  const d = document.createElement('div');
  d.className = 't row';
  d.style.justifyContent = 'space-between';
  const s = document.createElement('span');
  s.textContent = t;
  s.style.flex = '1';
  d.append(s);
  if (undo) {
    const b = document.createElement('button');
    b.textContent = 'Undo';
    b.onclick = () => {
      undo();
      d.remove();
      draw();
    };
    d.append(b);
  }
  m.append(d);
  clearTimeout(mt);
  mt = setTimeout(() => d.remove(), 7000);
}
function burst(e) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || !e?.getBoundingClientRect) return;
  const r = e.getBoundingClientRect(),
    x = r.left + r.width / 2,
    y = Math.min(innerHeight - 60, Math.max(80, r.top + r.height / 2));
  for (let i = 0; i < 26; i++) {
    const s = document.createElement('i');
    s.className = 'sp';
    s.style.cssText = `left:${x}px;top:${y}px;background:var(${['--g', '--c', '--a', '--r'][i % 4]})`;
    document.body.append(s);
    const a = Math.random() * 6.283,
      d = 70 + Math.random() * 150;
    s.animate(
      [
        { transform: 'none', opacity: 1 },
        {
          transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 60}px) rotate(${d * 3}deg)`,
          opacity: 0,
        },
      ],
      { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.3,1)' },
    ).onfinish = () => s.remove();
  }
}
function after(old) {
  const n = stats().xp,
    i = rank(n);
  if (i > rank(old)) {
    const m = $('#msg');
    m.querySelector('.rk')?.remove();
    const d = el(
      `<div class="rk"><p style="color:var(--a);font-weight:600">New rank</p><h2 style="margin-top:4px">${RANK[i][1]}</h2><p class="mut" style="margin-top:4px">${n} XP. Keep going.</p></div>`,
    );
    m.append(d);
    setTimeout(() => d.remove(), 9000);
    burst(d);
  }
}
function hadith() {
  if (R('set').nohd) return;
  const seen = R('set').hd || [],
    pick = [...HADITH]
      .sort((a, b) => seen.lastIndexOf(a.id) - seen.lastIndexOf(b.id) || Math.random() - 0.5)
      .slice(0, 2);
  put('set', { hd: [...seen, ...pick.map((h) => h.id)].slice(-60) });
  const m = $('#msg');
  m.querySelector('.h')?.remove();
  const d = document.createElement('div');
  d.className = 'h stack';
  d.style.cssText = 'max-height:56vh;overflow:auto';
  d.innerHTML =
    pick
      .map(
        (h) =>
          `<div><p class="ar" lang="ar">${esc(h.ar)}</p><p style="margin-top:4px">${esc(h.en)}</p><p class="mut" style="font-size:14px">${esc(h.ref)}</p></div>`,
      )
      .join('') + '<button>Close</button>';
  d.querySelector('button').onclick = () => d.remove();
  m.prepend(d);
  setTimeout(() => d.remove(), 30000);
}
async function clip(t, m) {
  try {
    await navigator.clipboard.writeText(t);
    say(m);
  } catch (e) {
    const d = document.createElement('textarea');
    d.value = t;
    $('#msg').append(d);
    d.focus();
    d.select();
    setTimeout(() => d.remove(), 20000);
    say('Copy was blocked. Press Ctrl+C now.');
  }
}
const dump = () => JSON.stringify({ app: 'cyberpioneer', saved: new Date().toISOString(), v: 1, r: S.r });
function restore(t) {
  let o;
  try {
    o = JSON.parse(t);
  } catch (e) {
    return say('This is not a backup of the academy.');
  }
  if (!o || typeof o.r != 'object' || !o.r) return say('This is not a backup of the academy.');
  const old = JSON.stringify(S);
  for (const k in o.r)
    if (GOOD.test(k) && o.r[k] && S.r[k] && Object.keys(S.r[k]).length < 2)
      S.r[k] = { ...o.r[k], u: Date.now() };
  merge(o.r);
  keep();
  for (const k in S.r) touch(k);
  flush();
  draw();
  say('Backup restored. The newest version of each item was kept.', () => {
    const p = JSON.parse(old);
    for (const k in S.r) if (!p.r[k]) put(k, { s: 0, n: '', a: '', lr: '', gh: '', gm: 0, c: 0 });
    for (const k in p.r) put(k, p.r[k]);
  });
}
function setS(id, v, src) {
  const was = { ...R(id) },
    { n, k } = pid(id),
    x0 = stats().xp;
  if (v == 2 && was.s != 2) {
    if (k == 'd' && LES[id] && !was.c) {
      say('Answer the question at the end first.');
      $('#ask')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    if (k == 'l' && LABS[n] && (was.x || []).filter(Boolean).length < LABS[n].length)
      return say('Tick every step of the lab first.');
  }
  const x = { s: v };
  if (v == 2) {
    x.t = was.s == 2 ? was.t : Date.now();
    if (was.m == null) x.m = MIN[k];
  } else x.t = null;
  put(id, x);
  if (v >= 2 && (was.s || 0) < 2) {
    const nx = k == 'd' ? DAYS[DAYS.indexOf(id) + 1] : n < 28 ? 'w' + (n + 1) + k : null;
    say(
      (v == 3 ? 'Skipped.' : `${XP[k]} XP.`) +
        (nx && open(nx) && !ok(nx)
          ? ` “${label(nx)}” is open now.`
          : k == 'd' && nx && !open(nx)
            ? ' ' + why(nx)
            : ''),
      () => put(id, { s: 0, t: null, ...was }),
    );
    if (v == 2) {
      burst(src || app);
      V.pop = id;
      setTimeout(() => (V.pop = ''), 1500);
      hadith();
      after(x0);
    }
  }
  draw();
}
