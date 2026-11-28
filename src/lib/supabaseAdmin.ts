import { createClient } from '@supabase/supabase-js'

/**
 * Supabase with the SERVICE ROLE key. It can do everything, so it is used ONLY inside server code
 * (src/app/api/* and server pages), never in a 'use client' file. The key is a secret: it is set in the
 * Cloudflare dashboard (and .env.local on your computer) and must NOT start with NEXT_PUBLIC_.
 */
export function getAdminSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
}
