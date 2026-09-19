'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import IbzaSubPage from '../../components/ibza/IbzaSubPage'
import { brand } from '../../data/ibza'

interface EcosystemProduct {
  code: string
  name: string
  category: string
  status: 'LIVE' | 'LAUNCHING SOON' | 'IN R&D' | 'STAGING'
  tagline: string
  description: string
  href: string
  externalUrl?: string
  accentColor: string
  badge: string
  specs: { label: string; value: string }[]
}

const ECOSYSTEM_PRODUCTS: EcosystemProduct[] = [
  {
    code: 'PRD-01',
    name: '@iBzA Studio',
    category: 'Digital Agency / Engineering Suite',
    status: 'LIVE',
    tagline: 'High-velocity full-stack engineering, web design and growth funnels for ambitious brands.',
    description:
      'The primary engineering forge where custom web applications, SaaS platforms, FinTech dashboards, and conversion-optimized brand websites are architected and deployed with zero friction.',
    href: '/ibza-studio',
    accentColor: 'var(--ibza-amber)',
    badge: 'FLAGSHIP DIGITAL SUITE',
    specs: [
      { label: 'DELIVERY SPRINT', value: '5-14 Days' },
      { label: 'TECH ARSENAL', value: 'Next.js 15 · Tailwind · Node' },
      { label: 'CONVERSION RATE', value: 'Optimized For High ROI' },
    ],
  },
  {
    code: 'PRD-02',
    name: '@iBzA Story',
    category: 'Cinematic Media / Brand Narrative',
    status: 'LAUNCHING SOON',
    tagline: 'Deep narrative frameworks, visual storytelling, and high-impact identity documentaries.',
    description:
      'A dedicated creative division producing compelling digital stories, documentary-style founder media, motion graphics, and editorial positioning that elevate brands above market noise.',
    href: '/ibza-story',
    accentColor: 'var(--ibza-teal)',
    badge: 'MEDIA & IDENTITY',
    specs: [
      { label: 'OUTPUT', value: '4K Cinematic & Interactive' },
      { label: 'NARRATIVE TYPE', value: 'Hero Founder Journeys' },
      { label: 'DISTRIBUTION', value: 'Multi-Channel Social' },
    ],
  },
  {
    code: 'PRD-03',
    name: '@iBzA Flying Buds',
    category: 'Interactive Game / Arcade',
    status: 'LIVE',
    tagline: 'Fast-paced, high-reflex arcade flight game with custom physics and global leaderboards.',
    description:
      'An original in-house game engine built from scratch using HTML5 Canvas and native Web Audio. Players maneuver high-velocity characters through dynamic procedural obstacle fields.',
    href: '/ibza-flying-buds',
    externalUrl: 'https://fly-buds-game.vercel.app',
    accentColor: '#ec4899',
    badge: '60 FPS ARCADE ENGINE',
    specs: [
      { label: 'FRAME RATE', value: 'Locked 60 FPS Native' },
      { label: 'PLATFORMS', value: 'Web / Mobile / Tablet' },
      { label: 'PLAYERS', value: 'Global Leaderboards' },
    ],
  },
  {
    code: 'PRD-04',
    name: '@iBzA Cycle',
    category: 'Hardware & Urban Mobility',
    status: 'LIVE',
    tagline: 'Next-generation urban cycles crafted with aerodynamic geometry and modern lifestyle aesthetics.',
    description:
      'A bold bicycle venture blending performance engineering, urban commuting ergonomics, lightweight carbon alloys, and a digital-first direct-to-consumer commerce storefront.',
    href: '/ibza-cycle',
    externalUrl: 'https://ms-cycle-shopp.vercel.app',
    accentColor: '#3b82f6',
    badge: 'URBAN MOBILITY',
    specs: [
      { label: 'FRAME TECH', value: 'Hydroformed Alloy' },
      { label: 'STOREFRONT', value: 'Live on MS Cycle Store' },
      { label: 'WARRANTY', value: 'Lifetime Frame Guarantee' },
    ],
  },
  {
    code: 'PRD-05',
    name: '@iBzA Drink',
    category: 'Lifestyle / Hydration System',
    status: 'LIVE',
    tagline: 'Minimalist stainless thermal hydration vessels engineered for everyday clarity.',
    description:
      'Pure vacuum-insulated bottles engineered with double-wall stainless steel, matte powder coatings, and zero-leak magnetic caps. Designed for thinkers, builders, and athletes on the move.',
    href: '/ibza-drink',
    accentColor: '#10b981',
    badge: 'PURE HYDRATION',
    specs: [
      { label: 'INSULATION', value: '24h Cold / 12h Hot' },
      { label: 'MATERIAL', value: 'Medical-Grade 18/8 Steel' },
      { label: 'FINISH', value: 'Matte Cyber Black & Silver' },
    ],
  },
]

export default function EcosystemPage() {
  return (
    <IbzaSubPage
      code="SECTOR: UNIVERSE-ECOSYSTEM"
      kicker="THE @iBzA MULTI-PRODUCT UNIVERSE"
      title="One Brand."
      highlight="Five Frontiers."
      status="5 VENTURES ACTIVE // CONTINUOUS SCALING"
    >
      {/* Intro Overview */}
      <div className="ibza-panel rounded-3xl p-8 sm:p-10 border border-[var(--ibza-line)] bg-black/50 mb-12">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr] items-center">
          <div>
            <span className="ibza-tag text-[var(--ibza-amber)]">// MULTI-PRODUCT ARCHITECTURE</span>
            <h2 className="ibza-display text-2xl sm:text-4xl text-white mt-2">
              Beyond Software: <span className="ibza-glow-amber">A Cohesive Universe</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
              @iBzA is not merely a developer portfolio — it is a forward-thinking multi-product technology and lifestyle brand founded by Laraib Siddiqui. From high-frequency software systems and cinematic media to physical mobility hardware and premium hydration, every venture is united under the philosophy of <strong>Ideas Beyond Zero Average</strong>.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--ibza-line-strong)] bg-black/80 p-5 space-y-3 ibza-mono text-xs">
            <div className="flex justify-between items-center text-slate-300">
              <span>FOUNDING OPERATOR:</span>
              <span className="text-white font-bold">{brand.fullName}</span>
            </div>
            <div className="flex justify-between items-center text-slate-300">
              <span>HEADQUARTERS:</span>
              <span className="text-[var(--ibza-amber)] font-bold">{brand.location}</span>
            </div>
            <div className="flex justify-between items-center text-slate-300">
              <span>ACTIVE SECTORS:</span>
              <span className="text-[var(--ibza-teal)] font-bold">5 Specialized Verticals</span>
            </div>
            <div className="flex justify-between items-center text-slate-300">
              <span>GLOBAL REPOS:</span>
              <a href={brand.github} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">
                github.com/Laraib207 ↗
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Ecosystem Cards Grid */}
      <div className="space-y-8">
        {ECOSYSTEM_PRODUCTS.map((prod, idx) => (
          <motion.div
            key={prod.code}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="ibza-panel rounded-3xl border border-[var(--ibza-line)] bg-[#0c0f16] p-6 sm:p-8 transition-all duration-300 hover:border-[var(--ibza-amber)] hover:shadow-[0_10px_40px_rgba(0,0,0,0.8)]"
          >
            <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="ibza-chip text-xs">{prod.code}</span>
                  <span className="ibza-tag text-xs font-bold text-white">{prod.badge}</span>
                  <span
                    className={`ibza-tag text-xs font-bold ${
                      prod.status === 'LIVE' ? 'text-emerald-400' : 'text-[var(--ibza-amber)]'
                    }`}
                  >
                    ● {prod.status}
                  </span>
                </div>

                <h3 className="ibza-display text-3xl sm:text-4xl text-white mt-1">
                  {prod.name}
                </h3>
                <p className="ibza-mono text-xs text-[var(--ibza-teal)] font-semibold mt-1">
                  {prod.category}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-200">
                  {prod.description}
                </p>

                {/* Specs Box */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-2xl border border-[var(--ibza-line)] bg-black/60 p-3 ibza-mono text-xs">
                  {prod.specs.map((sp, i) => (
                    <div key={i} className="p-2 border-b sm:border-b-0 sm:border-r last:border-none border-slate-800">
                      <span className="text-[9px] uppercase tracking-wider text-slate-400 block font-bold">
                        {sp.label}
                      </span>
                      <span className="text-xs font-bold text-white block mt-0.5">
                        {sp.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Action Terminal */}
              <div className="flex flex-col justify-between h-full rounded-2xl border border-[var(--ibza-line)] bg-black/80 p-6">
                <div>
                  <span className="ibza-mono text-[10px] text-slate-400 block uppercase tracking-widest font-bold">
                    PORTAL ACCESS LINK
                  </span>
                  <p className="ibza-mono text-sm text-white font-bold mt-1">
                    {prod.tagline}
                  </p>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <Link
                    href={prod.href}
                    className="flex-1 rounded-xl bg-[var(--ibza-amber)] py-3 text-center ibza-mono text-xs font-black uppercase tracking-wider text-black transition hover:scale-105"
                  >
                    {prod.code === 'PRD-01' ? '👑 Enter Royal Studio →' : 'Open Product Page →'}
                  </Link>

                  {prod.externalUrl && (
                    <a
                      href={prod.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl border border-slate-700 bg-white/5 px-4 py-3 text-center ibza-mono text-xs font-bold text-white hover:bg-white/10 transition"
                    >
                      Live Deployment ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Ecosystem Join Callout */}
      <div className="mt-16 rounded-[2.5rem] border-2 border-[var(--ibza-amber)] bg-black/80 p-8 sm:p-12 text-center shadow-[0_0_50px_rgba(246,181,60,0.15)]">
        <span className="ibza-tag text-[var(--ibza-amber)]">PARTNER & COLLABORATE</span>
        <h3 className="ibza-display text-3xl sm:text-5xl text-white mt-3">
          Build With The <span className="ibza-glow-amber">@iBzA Universe</span>
        </h3>
        <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
          Interested in co-developing, investing, or licensing products from the @iBzA ecosystem? Connect directly with founder Laraib Siddiqui.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
              'Hi Laraib! I am interested in partnering with the @iBzA Ecosystem.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-emerald-500 px-8 py-4 ibza-mono text-xs font-black uppercase tracking-[0.2em] text-black transition hover:scale-105"
          >
            ⚡ Partner on WhatsApp ({brand.phoneFormatted})
          </a>
          <Link
            href="/contact"
            className="rounded-full bg-[var(--ibza-amber)] px-8 py-4 ibza-mono text-xs font-bold uppercase tracking-[0.2em] text-black transition hover:scale-105"
          >
            Send Official Inquiry →
          </Link>
        </div>
      </div>
    </IbzaSubPage>
  )
}
