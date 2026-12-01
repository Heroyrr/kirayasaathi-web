'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { MAX_RENT, PAGE_SIZE } from '@/lib/config'
import type { Filters, ListingsArgs, Property } from '@/lib/types'
import { api } from '@/store/api'
import { useAppDispatch } from '@/store/hooks'

export type Scope = { city?: string; localities?: string[] }
export type Status = 'idle' | 'first' | 'more' | 'error'
type State = { items: Property[]; total: number; page: number; status: Status }

export const toArgs = (f: Filters, scope: Scope, offset: number): ListingsArgs => ({
  ...(scope.city ? { city: scope.city } : {}),
  ...(scope.localities?.length ? { localities: scope.localities } : {}),
  search: f.search.trim() || undefined,
  min_rent: f.min > 0 ? f.min : undefined,
  max_rent: f.max < MAX_RENT ? f.max : undefined,
  unit_type: f.unit || undefined,
  amenities: f.amenities.length ? f.amenities : undefined,
  limit: PAGE_SIZE,
  offset,
})

const mergeUnique = (a: Property[], b: Property[]) => {
  const seen = new Set(a.map((x) => x.id))
  return [...a, ...b.filter((x) => !seen.has(x.id))]
}

/**
 * Paged property list on top of RTK Query.
 *  - starts with the page the server already rendered (no extra request)
 *  - filters change -> back to page 1
 *  - the sentinel element loads the next page before the user reaches the end
 *  - while more can load, the footer is hidden (body[data-more="1"]); when the list ends it comes back
 */
export function useInfiniteListings({ initial, startPage, scope, filters }: {
  initial: { items: Property[]; total: number }
  startPage: number
  scope: Scope
  filters: Filters
}) {
  const dispatch = useAppDispatch()
  const [st, setSt] = useState<State>({ items: initial.items, total: initial.total, page: startPage - 1, status: 'idle' })
  const reqId = useRef(0)
  const sentinel = useRef<HTMLDivElement>(null)

  const fetchPage = useCallback(async (f: Filters, page: number, replace: boolean) => {
    const id = ++reqId.current
    setSt((s) => ({ ...s, status: replace ? 'first' : 'more', ...(replace ? { items: [] } : {}) }))
    const sub = dispatch(api.endpoints.getListings.initiate(toArgs(f, scope, page * PAGE_SIZE)))
    try {
      const res = await sub.unwrap()
      if (id !== reqId.current) return // an older request: ignore
      setSt((s) => ({ items: replace ? res.items : mergeUnique(s.items, res.items), total: res.total, page, status: 'idle' }))
    } catch {
      if (id === reqId.current) setSt((s) => ({ ...s, status: 'error' }))
    } finally {
      sub.unsubscribe()
    }
  }, [dispatch, scope])

  // filters changed -> page 1
  const key = JSON.stringify(filters)
  const first = useRef(true)
  const latest = useRef({ fetchPage, filters })
  latest.current = { fetchPage, filters }
  useEffect(() => {
    if (first.current) { first.current = false; return }
    latest.current.fetchPage(latest.current.filters, 0, true)
  }, [key])

  const hasMore = (st.page + 1) * PAGE_SIZE < st.total && st.status !== 'error'

  const loadMore = useCallback(() => {
    if (st.status !== 'idle' || (st.page + 1) * PAGE_SIZE >= st.total) return
    fetchPage(filters, st.page + 1, false)
  }, [st, filters, fetchPage])

  // load the next page when the end of the list comes near (re-armed after every page)
  useEffect(() => {
    const el = sentinel.current
    if (!el || !hasMore) return
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) loadMore() }, { rootMargin: '0px 0px 500px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [hasMore, loadMore, st.items.length])

  const blocking = st.status === 'first' || st.status === 'more' || hasMore
  useEffect(() => {
    document.body.dataset.more = blocking ? '1' : ''
    return () => { delete document.body.dataset.more }
  }, [blocking])

  const retry = () => (st.items.length ? fetchPage(filters, st.page + 1, false) : fetchPage(filters, 0, true))

  return { ...st, hasMore, sentinel, retry }
}
