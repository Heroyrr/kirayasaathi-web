import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Figtree } from 'next/font/google'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import OwnerWidget from '@/components/OwnerWidget'
import JsonLd from '@/components/JsonLd'
import Providers from '@/components/Providers'
import { SITE, SUPABASE_URL } from '@/lib/config'
import './globals.css'

const head = Bricolage_Grotesque({ subsets: ['latin'], weight: ['600', '800'], variable: '--font-head', display: 'swap' })
const body = Figtree({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body', display: 'swap' })

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#1f5c68' },
    { media: '(prefers-color-scheme: dark)', color: '#0c1416' },
  ],
}

const TITLE = `${SITE.ownerApp}: PG, rooms and flats for rent, and rent management app for owners`
const DESC = `Search PGs, hostels, private rooms and flats for rent in ${SITE.city} with rent, deposit and map location. No brokerage: send an enquiry and the owner calls you back. Property owners can manage rent and tenants with the ${SITE.ownerApp} app.`

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: TITLE, template: `%s | ${SITE.ownerApp}` },
  description: DESC,
  applicationName: SITE.name,
  keywords: [
    `PG in ${SITE.city}`, `room for rent in ${SITE.city}`, `flat for rent in ${SITE.city}`, 'PG near BHU', 'hostel for students',
    'rooms without brokerage', 'PG management app', 'rent management app for landlords', 'tenant management app India',
  ],
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: SITE.name, locale: 'en_IN', url: SITE.url, title: TITLE, description: DESC },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  formatDetection: { telephone: false },
  ...(process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION } } : {}),
}

// sets light or dark before the page is painted, so there is no flash
const themeScript = `(function(){try{var t=localStorage.getItem('gs-theme');if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${head.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {SUPABASE_URL && <link rel="preconnect" href={SUPABASE_URL} crossOrigin="" />}
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <OwnerWidget />
        </Providers>
        <JsonLd data={[
          {
            '@context': 'https://schema.org', '@type': 'Organization', name: SITE.ownerApp, url: SITE.url,
            logo: `${SITE.url}/logo.png`,
            sameAs: [],
            contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', telephone: `+${SITE.whatsapp}`, email: SITE.email, areaServed: 'IN', availableLanguage: ['en', 'hi'] },
          },
          { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: SITE.url, inLanguage: 'en-IN' },
        ]} />
      </body>
    </html>
  )
}
