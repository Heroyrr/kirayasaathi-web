'use client'
import { useEffect, useRef, useState } from 'react'
import { MAX_RENT, RENT_STEP } from '@/lib/config'
import { inr } from '@/lib/format'
import { AMENITY_FILTERS, label, UNIT_FILTERS } from '@/lib/labels'
import type { Filters } from '@/lib/types'

/**
 * Rent per month slider. Minimum is ALWAYS 0 (fixed). Only the maximum handle moves:
 * touch / click anywhere on the bar or drag the handle. Arrow keys also work.
 */
function RentSlider({ max, onChange }: { max: number; onChange: (v: number) => void }) {
  const box = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const clampStep = (v: number) => Math.min(MAX_RENT, Math.max(RENT_STEP, Math.round(v / RENT_STEP) * RENT_STEP))
  const pos = (x: number) => {
    const r = box.current!.getBoundingClientRect()
    return clampStep(((x - r.left) / r.width) * MAX_RENT)
  }
  const down = (e: React.PointerEvent) => {
    e.preventDefault()
    dragging.current = true
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    onChange(pos(e.clientX))
  }
  const move = (e: React.PointerEvent) => { if (dragging.current) onChange(pos(e.clientX)) }
  const up = () => { dragging.current = false }
  const key = (e: React.KeyboardEvent) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? RENT_STEP : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -RENT_STEP : 0
    if (!d) return
    e.preventDefault()
    onChange(clampStep(max + d))
  }
  const b = (max / MAX_RENT) * 100
  return (
    <div className="rs2" ref={box} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      <div className="trk" />
      <div className="fil" style={{ left: 0, width: b + '%' }} />
      <div className="th" data-i="1" role="slider" tabIndex={0} aria-label="Maximum rent" aria-valuemin={RENT_STEP} aria-valuemax={MAX_RENT} aria-valuenow={max} style={{ left: b + '%' }} onKeyDown={key} />
    </div>
  )
}

export default function FilterPanel({ value, onChange, debounce = 350, onReset }: {
  value: Filters
  onChange: (f: Filters) => void
  /** apply the slider this long after the finger stops (so we do not call the server on every pixel) */
  debounce?: number
  onReset: () => void
}) {
  const [price, setPrice] = useState<[number, number]>([0, value.max])
  const latest = useRef(value)
  latest.current = value
  const committed = useRef<[number, number]>([0, value.max])

  useEffect(() => {
    if (value.max !== committed.current[1]) {
      committed.current = [0, value.max]
      setPrice([0, value.max])
    }
  }, [value.max])

  useEffect(() => {
    if (price[0] === committed.current[0] && price[1] === committed.current[1]) return
    const t = setTimeout(() => {
      committed.current = price
      onChange({ ...latest.current, min: 0, max: price[1] })
    }, debounce)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [price])

  const toggleAm = (k: string) =>
    onChange({ ...value, amenities: value.amenities.includes(k) ? value.amenities.filter((x) => x !== k) : [...value.amenities, k] })

  return (
    <div id="fcore">
      <div className="fh"><h3>Filters</h3><button className="rsl" onClick={onReset}>Reset all</button></div>
      <h4>Rent per month</h4>
      <div className="pv"><span>Up to</span><span>{price[1] >= MAX_RENT ? inr(MAX_RENT) + '+' : inr(price[1])}</span></div>
      <RentSlider max={price[1]} onChange={(v) => setPrice([0, v])} />
      <div className="rl"><span>₹0</span><span>{inr(MAX_RENT)}+</span></div>
      <h4>Property type</h4>
      <div className="chips">
        <button className="chip" aria-pressed={value.unit === ''} onClick={() => onChange({ ...value, unit: '' })}>Any</button>
        {UNIT_FILTERS.map((k) => (
          <button key={k} className="chip" aria-pressed={value.unit === k} onClick={() => onChange({ ...value, unit: value.unit === k ? '' : k })}>{label(k)}</button>
        ))}
      </div>
      <h4>Amenities</h4>
      <div className="chips">
        {AMENITY_FILTERS.map((k) => (
          <button key={k} className="chip" aria-pressed={value.amenities.includes(k)} onClick={() => toggleAm(k)}>{label(k)}</button>
        ))}
      </div>
    </div>
  )
}
