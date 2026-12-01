import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PAGE_SIZE, SITE } from '@/lib/config'
import { fetchListings } from '@/lib/data'
import { cityPath, inr, localityPath } from '@/lib/format'
import type { LocalityRow } from '@/lib/types'
import Breadcrumbs from './Breadcrumbs'
import Faq from './Faq'
import ItemListLd from './ItemListLd'
import Listings from './Listings'
import Pager from './Pager'

/** SEO landing page for one area ("PG in Sunderpur, Varanasi") or a whole city. */
export default async function RoomsLanding({ city, locality, page, localities }: {
  city: string; locality?: string; page: number; localities: LocalityRow[]
}) {
  const scope = { city, ...(locality ? { localities: [locality] } : {}) }
  const initial = await fetchListings({ ...scope, offset: (page - 1) * PAGE_SIZE })
  if (page > 1 && initial.items.length === 0) notFound()
  const where = locality ? `${locality}, ${city}` : city
  const base = locality ? localityPath(city, locality) : cityPath(city)
  const prices = initial.items.map((p) => p.min_rent).filter(Boolean)
  const from = prices.length ? Math.min(...prices) : null
  const others = localities.filter((l) => l.city.toLowerCase() === city.toLowerCase() && l.locality !== locality)

  const faqs = [
    { q: `What is the rent of a PG or room in ${where}?`, a: from ? `Properties in ${where} on ${SITE.name} start from ${inr(from)} per month. The rent depends on the room type, sharing and amenities such as AC, meals and WiFi.` : `Rent depends on the room type, sharing and amenities. Browse the listings above to compare prices in ${where}.` },
    { q: `Is there any brokerage on ${SITE.name}?`, a: 'No. You send an enquiry and the property owner calls you back directly. You do not pay anything to us to contact an owner.' },
    { q: `How do I find a room near a college or landmark in ${city}?`, a: 'Type the landmark or college name in the search box, for example "BHU" or "Lanka", and filter by rent, property type and amenities.' },
  ]

  return (
    <>
      <Listings
        initial={initial}
        startPage={page}
        scope={scope}
        heading={`Rooms in ${where}`}
        crumbs={<Breadcrumbs items={[{ name: 'Home', href: '/' }, ...(locality ? [{ name: city, href: cityPath(city) }, { name: locality }] : [{ name: city }])]} />}
        title={`PG, rooms and flats for rent in ${where}`}
        text={initial.total > 0
          ? `${initial.total} verified propert${initial.total === 1 ? 'y' : 'ies'} in ${where}${from ? `, from ${inr(from)} a month` : ''}. No brokerage: the owner calls you back.`
          : `No live property in ${where} right now. Try a nearby area below.`}
      />
      <Pager base={base} page={page} total={initial.total} size={PAGE_SIZE} />
      <ItemListLd items={initial.items} name={`Rooms for rent in ${where}`} />

      <div className="wrap">
        {others.length > 0 && (
          <section className="sec">
            <h2>More areas in {city}</h2>
            <div className="areas">
              {others.slice(0, 24).map((l) => (
                <Link key={l.locality} href={localityPath(l.city, l.locality)}>{l.locality} <small>{l.count}</small></Link>
              ))}
            </div>
          </section>
        )}
        <Faq items={faqs} title={`Renting in ${where}: common questions`} />
      </div>
    </>
  )
}
