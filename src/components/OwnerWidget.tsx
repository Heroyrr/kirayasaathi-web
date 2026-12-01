'use client'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { SITE } from '@/lib/config'
import { NavLink } from './NavLoader'

/** floating "Are you a property owner?" pill (same as the preview). On owner pages it points to the room search. */
export default function OwnerWidget() {
  const [min, setMin] = useState(false)
  const owner = usePathname().startsWith('/for-owners')
  return (
    <div className={`ownw${min ? ' min' : ''}`}>
      <NavLink href={owner ? '/' : '/for-owners'} className="own" aria-label={owner ? 'Looking for a room?' : `Are you a property owner? Visit ${SITE.ownerApp}`}>
        <span className="ow-ic">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/owner-icon.png" alt={SITE.ownerApp} /></span>
        <span className="ow-tx">
          <b>{owner ? 'Looking for a room?' : 'Are you a property owner?'}</b>
          <small>{owner ? 'Search PGs and flats →' : `Manage rent with ${SITE.ownerApp} →`}</small>
        </span>
      </NavLink>
      <button className="ownx" aria-label="Hide" onClick={() => setMin(true)}>✕</button>
    </div>
  )
}
