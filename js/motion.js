/* ---- motion: the globe, liquid buttons, metro map, cursor, dark mode and the home page ---- */
const FX = (() => {
  const $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* ---- slide to finish ----
     It is a button: a tap or Enter works too. Sliding it to the end presses it. */
  const SLIDE = (attr, text, cls = '') =>
    `<button class="slide ${cls}" ${attr}><span class="goo"><i class="base"></i><i class="fill"></i><i class="knob"></i><i class="drop d1"></i><i class="drop d2"></i><i class="drop d3"></i></span><span class="txt">${text}</span><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>`;
  const far = (b) => b.clientWidth - 76;
  function setAt(b, x) {
    b._at = Math.max(0, Math.min(far(b), x));
    b.style.setProperty('--at', b._at + 'px');
    b.style.setProperty('--fade', Math.max(0, 1 - b._at / (far(b) * 0.45)));
    const f = b.querySelector('.fill');
    f.style.width = 60 + b._at + 'px';
    f.style.opacity = b._at > 2 ? 1 : 0;
  }
  let drag = null;
  addEventListener('pointerdown', (e) => {
    const b = e.target.closest?.('.slide');
    if (!b || b.disabled || b.matches('.done')) return;
    b._skip = false;
    drag = { b, x: e.clientX - (b._at || 0), from: e.clientX, id: e.pointerId };
  });
  addEventListener('pointermove', (e) => {
    if (!drag || Math.abs(e.clientX - drag.from) < 6) return;
    if (!drag.on) {
      drag.on = true;
      drag.b.classList.add('moving');
    }
    setAt(drag.b, e.clientX - drag.x);
  });
  const drop = (e) => {
    if (!drag) return;
    const { b, on } = drag;
    drag = null;
    if (!on) return;
    b.classList.remove('moving');
    b._skip = true;
    setTimeout(() => (b._skip = false), 60);
    if (e.type == 'pointerup' && b._at > far(b) * 0.86) {
      setAt(b, far(b));
      setTimeout(() => {
        b._skip = false;
        b.click();
        if (b.isConnected && !b.matches('.done')) setAt(b, 0);
      }, 70);
    } else setAt(b, 0);
  };
  addEventListener('pointerup', drop);
  addEventListener('pointercancel', drop);

  /* ---- hold to delete ---- */
  let holdT = 0,
    held = null;
  const press = (b) => {
    if (held) return;
    held = b;
    b.classList.add('press');
    holdT = setTimeout(() => {
      b._yes = true;
      let_go();
      b.click();
    }, 1100);
  };
  const let_go = () => {
    clearTimeout(holdT);
    held?.classList.remove('press');
    held = null;
  };
  addEventListener('pointerdown', (e) => {
    const b = e.target.closest?.('[data-hold]');
    if (b) press(b);
  });
  for (const x of ['pointerup', 'pointercancel', 'blur']) addEventListener(x, let_go);
  addEventListener('keydown', (e) => {
    const b = e.target.closest?.('[data-hold]');
    if (b && (e.key == 'Enter' || e.key == ' ')) {
      e.preventDefault();
      press(b);
    }
  });
  addEventListener('keyup', let_go);
  document.addEventListener(
    'click',
    (e) => {
      const b = e.target.closest?.('.slide, [data-hold]');
      if (!b) return;
      if (b._skip || (b.matches('[data-hold]') && !b._yes)) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    },
    true,
  );

  const PAL = [
    ['#0f6b4a', '#378c6a', '#f4f1e9', '#fff'],
    ['#e3dccb', '#c9c0aa', '#cf3a22', '#141715'],
    ['#cf3a22', '#e4735e', '#ffe9e2', '#fff'],
    ['#141715', '#3a413d', '#e9e4d6', '#fff'],
    ['#e9b64c', '#f3d28b', '#141715', '#141715'],
  ];
  function art(i, s) {
    const [bg, a, b] = PAL[s];
    let seed = i * 97 + 13;
    const r = (n = 1) => ((seed = (seed * 16807) % 2147483647) / 2147483647) * n;
    let g = `<rect width="300" height="400" fill="${bg}"/>`;
    if (s === 0) {
      // a small network
      const p = Array.from({ length: 6 }, (_, k) => [
        40 + (k % 3) * 105 + r(28) - 10,
        92 + Math.floor(k / 3) * 100 + r(44) - 20,
      ]);
      p.forEach((q, k) =>
        p.slice(k + 1).forEach((z) => {
          if (Math.hypot(q[0] - z[0], q[1] - z[1]) < 150)
            g += `<path d="M${q}L${z}" stroke="${a}" stroke-width="7"/>`;
        }),
      );
      p.forEach(
        (q, k) =>
          (g += `<circle cx="${q[0]}" cy="${q[1]}" r="${k === i % 6 ? 27 : 14}" fill="${k === i % 6 ? b : a}"/>`),
      );
    } else if (s === 1) {
      // stacked windows
      for (let k = 0; k < 3; k++) {
        const x = 34 + k * 26 + r(12),
          y = 78 + k * 48;
        g += `<rect x="${x}" y="${y}" width="182" height="112" rx="14" fill="${k === 2 ? b : k ? '#fff' : a}"/><circle cx="${x + 20}" cy="${y + 19}" r="6" fill="${k === 2 ? '#fff' : a}"/><rect x="${x + 20}" y="${y + 44}" width="${70 + r(70)}" height="12" rx="6" fill="${k === 2 ? '#f3b3a5' : '#e3ede5'}"/>`;
      }
    } else if (s === 2) {
      // rings closing on a lock
      for (let k = 4; k; k--)
        g += `<circle cx="150" cy="168" r="${k * 34}" fill="none" stroke="${a}" stroke-width="9" stroke-dasharray="${60 + r(120)} ${18 + r(40)}"/>`;
      g += `<rect x="112" y="156" width="76" height="60" rx="14" fill="${b}"/><path d="M126 158v-16a24 24 0 0 1 48 0v16" fill="none" stroke="${b}" stroke-width="11"/>`;
    } else if (s === 3) {
      // log bars, one stands out
      const hot = 2 + (i % 5);
      for (let k = 0; k < 9; k++)
        g += `<rect x="24" y="${74 + k * 22}" width="${k === hot ? 236 : 80 + r(140)}" height="13" rx="6.5" fill="${k === hot ? '#f0563c' : k % 3 ? a : b}"/>`;
    } else {
      // cloud of points
      for (let y = 0; y < 8; y++)
        for (let x = 0; x < 9; x++) {
          const d = Math.hypot(x - 4, (y - 3.5) * 1.2) + r(1.1);
          g += `<circle cx="${38 + x * 28}" cy="${82 + y * 25}" r="${Math.max(2.5, 12 - d * 2.3)}" fill="${d < 1.9 ? b : a}"/>`;
        }
    }
    return `<svg viewBox="0 0 300 400" aria-hidden="true">${g}</svg>`;
  }

  /* ---- dark mode ---- */
  const root = document.documentElement;
  function theme(e) {
    const to = root.dataset.theme == 'dark' ? 'light' : 'dark';
    const set = () => {
      root.dataset.theme = to;
      try {
        localStorage.setItem('falah.theme', to);
      } catch (x) {}
      $('meta[name=theme-color]').content = to == 'dark' ? '#0c0909' : '#f4f1e9';
    };
    if (calm || !document.startViewTransition) return set();
    const r = $('#theme').getBoundingClientRect(),
      x = r.left + r.width / 2,
      y = r.top + r.height / 2;
    const far2 = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document
      .startViewTransition(set)
      .ready.then(() =>
        root.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far2}px at ${x}px ${y}px)`] },
          { duration: 650, easing: 'cubic-bezier(.3,.7,.2,1)', pseudoElement: '::view-transition-new(root)' },
        ),
      )
      .catch(() => {});
  }
  $('#theme').onclick = theme;

  /* ---- cursor: a ring that follows and locks on to what can be pressed ---- */
  const aim = $('#aim'),
    PRESS = 'a, button, summary, select, input, textarea, label.btn, [role=button]';
  let ax = -99,
    ay = -99,
    tx = -99,
    ty = -99,
    lock = null;
  if (!calm && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    addEventListener(
      'pointermove',
      (e) => {
        if (ax < 0) ((ax = e.clientX), (ay = e.clientY));
        tx = e.clientX;
        ty = e.clientY;
        aim.classList.add('on');
        const b = e.target.closest?.(PRESS),
          r = b?.getBoundingClientRect();
        lock = b && r.width < 520 && r.height < 120 ? b : null;
      },
      { passive: true },
    );
    document.addEventListener('pointerleave', () => aim.classList.remove('on'));
  }
  function moveAim(dt) {
    if (tx < 0) return;
    let x = tx,
      y = ty,
      w = 34,
      h = 34;
    if (lock && !lock.isConnected) lock = null;
    if (lock) {
      const r = lock.getBoundingClientRect();
      x = r.left + r.width / 2;
      y = r.top + r.height / 2;
      w = r.width + 14;
      h = r.height + 12;
    }
    aim.classList.toggle('lock', !!lock);
    const k = Math.min(1, dt * (lock ? 20 : 14));
    ax += (x - ax) * k;
    ay += (y - ay) * k;
    aim.style.width = w + 'px';
    aim.style.height = h + 'px';
    aim.style.margin = `${-h / 2}px 0 0 ${-w / 2}px`;
    aim.style.transform = `translate(${ax}px, ${ay}px)`;
  }
  addEventListener('pointerdown', (e) => {
    if (calm) return;
    const make = (c, css) => {
      const s = document.createElement('i');
      s.className = c;
      s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;${css || ''}`;
      document.body.append(s);
      setTimeout(() => s.remove(), 900);
      return s;
    };
    make('hit');
    if (!e.target.closest?.(PRESS)) return;
    make('hit b');
    for (let i = 0; i < 8; i++) {
      const a = i * 45 + 22;
      make('spark').animate(
        [
          { transform: `rotate(${a}deg) translateX(10px)`, opacity: 1 },
          { transform: `rotate(${a}deg) translateX(46px) scaleX(0.2)`, opacity: 0 },
        ],
        { duration: 480, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' },
      );
    }
  });

  /* ---- a headline that is decrypted when it comes into view ---- */
  function decrypt(h) {
    if (calm || h._d) return;
    h._d = 1;
    const text = h.textContent,
      G = '#%&/=+*<>01';
    h.setAttribute('aria-label', text);
    const t0 = performance.now(),
      len = 650;
    const hold = h.offsetHeight;
    h.style.minHeight = hold + 'px';
    (function tick(t) {
      const n = Math.floor(((t - t0) / len) * text.length);
      if (n >= text.length || !h.isConnected) return void ((h.textContent = text), (h.style.minHeight = ''));
      h.textContent =
        text.slice(0, Math.max(0, n)) +
        [...text.slice(Math.max(0, n))]
          .map((c, i) => (c == ' ' || i > 5 ? c : G[(Math.random() * G.length) | 0]))
          .join('');
      requestAnimationFrame(tick);
    })(t0);
  }

  /* ---- Pakistan on the globe ----
     x and y are places on the picture in percent. The dangers are examples for learning. */
  const PINS = [
    {
      x: 70.3,
      y: 37.2,
      t: 'Lahore',
      n: 'QR sticker over the real one',
      flip: 0,
      m: 1,
      s: 'Read the address before you open it. In unit 1 you learn how to read one.',
    },
    {
      x: 63.7,
      y: 29.7,
      t: 'Islamabad',
      n: 'Fake email to an office',
      flip: 0,
      m: 1,
      s: 'Check the sender, and do not open the link in a hurry. You study phishing in unit 16.',
    },
    {
      x: 57.3,
      y: 28.4,
      t: 'Peshawar',
      n: 'Open Wi-Fi, no HTTPS',
      flip: 1,
      m: 0,
      s: 'Without HTTPS others can read what you send. In unit 1 you see it with your own message.',
    },
    {
      x: 57.6,
      y: 42.3,
      t: 'Multan',
      n: 'Same password everywhere',
      flip: 0,
      m: 1,
      s: 'One stolen password opens every account. Unit 10 shows how sites should store them, and why passkeys help.',
    },
    {
      x: 36.1,
      y: 42.3,
      t: 'Quetta',
      n: 'Phone without a lock',
      flip: 1,
      m: 0,
      s: 'A lost phone without a lock is a lost email account. Set a PIN of six digits or more.',
    },
    {
      x: 44.3,
      y: 53.2,
      t: 'Sukkur',
      n: 'Shop till with an old system',
      flip: 0,
      m: 1,
      s: 'Old software has known holes. In unit 22 you learn what to repair first.',
    },
    {
      x: 33.9,
      y: 66.6,
      t: 'Karachi',
      n: '“Your bank” asks for the code',
      flip: 1,
      m: 1,
      s: 'A bank never asks for the code. Hang up and call the number on your card. You study such tricks in unit 16.',
    },
  ];
  const ARCS = [
    'M33.9 63.9Q52.1 30.5 70.3 35.7',
    'M33.9 63.9Q48.8 26.8 63.7 28.5',
    'M33.9 63.9Q35.0 42.4 36.1 40.6',
    'M33.9 63.9Q39.1 50.6 44.3 51.1',
    'M70.3 35.7Q67.0 28.0 63.7 28.5',
    'M70.3 35.7Q53.2 23.6 36.1 40.6',
    'M57.6 40.6Q57.5 28.3 57.3 27.3',
    'M57.6 40.6Q64.0 32.4 70.3 35.7',
    'M44.3 51.1Q40.2 40.3 36.1 40.6',
  ];
  const globe = () =>
    `<div class="world"><canvas aria-hidden="true"></canvas><svg class="beam" viewBox="0 0 100 100" aria-hidden="true"><path/></svg><div class="map"><div class="lift"><img class="lt" src="img/pakistan-day.webp" alt="A 3D map of Pakistan with mountains, cities, bazaars, radio towers and servers"><img class="dk" src="img/pakistan-night.webp" alt="" loading="lazy"><svg class="arcs" viewBox="0 0 100 96" aria-hidden="true">${ARCS.map((d) => `<path d="${d}"/>`).join('')}</svg>${PINS.map((p, i) => `<button class="pin ${p.flip ? 'flip' : ''} ${p.m ? 'm' : ''}" data-pin="${i}" style="--x:${p.x}%;--y:${p.y}%;--at:${(1.2 + i * 0.22).toFixed(2)}s"><i></i><span><small>${p.t}</small>${p.n}</span></button>`).join('')}</div></div></div>`;
  let spin = -88,
    vel = 0,
    pull = null,
    mx = 0,
    my = 0,
    gx = 0,
    gy = 0;
  const sizes = new Map();
  /* the size of an outline, measured once */
  function size(r) {
    if (!sizes.has(r)) {
      let a = 0;
      for (let i = 0; i < r.length; i += 2) {
        const k = (i + 2) % r.length;
        a += r[i] * r[k + 1] - r[k] * r[i + 1];
      }
      sizes.set(r, Math.abs(a));
    }
    return sizes.get(r);
  }
  function drawGlobe(t, dt) {
    const c = $('.world canvas');
    if (!c) return;
    const k = Math.min(1.5, devicePixelRatio || 1),
      s = c.clientWidth;
    if (!s) return;
    if (c.width != Math.round(s * k)) c.width = c.height = Math.round(s * k);
    const g = c.getContext('2d'),
      dark = root.dataset.theme == 'dark',
      R0 = s * 0.44,
      m = s / 2;
    g.setTransform(k, 0, 0, k, 0, 0);
    g.clearRect(0, 0, s, s);
    if (!pull) {
      vel *= Math.pow(0.2, dt);
      spin += (vel + (calm ? 0 : 7)) * dt;
    }
    gx += (mx - gx) * Math.min(1, dt * 5);
    gy += (my - gy) * Math.min(1, dt * 5);
    const lift = $('.world .lift');
    lift.style.transform = `translate(${gx * 22}px, ${gy * 16}px)`;
    g.translate(gx * -8, gy * -6);
    const f = g.createRadialGradient(m - R0 * 0.4, m - R0 * 0.45, R0 * 0.1, m, m, R0);
    (dark ? ['#2a100d', '#170908', '#0a0505'] : ['#f3f6f3', '#dfe7e5', '#c3d0cf']).forEach((x, i) =>
      f.addColorStop(i / 2, x),
    );
    g.fillStyle = f;
    g.beginPath();
    g.arc(m, m, R0, 0, 7);
    g.fill();
    const tilt = 0.38,
      ct = Math.cos(tilt),
      st2 = Math.sin(tilt);
    const put = (lon, lat) => {
      const a = ((lon + spin) * Math.PI) / 180,
        b = (lat * Math.PI) / 180,
        x = Math.cos(b) * Math.sin(a),
        y = Math.sin(b),
        z = Math.cos(b) * Math.cos(a);
      return [m + x * R0, m - (y * ct - z * st2) * R0, y * st2 + z * ct];
    };
    g.strokeStyle = dark ? 'rgba(255,110,85,.2)' : 'rgba(20,23,21,.12)';
    g.lineWidth = 1;
    for (let lon = 0; lon < 360; lon += 30) line((i) => put(lon, -90 + i * 6), 31);
    for (let lat = -60; lat <= 60; lat += 30) line((i) => put(i * 6, lat), 61);
    function line(fn, n) {
      g.beginPath();
      let on = false;
      for (let i = 0; i < n; i++) {
        const [x, y, z] = fn(i);
        if (z > 0) on ? g.lineTo(x, y) : g.moveTo(x, y);
        on = z > 0;
      }
      g.stroke();
    }
    /* countries: points behind the globe are moved to its edge, so every outline stays closed */
    const TONE = dark
      ? ['#5a201a', '#6d2a1f', '#7d3226', '#4c1c1a', '#8a3b2a', '#642521', '#743029']
      : ['#9fb39a', '#b9b48c', '#8fa9a2', '#c4a882', '#a8b8a6', '#b7a693', '#94ab8a'];
    const names = [];
    g.lineJoin = 'round';
    for (const [name, tone, lon, lat, rings, home] of WORLD) {
      g.beginPath();
      let seenAny = false;
      for (const r of rings) {
        const pts = [];
        let front = false;
        for (let i = 0; i < r.length; i += 2) {
          let [x, y, z] = put(r[i], r[i + 1]);
          if (z > 0) front = true;
          else {
            const d = Math.hypot(x - m, y - m) || 1;
            x = m + ((x - m) / d) * R0;
            y = m + ((y - m) / d) * R0;
          }
          pts.push(x, y);
        }
        if (!front) continue;
        seenAny = true;
        g.moveTo(pts[0], pts[1]);
        for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
        g.closePath();
      }
      if (!seenAny) continue;
      g.fillStyle = home ? '#e0402a' : TONE[tone % 7];
      g.fill();
      g.strokeStyle = dark ? '#ff9a83' : '#fdfcf8';
      g.lineWidth = home ? 1.8 : 0.8;
      g.stroke();
      if (name || home) names.push([name, lon, lat, home, size(rings[0])]);
    }
    /* light from the upper left */
    const sh = g.createRadialGradient(m - R0 * 0.35, m - R0 * 0.4, R0 * 0.2, m, m, R0);
    sh.addColorStop(0, 'rgba(255,255,255,0.12)');
    sh.addColorStop(0.6, 'rgba(0,0,0,0)');
    sh.addColorStop(1, dark ? 'rgba(0,0,0,0.6)' : 'rgba(40,30,15,0.34)');
    g.fillStyle = sh;
    g.beginPath();
    g.arc(m, m, R0, 0, 7);
    g.fill();
    /* names: Pakistan first, then the largest countries, and never one name over another */
    g.textAlign = 'center';
    const used = [];
    for (const [name, lon, lat, home] of names.sort((a, b) => b[3] - a[3] || b[4] - a[4])) {
      const [x, y, z] = put(lon, lat);
      if (z < 0.5) continue;
      g.font = `600 ${home ? 13 : 10.5}px Geist, sans-serif`;
      const w = g.measureText(name).width / 2 + 3;
      if (used.some((u) => Math.abs(u[0] - x) < u[2] + w && Math.abs(u[1] - y) < 13)) continue;
      used.push([x, y, w]);
      g.globalAlpha = Math.min(1, (z - 0.5) * 5);
      g.fillStyle = home ? (dark ? '#fff' : '#a32112') : dark ? '#ffe3da' : '#1c211d';
      g.fillText(name, x, home ? y + 20 : y);
    }
    g.globalAlpha = 1;
    /* the red light from Pakistan on the globe to the big map */
    const [px, py, pz] = put(69.5, 30),
      beam = $('.beam path'),
      at = (v, o) => (o + (v / s) * 64).toFixed(2);
    const bx = at(px, -2),
      by = at(py, 36);
    beam.setAttribute('d', `M${bx} ${by}L31 45L64 47Z`);
    beam.style.opacity = Math.max(0, Math.min(1, pz * 3));
    /* two orbits with a satellite each */
    for (let i = 0; i < 2; i++) {
      g.save();
      g.translate(m, m);
      g.rotate(i ? -0.5 : 0.42);
      g.strokeStyle = dark ? 'rgba(255,90,63,.5)' : 'rgba(207,58,34,.45)';
      g.setLineDash([2, 7]);
      g.beginPath();
      g.ellipse(0, 0, R0 * 1.12, R0 * (i ? 0.36 : 0.26), 0, 0, 7);
      g.stroke();
      const a = t / (i ? 3800 : 2900) + i * 2;
      g.fillStyle = '#e0402a';
      g.beginPath();
      g.arc(Math.cos(a) * R0 * 1.12, Math.sin(a) * R0 * (i ? 0.36 : 0.26), 5, 0, 7);
      g.fill();
      g.restore();
    }
  }
  let pinT = 0;
  function startGlobe() {
    const c = $('.world canvas'),
      sc = $('.score'),
      pins = $$('.pin'),
      say = sc.querySelector('p');
    c.onpointerdown = (e) => {
      pull = { x: e.clientX, t: e.timeStamp };
      c.setPointerCapture(e.pointerId);
    };
    c.onpointermove = (e) => {
      if (!pull) return;
      const by = (e.clientX - pull.x) * 0.35;
      spin += by;
      vel = (by / Math.max(8, e.timeStamp - pull.t)) * 1000;
      pull = { x: e.clientX, t: e.timeStamp };
    };
    c.onpointerup = c.onpointercancel = () => (pull = null);
    const count = () => {
      const left = pins.filter((p) => !p.matches('.ok')).length;
      riskGoal = left ? Math.round(4 + (left * 78) / pins.length) : 4;
      sc.classList.toggle('safe', !left);
      $('.world').classList.toggle('safe', !left);
      sc.querySelector('.top b').textContent = left ? left + ' open' : 'all fixed';
      sc.querySelector('.main').textContent = left ? 'Fix all' : 'Scan again';
    };
    const fix = (p, talk) => {
      pins.forEach((q) => q.classList.remove('say'));
      p.classList.add('ok', 'say');
      if (talk) say.textContent = PINS[p.dataset.pin].s;
      count();
    };
    pins.forEach((p) => (p.onclick = () => fix(p, true)));
    const again = () => {
      pins.forEach((p) => {
        p.classList.remove('ok', 'say');
        p.style.animation = 'none';
        void p.offsetWidth;
        p.style.animation = '';
      });
      say.textContent = 'Seven everyday dangers, as examples. Press a red point to see how to close it.';
      count();
    };
    sc.querySelector('.main').onclick = () => {
      clearInterval(pinT);
      const left = pins.filter((p) => !p.matches('.ok'));
      if (!left.length) return again();
      say.textContent =
        'All seven are closed. In this course you learn to find them, explain them and repair them.';
      pinT = setInterval(
        () => {
          const p = left.shift();
          if (p) fix(p);
          if (!left.length) clearInterval(pinT);
        },
        calm ? 1 : 190,
      );
    };
    again();
    risk = riskGoal;
  }
  let risk = 82,
    riskGoal = 82;
  function moveRisk(dt) {
    const n = $('.score .num span');
    if (!n) return;
    risk += (riskGoal - risk) * Math.min(1, dt * 7);
    const v = String(Math.round(risk));
    if (n.textContent != v) {
      n.textContent = v;
      $('.score .meter i').style.transform = `scaleX(${v / 100})`;
    }
  }

  /* ---- the metro map of the 28 units ---- */
  const LINES = [
    'M590 84L1046 84Q1080 84 1104 108L1175.9 179.9Q1190 194 1190 214L1190 234',
    'M1190 234L1190 249Q1190 264 1179.4 274.6L1144 310Q1120 334 1086 334L820 334',
    'M820 334L734 334Q700 334 676 358L637.7 396.3Q620 414 620 439L620 464',
    'M620 464L620 479Q620 494 630.6 504.6L640 514Q660 534 688.3 534L900 534',
    'M900 534L946 534Q980 534 1004 510L1036 478Q1060 454 1094 454L1190 454',
  ];
  const STOPS = [
    [590, 84],
    [676, 84],
    [761, 84],
    [847, 84],
    [933, 84],
    [1018, 84],
    [1097, 101],
    [1158, 162],
    [1186, 268],
    [1125, 329],
    [1041, 334],
    [956, 334],
    [870, 334],
    [796, 334],
    [740, 334],
    [688, 346],
    [648, 386],
    [620, 431],
    [620, 491],
    [666, 534],
    [731, 534],
    [797, 534],
    [862, 534],
    [936, 534],
    [1000, 514],
    [1050, 464],
    [1118, 454],
    [1190, 454],
  ];
  const SIGNS = [
    [640, 26, 'Foundations'],
    [905, 280, 'Build one real app'],
    [684, 374, 'Attack and fix'],
    [690, 562, 'Defend'],
    [1060, 480, 'Cloud and AI'],
  ];
  const COLOR = ['#0B5FE0', '#FF7A00', '#E0244E', '#00A06A', '#7B3FE4'];
  const ALLWAY = LINES.map((d, i) => (i ? d.replace('M', 'L') : d)).join('');
  /* a unit is open when its first lesson is open or something in it is already done */
  const shut = (n) => (open('w' + n + 'd1') || cnt(n) ? '' : why('w' + n + 'd1'));
  document.addEventListener('click', (e) => {
    const s = e.target.closest?.('.stop.shut');
    if (!s) return;
    e.preventDefault();
    s.classList.remove('no');
    void s.getBoundingClientRect();
    s.classList.add('no');
    say(`Unit ${s.dataset.week} is locked. ${shut(+s.dataset.week)}`);
  });
  /* at = 0: the train travels the whole way. at = 1 to 28: it stops at that unit. */
  function metro(at = 0) {
    const w = (n) => WK[n - 1];
    return `<svg viewBox="${at ? '565 18 660 590' : '0 0 1280 620'}" role="group" aria-label="Map of the 28 units">
 <g class="lines">${LINES.map((d, i) => `<path d="${d}" pathLength="1" style="--i:${i}" fill="none" stroke="${COLOR[i]}" stroke-width="15" stroke-linecap="round"/>`).join('')}</g>
 ${STOPS.map(([x, y], i) => {
   const n = i + 1,
     no = shut(n);
   return `<a href="#unit-${n}" class="stop ${full(n) ? 'done' : ''} ${no ? 'shut' : ''}" style="--n:${i}" data-week="${n}" ${no ? 'aria-disabled="true"' : ''} aria-label="Unit ${n}, ${esc(w(n).t)}${no ? ', locked' : ', open'}"><title>Unit ${n}: ${esc(w(n).t)}${no ? ' (locked)' : ''}</title>${n == 1 && !full(1) ? `<circle class="call" cx="${x}" cy="${y}" r="16"/>` : ''}<circle cx="${x}" cy="${y}" r="16"/><text x="${x}" y="${y + 5.5}" text-anchor="middle">${n}</text>${no ? `<g class="pad" transform="translate(${x + 11} ${y - 13})"><circle r="9.5"/><path d="M-3.6 -.6h7.2v5h-7.2zM-2.2 -.6v-1.7a2.2 2.2 0 0 1 4.4 0v1.7"/></g>` : ''}</a>`;
 }).join('')}
 ${SIGNS.map(([x, y, t], i) => `<g transform="translate(${x} ${y})"><rect width="${Math.round(t.length * 8.1 + 27)}" height="30" rx="4" fill="${COLOR[i]}"/><text x="13" y="21" font-size="16.5" style="font-weight:700" fill="#fff">${t}</text></g>`).join('')}
 <g class="train" pointer-events="none"><rect x="-26" y="-15" width="52" height="30" rx="9" fill="#FFD400" stroke-width="3.500"/><rect x="-16" y="-7" width="10" height="9" rx="2" fill="#10223F" stroke="none"/><rect x="-2" y="-7" width="10" height="9" rx="2" fill="#10223F" stroke="none"/></g></svg>`;
  }
  let rail = null;
  function startMetro(box, at) {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', ALLWAY);
    const len = p.getTotalLength(),
      g = box.querySelector('.train');
    let end = len;
    if (at) {
      let best = 1e9;
      for (let d = 0; d <= len; d += 4) {
        const q = p.getPointAtLength(d),
          z = Math.hypot(q.x - STOPS[at - 1][0], q.y - STOPS[at - 1][1]);
        if (z < best) ((best = z), (end = d));
      }
    }
    rail = { box, p, g, end, at, d: calm && at ? end : 0, wait: 0 };
    moveTrain(0);
  }
  function moveTrain(dt) {
    const r = rail;
    if (!r.at) {
      if (!calm) r.d = (r.d + dt * 72) % r.end;
    } else r.d += (r.end - r.d) * Math.min(1, dt * 1.6);
    const q = r.p.getPointAtLength(r.d);
    r.g.setAttribute('transform', `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)})`);
  }

  /* ---- search units and lessons ---- */
  const finder = `<div class="finder"><div class="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></svg><input id="wq" type="text" autocomplete="off" placeholder="Search a topic, like Linux" aria-label="Search the units and lessons"><div class="hits"></div></div></div>`;
  function startFinder() {
    const q = $('#wq'),
      hits = $('.finder .hits');
    const all = WK.flatMap((w) => [
      [w.t, w.n, 'unit-' + w.n],
      ...w.d.map((d, i) => [d[0], w.n, slug(`w${w.n}d${i + 1}`)]),
    ]);
    q.oninput = () => {
      const t = q.value.trim().toLowerCase(),
        found = t ? all.filter(([n]) => n.toLowerCase().includes(t)).slice(0, 5) : [];
      hits.innerHTML =
        found
          .map(
            ([n, w, to], k) =>
              `<a href="#${to}" style="animation-delay:${k * 60}ms"><em>${w}</em>${esc(n)}</a>`,
          )
          .join('') || (t ? '<p>Nothing has that word. Try Python or cloud.</p>' : '');
    };
    q.onkeydown = (e) => {
      if (e.key == 'Enter') hits.querySelector('a')?.click();
      if (e.key == 'Escape') hits.textContent = '';
    };
  }

  /* ---- one unit on the study desk: place of the ring, words under the picture, words on the laptop ---- */
  const DESK = [
    [66.3, 48.5, 27, 'Read the idea, then type your first commands in the terminal.', '$ pwd|/home/student'],
    [
      30.4,
      71.7,
      30,
      'Make, copy and move files. Write down the commands you want to remember.',
      '$ cp a.txt b.txt|$ ls|a.txt  b.txt',
    ],
    [
      35,
      24,
      48,
      'Search thousands of lines and keep only the ones that matter.',
      '$ grep Failed log|3 lines found',
    ],
    [
      4.6,
      41,
      12,
      'Lock what others must not read. Learn who may open which file.',
      '$ chmod 600 key|-rw-------',
    ],
    [
      77.5,
      26,
      30,
      'Give each person only the rights they need. The same rule holds for a network.',
      '$ sudo whoami|root',
    ],
    [
      94,
      55,
      16,
      'One hour in a free official lab. This time nobody tells you each command.',
      'Lab 3|step 1 of 5',
    ],
    [
      66.3,
      48.5,
      27,
      'Build your own small program. It goes on your GitHub.',
      '$ python check.py|2 files too open',
    ],
  ];
  let dayT = 0,
    typeT = 0;
  /* puts a flat box on the four corners of the laptop screen in the picture */
  function onScreen(el, w, h, q) {
    const [x0, y0, x1, y1, x2, y2, x3, y3] = q;
    const dx1 = x1 - x2,
      dx2 = x3 - x2,
      dx3 = x0 - x1 + x2 - x3;
    const dy1 = y1 - y2,
      dy2 = y3 - y2,
      dy3 = y0 - y1 + y2 - y3;
    const det = dx1 * dy2 - dx2 * dy1,
      G = (dx3 * dy2 - dx2 * dy3) / det,
      H = (dx1 * dy3 - dx3 * dy1) / det;
    const A = x1 - x0 + G * x1,
      B = x3 - x0 + H * x3,
      D = y1 - y0 + G * y1,
      E = y3 - y0 + H * y3;
    el.style.transform = `matrix3d(${[A / w, D / w, 0, G / w, B / h, E / h, 0, H / h, 0, 0, 1, 0, x0, y0, 0, 1].join()})`;
  }
  function fitDesk() {
    const b = $('#h-week .desk'),
      k = b.clientWidth / 1360;
    onScreen(
      b.querySelector('.lap'),
      360,
      216,
      [728, 392, 1085, 408, 1062, 621, 722, 599].map((v) => v * k),
    );
  }
  function startWeek() {
    const li = $$('.seven li'),
      ring = $('.desk .spot'),
      tell = $('.tell'),
      lap = $('.lap');
    const pick = (i) => {
      const [x, y, w, t, code] = DESK[i];
      li.forEach((l, k) => l.classList.toggle('on', k == i));
      ring.style.cssText = `left:${x}%;top:${y}%;width:${w}%`;
      tell.textContent = t;
      clearInterval(typeT);
      let n = calm ? code.length : 0;
      const show = () =>
        (lap.innerHTML = code
          .slice(0, n)
          .split('|')
          .map((l) => `<p>${esc(l)}</p>`)
          .join(''));
      show();
      if (!calm)
        typeT = setInterval(() => {
          n++;
          show();
          if (n >= code.length) clearInterval(typeT);
        }, 48);
      return i;
    };
    fitDesk();
    let now = pick(0);
    li.forEach(
      (l, i) =>
        (l.firstElementChild.onclick = () => {
          clearInterval(dayT);
          now = pick(i);
        }),
    );
    if (!calm) dayT = setInterval(() => seen['h-week'] && (now = pick((now + 1) % 7)), 4600);
  }

  /* ---- book a meeting: it opens WhatsApp or the email app with a ready message ---- */
  function startBook() {
    const f = $('.book'),
      O = CONFIG.owner,
      day = f.elements.day;
    day.min = dk(new Date());
    f.onsubmit = (e) => {
      e.preventDefault();
      const v = Object.fromEntries(new FormData(f)),
        bad = f.querySelector('.bad');
      const miss = !v.who.trim()
        ? 'Write your name.'
        : !v.day
          ? 'Choose a day.'
          : v.day < day.min
            ? 'Choose today or a later day.'
            : !v.time
              ? 'Choose a time.'
              : '';
      bad.textContent = miss;
      if (miss) return;
      const when = new Date(v.day + 'T12:00').toLocaleDateString('en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
      const text = `Assalam-o-Alaikum ${O.name.split(' ')[0]},\n\nI would like to book a meeting.\n\nName: ${v.who.trim()}\nTopic: ${v.topic}\nDay: ${when}\nTime: ${v.time} (Pakistan time)${v.note.trim() ? '\n\n' + v.note.trim() : ''}`;
      const to =
        e.submitter?.value == 'mail'
          ? `mailto:${O.email}?subject=${encodeURIComponent('Meeting: ' + v.topic)}&body=${encodeURIComponent(text)}`
          : `https://wa.me/${O.whatsapp}?text=${encodeURIComponent(text)}`;
      const a = document.createElement('a');
      a.href = to;
      a.target = '_blank';
      a.rel = 'noopener';
      document.body.append(a);
      a.click();
      a.remove();
      bad.textContent = '';
      say('Your message is ready. Press send there, then wait for the answer.');
    };
  }

  let seen = {},
    obs = [];
  function startHome() {
    const f = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('in');
          const h = e.target.matches('h2') ? e.target : e.target.querySelector('h2');
          if (h) decrypt(h);
          f.unobserve(e.target);
        }),
      { threshold: 0.12 },
    );
    $$('[data-rise]').forEach((e) => f.observe(e));
    const m = $('#h-map .metro');
    const g = new IntersectionObserver((es) =>
      es.forEach((e) => {
        seen[e.target.id] = e.isIntersecting;
        if (e.target.id == 'h-map' && e.isIntersecting && !m.matches('.draw')) m.classList.add('draw');
      }),
    );
    $$('#app section').forEach((e) => g.observe(e));
    const n = new IntersectionObserver((es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        n.unobserve(e.target);
        const b = e.target,
          to = +b.textContent,
          t0 = performance.now();
        if (!calm)
          (function tick(t) {
            const k = Math.min(1, (t - t0) / 1100);
            b.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
            if (k < 1) requestAnimationFrame(tick);
          })(t0);
      }),
    );
    $$('.nums5 b').forEach((b) => n.observe(b));
    obs = [f, g, n];
    startGlobe();
    startWeek();
    if (innerWidth <= 860) m.querySelector('svg').setAttribute('viewBox', '565 18 660 590');
    startMetro(m, 0);
    startBook();
    decrypt($('#h-hero h1'));
    onScroll();
  }
  function stopHome() {
    clearInterval(pinT);
    clearInterval(dayT);
    clearInterval(typeT);
    obs.forEach((o) => o.disconnect());
    obs = [];
    seen = {};
    pull = null;
    $('header').classList.remove('off');
  }
  let page = '';
  function onScroll() {
    const high = document.documentElement.scrollHeight - innerHeight;
    $('#line').style.transform = `scaleX(${high > 40 ? scrollY / high : 0})`;
    if (page != 'home') return;
    $('header').classList.toggle('off', scrollY > 40);
    const tr = $('.trail'),
      r = tr.getBoundingClientRect(),
      k = Math.max(0, Math.min(1, (innerHeight * 0.62 - r.top) / r.height));
    tr.style.setProperty('--go', k);
    $$('li', tr).forEach((l) => l.classList.toggle('lit', l.offsetTop + 30 < k * r.height));
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => {
    onScroll();
    if (page == 'home') fitDesk();
  });
  addEventListener(
    'pointermove',
    (e) => {
      if (page != 'home' || calm || e.pointerType == 'touch') return;
      mx = e.clientX / innerWidth - 0.5;
      my = e.clientY / innerHeight - 0.5;
    },
    { passive: true },
  );

  /* ---- one loop for everything that moves ---- */
  let last = performance.now();
  requestAnimationFrame(function loop(t) {
    const dt = Math.min(0.05, Math.max(0, (t - last) / 1000));
    last = t;
    moveAim(dt);
    if (seen['h-hero']) {
      drawGlobe(t, dt);
      moveRisk(dt);
    }
    if (rail && rail.box.isConnected && (page != 'home' || seen['h-map'])) moveTrain(dt);
    requestAnimationFrame(loop);
  });

  /* called after every drawing of a page */
  function after(p) {
    if (page == 'home') stopHome();
    page = p;
    const c = document.body.classList;
    c.toggle('land', p == 'home');
    c.toggle('boss', p == 'boss');
    c.toggle('sky', !!FORM[p]);
    rail = null;
    if (p == 'home') startHome();
    if (p == 'roadmap') {
      const nx = nextOf('d');
      startMetro($('.metro'), nx ? pid(nx).n : 28);
      startFinder();
    }
    onScroll();
  }
  const enter = () => {
    app.classList.remove('enter');
    void app.offsetWidth;
    if (page != 'home') app.classList.add('enter');
  };
  const artOf = (w) =>
    art(w.n - 1, wk(w.n).part).replace(
      'viewBox="0 0 300 400"',
      'class="art" viewBox="0 60 300 200" preserveAspectRatio="xMidYMid slice"',
    );
  return { after, enter, globe, metro, finder, SLIDE, artOf };
})();
/* the unit as a plan: five lessons, the lab, the project */
const plan = (n) => {
  const nx = nextOf('d');
  return `<div class="plan"><h2>Unit ${n}: ${esc(wk(n).t)}</h2>${CORE.map((k, i) => {
    const id = 'w' + n + k,
      d = i < 5 ? i + 1 : ['Lab', 'Project'][i - 5],
      done = st(id) == 2;
    return `<a href="#${slug(id)}" class="${done ? 'ok' : ''} ${id == nx ? 'now' : ''}" style="--i:${i}"><small>${d}</small>${esc(k == 'l' ? 'Lab ' + n : label(id))}<b>${done ? ic('q', 16) : ic(open(id) ? k[0] : 'lock', 17)}</b></a>`;
  }).join('')}</div>`;
};
