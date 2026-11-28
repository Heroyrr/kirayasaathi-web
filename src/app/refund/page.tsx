import { site } from '@/lib/site'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Refund and cancellation policy',
  description: 'How cancellation, refunds and delivery work for KirayaSaathi plans.',
  alternates: { canonical: '/refund' },
}

export default function Refund() {
  return (
    <div className="py-14">
      <div className="wrap max-w-[760px]">
        <h1 className="text-4xl font-extrabold tracking-tight">Refund and cancellation policy</h1>
        <p className="mt-2 text-sm text-mute">Last updated: 28 November 2026</p>
        <p className="mt-4 rounded-2xl bg-soft p-4 text-sm text-mute"><b className="text-ink">Draft:</b> this text is a starting point. Change the days and rules to what you really want to follow, and have it reviewed before you rely on it.</p>
        <div className="article">
          <h2>What you pay for</h2>
          <p>{site.name} plans are a software subscription for one month or one year. You choose the plan and the period, and you pay each time you want to renew. We never charge your card or UPI automatically.</p>
          <h2>Delivery</h2>
          <p>{site.name} is a digital service. Nothing is shipped. Your plan is activated in the app within a few minutes of a successful payment. If your plan is not updated, write to us and we will fix it.</p>
          <h2>Free trial and cancellation</h2>
          <p>Every new owner gets a free trial before paying anything. Because we do not auto-renew, you can cancel any time simply by not paying again. When a plan ends, your data stays safe and the app becomes view-only after a short grace period.</p>
          <h2>Refunds</h2>
          <ul>
            <li><strong>Charged twice or a wrong amount:</strong> we refund the extra amount in full.</li>
            <li><strong>Payment taken but the plan was not activated:</strong> we activate the plan, or refund the full amount if you prefer.</li>
            <li><strong>Paid by mistake:</strong> write to us within 7 days of paying and before you have used the plan, and we will refund it.</li>
            <li>Other than this, a plan that is already active is not refundable, because the service is delivered as soon as it is activated.</li>
          </ul>
          <h2>How to ask for a refund</h2>
          <p>Write to <a href={`mailto:${site.email}`}>{site.email}</a> or message us on WhatsApp with the email or mobile number you use in the app and the date of payment. We reply within 2 working days. An approved refund goes back to the same payment method (UPI, card or bank) and reaches you in about 5 to 7 working days, depending on your bank.</p>
          <h2>Contact</h2>
          <p>
            Email: <a href={`mailto:${site.email}`}>{site.email}</a>
            {site.phone ? <><br />Phone / WhatsApp: +{site.phone}</> : null}
            {site.address ? <><br />Address: {site.address}</> : null}
          </p>
        </div>
      </div>
    </div>
  )
}
