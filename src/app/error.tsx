'use client'

/** shown when a page crashes: the rest of the site (header, footer) stays usable */
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="wrap" style={{ padding: '70px 16px', textAlign: 'center' }}>
      <div style={{ fontSize: 52 }}>⚠️</div>
      <h1 style={{ font: '800 28px var(--hd)', margin: '8px 0' }}>Something went wrong</h1>
      <p style={{ color: 'var(--mu)' }}>Please try again. If it keeps happening, check your internet connection.</p>
      <button className="go" onClick={reset}>Try again</button>
    </div>
  )
}
