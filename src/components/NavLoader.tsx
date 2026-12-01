'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { SITE } from '@/lib/config'
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

/**
 * Full-screen loader for page changes.
 * When the user taps a property card, the whole screen is covered by a loader until the next page
 * is ready. Because the loader blocks every tap, the user cannot open 2 or 3 cards at the same time.
 */
type Ctx = { busy: boolean; go: (href: string) => void; start: () => boolean }
const NavCtx = createContext<Ctx>({ busy: false, go: () => {}, start: () => true })
export const useNavLoader = () => useContext(NavCtx)

export function NavLoaderProvider({ children }: { children: React.ReactNode }) {
  const [busy, setBusy] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  // the new page is shown -> hide the loader
  useEffect(() => { setBusy(false) }, [pathname])

  // safety: never keep the screen blocked forever (bad network)
  useEffect(() => {
    if (!busy) return
    const t = setTimeout(() => setBusy(false), 15000)
    document.body.style.overflow = 'hidden'
    return () => { clearTimeout(t); document.body.style.overflow = '' }
  }, [busy])

  /** returns false when a page change is already running (the click must be ignored) */
  const start = useCallback(() => {
    if (busy) return false
    setBusy(true)
    return true
  }, [busy])

  const go = useCallback((href: string) => {
    if (busy) return
    setBusy(true)
    router.push(href)
  }, [busy, router])

  const value = useMemo(() => ({ busy, go, start }), [busy, go, start])

  return (
    <NavCtx.Provider value={value}>
      {children}
      {busy && (
        <div className="navld" role="status" aria-live="polite" aria-label="Loading">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="nl-logo" src="/logo.png" alt="" width={72} height={72} />
            <b>{SITE.ownerApp}</b>
            <span className="nl-bar"><i /></span>
            <small>Opening…</small>
          </div>
        </div>
      )}
    </NavCtx.Provider>
  )
}

/** a normal Next.js link that also shows the full-screen loader (use for property and page links) */
export function NavLink({
  href, children, className, ...rest
}: { href: string; children: React.ReactNode; className?: string; 'aria-label'?: string; title?: string }) {
  const { busy, start } = useNavLoader()
  const pathname = usePathname()
  // a link to the page we are already on (or only a #hash) must not start the loader
  const samePage = href.split('#')[0].split('?')[0] === pathname || href.startsWith('#')
  return (
    <Link
      href={href}
      className={className}
      {...rest}
      onClick={(e) => {
        // let the browser handle new-tab clicks
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
        if (samePage) return
        if (busy || !start()) e.preventDefault()
      }}
    >
      {children}
    </Link>
  )
}
