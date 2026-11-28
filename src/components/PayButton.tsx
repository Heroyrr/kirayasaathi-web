'use client'
import { useState } from 'react'
import { site, wa } from '@/lib/site'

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
        name: site.name,
        description: o.description,
        prefill: o.prefill,
        theme: { color: '#0E7C86' },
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
      <div className="mt-7">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1C9A52] text-3xl text-white">✓</div>
        <h2 className="mt-4 text-xl font-extrabold">Payment received</h2>
        <p className="mt-2 text-mute">Your {planName} plan is active. Go back to the {site.name} app: it updates by itself.</p>
        <a href="ownerapp://plans?paid=1" className="btn-g mt-6 w-full">Open the app</a>
        <p className="mt-3 text-xs text-mute">If the app does not open, just switch to it from your recent apps.</p>
      </div>
    )
  }

  const busy = phase === 'starting' || phase === 'open' || phase === 'verifying'
  return (
    <div className="mt-7">
      <button onClick={pay} disabled={busy} className="btn-g w-full disabled:opacity-60">
        {phase === 'starting' ? 'Please wait…' : phase === 'verifying' ? 'Confirming your payment…' : phase === 'open' ? 'Complete the payment…' : 'Pay now'}
      </button>
      {msg ? (
        <p role="alert" className="mt-4 rounded-2xl bg-soft p-3 text-sm text-[#C0392B]">
          {msg}{' '}
          <a href={wa('Hi KirayaSaathi, I had a problem paying for my plan.')} target="_blank" rel="noopener noreferrer" className="font-semibold underline">WhatsApp us</a>
        </p>
      ) : null}
    </div>
  )
}
