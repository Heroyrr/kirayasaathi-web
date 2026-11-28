/*
| Razorpay helpers. No SDK is used on purpose: the website runs on Cloudflare Workers, so we call the
| Razorpay REST API with fetch and check signatures with the Web Crypto API.
| Secrets (set in Cloudflare, never NEXT_PUBLIC_): RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET
*/
export function razorpayKeys() {
  const keyId = process.env.RAZORPAY_KEY_ID ?? ''
  const keySecret = process.env.RAZORPAY_KEY_SECRET ?? ''
  if (!keyId || !keySecret) return null
  return { keyId, keySecret }
}

const enc = new TextEncoder()

async function hmacHex(secret: string, message: string) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(message))
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, '0')).join('')
}

// compare two strings without stopping at the first difference
function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

/** The browser gives us order id + payment id + signature after paying. Only Razorpay + our secret can make a valid one. */
export async function verifyCheckoutSignature(orderId: string, paymentId: string, signature: string) {
  const k = razorpayKeys()
  if (!k || !orderId || !paymentId || !signature) return false
  return safeEqual(await hmacHex(k.keySecret, `${orderId}|${paymentId}`), signature)
}

/** Webhook: signature is HMAC-SHA256 of the RAW body with the webhook secret (header X-Razorpay-Signature). */
export async function verifyWebhookSignature(rawBody: string, signature: string) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET ?? ''
  if (!secret || !signature) return false
  return safeEqual(await hmacHex(secret, rawBody), signature)
}

export async function createRazorpayOrder(args: { amountPaise: number; receipt: string; notes?: Record<string, string> }) {
  const k = razorpayKeys()
  if (!k) throw new Error('Razorpay keys are not set')
  const res = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Basic ' + btoa(`${k.keyId}:${k.keySecret}`) },
    body: JSON.stringify({ amount: args.amountPaise, currency: 'INR', receipt: args.receipt.slice(0, 40), notes: args.notes ?? {} }),
  })
  const data = (await res.json().catch(() => ({}))) as { id?: string; error?: { description?: string } }
  if (!res.ok || !data.id) throw new Error(data.error?.description ?? `Razorpay order failed (${res.status})`)
  return data.id
}
