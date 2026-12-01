'use client'
import { useState } from 'react'
import { SITE, wa } from '@/lib/config'

declare global { interface Window { Razorpay?: any } }

function loadCheckout(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true)
    const s = document.createElement('script')
    s.src = 'https://checkout.razorpay.com/v1/checkout.js'
    s.onload = () => resolve(true)
    s.onerror = () => resolve(false)
    document.body.appendChild(s)
  })
}

type Phase = 'idle' | 'starting' | 'open' | 'verifying' | 'done'

export default function PayButton({ token, planName, alreadyPaid }: { token: string; planName: string; alreadyPaid: boolean }) {
  const [phase, setPhase] = useState<Phase>(alreadyPaid ? 'done' : 'idle')
  const [msg, setMsg] = useState('')

  async function pay() {
    setMsg('')
    setPhase('starting')
    try {
      if (!(await loadCheckout())) throw new Error('Could not load the payment window. Check your internet and try again.')
      const res = await fetch('/api/pay/order', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token }) })
      const o = await res.json()
      if (o.paid) return setPhase('done')
      if (!res.ok) throw new Error(o.error ?? 'Could not start the payment.')

      const rzp = new window.Razorpay({
        key: o.keyId,
        order_id: o.orderId,
        amount: o.amount,
        currency: 'INR',
        name: SITE.ownerApp,
        description: o.description,
        prefill: o.prefill,
        theme: { color: '#1f5c68' },
        modal: { ondismiss: () => setPhase((p) => (p === 'open' ? 'idle' : p)) },
        handler: async (r: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
          setPhase('verifying')
          try {
            const v = await fetch('/api/pay/verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token, ...r }) })
            const j = await v.json()
            if (!v.ok) throw new Error(j.error ?? 'Could not verify the payment.')
            setPhase('done')
          } catch (e) {
            setMsg(e instanceof Error ? e.message : 'Could not verify the payment.')
            setPhase('idle')
          }
        },
      })
      rzp.on('payment.failed', (r: any) => {
        setMsg(r?.error?.description ?? 'The payment failed. You were not charged, or the money will be refunded by your bank. Please try again.')
        setPhase('idle')
      })
      setPhase('open')
      rzp.open()
    } catch (e) {
      setMsg(e instanceof Error ? e.message : 'Something went wrong. Please try again.')
      setPhase('idle')
    }
  }

  if (phase === 'done') {
    return (
      <div className="pdone">
        <div className="ptick">✓</div>
        <h2>Payment received</h2>
        <p className="tmu">Your {planName} plan is active. Go back to the {SITE.ownerApp} app: it updates by itself.</p>
        <a href="ownerapp://plans?paid=1" className="go tbtn pfull">Open the app</a>
        <p className="tmu tsm">If the app does not open, just switch to it from your recent apps.</p>
      </div>
    )
  }

  const busy = phase === 'starting' || phase === 'open' || phase === 'verifying'
  return (
    <div className="pdone">
      <button onClick={pay} disabled={busy} className="go pfull">
        {phase === 'starting' ? 'Please wait…' : phase === 'verifying' ? 'Confirming your payment…' : phase === 'open' ? 'Complete the payment…' : 'Pay now'}
      </button>
      {msg ? (
        <p role="alert" className="er perr">
          {msg}{' '}
          <a href={wa(`Hi ${SITE.ownerApp}, I had a problem paying for my plan.`)} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
        </p>
      ) : null}
    </div>
  )
}
