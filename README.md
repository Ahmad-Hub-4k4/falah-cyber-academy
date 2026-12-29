# Falah Cyber Academy

A free cybersecurity course for complete beginners, in simple English. One short lesson a day for 28 weeks, from "what is a computer" to cloud and AI security.

**Live site:** https://falah-cyber-academy.waqasahmad4k4.workers.dev

![Falah Cyber Academy home page](docs/screenshot-home.jpg)

## Why I built it

Most cybersecurity courses assume you already know networking, Linux and coding. Falah Cyber Academy starts from zero and teaches by doing: you read a little, type it yourself and get feedback at once. It is made for students in Pakistan, and it is free.

## What a student gets

- **A 28-week roadmap** in five parts: Foundations, Build one real app, Attack and fix, Defend, and Cloud and AI
- **115 lessons, 28 labs, 28 projects, 28 real-problem cases and 5 boss cases**
- **A fixed weekly rhythm:** a lesson and a challenge Monday to Friday (about 45 minutes), a lab on Saturday, and a project on Sunday that the student puts on their own GitHub
- **Step-by-step unlocking:** each finished lesson, lab or project opens the next one, so the student always knows what to do today
- **Eight courses by subject**, from IT Fundamentals and Networking to SOC, Ethical Hacking and Cloud Security, each with modules, a test and a project
- **Practice inside the page:** a terminal, Python and SQL, as the site describes
- **Accounts and progress:** week 1 works without an account; after that a free account keeps the student's progress
- **Light and dark mode**, and a page that explains how student data is used
- **Safe practice rule:** students attack only practice labs and their own copies, never another website, network or person

## Tech stack

- HTML, CSS and JavaScript, with no framework
- [Supabase](https://supabase.com): email sign-up and login, a Postgres database with Row Level Security, and an Edge Function for email
- [Cloudflare Workers](https://workers.cloudflare.com) for hosting

## Security

- **Row Level Security:** the database only lets each student read and change their own progress
- **No secret keys in the code:** the browser uses only Supabase's public key. Email passwords are kept in Supabase secrets, not in this repository

## Run it locally

1. Clone the repository.
2. Create a free Supabase project and put its URL and public (anon) key in `js/config.js`.
3. Serve the folder with any static server, for example:

   ```bash
   npx serve .
   ```

4. Open the address it prints in your browser.

## Status

Version 1, live since December 2026. The course gives no certificate: the proof of learning is the student's own projects.

## Author

**Waqas Ahmad**, BS Computer Engineering student and founder of [Falah Solutions](https://falah-solutions.waqasahmad4k4.workers.dev/), Rawalpindi, Pakistan.

[LinkedIn](https://www.linkedin.com/in/waqas-ahmad-b296aa33b/) · [GitHub](https://github.com/Ahmad-Hub-4k4)
