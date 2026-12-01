'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { photoSrcSet, photoUrl } from '@/lib/config'

function Img({ k, alt, eager, widths, sizes }: { k: string; alt: string; eager?: boolean; widths: number[]; sizes: string }) {
  const ref = useRef<HTMLImageElement>(null)
  const [ok, setOk] = useState(false)
  const [bad, setBad] = useState(false)
  useEffect(() => { if (ref.current?.complete && ref.current.naturalWidth) setOk(true) }, [])
  if (bad) return <><span>🏠</span><small>Photo not available</small></>
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={photoUrl(k, widths[1] ?? widths[0])}
      srcSet={photoSrcSet(k, widths)}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      width={640}
      height={480}
      className={ok ? 'ld' : ''}
      onLoad={() => setOk(true)}
      onError={() => setBad(true)}
    />
  )
}

/** photo slider (same markup as the preview). Takes storage keys and builds resized srcset images. */
export default function Carousel({ keys, alt, eager, counter, extra, widths = [360, 540, 720], sizes = '(max-width:700px) 92vw, 340px' }: {
  keys: string[]; alt: string; eager?: boolean; counter?: boolean; extra?: React.ReactNode; widths?: number[]; sizes?: string
}) {
  const sl = useRef<HTMLDivElement>(null)
  const [i, setI] = useState(0)
  const n = keys.length

  const onScroll = useCallback(() => {
    const el = sl.current
    if (el) setI(Math.round(el.scrollLeft / el.clientWidth))
  }, [])
  const move = (d: number, e: React.MouseEvent) => {
    e.stopPropagation()
    const el = sl.current
    if (el) el.scrollTo({ left: el.scrollLeft + d * el.clientWidth, behavior: 'smooth' })
  }

  return (
    <div className="cr">
      <div className="sl" ref={sl} onScroll={onScroll}>
        {n === 0 ? (
          <div><span>🏠</span><small>No photo yet</small></div>
        ) : (
          keys.map((k, idx) => <div key={k + idx}><Img k={k} alt={`${alt} - photo ${idx + 1}`} eager={eager && idx === 0} widths={widths} sizes={sizes} /></div>)
        )}
      </div>
      {n > 1 && <button className="ar p" aria-label="Previous photo" onClick={(e) => move(-1, e)}>‹</button>}
      {n > 1 && <button className="ar n" aria-label="Next photo" onClick={(e) => move(1, e)}>›</button>}
      {extra}
      {counter && n > 0 && <div className="cnt">{i + 1} / {n}</div>}
      {n > 1 && <div className="dots">{keys.map((_, k) => <i key={k} className={k === i ? 'on' : ''} />)}</div>}
    </div>
  )
}
