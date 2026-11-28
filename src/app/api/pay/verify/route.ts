import { NextResponse, type NextRequest } from 'next/server'
import { limited } from '@/lib/rateLimit'
import { getAdminSupabase } from '@/lib/supabaseAdmin'
import { verifyCheckoutSignature } from '@/lib/razorpay'

/** Razorpay Checkout finished in the browser. We do NOT trust the browser: the signature is checked here first. */
export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  if (limited(ip, 20)) return NextResponse.json({ error: 'Too many tries.' }, { status: 429 })

  let b: { token?: string; razorpay_order_id?: string; razorpay_payment_id?: string; razorpay_signature?: string }
  try { b = await req.json() } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }) }
  const token = String(b.token ?? '')
  const orderId = String(b.razorpay_order_id ?? '')
  const paymentId = String(b.razorpay_payment_id ?? '')

  const sb = getAdminSupabase()
  if (!sb) return NextResponse.json({ error: 'Server is not set up.' }, { status: 503 })

  const { data: o } = await sb.from('plan_orders').select('razorpay_order_id').eq('token', token).maybeSingle()
  if (!o || !o.razorpay_order_id || o.razorpay_order_id !== orderId) {
    return NextResponse.json({ error: 'This payment does not match the link.' }, { status: 400 })
  }
  if (!(await verifyCheckoutSignature(orderId, paymentId, String(b.razorpay_signature ?? '')))) {
    return NextResponse.json({ error: 'Payment could not be verified.' }, { status: 400 })
  }

  const { error } = await sb.rpc('plan_order_paid', { p_razorpay_order_id: orderId, p_razorpay_payment_id: paymentId })
  if (error) {
    // Money is taken but the plan did not update right now. The webhook will retry it; tell the owner to wait.
    return NextResponse.json({ error: 'Payment received, but the plan is still updating. Please check the app in a few minutes.' }, { status: 500 })
  }
  return NextResponse.json({ ok: true })
}
