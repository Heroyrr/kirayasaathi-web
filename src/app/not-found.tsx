import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="wrap" style={{ padding: '70px 16px', textAlign: 'center' }}>
      <div style={{ fontSize: 56 }}>🏚️</div>
      <h1 style={{ font: '800 32px var(--hd)', margin: '8px 0' }}>This page was not found</h1>
      <p style={{ color: 'var(--mu)' }}>The property may have been rented out or removed.</p>
      <p><Link className="go" style={{ textDecoration: 'none' }} href="/">See available rooms</Link></p>
    </div>
  )
}
