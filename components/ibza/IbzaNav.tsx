'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import IbzaThemeToggle from './IbzaThemeToggle'

const LINKS = [
  { href: '#services', label: 'Skillset' },
  { href: '#archive', label: 'Archive' },
  { href: '/dossier', label: 'Dossier', isPage: true },
  { href: '#ecosystem', label: 'Ecosystem' },
  { href: '#profile', label: 'Operator' },
  { href: '#contact', label: 'Contact' },
]

export default function IbzaNav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed left-0 top-0 z-50 w-full px-3 pt-3 sm:px-6 sm:pt-5">
      <div className="mx-auto max-w-7xl">
        <div
          className={`ibza-nav-shell flex items-center justify-between rounded-full px-3 py-2.5 sm:px-4 sm:py-3 ${
            scrolled ? 'is-scrolled' : ''
          }`}
        >
          <a href="#top" className="flex min-w-0 items-center gap-3" aria-label="@iBzA — TheLaraib home">
              <span className="ibza-nav-logo-shell relative grid h-12 w-12 shrink-0 place-items-center sm:h-14 sm:w-14">
                <Image
                  src="/brand/ibza-icon.svg"
                  alt=""
                  width={56}
                  height={56}
                  priority
                  className="h-12 w-12 sm:h-14 sm:w-14"
                />
              </span>
            <span className="flex min-w-0 flex-col leading-none">
              <span className="ibza-mono text-xl font-black tracking-[-0.06em] text-[var(--ibza-text)] sm:text-2xl">
                <span className="ibza-glow-amber">@</span>iBzA
              </span>
              <span className="ibza-mono mt-0.5 text-[9px] font-bold uppercase tracking-[0.28em] text-[var(--ibza-text-dim)] sm:text-[10px]">
                TheLaraib Official
              </span>
            </span>
          </a>

          <nav className="ibza-nav-links hidden items-center gap-1.5 md:flex">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="ibza-nav-link">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <IbzaThemeToggle />
            <a
              href="#contact"
              className="ibza-nav-cta inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[11px] font-black uppercase tracking-[0.18em]"
            >
              Start Project
            </a>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <IbzaThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="ibza-menu-button relative flex h-11 w-11 items-center justify-center"
            >
              <div className="relative h-5 w-5">
                <span
                  className={`absolute left-0 h-[2px] w-5 rounded bg-current transition-all duration-300 ${
                    open ? 'top-[9px] rotate-45' : 'top-1'
                  }`}
                />
                <span
                  className={`absolute left-0 top-[9px] h-[2px] w-5 rounded bg-current transition-all duration-300 ${
                    open ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`absolute left-0 h-[2px] w-5 rounded bg-current transition-all duration-300 ${
                    open ? 'top-[9px] -rotate-45' : 'top-[17px]'
                  }`}
                />
              </div>
            </button>
          </div>
        </div>

        {open && (
          <div className="ibza-mobile-menu mt-2 rounded-3xl p-2 md:hidden">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="ibza-nav-link ibza-mobile-link"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="ibza-nav-cta mt-1 flex items-center justify-center px-5 py-3 text-[11px] font-black uppercase tracking-[0.18em]"
            >
              Start Project
            </a>
          </div>
        )}
      </div>
    </div>
  )
}