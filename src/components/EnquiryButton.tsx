'use client'
import { useState } from 'react'
import EnquiryModal from './EnquiryModal'

/** opens the enquiry form. Used on the property page (button + sticky mobile bar). */
export default function EnquiryButton({ property, className = 'go', children = 'Send enquiry to owner' }: {
  property: { id: number; name: string }; className?: string; children?: React.ReactNode
}) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button className={className} onClick={() => setOpen(true)}>{children}</button>
      {open && <EnquiryModal property={property} onClose={() => setOpen(false)} />}
    </>
  )
}
