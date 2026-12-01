'use client'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { SITE } from '@/lib/config'
import AndroidIcon from './AndroidIcon'
import { NavLink } from './NavLoader'
import ThemeToggle from './ThemeToggle'

/** Same header as the preview: logo + name, [Find a room | I'm an owner] switch, Blog, Owner pricing, theme, Download app, menu. */
export default function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const top = useRef<HTMLElement>(null)
  const owner = pathname.startsWith('/for-owners')

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    if (open && top.current) top.current.style.setProperty('--hh', top.current.getBoundingClientRect().bottom + 'px')
  }, [open])

  const Aud = () => (
    <div className="aud">
      <NavLink href="/" className={owner ? '' : 'on'}>🔍 Find a room</NavLink>
      <NavLink href="/for-owners" className={owner ? 'on' : ''}>🏢 I&apos;m an owner</NavLink>
    </div>
  )

  return (
    <>
      <div className={`scrim${open ? ' on' : ''}`} onClick={() => setOpen(false)} />
      <header className="top" ref={top}>
        <div className="wrap">
          <NavLink href="/" className="brand" aria-label={`${SITE.ownerApp} home`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt={`${SITE.ownerApp} logo`} width={42} height={42} />
            <span><b>{SITE.ownerApp}</b></span>
          </NavLink>
          <nav className={`nav${open ? ' on' : ''}`} id="nav" aria-label="Main">
            <Aud />
            <NavLink href="/blog">Blog</NavLink>
            <NavLink href="/for-owners#o-pricing">Owner pricing</NavLink>
          </nav>
          <div className="tr">
            <ThemeToggle />
            <NavLink href="/download" className="dlp" aria-label="Download Android app"><AndroidIcon size={20} /><span className="dt">Download app</span></NavLink>
            <button className="mb" id="mb" aria-label="Menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
          </div>
        </div>
        <div className="audbar">
          <div className="wrap">
            <Aud />
            <NavLink href="/download" className="dlp" aria-label="Download Android app"><AndroidIcon size={20} />App</NavLink>
          </div>
        </div>
      </header>
    </>
  )
}
