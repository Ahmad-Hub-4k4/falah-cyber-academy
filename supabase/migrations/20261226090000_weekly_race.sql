-- The weekly race. A student joins with a nickname; nobody is in it without pressing Join.
-- Students 1 to 100 race in groups of 20. After that every group has 100 students.
create table private.racers (
  user_id uuid primary key references auth.users (id) on delete cascade,
  no bigint generated always as identity unique,
  name text not null check (name ~ '^[[:alnum:]][[:alnum:] ._-]{1,19}$'),
  joined_at timestamptz not null default now()
);
revoke all on private.racers from public, anon, authenticated;

create function private.race_group(no bigint) returns int
language sql immutable set search_path = '' as $$
  select (case when no <= 100 then (no - 1) / 20 + 1 else (no - 101) / 100 + 6 end)::int
$$;

create function private.race_join(p_name text) returns void
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := (select auth.uid());
  n text := regexp_replace(btrim(coalesce(p_name, '')), '\s+', ' ', 'g');
begin
  if me is null then
    raise exception 'not signed in' using errcode = '42501';
  end if;
  update private.racers set name = n where user_id = me;
  if not found then
    insert into private.racers (user_id, name) values (me, n) on conflict (user_id) do update set name = excluded.name;
  end if;
end $$;

create function private.race_leave() returns void
language sql security definer set search_path = '' as $$
  delete from private.racers where user_id = (select auth.uid())
$$;

-- Points of my group in this week (Monday to Sunday, Pakistan time). It gives out no ids and no emails.
-- Names: only the first three, the two students just ahead of me, and me. Nobody can read who is last.
create function private.race_board() returns jsonb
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
      case when jsonb_typeof(p.data -> 't') = 'number' then (p.data ->> 't')::numeric end as t
    from public.progress p
    join m on m.user_id = p.user_id
    where p.id ~ '^(w[0-9]+(d[1-5]|[lprq])|b[1-5])$' and p.data ->> 's' = '2'
  ), pts as (
    -- one day counts 400 points at most, so that no jump looks impossible to reach
    select d.user_id, floor((d.t - a) / 86400000)::int as day,
      least(400, sum(case d.kind when 'wd' then 20 when 'wl' then 30 when 'wp' then 100 when 'wr' then 40 when 'wq' then 15 else 150 end)) as n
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
grant execute on function private.race_join(text), private.race_leave(), private.race_board(), private.delete_my_account() to authenticated;
revoke execute on function private.race_group(bigint) from authenticated;

create function public.race_join(p_name text) returns void
language sql security invoker set search_path = '' as $$ select private.race_join(p_name) $$;
create function public.race_leave() returns void
language sql security invoker set search_path = '' as $$ select private.race_leave() $$;
create function public.race_board() returns jsonb
language sql stable security invoker set search_path = '' as $$ select private.race_board() $$;
revoke execute on function public.race_join(text), public.race_leave(), public.race_board() from public, anon;
grant execute on function public.race_join(text), public.race_leave(), public.race_board() to authenticated;
