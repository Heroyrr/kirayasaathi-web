import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/config'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name}: PG, rooms and flats for rent`,
    short_name: SITE.name,
    start_url: '/',
    display: 'standalone',
    background_color: '#eef3f4',
    theme_color: '#1f5c68',
    icons: [{ src: '/logo.png', sizes: '96x96', type: 'image/png' }],
  }
}
