-- =====================================================================
-- FREE-TRIAL REQUESTS (the website can only ADD rows, never read them)
-- Run once in Supabase > SQL Editor. Safe to run again.
-- =====================================================================
create table if not exists public.trial_requests (
  id             bigint generated always as identity primary key,
  name           text not null check (char_length(name) between 2 and 80),
  phone          text not null check (phone ~ '^[6-9][0-9]{9}$'),
  city           text not null check (char_length(city) between 2 and 60),
  property_type  text check (property_type is null or char_length(property_type) <= 40),
  units          text check (units is null or char_length(units) <= 20),
  message        text check (message is null or char_length(message) <= 500),
  status         text not null default 'new' check (status in ('new','contacted','created','closed')),
  created_at     timestamptz not null default now()
);
alter table public.trial_requests enable row level security;

drop policy if exists "anyone sends a trial request" on public.trial_requests;
create policy "anyone sends a trial request" on public.trial_requests for insert to anon, authenticated with check (status = 'new');

revoke all on public.trial_requests from anon, authenticated;
grant insert (name, phone, city, property_type, units, message) on public.trial_requests to anon, authenticated;

-- how YOU manage them (SQL Editor):
--   select * from trial_requests order by created_at desc;            -- new requests
--   update trial_requests set status = 'contacted' where id = 1;
notify pgrst, 'reload schema';
