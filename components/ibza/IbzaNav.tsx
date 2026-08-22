'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import IbzaThemeToggle from './IbzaThemeToggle'
import { brand } from '../../data/ibza'

const LINKS = [
  { href: '/services', label: 'Skillset' },
  { href: '/trading', label: 'FinTech & Trading' },
  { href: '/archive', label: 'Archive' },
  { href: '/dossier', label: 'Dossier' },
  { href: '/ecosystem', label: 'Ecosystem' },
  { href: '/app-os', label: 'App OS' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/contact', label: 'Contact' },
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
          className={`ibza-nav-shell flex items-center justify-between rounded-full px-3 py-2.5 sm:px-4 sm:py-3 transition-all duration-300 ${
            scrolled ? 'is-scrolled shadow-[0_10px_35px_rgba(0,0,0,0.6)]' : ''
          }`}
        >
          {/* Brand Logo */}
          <Link href="/" className="flex min-w-0 items-center gap-3 group" aria-label="@iBzA — TheLaraib Official">
            <span className="ibza-nav-logo-shell relative grid h-11 w-11 shrink-0 place-items-center sm:h-12 sm:w-12 rounded-full bg-black/80 border border-[var(--ibza-amber)]/40 p-1 shadow-[0_0_15px_rgba(246,181,60,0.2)]">
              <Image
                src="/images/iBzAthelaraib.png"
                alt="Official @iBzA TheLaraib Logo"
                width={48}
                height={48}
                priority
                className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </span>
            <span className="flex min-w-0 flex-col leading-none">
              <span className="ibza-mono text-xl font-black tracking-[-0.06em] text-[var(--ibza-text)] sm:text-2xl flex items-center">
                <span className="ibza-glow-amber">@</span>iBzA
              </span>
              <span className="ibza-mono mt-0.5 text-[9px] font-bold uppercase tracking-[0.28em] text-[var(--ibza-text-dim)] sm:text-[10px]">
                TheLaraib Official
              </span>
            </span>
          </Link>

          {/* Desktop Nav Links to Dedicated Pages */}
          <nav className="ibza-nav-links hidden items-center gap-1 xl:flex">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="ibza-nav-link text-xs font-semibold">
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Action Group */}
          <div className="hidden items-center gap-2.5 md:flex">
            <IbzaThemeToggle />

            <a
              href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
                `Hi Laraib! I am on @iBzA and would like to connect directly on WhatsApp.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1.5 text-xs font-bold text-emerald-400 hover:bg-emerald-500/20 transition"
              aria-label="Direct WhatsApp"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>WhatsApp</span>
            </a>

            <Link
              href="/contact"
              className="ibza-nav-cta inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[11px] font-black uppercase tracking-[0.18em]"
            >
              Start Project
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 xl:hidden">
            <IbzaThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="ibza-menu-button relative flex h-11 w-11 items-center justify-center rounded-full border border-[var(--ibza-line)] bg-black/60 text-white"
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

        {/* Mobile Menu Dropdown */}
        {open && (
          <>
            <button
              type="button"
              aria-label="Close mobile navigation backdrop"
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-md xl:hidden"
              onClick={() => setOpen(false)}
            />
            <div className="ibza-mobile-menu relative z-50 mt-2 rounded-3xl p-4 xl:hidden border border-[var(--ibza-line-strong)] bg-[#0c0e14] shadow-2xl">
              <div className="grid grid-cols-2 gap-1.5 mb-3">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-[var(--ibza-line)] bg-black/50 p-2.5 text-xs font-bold text-white transition hover:border-[var(--ibza-amber)]"
                >
                  🏠 Home Base
                </Link>
                {LINKS.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl border border-[var(--ibza-line)] bg-black/40 p-2.5 text-xs font-semibold text-slate-200 transition hover:border-[var(--ibza-amber)] hover:text-white"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
              <div className="flex gap-2">
                <a
                  href={`https://wa.me/${brand.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-2xl bg-emerald-500 py-3 text-center ibza-mono text-xs font-black uppercase tracking-wider text-black"
                >
                  ⚡ Direct WhatsApp
                </a>
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-2xl bg-[var(--ibza-amber)] py-3 text-center ibza-mono text-xs font-black uppercase tracking-wider text-black"
                >
                  Brief Project →
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
