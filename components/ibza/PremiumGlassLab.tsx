'use client'

import Link from 'next/link'
import { motion, type Variants } from 'framer-motion'
import type { CSSProperties } from 'react'
import { products, brand } from '../../data/ibza'

const accentByStatus: Record<string, string> = {
  LIVE: '#1aa589',
  'LAUNCHING SOON': '#f6b53c',
  'COMING SOON': '#f6b53c',
  'IN R&D': '#9b8cff',
  CONCEPT: 'rgba(255,255,255,0.28)',
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 34, rotateX: 8 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.65, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
}

export default function PremiumGlassLab() {
  return (
    <section id="premium-lab" className="relative overflow-hidden px-5 py-24 sm:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(246,181,60,0.11),transparent_28%),radial-gradient(circle_at_80%_30%,rgba(26,165,137,0.08),transparent_32%)]" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end"
        >
          <div>
            <span className="ibza-tag inline-flex items-center gap-2">
              <span className="ibza-ping"><span /><span /></span> PREMIUM GLASS LAB
            </span>
            <h2 className="premium-heading mt-4 text-5xl font-semibold tracking-tight text-white sm:text-7xl">
              Classical <span className="ibza-glow-amber">premium</span> feel. 3D product universe.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-8 text-[var(--ibza-text-dim)] sm:text-base">
            The @iBzA ecosystem is now presented as interactive glass cards with depth,
            glow, and hover motion — built to feel like a future-ready brand universe.
          </p>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-12">
          {products.map((product, index) => {
            const accent = accentByStatus[product.status] || '#f6b53c'

            return (
              <motion.div
                key={product.code}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                whileHover={{ y: -10, rotateY: -5, rotateX: 4 }}
                className={`group relative overflow-hidden rounded-[2rem] border border-[var(--ibza-line)] bg-[linear-gradient(145deg,rgba(255,255,255,0.08),rgba(255,255,255,0.025))] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl transition lg:col-span-${index % 2 === 0 ? '4' : '8'}`}
              >
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-0 blur-3xl transition duration-700 group-hover:opacity-20"
                  style={{ background: accent }}
                />
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                <div className="relative grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-center">
                  <div className="premium-product-orb" style={{ '--product-accent': accent } as CSSProperties}>
                    <span className="ibza-mono text-[10px] uppercase tracking-[0.28em] text-white/60">{product.code}</span>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="ibza-tag">{product.category}</span>
                      <span
                        className="ibza-mono rounded-full px-3 py-1 text-[9px] uppercase tracking-[0.18em]"
                        style={{ color: accent, border: `1px solid ${accent}55`, background: `${accent}12` }}
                      >
                        {product.status}
                      </span>
                    </div>
                    <h3 className="premium-heading mt-4 text-2xl font-semibold text-white md:text-3xl">{product.name}</h3>
                    <p className="mt-3 text-sm leading-7 text-[var(--ibza-text-dim)]">{product.desc}</p>
                    <Link
                      href={product.href}
                      className="ibza-mono mt-6 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[var(--ibza-amber)]"
                    >
                      {product.cta}
                      <span className="transition-transform group-hover:translate-x-2">→</span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="premium-contact-orb mt-10 overflow-hidden rounded-[2rem] border border-[var(--ibza-line-strong)] bg-[linear-gradient(135deg,rgba(246,181,60,0.12),rgba(255,255,255,0.04))] p-6 backdrop-blur-xl sm:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <span className="ibza-tag">CONTACT SIGNAL</span>
              <h3 className="premium-heading mt-4 max-w-3xl text-4xl font-semibold text-white sm:text-5xl">
                Ready to build something {brand.name} level memorable?
              </h3>
              <p className="mt-4 max-w-2xl text-sm leading-8 text-[var(--ibza-text-dim)] sm:text-base">
                Start with a website, brand system, growth funnel, or product launch. The channel is open.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a
                href={`https://wa.me/${brand.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--ibza-amber)] px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-black transition hover:scale-[1.03]"
              >
                WhatsApp
                <span>↗</span>
              </a>
              <a
                href={`mailto:${brand.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--ibza-line-strong)] px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-white/10"
              >
                Email
                <span>↗</span>
              </a>
              <a
                href={brand.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--ibza-line)] px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-white/10"
              >
                GitHub
                <span>↗</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}