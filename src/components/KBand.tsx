import Link from 'next/link'

export const KsBadge = ({ name, small }: { name: string; small: string }) => (
  <span className="ks">
    <i><svg viewBox="0 0 24 24" fill="none" stroke="#3b2600" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></i>
    <span>{name}<small>{small}</small></span>
  </span>
)

/** the dark "Every property here runs on KirayaSaathi" band from the preview */
export default function KBand() {
  return (
    <section className="kband">
      <div>
        <KsBadge name="KirayaSaathi" small="FOR PROPERTY OWNERS" />
        <h2>Every property here runs on KirayaSaathi</h2>
        <p>The same app can manage your own tenants. Track rent, send reminders and get enquiry leads from this website.</p>
        <Link className="kb" href="/for-owners">Explore the owner app →</Link>
      </div>
      <ul>
        <li>💰<b>Rent tracking</b><span>Know who paid and who is due</span></li>
        <li>🔔<b>Auto reminders</b><span>No more chasing on WhatsApp</span></li>
        <li>👥<b>Tenant records</b><span>Details and history in one place</span></li>
        <li>📈<b>More enquiries</b><span>Leads from this website</span></li>
      </ul>
    </section>
  )
}
