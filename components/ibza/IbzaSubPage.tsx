'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import IbzaCursor from './IbzaCursor'
import IbzaThemeToggle from './IbzaThemeToggle'
import PremiumBackground from './PremiumBackground'
import { brand } from '../../data/ibza'

const NAV_LINKS = [
  { href: '/services', label: 'Skillset' },
  { href: '/trading', label: 'FinTech & Trading' },
  { href: '/archive', label: 'Archive' },
  { href: '/dossier', label: 'Dossier' },
  { href: '/ecosystem', label: 'Ecosystem' },
  { href: '/app-os', label: 'App OS' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/contact', label: 'Contact' },
]

type Props = {
  code: string
  kicker: string
  title: string
  highlight?: string
  status: string
  children: React.ReactNode
}

// Universal Futuristic Shell for all dedicated pages across @iBzA Universe
export default function IbzaSubPage({ code, kicker, title, highlight, status, children }: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 15)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="ibza-scope relative min-h-screen overflow-x-hidden bg-[#090b10] text-[#e6e8ee]">
      <PremiumBackground />
      <IbzaCursor />

      {/* Top Header Navigation */}
      <header className="fixed left-0 top-0 z-50 w-full px-3 pt-3 sm:px-6 sm:pt-4">
        <div className="mx-auto max-w-7xl">
          <div
            className={`ibza-nav-shell flex items-center justify-between rounded-full px-4 py-2.5 sm:px-5 sm:py-3 transition-all duration-300 ${
              scrolled ? 'is-scrolled shadow-[0_10px_35px_rgba(0,0,0,0.6)]' : ''
            }`}
          >
            {/* Logo */}
            <Link
              href="/"
              className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap focus:outline-none"
              aria-label="Return to @iBzA Home"
            >
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-black/90 border border-[var(--ibza-amber)]/40 p-1 shadow-[0_0_20px_rgba(246,181,60,0.25)] transition-all duration-300 group-hover:scale-105 group-hover:border-[var(--ibza-amber)]">
                <Image
                  src="/apple-icon.png"
                  alt="Official @iBzA Logo"
                  width={40}
                  height={40}
                  priority
                  className="h-full w-full object-contain"
                />
              </span>
              <div className="flex flex-col justify-center leading-none shrink-0 select-none">
                <span className="ibza-mono text-lg font-black tracking-tight text-white flex items-center gap-0.5">
                  <span className="ibza-glow-amber">@</span>iBzA
                </span>
                <span className="ibza-mono mt-0.5 text-[9px] uppercase tracking-[0.2em] text-[var(--ibza-text-dim)] whitespace-nowrap">
                  TheLaraib Official
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden items-center gap-1 xl:flex">
              <Link
                href="/"
                className="rounded-full px-3 py-1.5 ibza-mono text-xs font-semibold text-[var(--ibza-text-dim)] transition hover:bg-white/5 hover:text-white"
              >
                Home
              </Link>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-3 py-1.5 ibza-mono text-xs font-semibold text-[var(--ibza-text-dim)] transition hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <IbzaThemeToggle />

              <a
                href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
                  `Hi Laraib! I am checking out @iBzA (${title}) and want to discuss a project.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1.5 text-xs font-bold text-emerald-400 hover:bg-emerald-500/20 transition"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>WhatsApp</span>
              </a>

              <Link
                href="/contact"
                className="ibza-nav-cta hidden md:inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-black uppercase tracking-[0.18em]"
              >
                Book Sprint
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-label={open ? 'Close menu' : 'Open menu'}
                className="ibza-menu-button relative flex h-10 w-10 items-center justify-center xl:hidden rounded-full border border-[var(--ibza-line)] bg-black/50 text-white"
              >
                <div className="relative h-4 w-4">
                  <span
                    className={`absolute left-0 h-[2px] w-4 rounded bg-current transition-all duration-300 ${
                      open ? 'top-[7px] rotate-45' : 'top-0.5'
                    }`}
                  />
                  <span
                    className={`absolute left-0 top-[7px] h-[2px] w-4 rounded bg-current transition-all duration-300 ${
                      open ? 'opacity-0' : 'opacity-100'
                    }`}
                  />
                  <span
                    className={`absolute left-0 h-[2px] w-4 rounded bg-current transition-all duration-300 ${
                      open ? 'top-[7px] -rotate-45' : 'top-[13.5px]'
                    }`}
                  />
                </div>
              </button>
            </div>
          </div>

          {/* Mobile Drawer Menu */}
          {open && (
            <>
              <button
                type="button"
                aria-label="Close mobile menu"
                className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md xl:hidden"
                onClick={() => setOpen(false)}
              />
              <div className="ibza-mobile-menu relative z-50 mt-2 rounded-3xl p-4 xl:hidden border border-[var(--ibza-line-strong)] bg-[#0d1017] shadow-2xl">
                <div className="grid grid-cols-2 gap-1.5 mb-3">
                  <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    className="rounded-xl border border-[var(--ibza-line)] bg-black/40 p-2.5 text-xs font-semibold text-white transition hover:border-[var(--ibza-amber)]"
                  >
                    🏠 Home
                  </Link>
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="rounded-xl border border-[var(--ibza-line)] bg-black/40 p-2.5 text-xs font-semibold text-slate-200 transition hover:border-[var(--ibza-amber)] hover:text-white"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
                <div className="flex gap-2">
                  <a
                    href={`https://wa.me/${brand.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 rounded-xl bg-emerald-500 py-3 text-center ibza-mono text-xs font-bold text-black"
                  >
                    ⚡ WhatsApp Direct
                  </a>
                  <Link
                    href="/contact"
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-xl bg-[var(--ibza-amber)] py-3 text-center ibza-mono text-xs font-bold text-black"
                  >
                    Transmit Brief →
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 px-5 pt-32 pb-24 sm:px-8">
        <div className="mx-auto max-w-6xl">
          {/* Breadcrumbs & Sector Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/"
                className="ibza-mono text-[11px] font-bold text-[var(--ibza-text-dim)] hover:text-[var(--ibza-amber)] transition"
              >
                UNIVERSE
              </Link>
              <span className="text-[var(--ibza-text-faint)]">/</span>
              <span className="ibza-chip">{code}</span>
              <span className="ibza-tag">{kicker}</span>
              <span className="ibza-tag inline-flex items-center gap-1.5 text-[var(--ibza-teal)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--ibza-teal)] animate-ping" />
                {status}
              </span>
            </div>

            <h1 className="ibza-display mt-5 text-4xl leading-[1.08] text-white sm:text-6xl lg:text-7xl">
              {title} {highlight && <span className="ibza-glow-amber">{highlight}</span>}
            </h1>
          </motion.div>

          {/* Subpage Injected Content */}
          <div className="mt-12">{children}</div>
        </div>
      </main>

      {/* Persistent Fast Footer */}
      <footer className="relative border-t border-[var(--ibza-line)] bg-black/60 px-6 py-12 text-center ibza-mono text-xs text-[var(--ibza-text-dim)]">
        <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white">@iBzA</span>
            <span>·</span>
            <span>Operator: {brand.fullName} ({brand.operator})</span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <a href={`mailto:${brand.email}`} className="hover:text-white transition">
              {brand.email}
            </a>
            <a href={brand.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
              GitHub
            </a>
            <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">
              WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
