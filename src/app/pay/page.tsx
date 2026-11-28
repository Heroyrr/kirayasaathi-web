import type { Metadata } from 'next'
import Link from 'next/link'
import { getAdminSupabase } from '@/lib/supabaseAdmin'
import { inr, site, wa } from '@/lib/site'
import PayButton from '@/components/PayButton'

// Opened from the app (Plans > Pay). Private: never in Google, never cached.
export const metadata: Metadata = { title: 'Pay for your plan', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

function Box({ children }: { children: React.ReactNode }) {
  return (
    <div className="py-16">
      <div className="wrap max-w-[520px]"><div className="card text-center">{children}</div></div>
    </div>
  )
}

export default async function PayPage({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const token = String((await searchParams).t ?? '').trim()
  const sb = getAdminSupabase()

  const bad = (
    <Box>
      <h1 className="text-2xl font-extrabold">This payment link is not valid</h1>
      <p className="mt-3 text-mute">Please go back to the {site.name} app, open Plans and tap Pay again.</p>
      <a href={wa('Hi KirayaSaathi, I need help with my plan payment.')} target="_blank" rel="noopener noreferrer" className="btn-o mt-6">Need help? WhatsApp us</a>
    </Box>
  )
  if (!sb || !/^[a-f0-9]{64}$/.test(token)) return bad

  const { data: o } = await sb.from('plan_orders')
    .select('plan, cycle, amount_paise, status, expires_at, user_id').eq('token', token).maybeSingle()
  if (!o) return bad

  const [{ data: plan }, { data: user }] = await Promise.all([
    sb.from('plans').select('name').eq('id', o.plan).maybeSingle(),
    sb.from('users').select('name').eq('id', o.user_id).maybeSingle(),
  ])
  const planName = plan?.name ?? o.plan
  const period = o.cycle === 'y' ? 'year' : 'month'

  if (o.status !== 'paid' && new Date(o.expires_at).getTime() < Date.now()) {
    return (
      <Box>
        <h1 className="text-2xl font-extrabold">This payment link has expired</h1>
        <p className="mt-3 text-mute">For your safety a payment link works for 2 hours. Please go back to the app and tap Pay again.</p>
        <Link href="/" className="btn-o mt-6">Go to {site.name}</Link>
      </Box>
    )
  }

  return (
    <Box>
      <span className="eyebrow">Secure payment</span>
      <h1 className="text-2xl font-extrabold">{planName} plan</h1>
      {user?.name ? <p className="mt-1 text-mute">for {user.name}</p> : null}
      <div className="mt-5 text-5xl font-extrabold">
        {inr(o.amount_paise / 100)}
        <small className="text-base font-medium text-mute"> / {period}</small>
      </div>
      <PayButton token={token} planName={planName} alreadyPaid={o.status === 'paid'} />
      <p className="mt-5 text-xs text-mute">Payments are handled by Razorpay (UPI, cards, net banking, wallets). We never see or store your card or UPI details. Prices are in rupees; GST is added if it applies to you.</p>
    </Box>
  )
}
