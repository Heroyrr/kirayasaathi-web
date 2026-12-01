import type { Metadata } from 'next'
import HomeView from '@/components/HomeView'
import { SITE } from '@/lib/config'

// static page, rebuilt in the background every 5 minutes (fast from the CDN)
export const revalidate = 300

export const metadata: Metadata = {
  title: { absolute: `${SITE.ownerApp}: PG, rooms and flats for rent in ${SITE.city}, no brokerage` },
  alternates: { canonical: '/' },
}

export default function Home() {
  return <HomeView page={1} />
}
