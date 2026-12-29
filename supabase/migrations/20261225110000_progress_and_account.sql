-- One row for each finished lesson, note or setting of one student.
create table public.progress (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id text not null check (id ~ '^(me|set|daily|play|b[1-5]|w([1-9]|1[0-9]|2[0-8])(d[1-5]|[lprqk]))$'),
  data jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) <= 40000),
  u bigint not null check (u > 0 and u < 4102444800000),
  saved_at timestamptz not null default now(),
  primary key (user_id, id)
);
comment on table public.progress is 'Progress of students. u is the time of the last edit in milliseconds, the newest edit wins.';

alter table public.progress enable row level security;
revoke all on public.progress from anon, authenticated;
grant select, insert, update, delete on public.progress to authenticated;

create policy "read own progress" on public.progress for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "add own progress" on public.progress for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "change own progress" on public.progress for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "delete own progress" on public.progress for delete to authenticated
  using ((select auth.uid()) = user_id);

-- An older edit from another device never replaces a newer one.
create function public.progress_keep_newest() returns trigger
language plpgsql security invoker set search_path = '' as $$
begin
  if tg_op = 'UPDATE' and new.u <= old.u then
    return null;
  end if;
  new.saved_at := now();
  return new;
end $$;
revoke execute on function public.progress_keep_newest() from public, anon, authenticated;
create trigger progress_keep_newest before insert or update on public.progress
  for each row execute function public.progress_keep_newest();

-- A student can delete the own account. The powerful part lives in a schema that the API cannot reach.
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create function private.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := (select auth.uid());
begin
  if me is null then
    raise exception 'not signed in' using errcode = '42501';
  end if;
  delete from auth.users where id = me;
end $$;
revoke execute on function private.delete_my_account() from public, anon;
grant execute on function private.delete_my_account() to authenticated;

create function public.delete_my_account() returns void
language sql security invoker set search_path = '' as $$ select private.delete_my_account() $$;
revoke execute on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
