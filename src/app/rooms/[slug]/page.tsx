import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import Breadcrumbs from '@/components/Breadcrumbs'
import EnquiryButton from '@/components/EnquiryButton'
import Gallery from '@/components/Gallery'
import GoogleMap from '@/components/GoogleMap'
import BodyFlag from '@/components/BodyFlag'
import JsonLd from '@/components/JsonLd'
import { NavLink } from '@/components/NavLoader'
import PropertyCard, { VerifiedTag } from '@/components/PropertyCard'
import { photoUrl, SITE } from '@/lib/config'
import { fetchListing, fetchListings } from '@/lib/data'
import { addressLine, cityPath, idFromSlug, inr, localityPath, propertyPath, propertySlug, typeWord } from '@/lib/format'
import { label } from '@/lib/labels'
import type { Property } from '@/lib/types'

// cached and rebuilt in the background every 5 minutes; new properties are built on the first visit
export const revalidate = 300

type P = { params: Promise<{ slug: string }> }

const describe = (p: Property) => {
  const where = [p.locality, p.city].filter(Boolean).join(', ')
  const types = p.unit_types.map(label).join(', ')
  const am = p.amenities.slice(0, 5).map(label).join(', ')
  return `${typeWord(p)} in ${where} from ${inr(p.min_rent)} per month${p.security_deposit != null ? `, security deposit ${inr(p.security_deposit)}` : ''}.${types ? ` Available: ${types}.` : ''}${am ? ` Amenities: ${am}.` : ''} No brokerage, the owner calls you back.`
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params
  const id = idFromSlug(slug)
  const p = id ? await fetchListing(id) : null
  if (!p) return { title: 'Property not found', robots: { index: false, follow: false } }
  const path = propertyPath(p)
  const where = [p.locality, p.city].filter(Boolean).join(', ')
  const title = `${p.name}, ${where} · ${typeWord(p)} from ${inr(p.min_rent)}/month`
  const img = p.photo_keys[0] ? photoUrl(p.photo_keys[0], 1200) : undefined
  return {
    title,
    description: describe(p),
    alternates: { canonical: path },
    openGraph: { type: 'website', title, description: describe(p), url: SITE.url + path, ...(img ? { images: [{ url: img, alt: p.name }] } : {}) },
    twitter: { card: img ? 'summary_large_image' : 'summary', title, description: describe(p), ...(img ? { images: [img] } : {}) },
    other: p.lat != null && p.lng != null ? { 'geo.position': `${p.lat};${p.lng}`, ICBM: `${p.lat}, ${p.lng}`, 'geo.placename': where } : {},
  }
}

export default async function RoomPage({ params }: P) {
  const { slug } = await params
  const id = idFromSlug(slug)
  const p = id ? await fetchListing(id) : null
  if (!p) notFound()
  // old or short links (/rooms/123) go to the full SEO url with a permanent redirect
  if (slug !== propertySlug(p)) permanentRedirect(propertyPath(p))

  const city = p.city ?? SITE.city
  const where = [p.locality, city].filter(Boolean).join(', ')
  const images = p.photo_keys.map((k) => photoUrl(k)) // full-size urls for search engines (structured data)
  const related = p.locality
    ? (await fetchListings({ city, localities: [p.locality], limit: 4 })).items.filter((x) => x.id !== p.id).slice(0, 3)
    : []

  return (
    <div className="wrap det on">
      <Breadcrumbs items={[
        { name: 'Home', href: '/' },
        { name: `Rooms in ${city}`, href: cityPath(city) },
        ...(p.locality ? [{ name: p.locality, href: localityPath(city, p.locality) }] : []),
        { name: p.name },
      ]} />

      <div className="dg">
        <div>
          <Gallery keys={p.photo_keys} alt={`${p.name}, ${where}`} featured={p.is_featured} partner={p.partner?.name} />

          <div className="box">
            <h1 style={{ fontSize: 27 }}>{p.name}</h1>
            <p className="lo" style={{ margin: '6px 0 0' }}>📍 {addressLine(p) || where}</p>
            {p.landmark && <p className="lo" style={{ margin: '4px 0 0' }}>Near {p.landmark}</p>}
          </div>

          <div className="box">
            <h2>About this {typeWord(p).toLowerCase()}</h2>
            <p style={{ margin: 0 }}>{describe(p)}</p>
            {p.vacant > 0 && <p className="vc2">✔ {p.vacant} vacant {p.vacant === 1 ? 'unit' : 'units'} right now</p>}
            {p.partner && <p className="lo">Listed by {p.partner.name}</p>}
          </div>

          {p.amenities.length > 0 && (
            <div className="box">
              <h2>Amenities</h2>
              <div className="al">{p.amenities.map((a) => <div key={a}>✓ {label(a)}</div>)}</div>
            </div>
          )}

          <div className="box">
            <h2>Location</h2>
            <GoogleMap lat={p.lat} lng={p.lng} title={p.name} fallbackQuery={where} />
          </div>
        </div>

        <aside className="sticky">
          <div className="box">
            <div className="big">{inr(p.min_rent)}<small style={{ font: '500 14px var(--bd)', color: 'var(--mu)' }}> / month onwards</small></div>
            <p style={{ margin: '6px 0' }}>Security deposit <b>{inr(p.security_deposit)}</b></p>
            <p className="lo">{p.unit_types.map(label).join(', ')}</p>
            <EnquiryButton property={p} />
          </div>
          <div className="box kp">
            <VerifiedTag />
            <p>This owner manages the property with the {SITE.ownerApp} app, so your enquiry reaches them directly.</p>
            <div className="kd" />
            <b>Own a property like this?</b>
            <p>Track rent, tenants and reminders in one app. Free plan available.</p>
            <NavLink href="/for-owners" className="kb">Try {SITE.ownerApp} free →</NavLink>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="sec">
          <h2>More in {p.locality}</h2>
          <div className="grid">{related.map((r, i) => <PropertyCard key={r.id} p={r} i={i} />)}</div>
        </section>
      )}

      {/* sticky bar on phones */}
      <div className="eqbar on">
        <div><div className="ep">{inr(p.min_rent)}<small> / month</small></div><div className="es2">Deposit {inr(p.security_deposit)}</div></div>
        <EnquiryButton property={p} className="go">Send enquiry</EnquiryButton>
      </div>
      <BodyFlag />

      <JsonLd data={[
        {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: `${p.name}, ${where}`,
          description: describe(p),
          url: SITE.url + propertyPath(p),
          ...(images.length ? { image: images } : {}),
          category: typeWord(p),
          offers: {
            '@type': 'Offer',
            priceCurrency: 'INR',
            price: p.min_rent,
            availability: p.vacant > 0 ? 'https://schema.org/InStock' : 'https://schema.org/LimitedAvailability',
            url: SITE.url + propertyPath(p),
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'Accommodation',
          name: p.name,
          url: SITE.url + propertyPath(p),
          ...(images.length ? { image: images } : {}),
          address: {
            '@type': 'PostalAddress',
            streetAddress: p.address ?? undefined,
            addressLocality: p.locality ?? undefined,
            addressRegion: p.state ?? undefined,
            postalCode: p.pincode ?? undefined,
            addressCountry: 'IN',
          },
          ...(p.lat != null && p.lng != null ? { geo: { '@type': 'GeoCoordinates', latitude: p.lat, longitude: p.lng } } : {}),
          amenityFeature: p.amenities.map((a) => ({ '@type': 'LocationFeatureSpecification', name: label(a), value: true })),
        },
      ]} />
    </div>
  )
}
