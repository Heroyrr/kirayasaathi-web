'use client'
import { useState } from 'react'
import { SITE } from '@/lib/config'
import { inr, propertyPath } from '@/lib/format'
import { label } from '@/lib/labels'
import type { Property } from '@/lib/types'
import Carousel from './Carousel'
import EnquiryModal from './EnquiryModal'
import { NavLink, useNavLoader } from './NavLoader'

export const VerifiedTag = () => (
  <span className="ks">
    <i><svg viewBox="0 0 24 24" fill="none" stroke="#3b2600" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></i>
    <span>{SITE.ownerApp}<small>Verified</small></span>
  </span>
)

export const TagRow = ({ featured, partner }: { featured?: boolean; partner?: string | null }) => (
  <div className="tags">
    <VerifiedTag />
    {featured && <span className="fe"><svg viewBox="0 0 24 24" fill="#4a2400"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" /></svg> FEATURED</span>}
    {partner && <span className="tg">{partner}</span>}
  </div>
)

export const Tags = ({ p }: { p: Property }) => <TagRow featured={p.is_featured} partner={p.partner?.name} />

export default function PropertyCard({ p, i = 0, eager }: { p: Property; i?: number; eager?: boolean }) {
  const { go } = useNavLoader()
  const [enq, setEnq] = useState(false)
  const href = propertyPath(p)
  const place = [p.address, p.locality].filter(Boolean).join(', ')
  const alt = `${p.name}, ${[p.locality, p.city].filter(Boolean).join(', ')}`

  return (
    <article
      className="c in"
      style={{ '--x': i % 2 ? '60px' : '-60px', '--d': `${(i % 12) * 70}ms` } as React.CSSProperties}
      onClick={(e) => { if ((e.target as HTMLElement).closest('a,button')) return; go(href) }}
    >
      <Carousel keys={p.photo_keys.slice(0, 4)} alt={alt} eager={eager} extra={<Tags p={p} />} />
      <div className="cb">
        <div className="pr">{inr(p.min_rent)} <small>/ month onwards</small></div>
        <div className="dp">Security deposit <b>{inr(p.security_deposit)}</b></div>
        <h3><NavLink href={href}>{p.name}</NavLink></h3>
        <div className="lo">{place}</div>
        <div className="mi">
          {p.unit_types.map((u) => <span key={u}>{label(u)}</span>)}
          {p.amenities.slice(0, 3).map((a) => <span key={a}>{label(a)}</span>)}
        </div>
        <button className="eq" onClick={() => setEnq(true)}>Send enquiry</button>
      </div>
      {enq && <EnquiryModal property={p} onClose={() => setEnq(false)} />}
    </article>
  )
}
