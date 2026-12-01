import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import HomeView from '@/components/HomeView'
import { SITE } from '@/lib/config'
import { pagePath } from '@/lib/format'

export const revalidate = 300
type P = { params: Promise<{ n: string }> }

const num = (n: string) => { const v = Number(n); return Number.isInteger(v) && v >= 1 && v <= 500 ? v : null }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const n = num((await params).n)
  if (!n) return { robots: { index: false } }
  return {
    title: { absolute: `${SITE.ownerApp}: PG, rooms and flats for rent in ${SITE.city} (page ${n})` },
    alternates: { canonical: pagePath('/', n) },
  }
}

export default async function HomePaged({ params }: P) {
  const n = num((await params).n)
  if (!n) notFound()
  if (n === 1) permanentRedirect('/')
  return <HomeView page={n} />
}
