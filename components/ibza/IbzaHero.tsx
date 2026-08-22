'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { brand } from '../../data/ibza'
import Ibza3DOrbit from './Ibza3DOrbit'

export default function IbzaHero() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault()
    if (typeof window !== 'undefined') {
      const el = document.getElementById(targetId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        window.history.pushState(null, '', `#${targetId}`)
      }
    }
  }

  return (
    <section className="ibza-scanlines relative flex min-h-[100svh] items-center overflow-hidden px-5 pt-28 pb-16 sm:px-8">
      {/* backdrop layers */}
      <div className="ibza-grid-bg absolute inset-0" />
      <div className="pointer-events-none absolute -left-32 top-10 h-[28rem] w-[28rem] rounded-full bg-[var(--ibza-amber)] opacity-[0.10] blur-[140px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[30rem] w-[30rem] rounded-full bg-[var(--ibza-teal)] opacity-[0.08] blur-[150px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--ibza-line)] opacity-30" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--ibza-line-strong)] opacity-15" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.12fr_0.88fr]">
        {/* LEFT — text */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <span className="ibza-chip inline-flex items-center gap-2">
              <span className="ibza-rec" /> REC · {brand.caseId}
            </span>
            <span className="ibza-tag">3D BRAND UNIVERSE // OPERATOR DOSSIER</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="premium-heading max-w-5xl text-[13vw] leading-[0.82] text-white sm:text-7xl lg:text-[7.7rem]"
          >
            <span className="block">{brand.operator}</span>
            <span className="block ibza-glow-amber">/ @iBzA</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-7 max-w-2xl text-base leading-8 text-[var(--ibza-text-dim)] sm:text-lg"
          >
            Building premium digital universes where brand, code, and creativity meet.
            {brand.tagline} Based in {brand.location}.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent('Hi Laraib! I am on @iBzA and want to initiate a project discussion.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="premium-cta group inline-flex items-center gap-2 rounded-full bg-emerald-500 px-7 py-3.5 text-[12px] font-black uppercase tracking-[0.2em] text-black transition hover:scale-[1.03]"
            >
              <span>⚡ WhatsApp Chat</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <Link
              href="/contact"
              className="premium-cta group inline-flex items-center gap-2 rounded-full bg-[var(--ibza-amber)] px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.2em] text-black transition hover:scale-[1.03]"
            >
              Initiate Transmission
            </Link>
            <Link
              href="/archive"
              className="premium-cta inline-flex items-center gap-2 rounded-full border border-[var(--ibza-line-strong)] px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-white/5"
            >
              Open Archive
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3"
          >
            <span className="ibza-tag inline-flex items-center gap-2 text-[var(--ibza-teal)]">
              <span className="ibza-ping"><span /><span /></span>
              {brand.status}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.55 }}
            className="mt-10 grid max-w-xl grid-cols-3 gap-3"
          >
            {[
              ['FULL-STACK', 'Web + App Systems'],
              ['BRAND', 'Identity + Strategy'],
              ['GROWTH', 'SEO + Funnels'],
            ].map(([label, value]) => (
              <div
                key={label}
                className="ibza-panel-strong group relative overflow-hidden rounded-2xl p-4 transition hover:border-[var(--ibza-line-strong)]"
              >
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[var(--ibza-amber)]/10 to-transparent opacity-0 transition group-hover:opacity-100" />
                <p className="ibza-mono text-[9px] uppercase tracking-[0.22em] text-[var(--ibza-text-faint)]">{label}</p>
                <p className="mt-2 text-sm font-semibold leading-5 text-white">{value}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.65 }}
            className="mt-5 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {[
              ['OFFICIAL', '@iBzA Universe'],
              ['BASED', brand.location],
              ['STATUS', 'Open to Work'],
              ['TRUST', 'Client Ready'],
            ].map(([label, value]) => (
              <div
                key={label}
                className="ibza-panel-strong rounded-2xl border p-4"
              >
                <p className="ibza-mono text-[9px] uppercase tracking-[0.22em] text-[var(--ibza-text-faint)]">{label}</p>
                <p className="mt-2 text-sm font-bold leading-5 text-white">{value}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — 3D premium card */}
        <motion.div
          initial={{ opacity: 0, y: 28, rotateY: -10 }}
          animate={{ opacity: 1, y: 0, rotateY: 0 }}
          transition={{ duration: 0.95, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="ibza-panel-strong ibza-frame relative mx-auto w-full max-w-xl rounded-[2rem] p-4"
        >
          <div className="mb-4 flex items-center justify-between px-1">
            <span className="ibza-tag">3D_CORE :: IBZA_ORBIT</span>
            <span className="ibza-rec" />
          </div>

          <Ibza3DOrbit />

          <div className="mt-4 grid grid-cols-2 gap-3 ibza-mono text-[11px]">
            <div className="rounded-xl border border-[var(--ibza-line)] px-3 py-3">
              <p className="text-[var(--ibza-text-faint)]">CLASS</p>
              <p className="mt-1 text-white">FULL-STACK</p>
            </div>
            <div className="rounded-xl border border-[var(--ibza-line)] px-3 py-3">
              <p className="text-[var(--ibza-text-faint)]">LEVEL</p>
              <p className="mt-1 text-white">FOUNDER</p>
            </div>
            <div className="rounded-xl border border-[var(--ibza-line)] px-3 py-3">
              <p className="text-[var(--ibza-text-faint)]">ORIGIN</p>
              <p className="mt-1 text-white">AURANGABAD</p>
            </div>
            <div className="rounded-xl border border-[var(--ibza-line)] px-3 py-3">
              <p className="text-[var(--ibza-text-faint)]">BASE</p>
              <p className="mt-1 text-white">NOIDA</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* scroll hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 ibza-tag flex items-center gap-2">
        <span className="h-8 w-[1px] bg-[var(--ibza-line-strong)]" /> SCROLL TO DECRYPT
      </div>
    </section>
  )
}