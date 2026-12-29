// Sends the owner one email about new sign-ins, with the list of all students as a CSV file.
// It is woken by the schedule in the database. Secret: GMAIL_APP_PASSWORD. Optional: GMAIL_USER, OWNER_EMAIL.
import nodemailer from 'npm:nodemailer@7';
import { createClient } from 'npm:@supabase/supabase-js@2';

type Visit = { email: string; name: string | null; at: string; is_new: boolean };
type Student = { email: string; name: string | null; joined: string; last: string; finished: number };

const time = (t: string) =>
  new Date(t).toLocaleString('en-GB', { timeZone: 'Asia/Karachi', dateStyle: 'medium', timeStyle: 'short' });
const line = (s: string | null) => (s ?? '').replace(/[\r\n\t]+/g, ' ').trim();
// A cell that begins with = + - @ could run as a formula in Excel, so it gets a quote in front.
const cell = (v: unknown) => {
  const s = line(String(v ?? ''));
  return `"${(/^[=+\-@]/.test(s) ? "'" + s : s).replaceAll('"', '""')}"`;
};
const reply = (o: unknown, status = 200) => Response.json(o, { status });
// Removes every kind of space, also the hidden ones that come along when a code is copied from Google.
const clean = (s?: string) => (s ?? '').replace(/[\s\u200B-\u200D\u2060\uFEFF]+/g, '');

Deno.serve(async (req) => {
  const key = req.headers.get('x-mail-key') ?? '';
  if (req.method !== 'POST' || key.length < 32) return reply({ error: 'not allowed' }, 401);
  const user = clean(Deno.env.get('GMAIL_USER')) || 'waqasahmad4k4@gmail.com',
    pass = clean(Deno.env.get('GMAIL_APP_PASSWORD')),
    to = clean(Deno.env.get('OWNER_EMAIL')) || user;
  if (!pass) return reply({ error: 'GMAIL_APP_PASSWORD is not set' }, 503);

  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const { data, error } = await db.rpc('mail_take', { p_key: key });
  if (error) return reply({ error: 'not allowed' }, 401);
  if (!data) return reply({ sent: 0 });

  const visits = data.visits as Visit[],
    list = data.list as Student[],
    fresh = visits.filter((v) => v.is_new),
    back = visits.filter((v) => !v.is_new);
  const show = (v: Visit) => `- ${line(v.name) || 'No name yet'}, ${v.email}, ${time(v.at)}`;
  const text = [
    `Total students: ${data.total}`,
    `Signed in today: ${data.today}`,
    ...(fresh.length ? ['', `New students (${fresh.length}):`, ...fresh.map(show)] : []),
    ...(back.length ? ['', `Signed in again (${back.length}):`, ...back.map(show)] : []),
    '',
    'The full list is in the attached file. Keep it private: it holds email addresses of students.',
  ].join('\n');
  const csv =
    '\uFEFF' +
    [
      ['Name', 'Email', 'Joined', 'Last sign-in', 'Finished items'],
      ...list.map((s) => [s.name, s.email, time(s.joined), time(s.last), s.finished]),
    ]
      .map((r) => r.map(cell).join(','))
      .join('\r\n');

  try {
    await nodemailer
      .createTransport({ host: 'smtp.gmail.com', port: 465, secure: true, auth: { user, pass } })
      .sendMail({
        from: `Falah Cyber Academy <${user}>`,
        to,
        subject: fresh.length
          ? `${fresh.length} new ${fresh.length === 1 ? 'student' : 'students'}, ${data.total} in all`
          : `${back.length} signed in, ${data.total} students in all`,
        text,
        attachments: [{ filename: 'students.csv', content: csv, contentType: 'text/csv; charset=utf-8' }],
      });
  } catch (e) {
    // The password itself is never written, only if it has the shape of an app password: 16 small letters.
    console.error(
      'mail failed',
      (e as Error).message,
      `| sender ${user} | password looks like an app password: ${/^[a-z]{16}$/.test(pass)}`,
    );
    return reply({ error: 'mail failed' }, 502);
  }
  await db.rpc('mail_done', { p_key: key, p_upto: data.upto });
  return reply({ sent: visits.length });
});
