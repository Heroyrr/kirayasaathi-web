'use client'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { useInfiniteListings, type Scope } from '@/hooks/useInfiniteListings'
import { useStickyPanel } from '@/hooks/useStickyPanel'
import { MAX_RENT, PAGE_SIZE } from '@/lib/config'
import { inr } from '@/lib/format'
import { label } from '@/lib/labels'
import type { Filters, LocalityRow, Property } from '@/lib/types'
import FilterPanel from './FilterPanel'
import PropertyCard from './PropertyCard'
import SearchBox from './SearchBox'
import { CardsSkeleton } from './Skeletons'

const DEFAULTS: Filters = { search: '', min: 0, max: MAX_RENT, unit: '', amenities: [] }
const NO_SCOPE: Scope = {}

const FilterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <path d="M3 6h9M18 6h3M3 12h3M12 12h9M3 18h11M20 18h1" /><circle cx="15" cy="6" r="2.4" /><circle cx="9" cy="12" r="2.4" /><circle cx="17" cy="18" r="2.4" />
  </svg>
)

/**
 * Hero + search + filters + property list. Layout and classes are the same as the preview.
 * The first page is rendered by the server; paging and filtering run in the browser (hooks/useInfiniteListings).
 */
export default function Listings({ initial, startPage = 1, scope = NO_SCOPE, heading = 'Rooms for rent', title, text, crumbs, places = [] }: {
  initial: { items: Property[]; total: number }
  startPage?: number
  scope?: Scope
  heading?: string
  title: React.ReactNode
  text: React.ReactNode
  crumbs?: React.ReactNode
  places?: LocalityRow[]
}) {
  const [filters, setFilters] = useState<Filters>(DEFAULTS)
  const [q, setQ] = useState('')
  const [sheet, setSheet] = useState(false)
  const { items, total, status, hasMore, sentinel, retry } = useInfiniteListings({ initial, startPage, scope, filters })
  const { pw, pnl, fab } = useStickyPanel()

  const applySearch = (v: string) => { setQ(v); setFilters((f) => ({ ...f, search: v })) }
  const reset = () => { setQ(''); setFilters(DEFAULTS) }

  // typing applies after a short pause
  useEffect(() => {
    if (q.trim() === filters.search.trim()) return
    const t = setTimeout(() => setFilters((f) => ({ ...f, search: q })), 500)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q])

  useEffect(() => {
    if (!sheet) return
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [sheet])

  const nFilters = (filters.min > 0 || filters.max < MAX_RENT ? 1 : 0) + (filters.unit ? 1 : 0) + filters.amenities.length
  const chips = useMemo(() => {
    const c: { k: string; t: string; rm: () => void }[] = []
    if (filters.search.trim()) c.push({ k: 'q', t: `“${filters.search.trim()}”`, rm: () => applySearch('') })
    if (filters.min > 0 || filters.max < MAX_RENT) c.push({ k: 'p', t: `Up to ${inr(filters.max)}`, rm: () => setFilters((f) => ({ ...f, min: 0, max: MAX_RENT })) })
    if (filters.unit) c.push({ k: 'u', t: label(filters.unit), rm: () => setFilters((f) => ({ ...f, unit: '' })) })
    filters.amenities.forEach((a) => c.push({ k: 'a' + a, t: label(a), rm: () => setFilters((f) => ({ ...f, amenities: f.amenities.filter((x) => x !== a) })) }))
    return c
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters])

  const loadingFirst = status === 'first'
  const countLabel = `${total} ${total === 1 ? 'property' : 'properties'} found`

  return (
    <>
      <section className="hero">
        <div className="wrap">
          {crumbs}
          <h1>{title}</h1>
          <p>{text}</p>
          <div className="pw" id="pw" ref={pw}>
            <div className="panel" ref={pnl}>
              <SearchBox value={q} onChange={setQ} onApply={applySearch} places={places} loading={loadingFirst} />
              <button className="fb" id="fb" aria-label="Open filters" onClick={() => setSheet(true)}>
                <FilterIcon /><span className="tx">Filters</span>{nFilters > 0 && <b className="on">{nFilters}</b>}
              </button>
              <button className="go sr" onClick={() => applySearch(q)}>Search</button>
            </div>
          </div>
          {places.length > 0 && (
            <div className="qa">
              {places.slice(0, 6).map((p) => <button key={p.city + p.locality} onClick={() => applySearch(p.locality)}>📍 {p.locality}</button>)}
            </div>
          )}
        </div>
      </section>

      <div className="rib">
        <div className="wrap"><span>📱 <b>Property owner?</b> Manage rent and tenants with the KirayaSaathi app.</span><Link href="/for-owners">Start free →</Link></div>
      </div>

      <div className="wrap" id="props">
        <div className="layout">
          <aside className="side" id="side" aria-label="Filters">
            <FilterPanel value={filters} onChange={setFilters} debounce={350} onReset={reset} />
          </aside>

          <div className="res">
            <div className="act" id="act">
              {chips.map((c) => <span className="ac" key={c.k}>{c.t}<button onClick={c.rm} aria-label={`Remove ${c.t}`}>✕</button></span>)}
            </div>
            <div className="bar">
              <h2 id="ttl">{heading}</h2>
              <span id="cnt" aria-live="polite" aria-label={loadingFirst ? 'Loading' : countLabel} title={countLabel}>{loadingFirst ? '…' : total}</span>
            </div>

            {loadingFirst ? (
              <CardsSkeleton n={6} />
            ) : items.length === 0 && status !== 'error' ? (
              <div className="grid"><div className="empty"><big>🔍</big>No property matches. Widen the price range or remove an amenity.</div></div>
            ) : (
              <div className="grid" id="grid">
                {items.map((p, i) => <PropertyCard key={p.id} p={p} i={i} eager={i < 2 && startPage === 1} />)}
                {status === 'more' && [0, 1].map((k) => (
                  <div key={'sk' + k} className="sk" aria-hidden="true"><i className="im" /><div className="tx"><i style={{ height: 22, width: '45%' }} /><i style={{ height: 14, width: '60%' }} /><i style={{ height: 42 }} /></div></div>
                ))}
              </div>
            )}

            {/* below the list: loader while more can load, message when the list has ended */}
            <div className="more" id="more" ref={sentinel} aria-live="polite">
              {(status === 'more' || (status === 'idle' && hasMore)) && <><div className="spin" /><span>Loading more…</span></>}
              {status === 'error' && <><span>Could not load properties.</span><button className="go" onClick={retry}>Try again</button></>}
              {status === 'idle' && !hasMore && total > PAGE_SIZE && <span>That’s all {total} properties</span>}
            </div>
          </div>
        </div>
      </div>

      <button className={`fab${fab ? ' on' : ''}`} id="fab" onClick={() => setSheet(true)}><FilterIcon />Filters</button>

      {sheet && (
        <div className="ov on" id="fo" role="dialog" aria-modal="true" aria-label="Filters" onMouseDown={(e) => { if (e.target === e.currentTarget) setSheet(false) }}>
          <div className="sh">
            <header><h3>Filters</h3><button className="x" onClick={() => setSheet(false)} aria-label="Close">✕</button></header>
            <div className="sbd"><FilterPanel value={filters} onChange={setFilters} debounce={250} onReset={reset} /></div>
            <footer><button className="go" onClick={() => setSheet(false)}>{loadingFirst ? 'Loading…' : `Show ${total} ${total === 1 ? 'property' : 'properties'}`}</button></footer>
          </div>
        </div>
      )}
    </>
  )
}
