/* ---- pages for visitors: home, sign up, sign in, privacy ---- */
for (const k in FORM) V[k] = () => formPage(k);
/* logos of the links: Simple Icons (CC0), email, website, YouTube and Instagram drawn here */
const LOGO = {
  tiktok:
    'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z',
  linkedin:
    'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  facebook:
    'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
  github:
    'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  whatsapp:
    'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z',
  email:
    'M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v.4l-10 6.5L2 5.9zm0 2.8 10 6.5 10-6.5v10.2a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5z',
  site: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m6.9 6h-2.9a15 15 0 0 0-1.4-3.6A8 8 0 0 1 18.9 8M12 4c.8 1.2 1.5 2.5 1.9 4h-3.8c.4-1.5 1.1-2.8 1.9-4M4.3 14a8 8 0 0 1 0-4h3.3a17 17 0 0 0 0 4zm.8 2H8a15 15 0 0 0 1.4 3.6A8 8 0 0 1 5.1 16M8 8H5.1a8 8 0 0 1 4.3-3.6A15 15 0 0 0 8 8m4 12c-.8-1.2-1.5-2.5-1.9-4h3.8c-.4 1.5-1.1 2.8-1.9 4m2.3-6H9.7a15 15 0 0 1 0-4h4.6a15 15 0 0 1 0 4m.3 5.6A15 15 0 0 0 16 16h2.9a8 8 0 0 1-4.3 3.6m1.8-5.6a17 17 0 0 0 0-4h3.3a8 8 0 0 1 0 4z',
  youtube:
    'M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8M9.7 15V9l6 3z',
  instagram:
    'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3.2a4.8 4.8 0 1 1 0 9.6 4.8 4.8 0 0 1 0-9.6m0 2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6',
};
const logo = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${LOGO[k]}"/></svg>`;
V.home = () => {
  const O = CONFIG.owner,
    out = 'target="_blank" rel="noopener"';
  const steps = [
    [
      'Open unit 1',
      'No account needed',
      'd',
      'Press Start unit 1. The first lesson opens at once. After unit 1 you make a free account, and your progress comes with you.',
    ],
    [
      'Do the lesson',
      'Five in each unit, about 45 minutes each',
      'd',
      'Read a short idea, follow the steps with me, win a small challenge and answer one question. Then slide to finish, and the next lesson opens.',
    ],
    [
      'Do the lab',
      'One in each unit, about 1 hour',
      'l',
      'Work in a free official practice lab or on your own laptop. Tick each step while you do it. Finish lab 1 and lab 2 opens.',
    ],
    [
      'Build the project',
      'One in each unit, about 2 to 3 hours',
      'p',
      'Build one small thing yourself, put it on GitHub, paste the link and write what you learned. At the end you have 28 projects to show.',
    ],
    [
      'Solve a real problem',
      'Any day, about 30 minutes',
      'r',
      'A shop, a school or a clinic has trouble. Write your answer first, then compare it with a good one. The stories are invented, the situations happen every day.',
    ],
    [
      'Check yourself',
      'End of the unit, about 10 minutes',
      'q',
      'Three questions close the unit. At the end of each part a boss case waits: six decisions and three hearts.',
    ],
  ];
  return `<section id="h-hero"><div class="wrap">
    <div class="copy">
      <h1>Learn cybersecurity. Protect Pakistan.</h1>
      <p class="lead">A free course from zero, in simple English. Short lessons, 8+ weeks, at your own speed.</p>
      <div class="acts"><a class="main" href="#unit-1-lesson-1">Start unit 1</a><a class="soft" href="#sign-up">Create account</a></div>
    </div>
    <div style="position:relative">${FX.globe()}
      <div class="score" aria-live="polite"><div class="top"><span>Example scan</span><b></b></div><div class="num"><span>82</span><small>risk of 100</small></div><div class="meter"><i></i></div><p></p><button class="main">Fix all</button></div>
    </div></div></section>

  <section id="h-about"><div class="wrap"><div class="l2">
    <div data-rise><h2>What Falah Cyber Academy gives you</h2><p class="big">A complete path into cybersecurity for people who start with nothing. You learn how computers, networks and websites work, you build one real app, you see how it is attacked, and then you learn to defend it, in the cloud and with AI too.</p></div>
    <div class="offer" data-rise>
      <div>${ic('d')}<h3>What we provide</h3><p>An 8+ week plan and <a href="#courses">eight courses by subject</a>. Lessons, a terminal, Python and SQL that run inside the page, labs, projects, real problems, boss cases, and a record of your progress. All free.</p></div>
      <div>${ic('star')}<h3>What the scope is</h3><p>The base for a security operations centre (SOC), secure web development, cloud security, security testing and safe use of AI. We do not promise a job and we give no certificate. Your proof is your projects.</p></div>
      <div>${ic('t')}<h3>How you learn</h3><p>By doing. You read a little, type it yourself, and get an answer at once. One step opens the next, so you always know what to do today.</p></div>
    </div></div>
    <div class="nums5" data-rise>${[
      [Object.keys(LES).length, 'full lessons'],
      [WK.length, 'labs'],
      [WK.length, 'projects of your own'],
      [WK.length, 'people with real trouble'],
      [BOSS.length, 'boss cases'],
    ]
      .map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`)
      .join('')}</div></div></section>

  <section id="h-start"><div class="wrap"><h2 data-rise>How to start, and how to finish each part</h2>
    <ol class="trail">${steps.map(([t, w, k, p]) => `<li><i>${ic(k, 25)}</i><h3>${t}<small>${w}</small></h3><p>${p}</p></li>`).join('')}</ol>
    <h3 class="ch" data-rise>Number 1 is open. Finish it, and the next one opens.</h3>
    <div class="chains" data-rise>${[
      ['l', 'Labs', (n) => WK[n - 1].t],
      ['p', 'Projects', (n) => WK[n - 1].p.t],
    ]
      .map(([k, h, name]) => {
        const at = Math.min(25, Math.max(1, WK.findIndex((w) => !ok('w' + w.n + k)) + 1));
        return `<div><h4>${ic(k, 22)}${h}</h4><ol>${[0, 1, 2, 3]
          .map((i) => at + i)
          .map((n) => {
            const no = why('w' + n + k);
            return no
              ? `<li class="shut"><b>${n}</b><span>${esc(name(n))}</span>${ic('lock', 18)}</li>`
              : `<li><a href="#unit-${n}-${k == 'l' ? 'lab' : 'project'}"><b>${n}</b><span>${esc(name(n))}</span><em>${ok('w' + n + k) ? 'Done' : 'Open'}</em></a></li>`;
          })
          .join('')}</ol><p>${28 - at - 3 > 0 ? `${28 - at - 3} more after these.` : ''}</p></div>`;
      })
      .join('')}</div></div></section>

  <section id="h-week"><div class="wrap l2">
    <div data-rise><h2>One unit at your study desk</h2>
      <ol class="seven">${[1, 2, 3, 4, 5, 'Lab', 'Project'].map((d, i) => `<li class="${i < 2 ? 'ok' : ''}"><button><em>${d}</em><b>${esc(i < 5 ? WK[2].d[i][0] : i == 5 ? 'Linux files' : WK[2].p.t)}</b><i></i></button></li>`).join('')}</ol></div>
    <figure class="photo" data-rise><div class="desk"><img src="img/study.webp" alt="A study desk at night: a screen with security alerts, a network map, a laptop with commands, a notebook, books and a lock" width="1360" height="1020" loading="lazy"><div class="lap" aria-hidden="true"></div><i class="spot" aria-hidden="true"></i></div><figcaption class="tell"></figcaption></figure>
  </div></section>

  <section id="h-map"><div class="metro"><div class="route">
    <div class="txt"><h2>28 stops from zero to cybersecurity</h2><p>One stop is one short unit, and the whole line takes 8+ weeks. Get on at stop 1 and travel at your own speed. Each finished lesson opens the next one. It is free.</p><a class="b1" href="#unit-1-lesson-1">Get on at stop 1</a><a class="b2" href="#sign-up">Create account</a></div>
    ${FX.metro()}</div>
    <div class="strip"><div><b>Lessons</b><span>Five in each unit, with a challenge</span><b>Project</b><span>One that you build yourself</span><b>Lab</b><span>One in each unit</span><b>Real problem</b><span>One person who needs your help</span></div></div></div></section>

  <section id="h-me"><div class="wrap l2">
    <div class="txt" data-rise><h2>Who made this academy</h2>
      <div class="who" style="margin-top:30px"><div class="face" aria-hidden="true">WA</div><div><b>${esc(O.name)}</b><span>AI and software developer, Rawalpindi</span></div></div>
      <p>I am the founder of Falah Solutions. I build full-stack websites, AI assistants, automation and Android apps, and I made Falah Cyber Academy.</p>
      <p>Stuck in a lesson, or do you need a website or an automation? Write to me directly.</p>
      <ul class="reach">
        <li><a href="${O.site}" ${out}>${logo('site')}<span>Website</span><b>Falah Solutions</b></a></li>
        <li><a href="https://wa.me/${O.whatsapp}" ${out}>${logo('whatsapp')}<span>WhatsApp</span><b>+${O.whatsapp.replace(/^(92)(\d{3})(\d+)$/, '$1 $2 $3')}</b></a></li>
        <li><a href="mailto:${O.email}">${logo('email')}<span>Email</span><b>${O.email}</b></a></li>
      </ul></div>
    <form class="book" data-rise novalidate><h3>Book a meeting</h3>
      <label>Your name<input name="who" autocomplete="name" maxlength="80"></label>
      <label>What is it about?<select name="topic"><option>Help with the course</option><option>A website or web app</option><option>An AI assistant or automation</option><option>An Android app</option><option>Something else</option></select></label>
      <div class="duo"><label>Day<input name="day" type="date"></label><label>Time, Pakistan<input name="time" type="time"></label></div>
      <label>Message (optional)<textarea name="note" maxlength="600"></textarea></label>
      <p class="bad" role="alert"></p>
      <button class="main" value="wa">Send on WhatsApp</button><button class="soft" value="mail">Send by email</button>
      <small>This opens WhatsApp or your email app with the message ready. The meeting is fixed when Waqas confirms it.</small></form>
  </div></section>

  <section id="h-know"><div class="wrap l2"><h2 data-rise>Good to know before you start</h2><div data-rise>
 <details open><summary>Does it cost anything?</summary><p>No. The whole course is free.</p></details>
 <details><summary>Do I need an account?</summary><p>Not for unit 1. From unit 2 a free account keeps your progress on every device.</p></details>
 <details><summary>How much time do I need?</summary><p>8 weeks or more. To finish in 8 weeks, plan about 2 hours a day for the lessons, or about 4 hours a day with every lab, project and real problem. With less time it takes longer, and nothing runs out.</p></details>
 <details><summary>Do I need to know coding?</summary><p>No. Python, SQL and JavaScript are taught from the first line, and you write them inside the page.</p></details>
 <details><summary>Does every unit have full lessons?</summary><p>23 units have full lessons with a challenge in each. In units 14 to 18 you learn the attacks in free official labs, with a short idea and a task for each lesson.</p></details>
 <details><summary>Do I get a certificate?</summary><p>No. Your proof is your projects.</p></details>
 <details><summary>What do I practise on?</summary><p>Only on practice labs and your own copies, never on other people. That is a rule in every lab.</p></details>
 <details><summary>What comes next?</summary><p>We plan visual 3D animations that show how networks work and how cyber attacks happen, step by step, so you can see how to stop them. They are not ready yet.</p></details>
 </div></div></section>`;
};
/* the footer is the same on every page */
$('footer .social').innerHTML = [
  'whatsapp',
  'email',
  'linkedin',
  'github',
  'facebook',
  'tiktok',
  'youtube',
  'instagram',
]
  .filter((k) => CONFIG.owner[k])
  .map((k) => {
    const v = CONFIG.owner[k],
      name = {
        whatsapp: 'WhatsApp',
        email: 'Email',
        linkedin: 'LinkedIn',
        github: 'GitHub',
        facebook: 'Facebook',
        tiktok: 'TikTok',
        youtube: 'YouTube',
        instagram: 'Instagram',
      }[k];
    return `<a href="${k == 'whatsapp' ? 'https://wa.me/' + v : k == 'email' ? 'mailto:' + v : v}" target="_blank" rel="noopener" aria-label="${name}" title="${name}">${logo(k)}</a>`;
  })
  .join('');
$('#year').textContent = new Date().getFullYear();
$('#ownsite').href = CONFIG.owner.site;
$('#book').onclick = (e) => {
  e.preventDefault();
  if (route().p != 'home') location.hash = 'home';
  setTimeout(() => $('#h-me')?.scrollIntoView({ behavior: 'smooth' }), 120);
};
V.privacy = () => `<div class="les" style="max-width:74ch"><h1>How your data is used</h1>
 <section style="margin-top:22px"><h2>Without an account</h2><p>Your progress stays in this browser. The academy does not receive it. Your choice of light or dark stays in the browser too.</p></section>
 <section><h2>With an account</h2><p>We store your email address, your progress, and what you write in your profile, notes, answers and code. Your password is stored as a hash by our login service, so nobody can read it.</p><p>Other students cannot see your data. Only if you join the weekly race, your group sees points of this week, and your nickname when you are one of the first three or just ahead of somebody. The owner of the academy runs the database and could technically open it. The owner also gets an email and a list with name, email address and time when students sign in, and how many items they finished. The times are deleted after 180 days. So do not write passwords or secrets in your notes.</p></section>
 <section><h2>Where it is</h2><p>The database and the login run at Supabase, in the region Singapore. The pages come from Cloudflare. Emails go through Gmail. Both keep technical logs, for example IP addresses, to run and protect the service. There are no ads and no tracking scripts.</p></section>
 <section><h2>Booking a meeting</h2><p>The form on the home page saves nothing here. It only opens WhatsApp or your email app with your message, and you decide if you send it.</p></section>
 <section><h2>Daily reminder</h2><p>The reminder is an entry in your own calendar. The academy sends nothing. To stop it, delete the entry there.</p></section>
 <section><h2>Delete it</h2><p>Open <a href="#profile">Profile</a> and press “Delete my account”. Your account and all its data are removed from the database at once.</p></section>
 <section><h2>Children</h2><p>If you are younger than 16, ask a parent before you make an account. You do not have to write your real name.</p></section>
 <section><h2>Questions</h2><p>Write to the owner through <a href="https://falah-solutions.waqasahmad4k4.workers.dev/" target="_blank" rel="noopener">Falah Solutions</a>.</p></section></div>`;
