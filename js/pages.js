/* ---- pages ---- */
const today = () => dk(new Date());
function daily() {
  const p = [];
  for (const id of DAYS) if (LES[id] && ok(id)) p.push(LES[id].k);
  for (const w of WK) if (ok('w' + w.n + 'q')) p.push(...w.q);
  if (!p.length) return null;
  return p[seed(today()) % p.length];
}
const V = {
  today() {
    const s = stats(),
      me = R('me'),
      f = (me.name || '').trim().split(/\s+/)[0],
      nx = nextOf('d'),
      n = nx ? pid(nx).n : 28,
      w = wk(n),
      i = rank(s.xp),
      up = RANK[i + 1],
      dq = daily(),
      da = R('daily').d == today();
    const M = ['d', 'l', 'p', 'r']
      .map((k) => {
        const id = nextOf(k),
          o = id && open(id);
        return `<a href="#${id ? slug(id) : 'progress'}" data-t="${k}" style="--k:var(${COL[k]})">${ic(k, 28)}<span>${{ d: 'Next lesson', l: 'Next lab', p: 'Next project', r: 'Next real problem' }[k]}</span><h3>${id ? esc(label(id)) : 'All finished'}</h3><small>${id ? (o ? `Unit ${pid(id).n}, ${XP[k]} XP` : esc(why(id))) : 'Well done'}</small></a>`;
      })
      .join('');
    return `<div class="band"><div class="bg"><img src="img/bazaar.webp" alt=""></div><div class="hero"><div class="stack"><p class="hi">Assalam-o-Alaikum${f ? ', ' + esc(f) : ''}</p><h1>${nx ? esc(label(nx)) : 'You finished every lesson'}</h1>${nx ? `<p class="mut">Unit ${n}, lesson ${pid(nx).i}. ${esc(w.t)}.</p><p style="font-size:17px;max-width:56ch">${md(w.d[pid(nx).i - 1][1])}</p>` : ''}<div class="row">${nx ? `<a class="btn go" href="#${slug(nx)}">Start this lesson</a>` : ''}<a class="btn" href="#practice">Play and practise</a></div>
 <div><div class="row" style="justify-content:space-between"><b>${RANK[i][1]}</b><span class="mut">${s.xp} XP${up ? `, ${up[0] - s.xp} to ${up[1]}` : ''}</span></div><div class="rank" style="margin-top:8px"><i style="width:${up ? ((s.xp - RANK[i][0]) / (up[0] - RANK[i][0])) * 100 : 100}%"></i></div></div>
</div>${plan(n)}</div><div class="nums"><div><b>${s.done}</b><span>of ${TOTAL} done</span></div><div><b>${s.streak}</b><span>day streak</span></div><div><b>${s.games}</b><span>challenges won</span></div><div><b>${hrs(s.min)}</b><span>studied</span></div></div></div>
 ${me.name ? '' : `<section class="pan row" style="justify-content:space-between"><div><h2>First, tell the academy who you are</h2><p class="mut">Name, university, goal and laptop. It takes one minute and saves by itself.</p></div><a class="btn go" href="#profile">Fill in my profile</a></section>`}
 ${V.move ? `<section class="pan row" style="justify-content:space-between"><div><h2>Is this your progress?</h2><p class="mut">This browser also holds progress that was made without an account.</p></div><div class="row"><button class="go" data-a="move" data-v="1">Yes, add it to my account</button><button data-a="move" data-v="0">No</button></div></section>` : ''}
 ${remind()}
 ${raceCard()}
 <section><h2>Your open missions</h2><p class="mut" style="margin-top:6px">Finish one and the next of its kind opens.</p><div class="mis">${M}</div></section>
 ${
   dq
     ? `<section class="pan"><h2>Question of the day</h2>${
         da
           ? `<p style="margin-top:10px">${R('daily').ok ? 'Right, 5 XP. Come back tomorrow.' : 'Not today. The answer: ' + md(dq[1]) + '. ' + md(dq.at(-1))}</p>`
           : `<p style="margin-top:10px"><b>${md(dq[0])}</b></p><div class="opt">${mix(
               dq.slice(1, -1),
               seed(today() + 'x'),
             )
               .map((o) => `<button data-a="day" data-v="${esc(o)}">${md(o)}</button>`)
               .join('')}</div>`
       }</section>`
     : ''
 }
 <section><h2>Unit ${n}: ${esc(w.t)}</h2><p class="mut" style="margin:6px 0 10px">${esc(w.g)}</p><div class="path">${ALL.map((k) => step('w' + n + k)).join('')}</div></section>`;
  },
  roadmap() {
    const nx = nextOf('d'),
      cur = nx ? pid(nx).n : 0;
    return `<h1>8+ weeks, one app, one story</h1><p style="max-width:66ch;margin-top:12px;font-size:17px">You learn the basics, build a small app called SafeNotes, attack it, defend it, and then put a controlled AI helper on guard.</p><p style="margin-top:10px"><a href="#courses">See the eight courses by subject</a></p>${FX.finder}<section class="pan" style="margin-top:20px"><h2>The 8+ week plan</h2><p class="mut" style="margin:6px 0 12px;max-width:70ch">28 short units. The fastest way takes 8 weeks: the lessons alone take about 2 hours a day, and with every lab, project and real problem it is about 4 hours a day. With less time it takes longer, and that is fine: nothing runs out.</p><ol class="w8">${PLAN.map(([a, b], i) => `<li class="${cur && planWeek(cur) == i + 1 ? 'now' : ''}"${cur && planWeek(cur) == i + 1 ? ' aria-current="step"' : ''}><b>Week ${i + 1}</b><a href="#unit-${a}">Units ${a} to ${b}</a><span>${WK.slice(a - 1, b).map((w) => esc(w.t)).join(', ')}</span></li>`).join('')}</ol></section><div class="metro draw" style="max-width:860px;margin:20px auto 0">${FX.metro(1)}</div>
 <div class="two sec"><div class="pan"><h3>Four chains</h3><p class="mut" style="margin-top:6px">Lessons, labs, projects and real problems each unlock one by one. Finish lab 1 and lab 2 opens.</p></div><div class="pan"><h3>A boss at the end of each part</h3><p class="mut" style="margin-top:6px">Six decisions, three hearts. Finish the lessons of the part to meet it. Win it and finish the projects to enter the next part.</p></div><div class="pan"><h3>Learn, then prove</h3><p class="mut" style="margin-top:6px">Each lesson ends with one question. 23 units have full lessons with challenges. Units 14 to 18 work with free official labs.</p></div></div>
 ${PARTS.map((p, i) => {
   const b = i + 1,
     won = R('b' + b).s == 2;
   return `<section><h2>Part ${b}: ${esc(p.t)}</h2><p class="mut" style="margin-top:6px;max-width:70ch">${esc(p.i)}</p><div class="wk">${p.w
     .map((w) => {
       const s = full(w.n) ? 'done' : w.n == cur ? 'now' : open('w' + w.n + 'd1') ? 'open' : 'lock';
       return `<a href="#unit-${w.n}" data-s="${s}">${FX.artOf(w)}<span class="no">Unit ${w.n}${{ done: ', finished', now: ', you are here', open: '', lock: ', locked' }[s]}</span><h3>${esc(w.t)}</h3><p>${esc(w.g)}</p>${seg(w.n)}</a>`;
     })
     .join(
       '',
     )}<a class="boss" href="#boss-${b}"><span class="no">${won ? 'Boss case, won' : bossOpen(b) ? 'Boss case, open' : 'Boss case, locked'}</span><h3>${esc(BOSS[i].t)}</h3><p>${esc(BOSS[i].s)}</p><span style="color:var(--r)">${ic(bossOpen(b) ? 'b' : 'lock', 38)}</span></a></div></section>`;
 }).join('')}`;
  },
  week(n) {
    const w = wk(n),
      k = 'w' + n + 'k',
      left = DS.some((x) => !ok('w' + n + x));
    return `<p class="mut"><a href="#roadmap">Roadmap</a> / Part ${w.part + 1}: ${esc(PARTS[w.part].t)}</p><h1 style="margin-top:8px">Unit ${n}: ${esc(w.t)}</h1><p style="font-size:17px;margin:10px 0 16px">${esc(w.g)}</p>${seg(n)}<div class="path sec">${ALL.map((x) => step('w' + n + x)).join('')}</div>
 ${left && open('w' + n + 'd1') ? `<p class="row mut" style="margin-top:20px">Already know this unit? ${R(k).s ? `<a class="btn" href="#unit-${n}-check">Open the quick check</a> With 3 of 3 the open lessons are marked as skipped.` : `<button data-a="know" data-id="${k}">Prove it with the quick check</button>`}</p>` : ''}
 <div class="row sec" style="justify-content:space-between">${n > 1 ? `<a class="btn" href="#unit-${n - 1}">Unit ${n - 1}</a>` : '<span></span>'}${n < 28 ? `<a class="btn" href="#unit-${n + 1}">Unit ${n + 1}</a>` : ''}</div>`;
  },
  item(id) {
    const { n, k, i } = pid(id),
      y = why(id),
      w = wk(n),
      head = `<p class="mut"><a href="#roadmap">Roadmap</a> / <a href="#unit-${n}">Unit ${n}: ${esc(w.t)}</a>${k == 'd' ? ' / Lesson ' + i : ''}</p><h1 style="margin-top:8px">${esc(label(id))}</h1>`;
    if (y == ACC)
      return (
        head +
        `<div class="pan stack" style="margin-top:22px;max-width:640px"><h2>Unit 1 was the free tour. You are ready for more.</h2><p>${ACC}</p><div class="row"><a class="btn go" href="#sign-up">Create a free account</a><a class="btn" href="#sign-in">Sign in</a></div></div>`
      );
    if (y) {
      const q =
        k == 'q'
          ? DS.map((x) => 'w' + n + x).find((x) => !ok(x))
          : k == 'd'
            ? DAYS.find((x) => !ok(x)) == id
              ? null
              : DAYS.find((x) => !ok(x))
            : nextOf(k);
      return (
        head +
        `<div class="pan stack" style="margin-top:22px;max-width:640px"><p style="color:var(--mut)">${ic('lock', 34)}</p><h2>Still locked</h2><p>${esc(y)}</p><div class="row">${q ? `<a class="btn go" href="#${slug(q)}">Go to ${esc(label(q))}</a>` : `<a class="btn go" href="#roadmap">See the boss case</a>`}<a class="btn" href="#unit-${n}">Back to unit ${n}</a></div></div>`
      );
    }
    return head + `<div class="doc"><div class="les">${main(id)}</div><aside>${side(id)}</aside></div>`;
  },
  boss(b) {
    const B = BOSS[b - 1],
      r = R('b' + b),
      o = bossOpen(b),
      g = V.bs && V.bs.b == b ? V.bs : null,
      head = `<p class="mut"><a href="#roadmap">Roadmap</a> / Part ${b}</p><h1 style="margin-top:8px">${esc(B.t)}</h1><p style="font-size:18px;max-width:64ch;margin-top:12px">${esc(B.s)}</p>`;
    if (!o)
      return (
        head +
        `<div class="pan stack sec" style="max-width:640px"><p class="mut">${ic('lock', 34)}</p><p>Finish all lessons of Part ${b} to open this case.</p><a class="btn" href="#unit-${pw(b - 1).find((n) => DS.some((k) => !ok('w' + n + k)))}">Go to the next open unit</a></div>`
      );
    if (!g)
      return (
        head +
        `<div class="pan stack sec" style="max-width:640px"><p>${r.s == 2 ? `You won this case with ${esc(r.h)} of 3 hearts left.` : 'Six decisions. Each wrong one costs a heart. With no hearts left, the case starts again.'}</p><button class="go" data-a="bgo" data-b="${b}">${r.s == 2 ? 'Play again' : 'Take the case'}</button></div>`
      );
    if (g.end)
      return (
        head +
        `<div class="pan stack sec" style="max-width:640px"><h2>${g.h > 0 ? 'Case closed' : 'The case got away'}</h2><p>${g.h > 0 ? `You kept ${g.h} of 3 hearts.` : `You reached decision ${g.i + 1} of 6. Read the reasons again and try once more.`}</p><div class="row"><button class="${g.h > 0 ? '' : 'go'}" data-a="bgo" data-b="${b}">Play again</button><a class="btn ${g.h > 0 ? 'go' : ''}" href="#roadmap">Back to the roadmap</a></div></div>`
      );
    const q = B.q[g.i];
    return (
      head +
      `<div class="pan sec" style="max-width:820px"><div class="row" style="justify-content:space-between"><b>Decision ${g.i + 1} of 6</b><span style="color:var(--r)" aria-label="${g.h} hearts left">${'♥'.repeat(g.h)}<span class="mut">${'♡'.repeat(3 - g.h)}</span></span></div><p style="font-size:18px;margin-top:14px"><b>${md(q[0])}</b></p><div class="opt">${g.o.map((o, x) => `<button data-a="bpick" data-x="${x}" class="${g.p == null ? '' : o == q[1] ? 'y' : o == g.p ? 'n' : ''}" ${g.p == null ? '' : 'aria-disabled="true"'}>${md(o)}</button>`).join('')}</div>${g.p == null ? '' : `<p style="margin:12px 0">${g.p == q[1] ? 'Right.' : 'That costs a heart.'} ${md(q[5])}</p><button class="go" data-a="bnext">${g.h < 1 || g.i == 5 ? 'See the result' : 'Next decision'}</button>`}</div>`
    );
  },
  list(k, h, p, sub) {
    const ids = chain(k),
      f = V.f || 'all',
      sh = ids.filter(
        (id) => f == 'all' || (f == 'done' ? ok(id) : f == 'open' ? open(id) && !ok(id) : !open(id)),
      ),
      nx = nextOf(k),
      d = ids.filter(ok).length;
    return `<h1>${h}</h1><p style="max-width:66ch;margin:12px 0 18px">${p}</p>${nx && open(nx) ? `<div class="pan row" style="justify-content:space-between;border-color:var(${COL[k]})"><div><p style="color:var(${COL[k]});font-weight:600">Open now, ${d} of 28 finished</p><h2 style="margin-top:6px">${esc(label(nx))}</h2></div><a class="btn go" href="#${slug(nx)}">${st(nx) ? 'Continue' : 'Start'}</a></div>` : ''}
 <div class="chips" style="margin-top:20px">${[
   ['all', 'All 28'],
   ['open', 'Open now'],
   ['done', 'Finished'],
   ['lock', 'Locked'],
 ]
   .map(
     ([v, t]) => `<button data-a="flt" data-v="${v}" data-k="f${v}" aria-pressed="${f == v}">${t}</button>`,
   )
   .join('')}</div><div style="margin-top:14px">${
   sh
     .map((id) => {
       const n = pid(id).n,
         o = open(id);
       return `<a class="li" href="#${slug(id)}"><span class="${o ? '' : 'mut'}" style="color:var(${ok(id) ? '--g' : o ? COL[k] : '--mut'})">${ic(ok(id) ? 'q' : o ? k : 'lock', 24)}</span><span class="${o ? '' : 'mut'}"><b>${n}. ${esc(k == 'l' ? wk(n).t : label(id))}</b><small>${o ? sub(wk(n), id) : 'Opens after ' + (k == 'l' ? 'lab ' : k == 'p' ? 'project ' : 'problem ') + (n - 1)}</small></span><span class="mut">${o ? WORD[st(id)] : ''}</span></a>`;
     })
     .join('') || '<p class="mut">Nothing here yet.</p>'
 }</div>`;
  },
  labs() {
    return V.list(
      'l',
      'Labs',
      'One lab for each unit, on free platforms or on your own machine. Finish a lab and the next one opens.',
      (w) => esc(bare(w.lab)),
    );
  },
  projects() {
    return V.list(
      'p',
      'Projects',
      '28 small projects, one after the other. Projects 13, 21 and 28 are your portfolio.',
      (w, id) => esc(bare(w.p.b)) + (/^https:\/\//.test(R(id).gh || '') ? ' Link saved.' : ''),
    );
  },
  problems() {
    return V.list(
      'r',
      'Real-world problems',
      'People with real trouble: a shop, a school, a clinic, your own uncle. The stories are invented, the situations happen every day. Solve one and the next person calls.',
      (w) => esc(bare(w.r.s)),
    );
  },
  practice() {
    const P = [
      ['terminal', 'Terminal', 'An invented Linux server. Try every command, break nothing.', 't', '--g'],
      ['python', 'Python workshop', 'Write and run Python in the page.', 't', '--c'],
      ['sql', 'SQL workshop', 'A real small database with users and logins.', 't', '--c'],
      ['web', 'Web page workshop', 'Write HTML and JavaScript, see it at once.', 't', '--c'],
      ['ports', 'Port sprint', 'Ten ports, as fast as you can.', 'star', '--a'],
      ['chmod', 'Rights trainer', 'From 640 to rw-r----- and back.', 'lock', '--a'],
      ['subnet', 'Subnet trainer', 'Network, broadcast, size.', 'star', '--a'],
      ['wifi', 'The stranger on the Wi-Fi', 'See what HTTP gives away.', 'r', '--r'],
    ];
    return `<h1>Play and practise</h1><p style="max-width:66ch;margin-top:12px;font-size:17px">Always open. Nothing here can break your computer, and nothing leaves this page.</p><div class="mis sec" style="margin-top:22px">${P.map(([k, t, d, i, c]) => `<a href="#practice-${k}" style="--k:var(${c})">${ic(i, 28)}<h3>${t}</h3><p class="mut" style="font-size:15px">${d}</p><small>${k == 'ports' && R('play').ports ? `Best: ${R('play').ports} seconds` : ''}</small></a>`).join('')}</div>`;
  },
  play(k) {
    const T = {
      terminal: 'Terminal',
      python: 'Python workshop',
      sql: 'SQL workshop',
      web: 'Web page workshop',
      ports: 'Port sprint',
      chmod: 'Rights trainer',
      subnet: 'Subnet trainer',
      wifi: 'The stranger on the Wi-Fi',
    };
    return `<p class="mut"><a href="#practice">Play and practise</a></p><h1 style="margin:8px 0 20px">${T[k]}</h1><div class="game" data-g="free" data-v="${k}"></div>`;
  },
  progress() {
    const s = stats(),
      d = new Date();
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7) - 17 * 7);
    let h = '';
    const td = today();
    for (let i = 0; i < 126; i++) {
      const k = dk(d),
        c = s.days[k] || 0;
      h +=
        k > td
          ? '<i style="visibility:hidden"></i>'
          : `<i class="a${Math.min(c, 3)}" title="${k}: ${c} finished"></i>`;
      d.setDate(d.getDate() + 1);
    }
    const rec = each()
        .filter((i) => R(i).s == 2 && R(i).t)
        .sort((a, b) => R(b).t - R(a).t)
        .slice(0, 10),
      i = rank(s.xp),
      up = RANK[i + 1];
    return `<h1>${RANK[i][1]}, ${s.xp} XP</h1><p class="mut" style="margin:10px 0 12px">${up ? `${up[0] - s.xp} XP to ${up[1]}` : 'The highest rank'}</p><div class="rank"><i style="width:${up ? ((s.xp - RANK[i][0]) / (up[0] - RANK[i][0])) * 100 : 100}%"></i></div><div class="nums" style="margin-top:20px"><div><b>${s.done}/${TOTAL}</b><span>finished, ${s.skip} skipped</span></div><div><b>${s.streak}</b><span>day streak, best ${s.best}</span></div><div><b>${hrs(s.min)}</b><span>studied</span></div><div><b>${s.boss.length}/5</b><span>boss cases won</span></div></div>
 <section><h2>Badges</h2><div class="bdg">${BADGE.map(([t, x, f, k]) => `<div class="${f(s) ? 'on' : ''}">${ic(k, 26)}<b>${t}</b>${x}</div>`).join('')}</div></section>
 <div class="two sec"><section class="pan" style="margin:0"><h2>Skills</h2><div style="margin-top:12px">${SK.map(
   ([t, ws]) => {
     const a = ws.reduce((x, n) => x + cnt(n), 0),
       b = ws.length * 9;
     return `<div class="bar"><span>${t}</span><div><i style="width:${(a / b) * 100}%"></i></div><span class="mut">${a}/${b}</span></div>`;
   },
 ).join('')}</div></section>
 <section class="pan" style="margin:0"><h2>Last 18 weeks</h2><p class="mut" style="margin:6px 0 14px">One square is one day. Brighter means more finished.</p><div class="heat">${h}</div></section></div>
 <section><h2>Recently finished</h2>${rec.map((id) => `<a class="li" href="#${slug(id)}"><span style="color:var(${COL[pid(id).k]})">${ic(pid(id).k, 22)}</span><span><b>${esc(label(id))}</b></span><span class="mut">${new Date(R(id).t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span></a>`).join('') || '<p class="mut" style="margin-top:8px">Nothing yet. Start your first lesson.</p>'}</section>
 <div class="row sec"><button data-a="report">Copy my progress report</button><a class="btn" href="#notes">My notes</a></div>`;
  },
  notes() {
    const q = (V.q || '').toLowerCase(),
      L = [];
    for (const w of WK)
      for (const k of ALL)
        for (const [f, t] of [
          ['n', 'Note'],
          ['lr', 'Learned'],
          ['a', 'Answer'],
        ]) {
          const id = 'w' + w.n + k,
            x = R(id)[f];
          if (x && x.trim() && (!q || (x + label(id)).toLowerCase().includes(q))) L.push([id, t, x]);
        }
    COURSES.forEach((_, j) =>
      callOf(j + 1).forEach((id) => {
        for (const [f, t] of [
          ['n', 'Note'],
          ['lr', 'What I learned'],
        ])
          if ((R(id)[f] || '').toLowerCase().includes(q) && R(id)[f]) L.push([id, t, R(id)[f]]);
      }),
    );
    return `<h1>My notes</h1><label style="margin:16px 0">Search<input id="q" type="search" data-f="q" value="${esc(V.q)}"></label><div>${L.map(([id, t, x]) => `<div class="pan" style="margin-top:10px"><p class="mut"><a href="#${cid(id) ? cslug(id) : slug(id)}">${cid(id) ? 'Course ' + cid(id).n + ': ' + esc(clabel(id)) : `Unit ${pid(id).n}: ${esc(label(id))}`}</a>, ${t.toLowerCase()}</p><p style="white-space:pre-wrap;margin-top:6px">${esc(x)}</p></div>`).join('') || `<p class="mut">${q ? 'No note matches this search.' : 'Notes you write in any task appear here.'}</p>`}</div>`;
  },
  profile() {
    const m = R('me'),
      F = [
        ['name', 'Full name', 'text', 'Your name'],
        ['uni', 'University or school', 'text', ''],
        ['deg', 'Degree and semester', 'text', 'For example: BS Computer Engineering, semester 5'],
        ['start', 'Start date', 'date', ''],
        ['time', 'Study time per day', 'text', 'For example: 45 minutes after Maghrib'],
        ['pc', 'Laptop and lab', 'text', 'For example: Windows 11, 8 GB RAM, Kali in VirtualBox'],
        ['git', 'GitHub', 'url', 'https://github.com/…'],
        ['li', 'LinkedIn', 'url', 'https://www.linkedin.com/in/…'],
      ];
    return `<h1>${m.name ? esc(m.name) : 'My profile'}</h1><p class="mut" style="margin:8px 0 20px">Everything saves while you type. Do not write passwords here.</p><div class="two">${F.map(([k, t, y, ph]) => `<label>${t}<input id="p-${k}" type="${y}" data-f="${k}" data-id="me" placeholder="${esc(ph)}" value="${esc(m[k])}"></label>`).join('')}</div><div class="two" style="margin-top:16px">${note('me', 'goal', 'My goal', 'What do I want to be able to do in one year?')}${note('me', 'why', 'Why it matters to me', 'Read this on a bad day')}</div>
 <section><h2>How the academy works for me</h2><div class="stack" style="margin-top:14px"><label class="row"><input type="checkbox" id="s-open" data-a="set" data-f2="open" ${R('set').open ? 'checked' : ''}>Open everything now, without locks</label><label class="row"><input type="checkbox" id="s-nohd" data-a="set" data-f2="nohd" ${R('set').nohd ? '' : 'checked'}>Show two Hadith after I finish something</label></div></section>
 <section><h2>${USER ? 'My account' : 'Where my data is'}</h2>${USER ? `<p style="margin:8px 0 4px">Signed in as <b>${esc(USER.email)}</b></p><p class="mut" id="saved">${saved()[0]}.</p><div class="row" style="margin:14px 0 22px"><button data-a="out">${V.out ? 'Sign out anyway' : 'Sign out'}</button><a class="btn" href="#new-password">Change my password</a>${USER.email == CONFIG.owner.email ? '<a class="btn" href="#owner">Students</a>' : ''}</div>` : `<p class="mut" style="max-width:70ch;margin:8px 0 14px">Your progress is saved in this browser only. With a free account it is safe and you can go on with any device.</p><div class="row" style="margin-bottom:22px"><a class="btn go" href="#sign-up">Create a free account</a><a class="btn" href="#sign-in">Sign in</a></div>`}
 <h3 style="margin-bottom:10px">Backup</h3><div class="row"><button data-a="save">Save a backup file</button><button data-a="copy">Copy the backup as text</button><label class="btn">Restore from a file<input id="file" type="file" accept=".json,application/json" style="position:absolute;width:1px;height:1px;min-height:0;opacity:0"></label></div>
 <details style="margin-top:16px"><summary>Restore from copied text</summary><textarea id="paste" style="margin:10px 0" placeholder="Paste the backup text here"></textarea><button data-a="paste">Restore this text</button></details>
 <details style="margin-top:10px" ${V.w ? 'open' : ''}><summary>Start again from zero</summary><p style="margin:10px 0">This removes all progress, notes and your profile. Save a backup first.</p><button data-a="wipe" ${V.w ? 'data-hold' : ''}><span>${V.w ? 'Hold to delete everything' : 'Delete my progress'}</span></button></details>${USER ? `<details style="margin-top:10px" ${V.gone ? 'open' : ''}><summary>Delete my account</summary><p style="margin:10px 0">This removes your account, your progress and your notes for good. It cannot be undone.</p><button data-a="gone" ${V.gone ? 'data-hold' : ''}><span>${V.gone ? 'Hold to delete my account' : 'Delete my account'}</span></button></details>` : ''}</section>`;
  },
};
const NAV = [
    ['today', 'Today'],
    ['roadmap', 'Roadmap'],
    ['courses', 'Courses'],
    ['labs', 'Labs'],
    ['projects', 'Projects'],
    ['problems', 'Problems'],
    ['practice', 'Practice'],
    ['race', 'Race'],
    ['progress', 'Progress'],
    ['notes', 'Notes'],
    ['profile', 'Profile'],
  ],
  PL = ['terminal', 'python', 'sql', 'web', 'ports', 'chmod', 'subnet', 'wifi'];
const visitor = () => !USER && !real(S.r);
function route() {
  const h = location.hash.slice(1);
  let m = /^(?:unit|week)-(\d+)(?:-([\w-]+))?$/.exec(h); // old links began with week
  if (m && wk(+m[1])) {
    const n = +m[1],
      s = m[2],
      i = Math.max(DAY.findIndex((d) => d.toLowerCase() == s), +(/^lesson-([1-5])$/.exec(s)?.[1] || 0) - 1),
      k = { lab: 'l', project: 'p', problem: 'r', check: 'q' }[s] || (i >= 0 ? 'd' + (i + 1) : '');
    return k ? { p: 'item', a: 'w' + n + k, g: 'roadmap' } : { p: 'week', a: n, g: 'roadmap' };
  }
  if ((m = /^course-([1-8])(?:-(?:module-(\d+)|(test|project)))?$/.exec(h))) {
    const n = +m[1];
    if (m[2] && !co(n).m[m[2] - 1]) return { p: 'course', a: n, g: 'courses' };
    return m[2]
      ? { p: 'cmod', a: `c${n}m${+m[2]}`, g: 'courses' }
      : m[3]
        ? { p: m[3] == 'test' ? 'ctest' : 'cproj', a: `c${n}${m[3] == 'test' ? 'q' : 'p'}`, g: 'courses' }
        : { p: 'course', a: n, g: 'courses' };
  }
  if ((m = /^boss-([1-5])$/.exec(h))) return { p: 'boss', a: +m[1], g: 'roadmap' };
  if ((m = /^practice-(\w+)$/.exec(h)) && PL.includes(m[1])) return { p: 'play', a: m[1], g: 'practice' };
  if (FORM[h] || ['privacy', 'home', 'owner'].includes(h)) return { p: h, g: h };
  const p = NAV.some((x) => x[0] == h) ? h : visitor() ? 'home' : 'today';
  return { p, g: p };
}
function draw() {
  const r = route(),
    k = document.activeElement?.dataset?.k,
    s = stats();
  $('#xp').textContent = `${RANK[rank(s.xp)][1]}, ${s.xp} XP`;
  $('#xp').hidden = visitor();
  const TOP = visitor()
    ? [
        ['home', 'Home'],
        ['roadmap', 'Roadmap'],
        ['courses', 'Courses'],
        ['practice', 'Practice'],
      ]
    : NAV.filter((x) => !['profile', 'notes'].includes(x[0])); // the name leads to the profile, Progress leads to the notes
  document.title =
    (r.p == 'home'
      ? ''
      : (r.p == 'item'
          ? label(r.a)
          : cid(r.a)
            ? clabel(r.a)
            : FORM[r.p]?.[0] ||
              NAV.find((x) => x[0] == r.g)?.[1] ||
              (r.p == 'owner' ? 'Students' : 'Your data')) + ' · ') + CONFIG.name;
  $('.brand').href = visitor() ? '#home' : '#today';
  $('#nav').innerHTML = TOP.map(
    ([a, t]) => `<a href="#${a}" ${a == r.g ? 'aria-current="page"' : ''}>${t}</a>`,
  ).join('');
  const old = V.last == location.hash ? [...app.querySelectorAll('[data-g]')] : [];
  V.last = location.hash;
  app.innerHTML = V[r.p](r.a);
  mount(r, old);
  FX.after(r.p);
  chip();
  if (k) app.querySelector(`[data-k="${k}"]`)?.focus({ preventScroll: true });
}
function go() {
  V.last = null;
  const r = route();
  if (r.p != 'profile') V.w = V.gone = V.out = 0;
  if (r.p != 'boss') V.bs = null;
  if (r.p == 'cmod' && !ok(r.a) && !R(r.a).c) delete QZ[r.a];
  if (r.p != 'ctest' || V.ct?.end) V.ct = null;
  V.f = V.fp == r.p ? V.f : null;
  V.fp = r.p;
  if (r.p == 'item' && pid(r.a).k == 'q') delete QZ[r.a];
  wait = false;
  $('#msg .h')?.remove();
  draw();
  $('#nav [aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  scrollTo(0, 0);
  FX.enter();
}
