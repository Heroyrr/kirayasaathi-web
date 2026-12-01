import { PAGE_SIZE } from './config'
import { RpcError, rpc } from './supabase'
import type { ListingsArgs, ListingsResponse, LocalityRow, Property } from './types'

/** Server-side data helpers. Everything is cached for a few minutes (ISR style). */
const TTL = 300

export async function fetchListings(args: ListingsArgs = {}): Promise<ListingsResponse> {
  try {
    return await rpc<ListingsResponse>('api_public_listings', { limit: PAGE_SIZE, ...args }, TTL)
  } catch (e) {
    console.error('fetchListings failed', e)
    return { total: 0, items: [] }
  }
}

export async function fetchLocalities(city?: string): Promise<LocalityRow[]> {
  try {
    return await rpc<LocalityRow[]>('api_public_localities', city ? { city } : {}, TTL)
  } catch (e) {
    console.error('fetchLocalities failed', e)
    return []
  }
}

export async function fetchListing(id: number): Promise<Property | null> {
  try {
    return await rpc<Property>('api_public_listing', { id }, TTL)
  } catch (e) {
    if (e instanceof RpcError && (e.code === 'E_NOT_FOUND' || e.status === 404 || e.status === 400)) return null
    console.error('fetchListing failed', e)
    return null
  }
}

/** every live property (for the sitemap). Pages of 50, capped for safety. */
export async function fetchAllListings(cap = 2000): Promise<Property[]> {
  const out: Property[] = []
  for (let offset = 0; offset < cap; offset += 50) {
    const r = await fetchListings({ limit: 50, offset })
    out.push(...r.items)
    if (out.length >= r.total || r.items.length === 0) break
  }
  return out
}

export type AppDownload = { version: string | null; url: string }
export async function fetchAppDownload(apkFallback: string): Promise<AppDownload | null> {
  try {
    const d = await rpc<{ version?: string; apk_url?: string | null } | null>('web_app_download', {}, 60)
    const url = (d?.apk_url ?? '').trim()
    if (url) return { version: d?.version ?? null, url }
  } catch { /* use the fallback */ }
  return apkFallback ? { version: null, url: apkFallback } : null
}
