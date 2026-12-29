# Falah Cyber Academy

A free academy for cybersecurity, networking and AI: 28 weeks of daily lessons, labs, Sunday projects, real-world problems and boss cases. Things unlock one by one. Students can make an account and go on with any device.

Plain HTML, CSS and JavaScript, no build step. Login and saved progress: Supabase. Hosting: Cloudflare Workers static assets.

## Put it online

1. **Database** (once): run `supabase/migrations/20261225110000_progress_and_account.sql` in the SQL editor of the Supabase project.
2. **Login emails** (once): see "Emails" below.
3. **Website**: double-click `deploy.bat`, or run `npx wrangler deploy` in this folder. Do this again after every change.

Only the files allowed in `.assetsignore` go online. This README, the SQL and the settings stay here.

## Emails

The email service that comes with Supabase sends only to members of your own team. There are two ways:

- **Start fast:** Supabase, Authentication, Sign In / Providers, Email: switch off "Confirm email". Students can sign up at once. Nobody checks that the address is theirs, and "Forgot your password?" cannot send a link.
- **Do it properly:** add your own SMTP service in Authentication, Emails, then switch "Confirm email" on. In Authentication, URL Configuration, set the Site URL to the address of the website.

## How it is protected

- The key in `js/config.js` is the publishable key. It is made for browsers. Never put a secret or `service_role` key there.
- Row Level Security: a student can read and change only rows with the own user id. A visitor without an account can read nothing.
- The newest edit wins. An old tab cannot overwrite a newer note.
- Code that students write runs in closed boxes (`run/`), which cannot see the account.
- `_headers` sets the Content Security Policy: only scripts from this website run.
- The locks of the lessons are rules in the browser. A student with technical knowledge can open them. This is fine for self-study and not for exams.

## The files

| File | What it does |
| --- | --- |
| `index.html`, `404.html` | The page and the page for wrong addresses |
| `css/style.css` | All colours, sizes and layout |
| `css/home.css` | The home page for visitors |
| `js/motion.js` | Everything that moves: the scanned street, liquid buttons, 3D wall, search, home page |
| `js/config.js` | Name of the site, address and publishable key of Supabase |
| `js/data/weeks.js` | The 28 weeks: days, labs, projects, real problems, quick checks |
| `js/data/lessons.js` | The full lessons and challenges of weeks 1 to 8, and the explanation of the fields |
| `js/data/lessons-9-13.js`, `lessons-19-23.js`, `lessons-24-28.js` | The full lessons of these weeks |
| `js/data/bosses.js` | The five boss cases |
| `js/helpers.js` | Small functions, icons, names and links of items |
| `js/storage.js` | Saves progress in the browser and in the account |
| `js/account.js` | Sign up, sign in, new password, sign out, delete account |
| `js/site.js` | Home page and privacy page |
| `js/rules.js` | What is locked, XP, ranks, badges, streak |
| `js/pieces.js` | Parts of a page: lesson, lab, project, side panel |
| `js/pages.js` | The pages and the navigation |
| `js/challenges.js`, `run/` | Challenges and workshops: Python, SQL, web page, games |
| `js/terminal.js` | The invented Linux terminal |
| `js/messages.js` | Messages, Hadith panel, backup and restore |
| `js/main.js` | Clicks, typing and the start of the app |
| `supabase/migrations/` | The database: table, rules, account deletion |
| `wrangler.jsonc`, `_headers`, `.assetsignore`, `deploy.bat` | Settings for Cloudflare |
| `img/` | The three pictures, made for this website in Blender |
| `lib/`, `fonts/` | supabase-js 2.121.0, Skulpt 1.2.0, sql.js 1.13.0 and fonts, with their licences |

## Change something

- Colours: the variables at the top of `css/style.css`, for example `--g`.
- A lesson: find its key in the files `js/data/lessons*.js`. `w3d2` is week 3, day 2. The comment at the top explains every field.
- Try it by double-clicking `index.html`, then run `deploy.bat`.

## Limits

- Weeks 14 to 18 have a short idea, a link to a free official lab and a task for each day, but no full lesson.
- Week 1 is open without an account. From week 2 a free account is needed.
- The Python in the page is a small one: no files, no internet, no `json`.

## Your links, contact and booking

All links on the home page and in the footer come from `owner` in `js/config.js`. An empty text hides that link in the footer. "Book a meeting" opens WhatsApp or the email app with a ready message; the website saves nothing and does not know if the time is free.

The map on the globe uses border data from Natural Earth (public domain), in the version "Pakistan point of view".

## The race and the reminder

`js/race.js` holds both. The race is counted in the database (`supabase/migrations/20261226090000_weekly_race.sql`): students 1 to 100 run in groups of 20, later groups have 100 students, and each Monday starts from zero. Students join with a nickname. The points come from the progress that the browser of a student saves, so a skilled student can cheat; the race is for motivation, not for prizes.

The reminder is a repeating entry in the student's own calendar. The website sends no messages.

## The eight courses

`js/data/courses.js` holds the modules, topics, practice tasks, questions, projects and links; `js/courses.js` draws them. A module can name the weeks that teach it. A course opens when the test of the course before is passed (8 of 10).

## Safety and the owner's email

- `js/captcha.js`: Cloudflare Turnstile on the forms. It protects only when CAPTCHA is also switched on in Supabase with the secret key.
- `supabase/migrations/20261226120000_courses_and_safety.sql`: finish times come from the server, a limit for stored text, no deleting of single rows.
- `supabase/migrations/20261226130000_owner_report.sql`: writes down sign-ins. The page `#owner` shows the list, only to accounts in the table `private.owners`.
- `supabase/functions/owner-mail`: every ten minutes, if somebody signed in, one email to the owner with the list. It needs the secret `GMAIL_APP_PASSWORD` in Supabase. Never write it into a file.
