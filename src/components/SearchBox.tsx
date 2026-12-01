'use client'
import { useEffect, useMemo, useState } from 'react'
import type { LocalityRow } from '@/lib/types'
import { Spinner } from './Skeletons'

/** search input + area suggestions (from the database) */
export default function SearchBox({ value, onChange, onApply, places, loading }: {
  value: string
  onChange: (v: string) => void
  onApply: (v: string) => void
  places: LocalityRow[]
  loading: boolean
}) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const c = (e: MouseEvent) => { if (!(e.target as HTMLElement).closest('.sb')) setOpen(false) }
    document.addEventListener('mousedown', c)
    return () => document.removeEventListener('mousedown', c)
  }, [])

  const t = value.trim()
  const sugg = useMemo(() => {
    const l = t ? places.filter((p) => p.locality.toLowerCase().includes(t.toLowerCase())) : places.slice(0, 6)
    return l.slice(0, 6)
  }, [t, places])
  const apply = (v: string) => { onApply(v); setOpen(false) }
  const keep = (e: React.MouseEvent) => e.preventDefault() // do not blur the input before the click lands

  return (
    <div className="sb">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
      <input
        id="q" type="search" value={value} autoComplete="off" aria-label="Search location"
        placeholder="Search area or landmark, e.g. BHU, Lanka"
        onChange={(e) => { onChange(e.target.value); setOpen(true) }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => { if (e.key === 'Enter') apply(value); if (e.key === 'Escape') setOpen(false) }}
      />
      {loading && <Spinner size="sm" />}
      <div className={`sg${open && (sugg.length > 0 || t) ? ' on' : ''}`} role="listbox">
        {t && <button onMouseDown={keep} onClick={() => apply(value)}><i>🔎</i><span>Search “{t}”<small>Area, landmark or property name</small></span></button>}
        {sugg.map((p) => (
          <button key={p.city + p.locality} onMouseDown={keep} onClick={() => apply(p.locality)}>
            <i>🏘️</i><span>{p.locality}<small>{p.count} {p.count === 1 ? 'property' : 'properties'}</small></span>
          </button>
        ))}
      </div>
    </div>
  )
}
