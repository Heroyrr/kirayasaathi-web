import { SITE } from '@/lib/config'
import { ImageResponse } from 'next/og'

export const alt = `${SITE.name}: PG, rooms and flats for rent`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: 'linear-gradient(160deg,#123a42,#1f5c68 60%,#2a7f8f)', color: '#fff' }}>
        <div style={{ fontSize: 40, color: '#f2a93b', fontWeight: 800 }}>{SITE.name}</div>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.08, marginTop: 20 }}>{`PG, rooms and flats for rent in ${SITE.city}`}</div>
        <div style={{ fontSize: 36, marginTop: 28, opacity: 0.9 }}>No brokerage. The owner calls you back. </div>
      </div>
    ),
    size,
  )
}