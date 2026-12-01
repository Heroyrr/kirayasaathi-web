'use client'
import { useEffect, useRef, useState } from 'react'
import { GMAPS_KEY } from '@/lib/config'
import { Spinner } from './Skeletons'

/**
 * Google Map with a pin on the property location.
 * Uses the Maps Embed API (NEXT_PUBLIC_GOOGLE_MAPS_KEY). The map loads only when it is near the screen,
 * and a loader shows until it is ready. Without a key it falls back to the free embed.
 */
export default function GoogleMap({ lat, lng, title, fallbackQuery }: {
  lat: number | null; lng: number | null; title: string; fallbackQuery?: string
}) {
  const box = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { setShow(true); io.disconnect() } }, { rootMargin: '300px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const q = lat != null && lng != null ? `${lat},${lng}` : fallbackQuery ?? ''
  if (!q) return null
  const src = GMAPS_KEY
    ? `https://www.google.com/maps/embed/v1/place?key=${GMAPS_KEY}&q=${encodeURIComponent(q)}&zoom=16`
    : `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed`
  const open = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

  return (
    <>
      <div className="map" ref={box}>
        {!ready && <div className="map-ld"><Spinner /><span>Loading map…</span></div>}
        {show && (
          <iframe
            title={`Google Map showing ${title}`}
            src={src}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            onLoad={() => setReady(true)}
          />
        )}
      </div>
      <p className="lo" style={{ margin: '8px 0 0' }}>
        The pin is accurate to about 100 m. The owner shares the exact address on the call.{' '}
        <a href={open} target="_blank" rel="noopener noreferrer">Open in Google Maps ↗</a>
      </p>
    </>
  )
}
