-- 1. The eight courses save their progress in the same table, and they count in the weekly race.
alter table public.progress drop constraint progress_id_check;
alter table public.progress add constraint progress_id_check
  check (id ~ '^(me|set|daily|play|b[1-5]|c[1-8](m([1-9]|1[0-6])|[qp])|w([1-9]|1[0-9]|2[0-8])(d[1-5]|[lprqk]))$');

-- 2. The server writes when something was finished. The browser cannot choose this time.
alter table public.progress add column done_at timestamptz;
create or replace function public.progress_keep_newest() returns trigger
language plpgsql security invoker set search_path = '' as $$
begin
  if tg_op = 'UPDATE' then
    if new.u <= old.u then
      return null;
    end if;
    new.done_at := coalesce(old.done_at, case when new.data ->> 's' = '2' then now() end);
  else
    new.done_at := case when new.data ->> 's' = '2' then now() end;
  end if;
  new.saved_at := now();
  return new;
end $$;

-- 3. Nobody can fill the database: one student may store 1.5 million characters in all.
create function private.progress_quota() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if exists (
    select 1 from public.progress p where p.user_id in (select user_id from fresh)
    group by p.user_id having sum(octet_length(p.data::text)) > 1500000
  ) then
    raise exception 'too much text saved' using errcode = '54000';
  end if;
  return null;
end $$;
create trigger progress_quota_insert after insert on public.progress
  referencing new table as fresh for each statement execute function private.progress_quota();
create trigger progress_quota_update after update on public.progress
  referencing new table as fresh for each statement execute function private.progress_quota();

-- 4. Rows cannot be deleted and earned again. Deleting the whole account still works.
drop policy "delete own progress" on public.progress;
revoke delete on public.progress from authenticated;

-- 5. The weekly race with courses and server time.
create or replace function private.race_board() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  me uuid := (select auth.uid());
  g int;
  lo bigint;
  hi bigint;
  wk date := date_trunc('week', now() at time zone 'Asia/Karachi')::date;
  a numeric := extract(epoch from wk::timestamp at time zone 'Asia/Karachi') * 1000;
  z numeric := extract(epoch from now()) * 1000 + 60000;
  res jsonb;
begin
  if me is null then
    raise exception 'not signed in' using errcode = '42501';
  end if;
  select private.race_group(r.no) into g from private.racers r where r.user_id = me;
  if g is null then
    return jsonb_build_object('in', false, 'students', (select count(*) from private.racers));
  end if;
  if g <= 5 then
    lo := (g - 1) * 20 + 1; hi := g * 20;
  else
    lo := (g - 6) * 100 + 101; hi := lo + 99;
  end if;
  with m as (
    select r.user_id, r.name, r.no from private.racers r where r.no between lo and hi
  ), done as (
    select p.user_id, left(p.id, 1) || right(regexp_replace(p.id, '[0-9]+$', ''), 1) as kind,
      extract(epoch from p.done_at) * 1000 as t
    from public.progress p
    join m on m.user_id = p.user_id
    where p.done_at is not null and p.id ~ '^(w[0-9]+(d[1-5]|[lprq])|c[1-8](m[0-9]+|[qp])|b[1-5])$' and p.data ->> 's' = '2'
  ), pts as (
    -- one day counts 200 points at most, and the time comes from this server, so nobody can write points into another day
    select d.user_id, floor((d.t - a) / 86400000)::int as day,
      least(200, sum(case d.kind when 'wd' then 20 when 'wl' then 30 when 'wp' then 100 when 'wr' then 40 when 'wq' then 15 when 'cm' then 20 when 'cq' then 30 when 'cp' then 100 else 150 end)) as n
    from done d where d.t >= a and d.t < z group by 1, 2
  ), s as (
    select m.user_id, m.name, m.no, coalesce(sum(p.n), 0) as total,
      (select jsonb_agg(coalesce(q.n, 0) order by x.i) from generate_series(0, 6) x(i) left join pts q on q.user_id = m.user_id and q.day = x.i) as days
    from m left join pts p on p.user_id = m.user_id group by m.user_id, m.name, m.no
  ), o as (
    select s.*, row_number() over (order by total desc, (s.user_id = me) desc, no) as pos from s
  ), mine as (select pos, total from o where user_id = me),
  act as (select count(*) filter (where total > 0) as n from o)
  select jsonb_build_object(
    'in', true, 'group', g, 'size', case when g <= 5 then 20 else 100 end, 'week', wk,
    'students', (select count(*) from o), 'started', act.n, 'points', (select sum(total) from o),
    'place', case when mine.total > 0 and (mine.pos <= 3 or mine.pos * 2 <= act.n) then mine.pos end,
    'rows', (select coalesce(jsonb_agg(jsonb_build_object(
        'me', o.user_id = me,
        'name', case when o.user_id = me or o.pos <= 3 or (o.pos < mine.pos and o.pos >= mine.pos - 2) then o.name end,
        'pos', case when o.pos <= 3 then o.pos end, 'days', o.days) order by o.pos), '[]'::jsonb)
      from o where o.total > 0 or o.user_id = me)
  ) into res from mine, act;
  return res;
end $$;
revoke execute on all functions in schema private from public, anon;
