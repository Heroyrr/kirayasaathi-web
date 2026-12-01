'use client'
import { useEffect } from 'react'

/** adds the "hasbar" class to the page while the sticky enquiry bar is on screen (keeps footer and owner pill clear of it) */
export default function BodyFlag() {
  useEffect(() => {
    document.body.classList.add('hasbar')
    return () => document.body.classList.remove('hasbar')
  }, [])
  return null
}
