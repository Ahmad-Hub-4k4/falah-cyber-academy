/* ---- accounts: sign up, sign in, new password, sign out, delete ---- */
const BACK = /(access_token|error_code|error)=/.test(location.hash)
  ? new URLSearchParams(location.hash.slice(1))
  : null;
const HOME = /^http/.test(location.protocol) ? location.origin + '/' : undefined;
const MINPW = 12;
const AUTHMSG = {
  invalid_credentials: 'The email or the password is wrong.',
  email_not_confirmed: 'Open the link in the email that we sent you, then sign in.',
  user_already_exists: 'This email already has an account. Sign in instead.',
  email_exists: 'This email already has an account. Sign in instead.',
  weak_password: 'This password is too easy to guess. Use three or four words.',
  same_password: 'This is your old password. Choose a new one.',
  email_address_invalid: 'This email address does not look right.',
  email_address_not_authorized: 'The academy cannot send emails yet. Please tell the owner of the academy.',
  over_email_send_rate_limit: 'Too many emails were sent. Try again in one hour.',
  over_request_rate_limit: 'Too many tries. Wait a few minutes.',
  signup_disabled: 'New accounts are closed at the moment.',
  captcha_failed: 'The check against robots did not work. Reload the page and try again.',
  otp_expired: 'This link is too old or was already used. Ask for a new one.',
};
const authText = (e) =>
  AUTHMSG[e?.code] ||
  (e?.name == 'AuthRetryableFetchError' || /fetch|network/i.test(e?.message || '')
    ? 'No connection to the academy. Check your internet and try again.'
    : 'That did not work. Try again in a moment.');

const FORM = {
  'sign-up': [
    'Create your free account',
    'Create account',
    'Your progress is saved in your account, so you can go on with any phone or laptop.',
  ],
  'sign-in': ['Welcome back', 'Sign in', 'Go on where you stopped.'],
  forgot: ['Forgot your password?', 'Send me a link', 'You get an email with a link for a new password.'],
  'new-password': ['Choose a new password', 'Save the new password', ''],
};
const PWHELP = `At least ${MINPW} characters. Three or four words that do not belong together are strong and easy to remember.`;
function formPage(k) {
  const [h, b, p] = FORM[k],
    pw = k != 'forgot',
    fresh = k == 'sign-up' || k == 'new-password';
  if (USER && k != 'new-password')
    return `<div class="gate"><h1>You are signed in</h1><p class="mut">${esc(USER.email)}</p><div class="row"><a class="btn go" href="#today">Go on learning</a><a class="btn" href="#profile">My profile</a></div></div>`;
  return `<div class="gate"><h1>${h}</h1>${p ? `<p class="mut">${p}</p>` : ''}<form class="pan stack" data-form="${k}" novalidate>
 ${k == 'new-password' ? '' : `<label>Email<input name="email" type="email" autocomplete="email" autocapitalize="off" spellcheck="false" required></label>`}
 ${pw ? `<label>Password<input name="password" type="password" autocomplete="${fresh ? 'new-password' : 'current-password'}" required></label>${fresh ? `<p class="mut hint">${PWHELP}</p>` : ''}<label class="row see"><input type="checkbox" data-see>Show the password</label>` : ''}
 ${k == 'new-password' ? '' : '<div id="cap"></div>'}<button class="go wide" type="submit">${b}</button><p class="note" role="alert"></p>
 ${k == 'sign-up' ? `<p class="mut hint">We store your email, your progress and the notes you write. <a href="#privacy">How your data is used</a></p>` : ''}</form>
 <p>${k == 'sign-up' ? 'Already have an account? <a href="#sign-in">Sign in</a>' : k == 'sign-in' ? 'New here? <a href="#sign-up">Create a free account</a><br><a href="#forgot">Forgot your password?</a>' : '<a href="#sign-in">Back to sign in</a>'}</p></div>`;
}
const doneBox = (h, p) =>
  `<div class="gate"><h1>${h}</h1><p style="font-size:17px">${p}</p><div class="row"><a class="btn go" href="#sign-in">Sign in</a><a class="btn" href="#week-1-mon">First lesson</a></div></div>`;

document.addEventListener('submit', async (e) => {
  const f = e.target.closest('[data-form]');
  if (!f) return;
  e.preventDefault();
  const k = f.dataset.form,
    v = Object.fromEntries(new FormData(f)),
    out = f.querySelector('.note'),
    b = f.querySelector('[type=submit]'),
    email = (v.email || '').trim();
  let captchaUsed = false;
  const tell = (t) => {
    out.textContent = t;
    b.disabled = false;
    if (captchaUsed) capReset();
  };
  if ('email' in v && !/^\S+@\S+\.\S+$/.test(email))
    return tell('Write your email address, for example name@example.com.');
  if ((k == 'sign-up' || k == 'new-password') && (v.password || '').length < MINPW)
    return tell(`The password needs at least ${MINPW} characters. Yours has ${(v.password || '').length}.`);
  if (k == 'sign-in' && !v.password) return tell('Write your password.');
  if (!sb) return tell('No connection to the academy. Check your internet and reload the page.');
  b.disabled = true;
  out.textContent = 'One moment…';
  const captchaToken = k == 'new-password' ? undefined : await capToken();
  captchaUsed = true;
  try {
    if (k == 'sign-up') {
      const { data, error } = await sb.auth.signUp({
        email,
        password: v.password,
        options: { emailRedirectTo: HOME, captchaToken },
      });
      if (error) return tell(authText(error));
      if (!data.session)
        app.innerHTML = doneBox(
          'Look in your inbox',
          `We sent a link to <b>${esc(email)}</b>. Open it to finish your account. If nothing comes in five minutes, look in the spam folder. If you already have an account, sign in.`,
        );
      else say('Your account is ready. Welcome.');
    }
    if (k == 'sign-in') {
      const { error } = await sb.auth.signInWithPassword({
        email,
        password: v.password,
        options: { captchaToken },
      });
      if (error) return tell(authText(error));
    }
    if (k == 'forgot') {
      const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: HOME, captchaToken });
      if (error) return tell(authText(error));
      app.innerHTML = doneBox(
        'Look in your inbox',
        `If <b>${esc(email)}</b> has an account, a link is on its way.`,
      );
    }
    if (k == 'new-password') {
      const { error } = await sb.auth.updateUser({ password: v.password });
      if (error)
        return tell(
          error.name == 'AuthSessionMissingError'
            ? 'Open the link from your email again, then choose the password.'
            : authText(error),
        );
      say('Your new password is saved.');
      location.hash = 'today';
    }
  } catch (x) {
    tell(authText(x));
  }
});
document.addEventListener('change', (e) => {
  if (e.target.matches('[data-see]'))
    e.target.form.elements.password.type = e.target.checked ? 'text' : 'password';
});

async function signOut(anyway) {
  const u = USER;
  if (!u) return;
  await flush();
  if ((dirty.size || !ready) && !anyway && real(S.r)) {
    V.out = 1;
    draw();
    return say('Your last changes are not in your account yet. Check your internet, or sign out anyway.');
  }
  const clean = !dirty.size && ready;
  try {
    await sb?.auth.signOut({ scope: 'local' });
  } catch (e) {}
  if (clean) drop(keyOf(u)); // on a shared computer the next person must not see the notes
  V.out = 0;
  setUser(null);
  location.hash = 'home';
  say(
    clean
      ? 'You are signed out.'
      : 'You are signed out. The unsaved part waits in this browser for your next sign-in.',
  );
}
async function deleteAccount() {
  const u = USER;
  try {
    const { error } = await sb.rpc('delete_my_account');
    if (error) throw error;
  } catch (e) {
    return say('The account could not be deleted. Check your internet and try again.');
  }
  try {
    await sb.auth.signOut({ scope: 'local' });
  } catch (e) {}
  drop(keyOf(u));
  setUser(null);
  location.hash = 'home';
  say('Your account and all its data are deleted.');
}
/* Two histories of the same item become one: nothing that the account already holds is lost. */
const both = (a, g) => {
  const o = { ...g };
  for (const k in a) if (a[k] !== '' && a[k] != null && a[k] !== 0) o[k] = a[k];
  if (g.s == 2) {
    o.s = 2;
    o.t = a.t || g.t;
  }
  return o;
};
function moveGuest(yes) {
  if (yes) {
    const g = load(GUEST);
    for (const k in g.r) {
      if (!GOOD.test(k) || Object.keys(g.r[k] || {}).length < 2) continue;
      const { u, ...x } = both(R(k), g.r[k]);
      put(k, x);
    }
    drop(GUEST);
    say('The progress from this browser is in your account now.');
  }
  V.move = 0;
  draw();
}

function startAccounts() {
  if (BACK) history.replaceState(null, '', location.pathname + (BACK.get('access_token') ? '' : '#sign-in'));
  if (BACK?.get('error_code') || BACK?.get('error'))
    setTimeout(
      () => say(AUTHMSG[BACK.get('error_code')] || 'This link did not work. Ask for a new one.'),
      300,
    );
  if (!sb) return;
  sb.auth.onAuthStateChange((ev, ses) =>
    setTimeout(() => {
      if (ev == 'PASSWORD_RECOVERY') {
        setUser(ses.user);
        location.hash = 'new-password';
      } else if (ses?.user) {
        setUser(ses.user);
        if (ev == 'SIGNED_IN' && BACK?.get('type') == 'signup' && !startAccounts.hi) {
          startAccounts.hi = 1;
          say('Your email is confirmed. Welcome to the academy.');
        }
      } else if (ev == 'SIGNED_OUT' || (ev == 'INITIAL_SESSION' && USER && navigator.onLine !== false)) {
        let token = null;
        try {
          token = localStorage.getItem('falah.session');
        } catch (e) {}
        if (ev == 'SIGNED_OUT' || !token) setUser(null);
      }
    }, 0),
  );
  addEventListener('online', () => {
    trouble = '';
    if (ready) flush();
    else pull();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState == 'hidden') flush();
    else if (USER && Date.now() - pulled > 60000) pull();
  });
}
/* This runs before the pages are drawn, because an email link brings its key in the address. */
try {
  sb = supabase.createClient(CONFIG.url, CONFIG.key, {
    auth: { flowType: 'implicit', storageKey: 'falah.session' },
  });
} catch (e) {}
