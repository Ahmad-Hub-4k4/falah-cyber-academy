/* ---- the page of the owner: who signs in. The database gives the list only to an owner. ---- */
const OWN = { who: null, d: null, bad: '' };
async function loadOwner() {
  if (!USER || !sb || !ready || OWN.busy) return;
  OWN.busy = true;
  const { data, error } = await sb.rpc('owner_report').then(
    (x) => x,
    (error) => ({ error }),
  );
  OWN.busy = false;
  Object.assign(OWN, {
    who: USER?.id,
    d: data || null,
    bad: error
      ? error.code == '42501'
        ? 'This page is only for the owner of the academy.'
        : 'The list could not be loaded. Try again in a minute.'
      : '',
  });
  if (route().p == 'owner') draw();
}
const when = (t) => new Date(t).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' });
V.owner = () => {
  const head = '<h1>Students of the academy</h1>';
  if (!USER)
    return `${head}<div class="row" style="margin-top:20px"><a class="btn go" href="#sign-in">Sign in</a></div>`;
  if (OWN.who != USER.id) {
    setTimeout(loadOwner);
    return `${head}<p class="mut" style="margin-top:14px">One moment…</p>`;
  }
  if (OWN.bad) return `${head}<p style="margin-top:14px">${OWN.bad}</p>`;
  const { total, today: td, list } = OWN.d,
    q = (V.oq || '').toLowerCase(),
    L = list.filter((s) => `${s.name || ''} ${s.email}`.toLowerCase().includes(q));
  return `${head}<div class="nums" style="margin-top:20px;grid-template-columns:repeat(2,1fr)"><div><b>${total}</b><span>students in all</span></div><div><b>${td}</b><span>signed in today</span></div></div>
 <div class="row" style="margin:22px 0 6px;align-items:flex-end"><label style="flex:1 1 240px">Search<input id="oq" type="search" value="${esc(V.oq || '')}"></label><button data-a="ocsv">Download the list</button><button data-a="oload">Refresh</button></div>
 <div class="tw"><table><thead><tr><th>Name</th><th>Email</th><th>Joined</th><th>Last sign-in</th><th>Finished</th></tr></thead><tbody>${
   L.slice(0, 300)
     .map(
       (s) =>
         `<tr><td>${esc(s.name || 'No name yet')}</td><td>${esc(s.email)}</td><td>${when(s.joined)}</td><td>${when(s.last)}</td><td>${s.finished}</td></tr>`,
     )
     .join('') || '<tr><td colspan="5">Nobody yet.</td></tr>'
 }</tbody></table></div>${L.length > 300 ? `<p class="mut" style="margin-top:10px">The first 300 of ${L.length}. The download holds all.</p>` : ''}`;
};
document.addEventListener('input', (e) => {
  if (e.target.id != 'oq') return;
  V.oq = e.target.value;
  draw();
  $('#oq').focus();
  $('#oq').setSelectionRange(V.oq.length, V.oq.length);
});
document.addEventListener('click', (e) => {
  const a = e.target.closest?.('[data-a]')?.dataset.a;
  if (a == 'oload') loadOwner();
  if (a != 'ocsv') return;
  const cell = (v) => {
    const s = String(v ?? '')
      .replace(/[\r\n\t]+/g, ' ')
      .trim();
    return '"' + (/^[=+\-@]/.test(s) ? "'" + s : s).replaceAll('"', '""') + '"';
  };
  const l = document.createElement('a');
  l.href = URL.createObjectURL(
    new Blob(
      [
        '\uFEFF' +
          [
            ['Name', 'Email', 'Joined', 'Last sign-in', 'Finished items'],
            ...OWN.d.list.map((s) => [s.name, s.email, when(s.joined), when(s.last), s.finished]),
          ]
            .map((r) => r.map(cell).join(','))
            .join('\r\n'),
      ],
      { type: 'text/csv' },
    ),
  );
  l.download = 'students.csv';
  l.click();
});
