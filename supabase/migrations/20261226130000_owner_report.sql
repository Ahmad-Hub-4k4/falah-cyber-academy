-- The owner sees who signs in: a report on the website and an email.
create table private.visits (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  at timestamptz not null default now(),
  is_new boolean not null,
  mailed boolean not null default false
);
create index visits_user on private.visits (user_id, at desc);
create index visits_open on private.visits (id) where not mailed;
create table private.owners (user_id uuid primary key references auth.users (id) on delete cascade);
revoke all on private.visits, private.owners from public, anon, authenticated;

-- Each sign-in is written down, at most once in 30 minutes. A fault here never stops a sign-in.
create function private.note_visit() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.last_sign_in_at is null or (tg_op = 'UPDATE' and new.last_sign_in_at is not distinct from old.last_sign_in_at) then
    return null;
  end if;
  if not exists (select 1 from private.visits v where v.user_id = new.id and v.at > now() - interval '30 minutes') then
    insert into private.visits (user_id, is_new)
    values (new.id, not exists (select 1 from private.visits v where v.user_id = new.id));
  end if;
  return null;
exception when others then
  return null;
end $$;
create trigger note_visit after insert or update of last_sign_in_at on auth.users
  for each row execute function private.note_visit();

create function private.student_list(p_max int) returns jsonb
language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(to_jsonb(x) order by x.joined desc), '[]'::jsonb) from (
    select u.email, left(p.data ->> 'name', 60) as name, u.created_at as joined, u.last_sign_in_at as last,
      (select count(*) from public.progress q where q.user_id = u.id and q.done_at is not null) as finished
    from auth.users u left join public.progress p on p.user_id = u.id and p.id = 'me'
    where u.last_sign_in_at is not null
    order by u.created_at desc limit p_max
  ) x
$$;
create function private.counts() returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'total', (select count(*) from auth.users where last_sign_in_at is not null),
    'today', (select count(distinct user_id) from private.visits
      where at >= date_trunc('day', now() at time zone 'Asia/Karachi') at time zone 'Asia/Karachi'))
$$;

create function private.owner_report() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if not exists (select 1 from private.owners o where o.user_id = (select auth.uid())) then
    raise exception 'not the owner' using errcode = '42501';
  end if;
  return private.counts() || jsonb_build_object('list', private.student_list(5000));
end $$;

-- What the next email must say. Only the mail function may ask, with the key from the vault.
create function private.mail_key_ok(p_key text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from vault.decrypted_secrets where name = 'mail_key' and decrypted_secret = p_key and length(p_key) >= 32)
$$;
create function private.mail_take(p_key text) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  top bigint;
begin
  if not private.mail_key_ok(p_key) then
    raise exception 'wrong key' using errcode = '42501';
  end if;
  select max(id) into top from private.visits where not mailed;
  if top is null then
    return null;
  end if;
  return private.counts() || jsonb_build_object('upto', top,
    'visits', (select jsonb_agg(jsonb_build_object('email', y.email, 'name', y.name, 'at', y.at, 'is_new', y.is_new) order by y.at) from (
      select u.email, left(p.data ->> 'name', 60) as name, v.at, v.is_new
      from private.visits v join auth.users u on u.id = v.user_id
      left join public.progress p on p.user_id = v.user_id and p.id = 'me'
      where not v.mailed and v.id <= top order by v.at limit 500) y),
    'list', private.student_list(5000));
end $$;
create function private.mail_done(p_key text, p_upto bigint) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not private.mail_key_ok(p_key) then
    raise exception 'wrong key' using errcode = '42501';
  end if;
  update private.visits set mailed = true where not mailed and id <= p_upto;
end $$;

revoke execute on all functions in schema private from public, anon;
revoke execute on function private.student_list(int), private.counts(), private.mail_key_ok(text), private.mail_take(text), private.mail_done(text, bigint) from authenticated;
grant execute on function private.owner_report() to authenticated;
grant usage on schema private to service_role;
grant execute on function private.mail_take(text), private.mail_done(text, bigint) to service_role;

create function public.owner_report() returns jsonb
language sql stable security invoker set search_path = '' as $$ select private.owner_report() $$;
create function public.mail_take(p_key text) returns jsonb
language sql stable security invoker set search_path = '' as $$ select private.mail_take(p_key) $$;
create function public.mail_done(p_key text, p_upto bigint) returns void
language sql security invoker set search_path = '' as $$ select private.mail_done(p_key, p_upto) $$;
revoke execute on function public.owner_report(), public.mail_take(text), public.mail_done(text, bigint) from public, anon, authenticated;
grant execute on function public.owner_report() to authenticated;
grant execute on function public.mail_take(text), public.mail_done(text, bigint) to service_role;
