import type { Metadata } from 'next'
import Link from 'next/link'
import AndroidIcon from '@/components/AndroidIcon'
import DownloadButton from '@/components/DownloadButton'
import JsonLd from '@/components/JsonLd'
import { getAppDownload } from '@/lib/appDownload'
import { site, wa } from '@/lib/site'

export const revalidate = 300 // the version and link are read again about every 5 minutes

export const metadata: Metadata = {
  title: 'Download the KirayaSaathi app for Android',
  description: 'Download the KirayaSaathi Android app: manage rent, tenants, invoices, meters and complaints for your PG, flats and shops. English and Hindi.',
  alternates: { canonical: '/download' },
}

export default async function Download() {
  const app = await getAppDownload()
  const when = app?.updatedAt ? new Date(app.updatedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : null
  return (
    <div className="py-16">
      <div className="wrap max-w-[640px] text-center">
        <AndroidIcon size={84} className="mx-auto mb-4 animate-float" />
        <span className="eyebrow">Android app</span>
        <h1 className="text-4xl font-extrabold tracking-tight">Download {site.name}</h1>
        <p className="mt-3 text-mute">Manage rent, tenants, invoices, electricity meters and complaints for your PG, flats and shops from your phone. English and Hindi.</p>
        {app ? (
          <>
            <DownloadButton href={app.url} file size="lg" className="mt-8" sub={app.version ? `Version ${app.version} · APK` : 'Latest version · APK'} />
            <p className="mt-4 text-sm text-mute">Free download{when ? ` · updated ${when}` : ''}</p>
          </>
        ) : (
          <p className="mt-7 rounded-2xl bg-soft p-4 text-sm text-mute">The download link is being updated. Please message us on WhatsApp and we will send you the app.</p>
        )}
        <ol className="mx-auto mt-10 max-w-md space-y-4 text-left text-mute">
          <li><b className="text-ink">1.</b> Tap the download button on your Android phone and wait for the file to finish.</li>
          <li><b className="text-ink">2.</b> Open the downloaded file. If Android asks, allow “Install unknown apps” for your browser.</li>
          <li><b className="text-ink">3.</b> If Play Protect shows a warning, choose “Install anyway”.</li>
          <li><b className="text-ink">4.</b> Open {site.name} and sign in with Google or your mobile number. Your first 30 days are free.</li>
        </ol>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/pricing" className="btn-g">See plans and pricing</Link>
          <a href={wa('Hi KirayaSaathi, I need help installing the app.')} target="_blank" rel="noopener noreferrer" className="btn-o">Need help? WhatsApp us</a>
        </div>
      </div>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: site.name,
        operatingSystem: 'ANDROID', applicationCategory: 'BusinessApplication',
        description: site.description, url: `${site.url}/download`,
        ...(app?.version ? { softwareVersion: app.version } : {}),
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR', description: 'Free 30-day trial, paid plans from ₹149 a month' },
      }} />
    </div>
  )
}
