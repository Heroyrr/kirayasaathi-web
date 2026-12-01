-- =====================================================================
-- OPTIONAL: speed for the GharSaathi website. Safe to run again. Run in Supabase SQL Editor.
-- The website only calls the api_public_* functions you already have. No table is opened to the public.
-- =====================================================================
create extension if not exists pg_trgm;

-- area / landmark pages and the location filter
create index if not exists properties_live_loc_idx
  on public.properties (lower(city), lower(locality)) where is_live;

-- search box (BHU, Lanka, ...) uses ILIKE '%text%'
create index if not exists properties_name_trgm     on public.properties using gin (name     gin_trgm_ops) where is_live;
create index if not exists properties_address_trgm  on public.properties using gin (address  gin_trgm_ops) where is_live;
create index if not exists properties_landmark_trgm on public.properties using gin (landmark gin_trgm_ops) where is_live;

-- order used by the list: featured, boost, newest
create index if not exists properties_live_order_idx
  on public.properties (live_at desc, id desc) where is_live;

-- the website needs exactly these four functions
grant execute on function public.api_public_listings(jsonb)   to anon, authenticated;
grant execute on function public.api_public_listing(jsonb)    to anon, authenticated;
grant execute on function public.api_public_localities(jsonb) to anon, authenticated;
grant execute on function public.api_public_enquiry(jsonb)    to anon, authenticated;
-- the download page (only if you ran the app's supabase/app_download.sql)
-- grant execute on function public.web_app_download() to anon, authenticated;

notify pgrst, 'reload schema';
