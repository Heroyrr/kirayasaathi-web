'use client'

/** last safety net: even if the layout itself fails */
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', textAlign: 'center', padding: '80px 16px' }}>
        <h1>Something went wrong</h1>
        <p>Please try again in a moment.</p>
        <button onClick={reset} style={{ padding: '12px 22px', borderRadius: 12, border: 0, background: '#1f5c68', color: '#fff', fontWeight: 700 }}>Try again</button>
      </body>
    </html>
  )
}
