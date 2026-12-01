import type { Metadata } from 'next'
import Link from 'next/link'
import AndroidIcon from '@/components/AndroidIcon'
import Faq from '@/components/Faq'
import JsonLd from '@/components/JsonLd'
import { KsBadge } from '@/components/KBand'
import PostCard from '@/components/PostCard'
import { SITE, wa } from '@/lib/config'
import { getPosts } from '@/lib/posts'

export const metadata: Metadata = {
  title: 'PG and rent management app for owners and landlords in India',
  description: `${SITE.ownerApp} is a simple app for PG owners and landlords: track rent, tenants, invoices, payments, electricity and complaints in English and Hindi. List vacant rooms free and get enquiries. 30-day free trial.`,
  alternates: { canonical: '/for-owners' },
  keywords: ['PG management app', 'rent management app', 'tenant management app', 'landlord app India', 'PG management software', 'hostel management software', 'rent invoice app', 'list PG free'],
}

const FEATURES = [
  ['🏠', 'Properties and rooms', 'PG beds, flats or shops. See vacant and occupied rooms at a glance.'],
  ['👤', 'Tenants and documents', 'Aadhaar and agreements stored privately and opened with a safe, short-lived link.'],
  ['⚡', 'Meter readings and invoices', 'Electricity is split between roommates for you. Share invoices in seconds.'],
  ['💳', 'Payments and dues', 'Every stay has its own ledger, so advances and old dues always stay correct.'],
  ['🛠️', 'Complaints', 'Tenant issues with photos, notes and a clear status until they are done.'],
  ['📞', 'Leads', 'Every enquiry from this website lands in your app. Call, note and never miss a follow-up.'],
]
const STEPS = [
  ['We create your account', 'Fill the short free-trial form. We set up your login and your free 30 days.'],
  ['Add your property', 'Add rooms, beds and rent in a minute, then add your tenants.'],
  ['Invoice and collect', 'Create invoices, record payments and watch your dues fall.'],
]
const PLANS = [
  { n: 'Basic', m: 149, u: 10, p: '1 property', x: 'Invoices and payments' },
  { n: 'Starter', m: 299, u: 25, p: '2 properties', x: 'Complaints and leads', pop: true },
  { n: 'Growth', m: 599, u: 60, p: '5 properties', x: 'Everything in Starter' },
  { n: 'Pro', m: 999, u: 150, p: 'Unlimited properties', x: 'Priority support' },
]
const FAQS = [
  { q: 'Is there a free trial?', a: 'Yes. Every owner gets 30 days free with up to 25 units. No card is needed.' },
  { q: `Does ${SITE.ownerApp} work in Hindi?`, a: 'Yes. The whole app switches between English and Hindi in one tap.' },
  { q: 'Is my tenants’ data safe?', a: 'Documents such as Aadhaar are stored privately and open only through short-lived links. Each owner sees only their own data.' },
  { q: 'Can I use it for flats and shops, not only PGs?', a: 'Yes. A flat or shop counts as one unit, and a bed in a PG counts as one unit.' },
  { q: 'How do I get tenants for a vacant room?', a: 'List it from the app. It appears on Find a Room and enquiries come back as leads.' },
]
const TRIAL = wa(`Hi ${SITE.ownerApp}, I want a free trial.`)

export default function ForOwners() {
  const guides = getPosts('o').slice(0, 6)
  return (
    <div id="own">
      <section className="hero oh">
        <div className="wrap og">
          <div>
            <span className="ob">🇮🇳 Made for PG owners and landlords in India</span>
            <h1>Manage rent, tenants and payments, <em>from one simple app.</em></h1>
            <p>{SITE.ownerApp} (किराये का साथी) helps you track rooms and beds, send invoices, record payments and handle complaints. In English and Hindi.</p>
            <div className="act2">
              <Link className="go" href="/free-trial" id="o-contact">Start your 30-day free trial</Link>
              <Link className="gh" href="/download"><AndroidIcon size={24} />&nbsp;Download for Android</Link>
            </div>
            <small>No card needed · Works on Android · Set up in minutes</small>
          </div>
          <div className="dash">
            <div className="dk">
              <div><small>Dues this month</small><b>₹42,500</b></div>
              <div><small>Collected</small><b>₹1,18,000</b></div>
              <div><small>Vacant beds</small><b>6</b></div>
            </div>
            <div className="dr"><span><b>Rohit S.</b><small>Room 101 · Bed A</small></span><i className="pd">Paid</i></div>
            <div className="dr"><span><b>Anil K.</b><small>Room 102 · Bed B</small></span><i className="du">₹5,000 due</i></div>
            <div className="dr"><span><b>Meena P.</b><small>Flat 3B</small></span><i className="pd">Paid</i></div>
          </div>
        </div>
      </section>

      <div className="wrap">
        <section className="sec" id="o-features">
          <h2>Everything an owner needs, nothing extra</h2>
          <p>Built for real property owners: simple screens, big buttons and your own language.</p>
          <div className="of">{FEATURES.map(([i, t, d]) => <div key={t}><i>{i}</i><h3>{t}</h3><p>{d}</p></div>)}</div>
        </section>

        <section className="kband">
          <div>
            <KsBadge name="Free listing" small="INCLUDED WITH THE APP" />
            <h2>Your vacant rooms go live on Find a Room</h2>
            <p>Add a property in the app and tenants can find it on Google and on this site. Their enquiry reaches you as a lead.</p>
            <Link className="kb" href="/">See how tenants see it →</Link>
          </div>
          <ul>
            <li>🏠<b>Add property</b><span>Rooms, beds and rent</span></li>
            <li>🔎<b>Goes live</b><span>Searchable by area</span></li>
            <li>📩<b>Enquiry</b><span>Tenant sends details</span></li>
            <li>📞<b>Lead in app</b><span>You call back</span></li>
          </ul>
        </section>

        <section className="sec" id="o-how">
          <h2>Start in three easy steps</h2>
          <div className="of o3">{STEPS.map(([t, d], k) => <div key={t}><i>{k + 1}</i><h3>{t}</h3><p>{d}</p></div>)}</div>
        </section>

        <section className="sec" id="o-pricing">
          <h2>Simple plans that grow with you</h2>
          <p>Pay by the number of rooms or beds you manage. Every plan starts with a free trial.</p>
          <div className="of o4">
            {PLANS.map((p) => (
              <div key={p.n} className={`pl${p.pop ? ' pp' : ''}`}>
                {p.pop && <em>Popular</em>}
                <h3>{p.n}</h3>
                <b>₹{p.m}<small> / month</small></b>
                <ul><li>Up to {p.u} units</li><li>{p.p}</li><li>{p.x}</li></ul>
              </div>
            ))}
          </div>
        </section>

        <section className="sec" id="o-guides">
          <h2>Guides for property owners</h2>
          <p>Collect rent on time, split electricity, fill vacant rooms and more.</p>
          <div className="bg" id="og">{guides.map((p) => <PostCard key={p.slug} p={p} />)}</div>
          <p style={{ marginTop: 14 }}><Link className="kb" href="/blog">All guides →</Link></p>
        </section>

        <Faq id="o-faq" items={FAQS} title="Questions owners ask" />

        <section className="kband" id="o-download">
          <div>
            <h2>Ready to make rent day easy?</h2>
            <p>Fill the free-trial form or message us on WhatsApp and we will set up your free account today.</p>
            <Link className="kb" href="/free-trial">Start free trial</Link>{' '}
            <a className="kb" href={TRIAL} style={{ marginLeft: 8 }}>Chat on WhatsApp</a>{' '}
            <Link className="kb" href="/download" style={{ marginLeft: 8 }}>⬇ Download app</Link>
          </div>
          <ul><li>✅<b>30-day trial</b><span>No card needed</span></li><li>🗣️<b>English + Hindi</b><span>One tap switch</span></li></ul>
        </section>
      </div>

      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: SITE.ownerApp,
        operatingSystem: 'ANDROID',
        applicationCategory: 'BusinessApplication',
        description: 'PG and rent management app for owners and landlords in India: tenants, invoices, payments, meters, complaints and leads.',
        inLanguage: ['en', 'hi'],
        offers: PLANS.map((p) => ({ '@type': 'Offer', name: p.n, price: p.m, priceCurrency: 'INR' })),
      }} />
    </div>
  )
}
