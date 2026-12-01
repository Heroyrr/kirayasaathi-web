import { SITE } from '@/lib/config'
import { fetchLocalities } from '@/lib/data'
import { localityPath } from '@/lib/format'
import Link from 'next/link'

/**
 * Same footer as the preview. On the room list the page sets body[data-more="1"] while more properties
 * can still load, and the CSS hides this footer until the last property is shown.
 */
export default async function Footer() {
  const places = (await fetchLocalities()).slice(0, 6)
  return (
    <footer className="ft" id="site-footer">
      <div className="wrap">
        <div className="fg">
          <div>
            <div className="fl">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/logo.png" alt="" width={38} height={38} /><b>{SITE.ownerApp}</b></div>
            <p style={{ margin: 0, maxWidth: 300, fontSize: 15 }}>Find PGs, rooms and flats for rent. Your enquiry goes straight to the owner.</p>
          </div>
          <div>
            <h4>Quick links</h4>
            <Link href="/">Search properties</Link>
            <Link href="/#faq">FAQ</Link>
            <Link href="/blog">Blog and guides</Link>
            <Link href="/download">Download Android app</Link>
            <Link href="/for-owners">For property owners</Link>
            <Link href="/for-owners#o-pricing">Owner pricing</Link>
          </div>
          <div>
            <h4>Popular areas</h4>
            {places.map((p) => <Link key={p.city + p.locality} href={localityPath(p.city, p.locality)}>{p.locality}</Link>)}
          </div>
          <div>
            <h4>Contact</h4>
            <Link href="/for-owners">List your property ({SITE.ownerApp})</Link>
            <Link href="/download">Download the owner app</Link>
          </div>
        </div>
        <div className="cp">© {SITE.name}, a {SITE.ownerApp} service. Every enquiry is sent to the property owner only.</div>
      </div>
    </footer>
  )
}
