-- Every ten minutes: if somebody signed in, wake the mail function.
create extension if not exists pg_net with schema extensions;
create extension if not exists pg_cron;
select vault.create_secret(encode(extensions.gen_random_bytes(32), 'hex'), 'mail_key', 'Key between the schedule and the mail function');
select cron.schedule('owner-mail', '*/10 * * * *', $$
  select net.http_post(
    url := 'https://jtwrbrwrgqdqyzzgoair.supabase.co/functions/v1/owner-mail',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-mail-key', (select decrypted_secret from vault.decrypted_secrets where name = 'mail_key')),
    body := '{}'::jsonb, timeout_milliseconds := 20000)
  where exists (select 1 from private.visits where not mailed)
$$);
-- Visits are kept for 180 days.
select cron.schedule('old-visits', '17 22 * * 0', $$ delete from private.visits where at < now() - interval '180 days' $$);
