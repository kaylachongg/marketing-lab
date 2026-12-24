-- One row per person, holding the same JSON document the app keeps in the browser today.
create table public.user_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  version integer not null,
  state jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.user_state enable row level security;

create policy "Read own state" on public.user_state
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Create own state" on public.user_state
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Update own state" on public.user_state
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Delete own state" on public.user_state
  for delete to authenticated using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.user_state to authenticated;

create function public.touch_user_state() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger user_state_touch before update on public.user_state
  for each row execute function public.touch_user_state();
