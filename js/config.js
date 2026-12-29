/* Settings of the live site. The publishable key is made for browsers and is not a secret:
   the rules in the database decide what each student may read and change.
   Never put a secret key or a service_role key in this file. */
const CONFIG = {
  name: 'Falah Cyber Academy',
  url: 'https://jtwrbrwrgqdqyzzgoair.supabase.co',
  key: 'sb_publishable_swmduaThumQXLCGPHFKqWw_A-2aAIrD',
  /* The public key of the check against bots (Cloudflare Turnstile). Empty means no check. */
  captcha: '0x4AAAAAAHCB05FB4ijP09aj',
  /* Contact and links. They show on the home page and in the footer. An empty text hides a link. */
  owner: {
    name: 'Waqas Ahmad',
    site: 'https://falah-solutions.waqasahmad4k4.workers.dev/',
    email: 'waqasahmad4k4@gmail.com',
    whatsapp: '923492066099',
    github: 'https://github.com/Ahmad-Hub-4k4',
    linkedin: 'https://www.linkedin.com/in/waqas-ahmad-b296aa33b/',
    facebook: 'https://www.facebook.com/Neenocartoon/',
    tiktok: 'https://www.tiktok.com/@ahmad8k04',
    youtube: '',
    instagram: '',
  },
};
