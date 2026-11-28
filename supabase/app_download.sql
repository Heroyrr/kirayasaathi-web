-- =====================================================================
-- WEBSITE: public "Download app" button reads the latest version and APK link from the app's app_config row.
-- Run once in Supabase > SQL Editor (the same project as the app; needs 12_app_config.sql run before). Safe to run again.
-- It exposes ONLY the version number, the APK link and the update time. Nothing else from app_config.
-- When you release a new APK, you already run admin_set_app_version(...) for the in-app update:
-- the website button updates by itself within about 5 minutes. Nothing else to change.
-- =====================================================================
create or replace function public.web_app_download() returns jsonb
language sql stable security definer set search_path = public, pg_temp as $$
  select jsonb_build_object('version', c.latest_version, 'apk_url', c.apk_url, 'updated_at', c.updated_at)
  from public.app_config c where c.id = 1
$$;
revoke all on function public.web_app_download() from public;
grant execute on function public.web_app_download() to anon, authenticated;
notify pgrst, 'reload schema';
