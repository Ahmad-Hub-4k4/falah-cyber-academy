/* ---- events ---- */
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-a]');
  if (!b || b.disabled) return;
  const { a, id, v } = b.dataset;
  if (a == 'st') setS(id, +v, b);
  if (a == 'ok') {
    put(id, { ok: b.checked, s: Math.max(1, st(id)) });
    draw();
  }
  if (a == 'lb') {
    const x = [...(R(id).x || [])];
    x[+b.dataset.j] = b.checked ? 1 : 0;
    put(id, { x: Array.from(x, (q) => q || 0), s: Math.max(1, st(id)) });
    draw();
  }
  if (a == 'hint') {
    HINT.add(id);
    draw();
  }
  if (a == 'seen') {
    put(id, { seen: 1, s: Math.max(1, st(id)) });
    draw();
  }
  if (a == 'know') {
    put(id, { s: 1 });
    location.hash = id.replace(/w(\d+)k/, 'week-$1-check');
  }
  if (a == 'cp') {
    clip(b.previousElementSibling.textContent, 'Copied.');
    b.textContent = 'Copied';
    b.classList.add('copied');
    setTimeout(() => {
      b.textContent = 'Copy';
      b.classList.remove('copied');
    }, 1600);
  }
  if (a == 'pick') {
    const { n, k } = pid(id),
      x0 = stats().xp;
    if (k == 'd') {
      const z = QZ[id],
        q = LES[id].k;
      if (z.p != null) return;
      z.p = z.o[+b.dataset.x];
      if (z.p == q[1]) {
        put(id, { c: 1, s: Math.max(1, st(id)) });
        say('Right. Slide to finish when your task is done.');
      }
      return draw();
    }
    const z = QZ[id][+b.dataset.j];
    if (z.p != null) return;
    z.p = z.o[+b.dataset.x];
    const w = wk(n);
    if (QZ[id].every((x) => x.p != null)) {
      const sc = QZ[id].filter((x, j) => x.p == w.q[j][1]).length,
        r = R(id);
      put(id, { best: Math.max(sc, r.best || 0), tr: (r.tr || 0) + 1 });
      if (sc == 3 && !ok(id)) {
        put(id, { s: 2, t: Date.now(), m: MIN.q });
        if (R('w' + n + 'k').s) for (const c of DS) if (!ok('w' + n + c)) put('w' + n + c, { s: 3 });
        say('15 XP. Three of three.');
        burst(b);
        hadith();
        after(x0);
      } else if (!ok(id)) put(id, { s: 1 });
    }
    draw();
  }
  if (a == 'again') {
    delete QZ[id];
    draw();
  }
  if (a == 'day') {
    const q = daily(),
      r = R('daily');
    if (r.d == today()) return;
    const y = v == q[1] ? 1 : 0;
    put('daily', { d: today(), ok: y, c: (r.c || 0) + y });
    if (y) burst(b);
    draw();
  }
  if (a == 'bgo') {
    const n = +b.dataset.b;
    V.bs = { b: n, i: 0, h: 3, p: null, o: mix(BOSS[n - 1].q[0].slice(1, 5)) };
    draw();
  }
  if (a == 'bpick') {
    const g = V.bs,
      q = BOSS[g.b - 1].q[g.i];
    if (g.p != null) return;
    g.p = g.o[+b.dataset.x];
    if (g.p != q[1]) {
      g.h--;
      miss(b);
    }
    draw();
  }
  if (a == 'bnext') {
    const g = V.bs;
    if (g.h < 1 || g.i == 5) {
      g.end = 1;
      if (g.h > 0) {
        const x0 = stats().xp,
          was = R('b' + g.b);
        put('b' + g.b, { s: 2, t: was.t || Date.now(), h: Math.max(g.h, was.h || 0) });
        if (was.s != 2) {
          say('150 XP. Boss case won.');
          burst(b);
          hadith();
          after(x0);
        }
      }
    } else {
      g.i++;
      g.p = null;
      g.o = mix(BOSS[g.b - 1].q[g.i].slice(1, 5));
    }
    draw();
  }
  if (a == 'flt') {
    V.f = v;
    draw();
  }
  if (a == 'set') {
    const f = b.dataset.f2;
    put('set', { [f]: f == 'nohd' ? !b.checked : b.checked });
    draw();
  }
  if (a == 'ask') {
    const { n, i } = pid(id),
      w = wk(n),
      d = w.d[i - 1],
      c = (x) => x.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 ($2)');
    clip(
      `Be my patient cybersecurity tutor. I am a beginner. Use simple English and explain hard words in Roman Urdu.\n\nWeek ${n}: ${w.t}\nTopic: ${d[0]}\nIdea: ${d[1]}\nMy task: ${c(d[3])}\n\n1. Explain the idea with one everyday example.\n2. Give me one small exercise that is legal and safe on my own computer.\n3. Ask me three questions, one at a time, and correct me.\nGive hints. Do not do my task for me.`,
      'Help prompt copied. Paste it into Claude or ChatGPT.',
    );
  }
  if (a == 'report') {
    const s = stats(),
      m = R('me');
    clip(
      `${CONFIG.name} progress${m.name ? ' of ' + m.name : ''}, ${new Date().toLocaleDateString('en-GB')}\nRank ${RANK[rank(s.xp)][1]}, ${s.xp} XP. ${s.done} of ${TOTAL} items finished, ${s.skip} skipped, ${s.boss.length} of 5 boss cases, ${hrs(s.min)} studied, streak ${s.streak} days.\n\n${SK.map(([t, ws]) => `${t}: ${ws.reduce((x, n) => x + cnt(n), 0)}/${ws.length * 9}`).join('\n')}\n\nProjects finished:\n${
        WK.filter((w) => st('w' + w.n + 'p') == 2)
          .map((w) => `- ${w.p.t}${R('w' + w.n + 'p').gh ? ' ' + R('w' + w.n + 'p').gh : ''}`)
          .join('\n') || '- none yet'
      }`,
      'Progress report copied.',
    );
  }
  if (a == 'copy') clip(dump(), 'Backup copied. Paste it into a note and keep it safe.');
  if (a == 'save') {
    const name = 'falah-academy-backup-' + today() + '.json',
      data = dump();
    const l = document.createElement('a');
    l.href = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
    l.download = name;
    l.click();
    say('Backup file saved in your downloads.');
  }
  if (a == 'out') signOut(V.out);
  if (a == 'move') moveGuest(v == 1);
  if (a == 'gone') {
    if (V.gone) {
      V.gone = 0;
      deleteAccount();
    } else {
      V.gone = 1;
      draw();
    }
  }
  if (a == 'paste') restore($('#paste').value);
  if (a == 'wipe') {
    if (!V.w) {
      V.w = 1;
      draw();
    } else {
      V.w = 0;
      for (const k of Object.keys(S.r)) S.r[k] = { u: Date.now() };
      for (const k in QZ) delete QZ[k];
      for (const k in MEM) delete MEM[k];
      keep();
      for (const k in S.r) touch(k);
      flush();
      location.hash = 'today';
      go();
      say('Everything is back to zero.');
    }
  }
});
document.addEventListener('input', (e) => {
  const { f, id } = e.target.dataset;
  if (!f) return;
  if (f == 'q') {
    V.q = e.target.value;
    const p = e.target.selectionStart;
    draw();
    const q = $('#q');
    q.focus();
    q.setSelectionRange(p, p);
    return;
  }
  put(id, { [f]: f == 'm' ? Math.max(0, Math.min(900, +e.target.value || 0)) : e.target.value });
  if (f == 'a') {
    const b = document.getElementById('cmp-' + id);
    if (b) b.disabled = e.target.value.trim().length < 60;
  }
  if (f == 'lr' && st(id) != 2) {
    const b = app.querySelector(`[data-k="${id}s2"]`);
    if (b) b.disabled = !(R(id).ok && e.target.value.trim().length >= 20);
  }
});
document.addEventListener('change', async (e) => {
  if (e.target.id == 'file' && e.target.files[0]) {
    restore(await e.target.files[0].text());
    e.target.value = '';
  }
});
addEventListener('hashchange', go);
addEventListener('storage', (e) => {
  if (e.key == keyOf(USER) && e.newValue) {
    try {
      if (merge(JSON.parse(e.newValue).r)) later();
    } catch (x) {}
  }
});
if (history.scrollRestoration) history.scrollRestoration = 'manual';
startAccounts();
go();
chip();
