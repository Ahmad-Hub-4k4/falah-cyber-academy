/* ---- saved state: one record per item, newest edit wins ----
   Without an account: this browser only. With an account: this browser and the table progress in Supabase. */
const GUEST = 'cyberpioneer.v1';
const keyOf = (u) => (u ? 'falah.academy.' + u.id : GUEST);
const load = (k) => {
  try {
    const o = JSON.parse(localStorage.getItem(k) || 'null');
    if (o && o.r && typeof o.r == 'object') return { v: 1, r: o.r };
  } catch (e) {}
  return { v: 1, r: {} };
};
const drop = (k) => {
  try {
    localStorage.removeItem(k);
  } catch (e) {}
};
let USER = null;
try {
  USER = JSON.parse(localStorage.getItem('falah.user') || 'null');
} catch (e) {}
let S = load(keyOf(USER));
const R = (id) => S.r[id] || {},
  st = (id) => R(id).s || 0,
  ok = (id) => st(id) >= 2;
const real = (r) => Object.keys(r).some((k) => /^(w|b)\d/.test(k) && Object.keys(r[k]).length > 1);
const dirty = new Set();
let sb = null, // the connection to Supabase, made in account.js
  ready = false,
  busy = false,
  tm = 0,
  pulled = 0,
  stored = true,
  trouble = '';
const keep = () => {
  try {
    localStorage.setItem(keyOf(USER), JSON.stringify(S));
    stored = true;
  } catch (e) {
    stored = false;
  }
};
const touch = (id) => {
  if (USER) dirty.add(id);
};
function put(id, x) {
  S.r[id] = { ...R(id), ...x, u: Math.max(Date.now(), (R(id).u || 0) + 1) };
  keep();
  touch(id);
  clearTimeout(tm);
  tm = setTimeout(flush, 900);
  chip();
}
function saved() {
  if (!stored) return ['This browser cannot save. Make a backup file in Profile.', 'bad'];
  if (!USER) return ['Saved in this browser only', 'ok'];
  if (trouble) return [trouble, 'bad'];
  return dirty.size || busy || !ready ? ['Saving to your account', ''] : ['Saved in your account', 'ok'];
}
function chip() {
  const e = $('#who'),
    [t, s] = saved(),
    n = (R('me').name || '').trim().split(/\s+/)[0] || (USER?.email || '').split('@')[0];
  e.href = USER ? '#profile' : '#sign-in';
  e.dataset.s = s;
  e.dataset.in = USER ? 1 : 0;
  e.title = t;
  e.querySelector('span').textContent = USER ? n.slice(0, 11) : 'Sign in';
  const l = $('#saved');
  if (l) l.textContent = t + '.';
}
const GOOD = /^(me|set|daily|play|b[1-5]|c[1-8](m([1-9]|1[0-6])|[qp])|w([1-9]|1\d|2[0-8])(d[1-5]|[lprqk]))$/;
function merge(r) {
  let ch = false;
  for (const k in r || {}) {
    const a = r[k];
    if (!a || typeof a != 'object' || !GOOD.test(k)) continue;
    if ((a.u || 0) > (R(k).u || 0)) {
      S.r[k] = { ...a };
      ch = true;
    }
  }
  return ch;
}
/* send my changes to the account */
async function flush() {
  if (!sb || !USER || !ready || busy || !dirty.size) return chip();
  busy = true;
  chip();
  const who = USER.id,
    ids = [...dirty].filter((id) => S.r[id]).slice(0, 100);
  ids.forEach((id) => dirty.delete(id));
  let error;
  try {
    ({ error } = await sb.from('progress').upsert(
      ids.map((id) => ({ user_id: who, id, data: S.r[id], u: S.r[id].u })),
      { onConflict: 'user_id,id' },
    ));
  } catch (e) {
    error = e;
  }
  busy = false;
  if (USER?.id != who) return;
  if (error) {
    ids.forEach((id) => dirty.add(id));
    trouble =
      navigator.onLine === false
        ? 'You are offline. Saved here, your account follows later'
        : 'Saved here, your account follows later';
    clearTimeout(tm);
    tm = setTimeout(flush, 15000);
    return chip();
  }
  trouble = '';
  chip();
  if (dirty.size) return flush();
}
/* read what other devices saved */
async function pull() {
  if (!sb || !USER) return;
  const who = USER.id;
  let data, error;
  try {
    /* the first time everything, later only what changed since then: this saves a lot of data */
    let q = sb.from('progress').select('id,data,u,saved_at');
    if (ready && pull.who == who && pull.at) q = q.gte('saved_at', new Date(pull.at - 60000).toISOString());
    ({ data, error } = await q);
  } catch (e) {
    error = e;
  }
  if (USER?.id != who) return;
  if (error || !data) {
    trouble = 'Saved here, your account follows later';
    clearTimeout(pull.t);
    pull.t = setTimeout(pull, 20000);
    return chip();
  }
  pulled = Date.now();
  trouble = '';
  const far = {},
    first = !ready || pull.who != who;
  if (first) pull.at = 0;
  pull.who = who;
  for (const x of data) {
    far[x.id] = { ...x.data, u: +x.u };
    pull.at = Math.max(pull.at || 0, Date.parse(x.saved_at) || 0);
  }
  let ch = merge(far);
  if (!ready) {
    ready = true;
    const g = load(GUEST);
    if (real(g.r)) {
      if (real(S.r)) V.move = 1;
      else {
        merge(g.r);
        drop(GUEST);
        ch = true;
        say('Your progress from this browser is in your account now.');
      }
    }
  }
  if (first) for (const k in S.r) if ((S.r[k].u || 0) > (far[k]?.u || 0)) dirty.add(k);
  if (ch) {
    keep();
    later();
  }
  if (V.move) later();
  flush();
}
/* change the student: null means nobody is signed in */
function setUser(u) {
  const same = (u?.id || '') == (USER?.id || '');
  USER = u ? { id: u.id, email: u.email || '' } : null;
  if (USER)
    try {
      localStorage.setItem('falah.user', JSON.stringify(USER));
    } catch (e) {}
  else drop('falah.user');
  if (same) {
    chip();
    if (USER && (!ready || Date.now() - pulled > 60000)) pull();
    return;
  }
  S = load(keyOf(USER));
  dirty.clear();
  ready = false;
  trouble = '';
  V.move = 0;
  clearTimeout(tm);
  for (const o of [QZ, MEM]) for (const k in o) delete o[k];
  HINT.clear();
  if (/^#?(sign-in|sign-up|forgot)?$/.test(location.hash)) location.hash = USER ? 'today' : 'home';
  go();
  chip();
  if (USER) pull();
}
let wait = false;
const typing = () =>
  /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName || '') && app.contains(document.activeElement);
const later = () => {
  if (typing()) wait = true;
  else draw();
};
app.addEventListener('focusout', () =>
  setTimeout(() => {
    if (wait && !typing()) {
      wait = false;
      draw();
    }
  }, 50),
);
