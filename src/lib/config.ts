const digits = (s: string) => s.replace(/\D/g, '')

export const SITE = {
  name: 'GharSaathi',
  ownerApp: 'KirayaSaathi',
  tagline: 'PG, rooms and flats for rent. No brokerage.',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://gharsaathi.in').replace(/\/$/, ''),
  city: process.env.NEXT_PUBLIC_DEFAULT_CITY ?? 'Varanasi',
  whatsapp: digits(process.env.NEXT_PUBLIC_WHATSAPP ?? '918127804218'),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'hello@gharsaathi.in',
  apkUrl: process.env.NEXT_PUBLIC_APK_URL ?? '',
  /** the "site" key sent with every enquiry, so the owner sees "New lead from GharSaathi" */
  enquirySite: 'gharsaathi',
}

export const SUPABASE_URL = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').replace(/\/$/, '')
export const SUPABASE_ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ''
export const GMAPS_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY ?? ''

/** rows per page. The database allows at most 50. */
export const PAGE_SIZE = 12
export const MAX_RENT = 40000
export const RENT_STEP = 500

export const wa = (text?: string) =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

/**
 * Photos live in the public "listings" bucket (photo_keys are paths in it).
 * Set NEXT_PUBLIC_IMAGE_TRANSFORM=true when your Supabase plan has Image Transformations (Pro plan):
 * every photo is then served resized (small, WebP) with srcset. Without it the original file is used.
 */
const TRANSFORM = process.env.NEXT_PUBLIC_IMAGE_TRANSFORM === 'true'
export const photoUrl = (key: string, width?: number) =>
  TRANSFORM && width
    ? `${SUPABASE_URL}/storage/v1/render/image/public/listings/${key}?width=${width}&quality=70&resize=cover`
    : `${SUPABASE_URL}/storage/v1/object/public/listings/${key}`
export const photoSrcSet = (key: string, widths: number[]) =>
  TRANSFORM ? widths.map((w) => `${photoUrl(key, w)} ${w}w`).join(', ') : undefined
