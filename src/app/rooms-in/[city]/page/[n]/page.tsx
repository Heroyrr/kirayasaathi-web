import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import RoomsLanding from '@/components/RoomsLanding'
import { landingMetadata, parsePage, resolveCity } from '@/lib/landing'

export const revalidate = 600
type P = { params: Promise<{ city: string; n: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { city: c, n } = await params
  const page = parsePage(n)
  const { city } = await resolveCity(c)
  return city && page ? landingMetadata({ city, page }) : { title: 'Not found', robots: { index: false } }
}

export default async function CityPaged({ params }: P) {
  const { city: c, n } = await params
  const page = parsePage(n)
  const { all, city } = await resolveCity(c)
  if (!city || !page) notFound()
  return <RoomsLanding city={city} page={page} localities={all} />
}
