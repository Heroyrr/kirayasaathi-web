import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import RoomsLanding from '@/components/RoomsLanding'
import { fetchLocalities } from '@/lib/data'
import { slugify } from '@/lib/format'
import { landingMetadata, resolveCity } from '@/lib/landing'

export const revalidate = 600
type P = { params: Promise<{ city: string }> }

// build the known cities at deploy time; new ones are built on the first visit
export async function generateStaticParams() {
  const cities = [...new Set((await fetchLocalities()).map((l) => slugify(l.city)))]
  return cities.map((city) => ({ city }))
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { city } = await resolveCity((await params).city)
  return city ? landingMetadata({ city, page: 1 }) : { title: 'Not found', robots: { index: false } }
}

export default async function CityPage({ params }: P) {
  const { all, city } = await resolveCity((await params).city)
  if (!city) notFound()
  return <RoomsLanding city={city} page={1} localities={all} />
}
