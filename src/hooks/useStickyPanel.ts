'use client'
import { useEffect, useRef, useState } from 'react'

/**
 * The search bar sticks under the header while scrolling (same behaviour as the preview),
 * and `fab` turns true when the search bar is out of view (to show the floating Filters button).
 */
export function useStickyPanel() {
  const pw = useRef<HTMLDivElement>(null)
  const pnl = useRef<HTMLDivElement>(null)
  const [fab, setFab] = useState(false)

  useEffect(() => {
    let raf = 0
    const stick = () => {
      const p = pnl.current, w = pw.current, top = document.querySelector('.top')
      if (!p || !w || !top) return
      const hb = top.getBoundingClientRect().bottom
      if (w.getBoundingClientRect().top <= hb + 6) {
        if (!p.classList.contains('stuck')) w.style.minHeight = p.offsetHeight + 'px'
        p.style.top = hb + 6 + 'px'
        p.classList.add('stuck')
      } else {
        p.classList.remove('stuck'); p.style.top = ''; w.style.minHeight = ''
      }
    }
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(stick) }
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', stick)
    stick()

    const io = new IntersectionObserver((e) => setFab(!e[0].isIntersecting))
    if (pw.current) io.observe(pw.current)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', stick); cancelAnimationFrame(raf); io.disconnect() }
  }, [])

  return { pw, pnl, fab }
}
