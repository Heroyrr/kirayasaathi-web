'use client'
import { useEffect, useState } from 'react'
import Carousel from './Carousel'
import { TagRow } from './PropertyCard'

/** big gallery on the property page. Tap a photo to open it full screen. */
export default function Gallery({ keys, alt, featured, partner }: { keys: string[]; alt: string; featured?: boolean; partner?: string | null }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [open])
  return (
    <>
      <div className="gal" onClick={(e) => { if (keys.length && !(e.target as HTMLElement).closest('.ar')) setOpen(true) }}>
        <Carousel keys={keys} alt={alt} eager counter extra={<TagRow featured={featured} partner={partner} />} widths={[640, 960, 1280]} sizes="(max-width:900px) 100vw, 720px" />
      </div>
      {open && (
        <div className="lb on" role="dialog" aria-modal="true" aria-label="Photos">
          <button className="x" aria-label="Close photos" onClick={() => setOpen(false)}>✕</button>
          <Carousel keys={keys} alt={alt} counter widths={[800, 1200, 1600]} sizes="100vw" />
        </div>
      )}
    </>
  )
}
