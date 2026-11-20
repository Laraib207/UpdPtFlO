'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { brand, skills, timeline, stats } from '../../data/ibza'

export default function IbzaProfile() {
  return (
    <section id="profile" className="relative px-4 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <span className="ibza-tag">CASE FILE: {brand.caseId} · SUBJECT PROFILE</span>
            <h2 className="ibza-display mt-2 text-3xl sm:text-5xl lg:text-6xl text-white">
              The <span className="ibza-glow-amber">Operator</span>
            </h2>
          </div>
          <Link
            href="/dossier"
            className="ibza-mono inline-flex items-center gap-2 self-start rounded-full border border-[var(--ibza-amber)]/40 bg-[var(--ibza-amber)]/10 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--ibza-amber)] transition hover:bg-[var(--ibza-amber)] hover:text-black"
          >
            <span>Complete Dossier & Gallery</span>
            <span>→</span>
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          {/* LEFT — portrait + statement + stats */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="ibza-panel rounded-3xl p-6 sm:p-8"
          >
            <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-[var(--ibza-line)]">
              <div className="relative h-28 w-28 sm:h-32 sm:w-32 shrink-0 overflow-hidden rounded-2xl border-2 border-[var(--ibza-amber)]/80 shadow-[0_0_25px_rgba(246,181,60,0.25)]">
                <Image
                  src="/images/lb1.jpeg"
                  alt={brand.fullName}
                  fill
                  className="object-cover object-top transition duration-500 hover:scale-105"
                />
                <div className="absolute bottom-1 right-1 rounded bg-black/80 px-1.5 py-0.5 text-[8px] font-bold text-[var(--ibza-amber)] ibza-mono">
                  VERIFIED
                </div>
              </div>
              <div className="text-center sm:text-left">
                <p className="ibza-tag ibza-glow-amber">// COMPETENCE ANALYSIS [READ ONLY]</p>
                <h3 className="ibza-mono text-xl sm:text-2xl font-bold text-white mt-1">{brand.fullName}</h3>
                <p className="ibza-mono text-xs text-[var(--ibza-teal)] mt-0.5">{brand.acronym} · {brand.location}</p>
                <div className="mt-2 flex flex-wrap justify-center sm:justify-start gap-1.5">
                  <span className="ibza-chip text-[9px]">FULL-STACK</span>
                  <span className="ibza-chip text-[9px]">FINTECH</span>
                  <span className="ibza-chip text-[9px]">SYSARCH</span>
                </div>
              </div>
            </div>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[var(--ibza-text)]">
              I'm <span className="ibza-glow-amber font-semibold">{brand.fullName}</span> — a full-stack
              engineer obsessed with the fusion of clean architecture, high-performance web systems, and bold brand impact.
              I build complete digital engines: frontend micro-interactions, rock-solid server backends, and conversion-optimized growth funnels.
            </p>
            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[var(--ibza-text-dim)]">
              {brand.name} is my multi-product universe spanning software, automated trading tech, and enterprise digital solutions.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/ibza-story"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--ibza-line-strong)] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-white/10"
              >
                Read the Origin Story →
              </Link>
              <Link
                href="/dossier"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--ibza-amber)] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-black transition hover:scale-105"
              >
                Inspect Credentials →
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl border border-[var(--ibza-line)] bg-white/[0.02] p-3 text-center">
                  <p className="ibza-mono text-xl sm:text-2xl font-bold ibza-glow-amber">{s.value}</p>
                  <p className="ibza-tag mt-1 text-[9px] normal-case">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT — timeline + skills */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-6"
          >
            <div className="ibza-panel rounded-3xl p-6 sm:p-7">
              <p className="ibza-tag">// FIELD LOG [EXPERIENCE]</p>
              <div className="mt-4 space-y-4">
                {timeline.map((t) => (
                  <div key={t.label} className="flex gap-3 sm:gap-4">
                    <span className="ibza-mono w-20 sm:w-24 shrink-0 text-[10px] sm:text-[11px] text-[var(--ibza-amber)]">
                      {t.range}
                    </span>
                    <div className="border-l border-[var(--ibza-line)] pl-3 sm:pl-4">
                      <p className="ibza-mono text-xs sm:text-sm font-bold text-white">{t.label}</p>
                      <p className="mt-0.5 text-xs leading-5 text-[var(--ibza-text-dim)]">{t.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="ibza-panel rounded-3xl p-6 sm:p-7">
              <p className="ibza-tag">// EQUIPMENT INVENTORY</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {skills.hard.map((s) => (
                  <span
                    key={s}
                    className="ibza-mono rounded-full border border-[var(--ibza-line)] bg-white/[0.02] px-3 py-1 text-[10px] sm:text-[11px] text-[var(--ibza-text-dim)] transition hover:border-[var(--ibza-amber)] hover:text-white"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {skills.soft.map((s) => (
                  <span
                    key={s}
                    className="ibza-mono rounded-full px-2.5 py-1 text-[10px] sm:text-[11px] text-[var(--ibza-teal)]"
                  >
                    + {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
