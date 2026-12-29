/* ---- the check against bots: Cloudflare Turnstile, on the forms for sign up, sign in and a new password link ----
   The real check happens at Supabase (Authentication, Attack Protection). Here the page only gets a token. */
const CAP = { id: null, token: '', state: 'off', load: null };
function capLoad() {
  return (CAP.load ||= new Promise((yes) => {
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.onload = () => yes(!!window.turnstile);
    s.onerror = () => {
      CAP.load = null;
      yes(false);
    };
    document.head.append(s);
  }));
}
async function capMount() {
  const box = $('#cap');
  CAP.token = '';
  CAP.id = null;
  if (!box || !CONFIG.captcha) return (CAP.state = 'off');
  CAP.state = 'wait';
  const up = await capLoad();
  if (!box.isConnected) return;
  if (!up) return (CAP.state = 'off');
  CAP.id = turnstile.render(box, {
    sitekey: CONFIG.captcha,
    theme: document.documentElement.dataset.theme == 'dark' ? 'dark' : 'light',
    size: 'flexible',
    callback: (t) => {
      CAP.token = t;
      CAP.state = 'ok';
    },
    'expired-callback': () => {
      CAP.token = '';
      CAP.state = 'wait';
    },
    'error-callback': () => {
      CAP.token = '';
      CAP.state = 'off';
      return true;
    },
  });
}
/* waits up to 12 seconds for the token. Without one the server decides. */
async function capToken() {
  for (let i = 0; i < 60 && CAP.state == 'wait'; i++) await new Promise((r) => setTimeout(r, 200));
  return CAP.token || undefined;
}
/* a token works only once */
function capReset() {
  CAP.token = '';
  if (CAP.id == null || !window.turnstile) return;
  CAP.state = 'wait';
  turnstile.reset(CAP.id);
}
