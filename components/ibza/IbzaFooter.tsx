'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { brand } from '../../data/ibza'

export default function IbzaFooter() {
  return (
    <footer className="relative border-t border-[var(--ibza-line)] px-5 pt-20 pb-10 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Mastermind feature */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]"
        >
          {/* Portrait */}
          <div className="relative mx-auto w-full max-w-xs">
            <div className="ibza-frame relative overflow-hidden rounded-[1.75rem] border border-[var(--ibza-line-strong)]">
              <div className="relative aspect-[3/4] bg-black/40">
                <Image
                  src="/images/LaRaiBB.png"
                  alt={`${brand.fullName} — the mastermind behind iBzA`}
                  fill
                  sizes="(max-width: 768px) 100vw, 320px"
                  className="object-cover transition duration-700 hover:scale-105"
                  style={{ objectPosition: 'center top' }}
                />
                {/* cinematic gradient + tint */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--ibza-void)] via-transparent to-transparent" />
                <div className="pointer-events-none absolute inset-0 mix-blend-overlay" style={{ background: 'radial-gradient(circle at 50% 30%, rgba(246,181,60,0.18), transparent 60%)' }} />
              </div>

              {/* nameplate */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="ibza-tag">// THE</p>
                <p className="ibza-display text-2xl ibza-glow-amber">MASTERMIND</p>
              </div>
            </div>

            <a
              href="/resume.pdf"
              download
              className="ibza-mono mt-5 flex w-full items-center justify-center rounded-full border border-[var(--ibza-line-strong)] bg-[var(--ibza-amber)] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-black transition hover:scale-105"
            >
              Download CV
            </a>

            {/* gold accent ring */}
            <div className="pointer-events-none absolute -inset-3 -z-10 rounded-[2rem] opacity-40" style={{ background: 'radial-gradient(circle, var(--ibza-amber-soft), transparent 70%)' }} />
          </div>

          {/* Statement */}
          <div>
            <p className="ibza-tag">CASE FILE: {brand.caseId} · ARCHITECT</p>
            <h2 className="ibza-display mt-4 text-3xl text-[var(--ibza-text)] sm:text-5xl">
              {brand.operator}
            </h2>
            <p className="mt-3 ibza-mono text-sm text-[var(--ibza-amber)]">{brand.fullName}</p>

            <p className="mt-6 max-w-xl text-base leading-8 text-[var(--ibza-text-dim)]">
              The mind behind every line of code, every brand decision, and every
              product in the {brand.name} universe. Built from {brand.origin}, operating
              from {brand.location} — one operator, full ownership, relentless execution.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent('Hi Laraib! I want to collaborate with you.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ibza-mono rounded-full bg-emerald-500 px-6 py-3 text-[11px] font-black uppercase tracking-[0.2em] text-black transition hover:scale-105"
              >
                ⚡ WhatsApp: {brand.phoneFormatted}
              </a>
              <a
                href={`mailto:${brand.email}`}
                className="ibza-mono rounded-full bg-[var(--ibza-amber)] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-black transition hover:scale-105"
              >
                {brand.email}
              </a>
              <a
                href={brand.github}
                target="_blank"
                rel="noopener noreferrer"
                className="ibza-mono rounded-full border border-[var(--ibza-line-strong)] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--ibza-text)] transition hover:bg-[var(--ibza-hover)]"
              >
                GitHub ↗
              </a>
              <a
                href={brand.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="ibza-mono rounded-full border border-[var(--ibza-line-strong)] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--ibza-text)] transition hover:bg-[var(--ibza-hover)]"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </motion.div>

        {/* Multi-Page Navigation Grid */}
        <div className="mt-16 border-t border-[var(--ibza-line)] pt-10">
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
            <div>
              <p className="ibza-mono text-xs font-bold text-white uppercase tracking-wider mb-3">
                // UNIVERSE SECTORS
              </p>
              <ul className="space-y-2 ibza-mono text-xs text-[var(--ibza-text-dim)]">
                <li>
                  <a href="/dossier" className="hover:text-[var(--ibza-amber)] transition">
                    › Mastermind Dossier
                  </a>
                </li>
                <li>
                  <a href="/services" className="hover:text-[var(--ibza-amber)] transition">
                    › Operational Skillset
                  </a>
                </li>
                <li>
                  <a href="/trading" className="hover:text-[var(--ibza-amber)] transition">
                    › FinTech & Trading Hub
                  </a>
                </li>
                <li>
                  <a href="/archive" className="hover:text-[var(--ibza-amber)] transition">
                    › Mission Archive Vault
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="ibza-mono text-xs font-bold text-white uppercase tracking-wider mb-3">
                // PLATFORMS & TIERS
              </p>
              <ul className="space-y-2 ibza-mono text-xs text-[var(--ibza-text-dim)]">
                <li>
                  <a href="/ecosystem" className="hover:text-[var(--ibza-amber)] transition">
                    › 5 Product Verticals
                  </a>
                </li>
                <li>
                  <a href="/app-os" className="hover:text-[var(--ibza-amber)] transition">
                    › Universe OS Flagship
                  </a>
                </li>
                <li>
                  <a href="/pricing" className="hover:text-[var(--ibza-amber)] transition">
                    › Pricing & Architecture
                  </a>
                </li>
                <li>
                  <a href="/contact" className="hover:text-[var(--ibza-amber)] transition">
                    › Direct Transmission Hub
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="ibza-mono text-xs font-bold text-white uppercase tracking-wider mb-3">
                // VENTURES & APPS
              </p>
              <ul className="space-y-2 ibza-mono text-xs text-[var(--ibza-text-dim)]">
                <li>
                  <a href="/ibza-studio" className="hover:text-[var(--ibza-amber)] transition">
                    › @iBzA Studio
                  </a>
                </li>
                <li>
                  <a href="/ibza-story" className="hover:text-[var(--ibza-amber)] transition">
                    › @iBzA Story Media
                  </a>
                </li>
                <li>
                  <a href="/ibza-flying-buds" className="hover:text-[var(--ibza-amber)] transition">
                    › @iBzA Flying Buds (Game)
                  </a>
                </li>
                <li>
                  <a href="/ibza-cycle" className="hover:text-[var(--ibza-amber)] transition">
                    › @iBzA Cycle Hardware
                  </a>
                </li>
                <li>
                  <a href="/ibza-drink" className="hover:text-[var(--ibza-amber)] transition">
                    › @iBzA Drink Hydration
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="ibza-mono text-xs font-bold text-white uppercase tracking-wider mb-3">
                // CONNECT DIRECT
              </p>
              <ul className="space-y-2 ibza-mono text-xs text-[var(--ibza-text-dim)]">
                <li>
                  <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-emerald-400 font-bold hover:underline">
                    ⚡ WhatsApp ({brand.phoneFormatted})
                  </a>
                </li>
                <li>
                  <a href={`mailto:${brand.email}`} className="text-[var(--ibza-amber)] hover:underline">
                    ✉️ {brand.email}
                  </a>
                </li>
                <li>
                  <a href={brand.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                    GitHub: Laraib207 ↗
                  </a>
                </li>
                <li>
                  <a href={brand.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                    LinkedIn: Laraib Siddiqui ↗
                  </a>
                </li>
                <li>
                  <a href={brand.telegram} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                    Telegram: @thelaraib ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[var(--ibza-line)] pt-8 sm:flex-row">
          <p className="ibza-tag">© 2026 {brand.name} · {brand.operator}</p>
          <p className="ibza-tag">{brand.acronym}</p>
          <p className="ibza-tag">{brand.location} → WORLDWIDE</p>
        </div>
      </div>
    </footer>
  )
}
