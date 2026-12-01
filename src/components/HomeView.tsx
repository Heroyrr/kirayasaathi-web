import Link from 'next/link'
import { notFound } from 'next/navigation'
import Faq from '@/components/Faq'
import ItemListLd from '@/components/ItemListLd'
import KBand from '@/components/KBand'
import Listings from '@/components/Listings'
import Pager from '@/components/Pager'
import PostCard from '@/components/PostCard'
import { PAGE_SIZE, SITE } from '@/lib/config'
import { fetchListings, fetchLocalities } from '@/lib/data'
import { localityPath } from '@/lib/format'
import { getPostMetas } from '@/lib/posts'

const FAQS = [
  { q: 'How do I contact a property owner?', a: 'Open a property and tap Send enquiry. Enter your name and mobile number. The owner gets your enquiry and calls you back.' },
  { q: 'Is GharSaathi free for tenants?', a: 'Yes. Searching and sending enquiries is free. We do not charge brokerage.' },
  { q: 'What does the KirayaSaathi badge mean?', a: 'Every property here is listed by an owner who manages it with the KirayaSaathi app, so your enquiry reaches the real owner.' },
  { q: `How do I find a room near BHU or another landmark in ${SITE.city}?`, a: 'Type the landmark or area in the search box, for example BHU, Lanka or Sunderpur, then filter by rent per month, property type and amenities.' },
  { q: 'What is the security deposit?', a: 'It is a refundable amount you pay the owner before moving in. Ask the owner when it is returned and what can be deducted, and get it in writing.' },
  { q: 'What does Featured mean?', a: 'Featured properties are shown first for a limited time. Compare price, deposit, amenities and location before you decide.' },
]

/** the home page. Page 1 is "/", page n is "/page/n". Both are cached and rebuilt every 5 minutes. */
export default async function HomeView({ page }: { page: number }) {
  const [initial, localities] = await Promise.all([
    fetchListings({ offset: (page - 1) * PAGE_SIZE }),
    fetchLocalities(),
  ])
  if (page > 1 && initial.items.length === 0) notFound()
  const tips = getPostMetas('t').slice(0, 3)

  return (
    <div id="list">
      <Listings
        initial={initial}
        startPage={page}
        places={localities}
        heading={`Rooms for rent in ${SITE.city}`}
        title="Find a room near you. The owner calls you back."
        text="PGs, hostels, rooms and flats with rent, deposit and map location."
      />
      <Pager base="/" page={page} total={initial.total} size={PAGE_SIZE} />
      <ItemListLd items={initial.items} name={`Rooms for rent in ${SITE.city}`} />

      <div className="wrap">
        <KBand />
        {localities.length > 0 && (
          <section className="sec" id="areas">
            <h2>Popular areas in {SITE.city}</h2>
            <p>Browse PGs, hostels and flats area by area.</p>
            <div className="areas">
              {localities.slice(0, 30).map((l) => <Link key={l.city + l.locality} href={localityPath(l.city, l.locality)}>{l.locality} <small>{l.count}</small></Link>)}
            </div>
          </section>
        )}
        <Faq items={FAQS} sub="Short answers for tenants." />
        <section className="sec" id="guides">
          <h2>Renting guides</h2>
          <p>Tips before you pay a deposit.</p>
          <div className="bg" id="tg">{tips.map((p) => <PostCard key={p.slug} p={p} />)}</div>
          <p style={{ marginTop: 14 }}><Link className="kb" href="/blog">All guides →</Link></p>
        </section>
      </div>
    </div>
  )
}
