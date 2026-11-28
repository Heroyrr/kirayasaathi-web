import { NextResponse, type NextRequest } from 'next/server'
import { getAdminSupabase } from '@/lib/supabaseAdmin'
import { verifyWebhookSignature } from '@/lib/razorpay'

/*
| Razorpay calls this by itself after a payment (even if the owner closed the browser).
| Dashboard > Settings > Webhooks > URL: https://YOUR-SITE/api/razorpay/webhook, events: payment.captured, order.paid
*/
export async function POST(req: NextRequest) {
  const raw = await req.text() // the signature is over the RAW text, so read it before any JSON.parse
  if (!(await verifyWebhookSignature(raw, req.headers.get('x-razorpay-signature') ?? ''))) {
    return NextResponse.json({ error: 'bad signature' }, { status: 400 })
  }

  let event: any
  try { event = JSON.parse(raw) } catch { return NextResponse.json({ ok: true }) }
  if (event?.event !== 'payment.captured' && event?.event !== 'order.paid') return NextResponse.json({ ok: true }) // not for us

  const pay = event?.payload?.payment?.entity
  const orderId: string | undefined = pay?.order_id ?? event?.payload?.order?.entity?.id
  const paymentId: string | undefined = pay?.id
  if (!orderId || !paymentId) return NextResponse.json({ ok: true })

  const sb = getAdminSupabase()
  if (!sb) return NextResponse.json({ error: 'not set up' }, { status: 503 })

  const { error } = await sb.rpc('plan_order_paid', { p_razorpay_order_id: orderId, p_razorpay_payment_id: paymentId })
  // an order that is not ours (for example another product on the same Razorpay account): say OK so Razorpay stops retrying
  if (error && /Unknown Razorpay order/i.test(error.message)) return NextResponse.json({ ok: true })
  // a real failure: answer 500 so Razorpay retries later
  if (error) return NextResponse.json({ error: 'try again' }, { status: 500 })
  return NextResponse.json({ ok: true })
}
