'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { brand } from '../../data/ibza'
import Ibza3DOrbit from './Ibza3DOrbit'

export default function IbzaHero() {
  return (
    <section className="ibza-scanlines relative flex min-h-[100svh] items-center overflow-hidden px-4 pt-24 pb-12 sm:px-8 sm:pt-28 sm:pb-16">
      {/* backdrop layers */}
      <div className="ibza-grid-bg absolute inset-0" />
      <div className="pointer-events-none absolute -left-32 top-10 h-[28rem] w-[28rem] rounded-full bg-[var(--ibza-amber)] opacity-[0.10] blur-[140px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[30rem] w-[30rem] rounded-full bg-[var(--ibza-teal)] opacity-[0.08] blur-[150px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--ibza-line)] opacity-30" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--ibza-line-strong)] opacity-15" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        {/* LEFT — text */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-5 flex flex-wrap items-center gap-2.5"
          >
            {/* Operator Live Profile Capsule with authentic photo */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--ibza-line-strong)] bg-black/60 p-1 pr-3 backdrop-blur-md">
              <div className="relative h-7 w-7 overflow-hidden rounded-full border border-[var(--ibza-amber)]/60">
                <Image
                  src="/images/lb1.jpeg"
                  alt="Laraib Siddiqui"
                  width={28}
                  height={28}
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="ibza-mono text-[10px] font-bold tracking-wider text-white">
                THELARAIB <span className="text-[var(--ibza-amber)]">· LIVE</span>
              </span>
            </div>

            <span className="ibza-chip inline-flex items-center gap-1.5 text-[10px]">
              <span className="ibza-rec" /> {brand.caseId}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="premium-heading max-w-5xl text-[12vw] sm:text-6xl md:text-7xl lg:text-[6.8rem] font-black leading-[0.88] tracking-tight text-white"
          >
            <span className="block">{brand.operator}</span>
            <span className="block ibza-glow-amber">/ @iBzA</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-6 max-w-2xl text-sm leading-relaxed text-[var(--ibza-text-dim)] sm:text-base md:text-lg"
          >
            Building premium digital universes where brand, code, and creativity meet.
            {brand.tagline} Based in {brand.location}.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/ibza-studio"
              className="premium-cta group relative inline-flex items-center gap-2 rounded-full border-2 border-[var(--ibza-amber)] bg-gradient-to-r from-[var(--ibza-amber)] via-amber-300 to-[var(--ibza-amber)] px-6 py-3 text-[11px] font-black uppercase tracking-[0.18em] text-black transition hover:scale-105 shadow-[0_0_25px_rgba(246,181,60,0.45)]"
            >
              <span className="text-sm">👑</span>
              <span>ENTER STUDIO</span>
              <span className="rounded bg-black/20 px-1.5 py-0.5 text-[8px] font-mono font-bold">4K</span>
            </Link>
            <a
              href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent('Hi Laraib! I am on @iBzA and want to initiate a project discussion.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="premium-cta group inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-[11px] font-black uppercase tracking-[0.18em] text-black transition hover:scale-[1.03]"
            >
              <span>⚡ WhatsApp</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <Link
              href="/archive"
              className="premium-cta inline-flex items-center gap-2 rounded-full border border-[var(--ibza-line-strong)] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-white/10"
            >
              View Archive
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs"
          >
            <span className="ibza-tag inline-flex items-center gap-2 text-[var(--ibza-teal)]">
              <span className="ibza-ping"><span /><span /></span>
              {brand.status}
            </span>
            <span className="ibza-mono text-[10px] text-[var(--ibza-text-faint)]">
              AVAILABLE FOR SELECT COMMISSIONS
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.55 }}
            className="mt-8 grid max-w-xl grid-cols-3 gap-2.5 sm:gap-3"
          >
            {[
              ['FULL-STACK', 'Web + App Systems'],
              ['BRAND', 'Identity + Strategy'],
              ['GROWTH', 'SEO + Funnels'],
            ].map(([label, value]) => (
              <div
                key={label}
                className="ibza-panel-strong group relative overflow-hidden rounded-2xl p-3 sm:p-4 transition hover:border-[var(--ibza-line-strong)]"
              >
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[var(--ibza-amber)]/10 to-transparent opacity-0 transition group-hover:opacity-100" />
                <p className="ibza-mono text-[8px] sm:text-[9px] uppercase tracking-[0.2em] text-[var(--ibza-text-faint)]">{label}</p>
                <p className="mt-1 sm:mt-2 text-xs sm:text-sm font-semibold leading-tight text-white">{value}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — 3D premium card */}
        <motion.div
          initial={{ opacity: 0, y: 28, rotateY: -10 }}
          animate={{ opacity: 1, y: 0, rotateY: 0 }}
          transition={{ duration: 0.95, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="ibza-panel-strong ibza-frame relative mx-auto w-full max-w-xl rounded-[2rem] p-3 sm:p-4"
        >
          <div className="mb-3 flex items-center justify-between px-1">
            <span className="ibza-tag text-[10px]">3D_CORE :: IBZA_ORBIT</span>
            <span className="ibza-rec" />
          </div>

          <Ibza3DOrbit />

          <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 ibza-mono text-[10px]">
            <div className="rounded-xl border border-[var(--ibza-line)] p-2.5 text-center">
              <p className="text-[var(--ibza-text-faint)] text-[8px]">CLASS</p>
              <p className="mt-0.5 font-bold text-white">FULL-STACK</p>
            </div>
            <div className="rounded-xl border border-[var(--ibza-line)] p-2.5 text-center">
              <p className="text-[var(--ibza-text-faint)] text-[8px]">LEVEL</p>
              <p className="mt-0.5 font-bold text-white">FOUNDER</p>
            </div>
            <div className="rounded-xl border border-[var(--ibza-line)] p-2.5 text-center">
              <p className="text-[var(--ibza-text-faint)] text-[8px]">ORIGIN</p>
              <p className="mt-0.5 font-bold text-white">AURANGABAD</p>
            </div>
            <div className="rounded-xl border border-[var(--ibza-line)] p-2.5 text-center">
              <p className="text-[var(--ibza-text-faint)] text-[8px]">BASE</p>
              <p className="mt-0.5 font-bold text-white">NOIDA</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* scroll hint */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 ibza-tag hidden sm:flex items-center gap-2">
        <span className="h-6 w-[1px] bg-[var(--ibza-line-strong)]" /> SCROLL TO EXPLORE
      </div>
    </section>
  )
}