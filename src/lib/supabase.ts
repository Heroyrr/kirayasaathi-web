import { SUPABASE_ANON, SUPABASE_URL } from './config'

export class RpcError extends Error {
  status: number
  code?: string
  constructor(message: string, status: number, code?: string) {
    super(message)
    this.status = status
    this.code = code
  }
}

/**
 * Calls a Supabase database function (RPC) with the public anon key.
 * Works on the server (pages, sitemap) and in the browser (RTK Query).
 * Server calls can be cached: pass revalidate seconds.
 */
export async function rpc<T>(fn: string, body: unknown = {}, revalidate?: number, signal?: AbortSignal): Promise<T> {
  if (!SUPABASE_URL || !SUPABASE_ANON) {
    throw new RpcError('Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.', 500, 'NO_CONFIG')
  }
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_ANON,
      Authorization: `Bearer ${SUPABASE_ANON}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(fn === 'web_app_download' ? {} : { p: body }),
    signal,
    ...(revalidate != null ? { next: { revalidate } } : {}),
  } as RequestInit)
  if (!res.ok) {
    let msg = 'Something went wrong. Please try again.'
    let code: string | undefined
    try {
      const j = await res.json()
      // the database puts the app error code in "details"
      code = j?.details ?? j?.code
      if (j?.message) msg = j.message
    } catch { /* keep the default message */ }
    throw new RpcError(msg, res.status, code)
  }
  return (await res.json()) as T
}
