-- LittleBloom: run once in Supabase > SQL Editor (safe to run again)
create table if not exists public.parent_data (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  data       jsonb not null check (jsonb_typeof(data) = 'object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.parent_data add column if not exists created_at timestamptz not null default now();
alter table public.parent_data enable row level security;

revoke all on public.parent_data from anon, authenticated;
grant select, insert, update on public.parent_data to authenticated;

drop policy if exists "own row" on public.parent_data;
create policy "own row" on public.parent_data
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists parent_data_touch on public.parent_data;
create trigger parent_data_touch before update on public.parent_data
  for each row execute function public.touch_updated_at();
