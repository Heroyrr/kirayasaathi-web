'use client'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useSendEnquiryMutation } from '@/store/api'
import { Spinner } from './Skeletons'

const FRIENDLY: Record<string, string> = {
  TOO_MANY: 'Too many enquiries from this number. Please try again after some time.',
  NOT_LIVE: 'This property is not available now.',
  E_VALIDATION: 'Please check the details you entered.',
}

export default function EnquiryModal({ property, onClose }: { property: { id: number; name: string }; onClose: () => void }) {
  const [send, { isLoading }] = useSendEnquiryMutation()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [err, setErr] = useState('')
  const [done, setDone] = useState(false)
  const first = useRef<HTMLInputElement>(null)

  useEffect(() => { first.current?.focus() }, [])

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && !isLoading && onClose()
    document.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose, isLoading])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isLoading) return
    const ph = phone.replace(/\D/g, '')
    if (!name.trim()) return setErr('Enter your name.')
    if (!/^[6-9]\d{9}$/.test(ph)) return setErr('Enter a valid 10-digit mobile number starting with 6 to 9.')
    setErr('')
    const r = await send({ property_id: property.id, name: name.trim(), phone: ph, message: message.trim() || undefined })
    if ('error' in r && r.error) {
      const er = r.error as { code?: string; message?: string }
      setErr(FRIENDLY[er.code ?? ''] ?? er.message ?? 'Could not send. Please try again.')
      return
    }
    setDone(true)
  }

  if (typeof document === 'undefined') return null

  // Rendered into document.body (portal) so it is ALWAYS centered on the screen.
  // Inside a card it was trapped by the card's transform/overflow and showed above the card.
  return createPortal(
    <div className="ov on" role="dialog" aria-modal="true" aria-label={`Enquire about ${property.name}`}
         onClick={(e) => e.stopPropagation()}
         onMouseDown={(e) => { if (e.target === e.currentTarget && !isLoading) onClose() }}>
      <div className="md">
        {done ? (
          <div className="ok">
            <svg viewBox="0 0 80 80" width="72" height="72" aria-hidden="true">
              <circle cx="40" cy="40" r="34" fill="none" stroke="#2e8b57" strokeWidth="5" />
              <path d="M24 41l12 12 21-24" fill="none" stroke="#2e8b57" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <h3>Enquiry sent</h3>
            <p className="lo">The owner will call you soon on {phone.replace(/\D/g, '')}.</p>
            <button className="go" onClick={onClose}>Done</button>
          </div>
        ) : (
          <form noValidate onSubmit={submit}>
            <h3>Enquire about {property.name}</h3>
            <p className="lo">The owner will call you. Your number is shared with this owner only.</p>
            <div className="fm">
            <input ref={first} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="name" maxLength={80} disabled={isLoading} />
            <input value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="10-digit mobile number" inputMode="numeric" autoComplete="tel" disabled={isLoading} />
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={2} placeholder="Message (optional)" maxLength={500} disabled={isLoading} />
            {err && <div className="er" role="alert">{err}</div>}
            <button className="go" type="submit" disabled={isLoading}>{isLoading ? <><Spinner size="sm" /> Sending…</> : 'Send enquiry'}</button>
            <button className="rs" type="button" onClick={onClose} disabled={isLoading}>Cancel</button>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body,
  )
}
