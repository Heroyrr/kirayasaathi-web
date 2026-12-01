import type { Metadata } from 'next'
import Link from 'next/link'
import AndroidIcon from '@/components/AndroidIcon'
import JsonLd from '@/components/JsonLd'
import { SITE, wa } from '@/lib/config'
import { fetchAppDownload } from '@/lib/data'

export const metadata: Metadata = {
  title: `Download the ${SITE.ownerApp} app for Android`,
  description: `Download the ${SITE.ownerApp} Android app to manage rent, tenants, invoices, meters and complaints for your PG, flats and shops.`,
  alternates: { canonical: '/download' },
}

export default async function Download() {
  const d = await fetchAppDownload(SITE.apkUrl)
  return (
    <div id="dl">
      <div className="wrap">
        <div className="dl">
          <AndroidIcon size={84} />
          <span className="eb">Android app</span>
          <h1>Download {SITE.ownerApp}</h1>
          <p>Manage rent, tenants, invoices, electricity meters and complaints for your PG, flats and shops from your phone. English and Hindi.</p>
          <span className="dlw">
            <a className="dlb" id="dlbtn" href={d?.url ?? wa(`Hi ${SITE.ownerApp}, please send me the app link.`)} {...(d ? { download: true } : {})} rel="noopener">
              <AndroidIcon size={40} />
              <span><small id="dlv">{d?.version ? `Version ${d.version} · APK` : 'Latest version · APK'}</small><b>Download for Android</b></span>
              <span aria-hidden="true">⬇</span>
            </a>
          </span>
          <p className="meta" style={{ marginTop: 12 }}>Free download</p>
          <ol>
            <li><b>1.</b> Tap the download button on your Android phone and wait for the file to finish.</li>
            <li><b>2.</b> Open the downloaded file. If Android asks, allow “Install unknown apps” for your browser.</li>
            <li><b>3.</b> If Play Protect shows a warning, choose “Install anyway”.</li>
            <li><b>4.</b> Open {SITE.ownerApp} and sign in with Google or your mobile number. Your first 30 days are free.</li>
          </ol>
          <div className="act2" style={{ justifyContent: 'center' }}>
            <Link className="kb" href="/for-owners#o-pricing">See plans and pricing</Link>
            <a className="kb" href={wa(`Hi ${SITE.ownerApp}, I need help installing the app.`)} rel="noopener" style={{ background: 'var(--card)', border: '1.5px solid var(--ln)', color: 'var(--tx)' }}>Need help? WhatsApp us</a>
          </div>
          <p className="meta" style={{ marginTop: 22 }}>Looking for a room instead? <Link href="/" style={{ color: 'var(--pri)', fontWeight: 700 }}>Search PGs and flats</Link></p>
        </div>
      </div>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: SITE.ownerApp, operatingSystem: 'ANDROID', applicationCategory: 'BusinessApplication', offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' } }} />
    </div>
  )
}
