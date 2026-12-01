import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import RoomsLanding from '@/components/RoomsLanding'
import { landingMetadata, parsePage, resolveLocality } from '@/lib/landing'

export const revalidate = 600
type P = { params: Promise<{ city: string; locality: string; n: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { city: c, locality: l, n } = await params
  const page = parsePage(n)
  const { row } = await resolveLocality(c, l)
  return row && page ? landingMetadata({ city: row.city, locality: row.locality, count: row.count, page }) : { title: 'Not found', robots: { index: false } }
}

export default async function LocalityPaged({ params }: P) {
  const { city: c, locality: l, n } = await params
  const page = parsePage(n)
  const { all, row } = await resolveLocality(c, l)
  if (!row || !page) notFound()
  return <RoomsLanding city={row.city} locality={row.locality} page={page} localities={all} />
}
