import { NextResponse, type NextRequest } from 'next/server'
import { limited } from '@/lib/rateLimit'
import { getAdminSupabase } from '@/lib/supabaseAdmin'
import { createRazorpayOrder, razorpayKeys } from '@/lib/razorpay'

/** The pay page calls this when the owner taps "Pay". It makes (or reuses) the Razorpay order for this link. */
export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  if (limited(ip, 20)) return NextResponse.json({ error: 'Too many tries. Please wait a few minutes.' }, { status: 429 })

  let body: { token?: string }
  try { body = await req.json() } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }) }
  const token = String(body.token ?? '').trim()
  if (!/^[a-f0-9]{64}$/.test(token)) return NextResponse.json({ error: 'This payment link is not valid. Please open it again from the app.' }, { status: 400 })

  const keys = razorpayKeys()
  const sb = getAdminSupabase()
  if (!keys || !sb) return NextResponse.json({ error: 'Payments are not set up yet. Please contact support.' }, { status: 503 })

  const { data: o } = await sb.from('plan_orders')
    .select('id, user_id, plan, cycle, amount_paise, status, razorpay_order_id, expires_at')
    .eq('token', token).maybeSingle()
  if (!o) return NextResponse.json({ error: 'This payment link is not valid. Please open it again from the app.' }, { status: 404 })
  if (o.status === 'paid') return NextResponse.json({ paid: true })
  if (new Date(o.expires_at).getTime() < Date.now()) {
    return NextResponse.json({ error: 'This payment link has expired. Please go back to the app and tap Pay again.' }, { status: 410 })
  }

  const [{ data: plan }, { data: user }] = await Promise.all([
    sb.from('plans').select('name').eq('id', o.plan).maybeSingle(),
    sb.from('users').select('name, phone, email').eq('id', o.user_id).maybeSingle(),
  ])

  let razorpayOrderId = o.razorpay_order_id as string | null
  try {
    if (!razorpayOrderId) {
      razorpayOrderId = await createRazorpayOrder({
        amountPaise: o.amount_paise,
        receipt: o.id,
        notes: { plan_order_id: o.id, plan: o.plan, cycle: o.cycle, user_id: String(o.user_id) },
      })
      await sb.from('plan_orders').update({ razorpay_order_id: razorpayOrderId }).eq('id', o.id)
    }
  } catch {
    return NextResponse.json({ error: 'We could not start the payment. Please try again in a minute.' }, { status: 502 })
  }

  return NextResponse.json({
    keyId: keys.keyId,
    orderId: razorpayOrderId,
    amount: o.amount_paise,
    description: `${plan?.name ?? o.plan} plan · ${o.cycle === 'y' ? '1 year' : '1 month'}`,
    prefill: { name: user?.name ?? '', email: user?.email ?? '', contact: user?.phone ? `+91${user.phone}` : '' },
  })
}
