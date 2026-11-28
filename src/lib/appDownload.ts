import { getSupabase } from './supabase'
import { site } from './site'

export type AppDownload = { version: string | null; url: string; updatedAt: string | null }

/**
 * Latest Android app: version and APK link, read from Supabase (app_config, through web_app_download()).
 * If Supabase has no link yet, NEXT_PUBLIC_APK_URL is used. Returns null when there is no link at all.
 */
export async function getAppDownload(): Promise<AppDownload | null> {
  try {
    const sb = getSupabase()
    if (sb) {
      const { data } = await sb.rpc('web_app_download')
      const d = data as { version?: string; apk_url?: string | null; updated_at?: string } | null
      const url = (d?.apk_url ?? '').trim()
      if (url) return { version: d?.version ?? null, url, updatedAt: d?.updated_at ?? null }
    }
  } catch { /* fall through to the env link */ }
  return site.apkUrl ? { version: null, url: site.apkUrl, updatedAt: null } : null
}
