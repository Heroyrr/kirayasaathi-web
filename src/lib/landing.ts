import type { Metadata } from 'next'
import { SITE } from './config'
import { fetchLocalities } from './data'
import { cityPath, localityPath, pagePath, slugify } from './format'

/** Shared helpers for the area / city SEO pages (/rooms-in/...). */
export async function resolveCity(slug: string) {
  const all = await fetchLocalities()
  const row = all.find((l) => slugify(l.city) === slug)
  return { all, city: row?.city ?? null }
}

export async function resolveLocality(citySlug: string, locSlug: string) {
  const all = await fetchLocalities()
  const row = all.find((l) => slugify(l.city) === citySlug && slugify(l.locality) === locSlug)
  return { all, row: row ?? null }
}

export const parsePage = (n: string) => {
  const v = Number(n)
  return Number.isInteger(v) && v >= 2 && v <= 500 ? v : null
}

export function landingMetadata(opts: { city: string; locality?: string; count?: number; page: number }): Metadata {
  const { city, locality, count, page } = opts
  const where = locality ? `${locality}, ${city}` : city
  const path = pagePath(locality ? localityPath(city, locality) : cityPath(city), page)
  const title = `PG, rooms and flats for rent in ${where}${page > 1 ? ` (page ${page})` : ''}`
  const description = `${count ? `${count} ` : ''}PGs, hostels, private rooms and flats for rent in ${where}. See rent, deposit, amenities and map location. No brokerage, the owner calls you back.`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', title: `${title} | ${SITE.ownerApp}`, description, url: SITE.url + path },
  }
}
