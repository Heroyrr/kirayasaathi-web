import { SITE } from './config'
import type { Property } from './types'

export const inr = (n: number | null | undefined) =>
  n == null ? '-' : '₹' + Number(n).toLocaleString('en-IN')

export const slugify = (s: string) =>
  String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

/** /rooms/<name>-<locality>-<city>-<id>  (the id at the end is what the page reads) */
export const propertySlug = (p: Property) =>
  slugify(`${p.name} ${p.locality ?? ''} ${p.city ?? SITE.city}`) + '-' + p.id
export const propertyPath = (p: Property) => `/rooms/${propertySlug(p)}`
export const idFromSlug = (slug: string) => {
  const m = /-(\d+)$/.exec(slug) ?? /^(\d+)$/.exec(slug)
  return m ? Number(m[1]) : null
}

export const cityPath = (city: string) => `/rooms-in/${slugify(city)}`
export const localityPath = (city: string, locality: string) => `/rooms-in/${slugify(city)}/${slugify(locality)}`

export const addressLine = (p: Property) =>
  [p.address, p.locality, p.city, p.pincode].filter(Boolean).join(', ')

export const typeWord = (p: Property) => {
  const u = p.unit_types
  if (u.includes('pg')) return 'PG'
  if (u.includes('hostel')) return 'Hostel'
  if (u.includes('private_room')) return 'Private room'
  if (u.some((x) => /bhk|rk/.test(x))) return 'Flat'
  return p.type === 'BED' ? 'PG' : 'Room'
}

/** page 1 is the base url, page n is <base>/page/n  (clean, crawlable, cacheable) */
export const pagePath = (base: string, n: number) => (n <= 1 ? base : `${base === '/' ? '' : base}/page/${n}`)
