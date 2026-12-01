import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import RoomsLanding from '@/components/RoomsLanding'
import { fetchLocalities } from '@/lib/data'
import { slugify } from '@/lib/format'
import { landingMetadata, resolveLocality } from '@/lib/landing'

export const revalidate = 600
type P = { params: Promise<{ city: string; locality: string }> }

export async function generateStaticParams() {
  return (await fetchLocalities()).map((l) => ({ city: slugify(l.city), locality: slugify(l.locality) }))
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { city: c, locality: l } = await params
  const { row } = await resolveLocality(c, l)
  return row ? landingMetadata({ city: row.city, locality: row.locality, count: row.count, page: 1 }) : { title: 'Not found', robots: { index: false } }
}

export default async function LocalityPage({ params }: P) {
  const { city: c, locality: l } = await params
  const { all, row } = await resolveLocality(c, l)
  if (!row) notFound()
  return <RoomsLanding city={row.city} locality={row.locality} page={1} localities={all} />
}
