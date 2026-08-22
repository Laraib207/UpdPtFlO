'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import IbzaSubPage from '../../components/ibza/IbzaSubPage'
import { brand } from '../../data/ibza'

interface Project {
  id: string
  code: string
  title: string
  category: 'WEB APP' | 'COMMERCE' | '3D & GAME' | 'FINTECH' | 'BRAND'
  client: string
  year: string
  tagline: string
  description: string
  metrics: string
  tech: string[]
  liveUrl?: string
  githubUrl?: string
  status: 'LIVE' | 'PRODUCTION' | 'COMPLETED' | 'DEPLOYED'
  image: string
  gallery?: string[]
  fit?: 'cover' | 'contain'
}

const PROJECTS: Project[] = [
  {
    id: 'veer-bharat',
    code: 'MSN-01',
    title: 'Veer Bharat',
    category: 'WEB APP',
    client: 'Veer Bharat Foundation',
    year: '2024–2026',
    tagline: 'End-to-end full-stack portal built with 100% solo architectural ownership.',
    description:
      'Took complete ownership of the entire website and digital platform — from initial architecture, database schema, responsive UI, to cloud deployment without any external support. Optimized for high organic search traffic and fluid mobile interactions.',
    metrics: '99.9% Uptime · 100 SEO Score · <0.6s First Contentful Paint',
    tech: ['Next.js', 'React', 'Node.js', 'Tailwind CSS', 'Vercel Edge'],
    liveUrl: 'https://www.veer-bharat.com',
    githubUrl: 'https://github.com/Laraib207',
    status: 'LIVE',
    image: '/images/Veer Bharatlogo.png',
    gallery: ['/images/project-1.jpg', '/images/project-11.jpg'],
    fit: 'contain',
  },
  {
    id: 'ms-cycle',
    code: 'MSN-02',
    title: 'MS Cycle Store',
    category: 'COMMERCE',
    client: '@iBzA Mobility',
    year: '2025–2026',
    tagline: 'Next-generation cycle shop featuring dynamic cart, live specs and responsive showcase.',
    description:
      'A high-performance modern cycle boutique e-commerce web application featuring high-res product galleries, real-time specifications filtering, smooth add-to-cart workflows, and direct WhatsApp / UPI order triggers.',
    metrics: '60 FPS Transitions · Instant Cart Checkout · 100% Mobile Fluidity',
    tech: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://ms-cycle-shopp.vercel.app',
    githubUrl: 'https://github.com/Laraib207',
    status: 'LIVE',
    image: '/images/mscycleshop.png',
    gallery: ['/images/project-4.jpg', '/images/project-40.jpg'],
    fit: 'contain',
  },
  {
    id: 'mystic-moments',
    code: 'MSN-03',
    title: 'Mystic Moments',
    category: 'WEB APP',
    client: 'Mystic Moments Event Management',
    year: '2025',
    tagline: 'Motion-rich event management web experience with immersive media galleries.',
    description:
      'A premium, aesthetic web platform engineered for a luxury event design brand. Built with custom Framer Motion page transitions, responsive portfolio grids, and an automated lead intake pipeline.',
    metrics: 'High Conversion Funnel · 60 FPS Visuals · Interactive Portfolio',
    tech: ['Next.js', 'Framer Motion', 'Tailwind CSS', 'Responsive UI'],
    liveUrl: 'https://courageous-alfajores-0d0600.netlify.app',
    githubUrl: 'https://github.com/Laraib207',
    status: 'LIVE',
    image: '/images/mysticmomentslogo.png',
    gallery: ['/images/project-2.jpg', '/images/project-22.jpg'],
    fit: 'contain',
  },
  {
    id: 'seedsoul-app',
    code: 'MSN-04',
    title: 'SeedSoul Product Store',
    category: 'COMMERCE',
    client: 'SeedSoul Brand',
    year: '2025',
    tagline: 'Clean, high-converting product commerce application with catalog & cart.',
    description:
      'A dedicated modern commerce application where customers browse, inspect, and order brand products seamlessly. Features lightning-fast category switching, reactive cart state, and streamlined customer communication.',
    metrics: 'Rapid Product Browsing · Zero Friction Cart · Optimized Assets',
    tech: ['React', 'Node.js', 'Commerce Engine', 'Tailwind CSS'],
    liveUrl: 'https://github.com/Laraib207/SeedSoul',
    githubUrl: 'https://github.com/Laraib207/SeedSoul',
    status: 'DEPLOYED',
    image: '/images/seedsouleapp.jpg',
    gallery: ['/images/project-3.jpg'],
    fit: 'cover',
  },
  {
    id: 'fly-buds',
    code: 'MSN-05',
    title: 'Fly Buds Arcade',
    category: '3D & GAME',
    client: '@iBzA Entertainment',
    year: '2025',
    tagline: 'Arcade-style 60 FPS flight game built entirely in-house with custom physics.',
    description:
      'An engaging, tap-to-fly arcade game developed with custom collision mathematics, particle burst animations, local high-score persistence, and adaptive touch controls for iOS and Android web browsers.',
    metrics: '60 FPS Native Physics · Zero Dependency Engine · Instant Load',
    tech: ['HTML5 Canvas', 'TypeScript', 'Web Audio API', 'Tailwind CSS'],
    liveUrl: 'https://fly-buds-game.vercel.app',
    githubUrl: 'https://github.com/Laraib207',
    status: 'LIVE',
    image: '/brand/flybuds-icon.svg',
    gallery: ['/images/intro-side.jpg', '/images/video-poster.jpg'],
    fit: 'contain',
  },
  {
    id: 'ibza-trading-quant',
    code: 'MSN-06',
    title: 'iBzA Quant Terminal',
    category: 'FINTECH',
    client: 'Proprietary System',
    year: '2026',
    tagline: 'Sub-millisecond WebSocket market telemetry feed & automated signal execution desk.',
    description:
      'A high-frequency algorithmic trading console featuring real-time Level 2 orderbook depth, dynamic EMA/RSI indicator calculation, automated risk circuit-breakers, and simulated multi-asset order routing.',
    metrics: '<12ms Execution Latency · 0% Drawdown Circuit Breaker · Multi-Broker API',
    tech: ['Next.js 15', 'WebSockets', 'Quant Math', 'Tailwind CSS v4'],
    liveUrl: '/trading',
    githubUrl: 'https://github.com/Laraib207',
    status: 'LIVE',
    image: '/images/codescreen.jpg',
    gallery: ['/images/aifuture.jpg', '/images/workspace.jpg'],
    fit: 'cover',
  },
  {
    id: 'prime-world',
    code: 'MSN-07',
    title: 'Prime World Enterprises',
    category: 'WEB APP',
    client: 'Prime World Global',
    year: '2025',
    tagline: 'Corporate business portal engineered for high credibility and lead conversion.',
    description:
      'Professional corporate presence engineered with clear service breakdowns, global corporate positioning, and responsive contact infrastructure tailored for enterprise client acquisition.',
    metrics: 'Enterprise Credibility · Fast Load Speed · Clean Information Architecture',
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://prime-world-enterprises-4hlp-git-main-ayrickhans-projects.vercel.app',
    githubUrl: 'https://github.com/Laraib207',
    status: 'DEPLOYED',
    image: '/images/primewordinter.png',
    gallery: ['/images/project-6.jpg'],
    fit: 'contain',
  },
  {
    id: 'skv-project',
    code: 'MSN-08',
    title: 'SKV Project Hub',
    category: 'WEB APP',
    client: 'SKV Client Initiative',
    year: '2025',
    tagline: 'Custom web portal with responsive layouts and interactive modern components.',
    description:
      'End-to-end design and development of the SKV web application, focusing on clean typography, responsive mobile grids, and frictionless user flows.',
    metrics: 'Production Deployed · 100% Mobile Responsive',
    tech: ['Next.js', 'React', 'Tailwind CSS'],
    liveUrl: 'https://skvproject-git-main-ayrickhans-projects.vercel.app',
    githubUrl: 'https://github.com/Laraib207',
    status: 'DEPLOYED',
    image: '/images/codescreen.jpg',
    gallery: ['/images/project-5.jpg'],
    fit: 'cover',
  },
  {
    id: 'influencer-growth',
    code: 'MSN-09',
    title: 'Influencer & Social Engine',
    category: 'BRAND',
    client: '@TheLaraib Growth',
    year: '2026',
    tagline: 'Audience acquisition strategy, personal branding, and high-intent lead funnels.',
    description:
      'Architecting organic social reach across Instagram, YouTube, and LinkedIn to generate high-intent inbound client enquiries and build a recognizable developer personal brand.',
    metrics: 'Multi-Channel Reach · Organic Inbound Funnel',
    tech: ['Brand Systems', 'Content Architecture', 'Growth Funnels'],
    liveUrl: 'https://instagram.com/thelaraib',
    githubUrl: 'https://github.com/Laraib207',
    status: 'LIVE',
    image: '/images/socialmediainfulensar.jpg',
    gallery: ['/images/lb1.jpeg', '/images/lb7.jpeg'],
    fit: 'cover',
  },
  {
    id: 'ats-asset-tracking',
    code: 'MSN-10',
    title: 'ATS — Asset Tracking System',
    category: 'WEB APP',
    client: 'Magadh University (MCA Capstone)',
    year: '2024',
    tagline: 'Enterprise-grade asset lifecycle management and location telemetry portal.',
    description:
      'Engineered an end-to-end asset audit, barcode tagging, and maintenance scheduling system. Provided institutional administrators with real-time audit logs, role-based access control (RBAC), and automated depreciation calculations.',
    metrics: '100% Institutional Approval · Multi-Role RBAC · Full Audit Trail',
    tech: ['Full-Stack Node.js', 'PostgreSQL', 'Express', 'React'],
    githubUrl: 'https://github.com/Laraib207',
    status: 'COMPLETED',
    image: '/images/codescreen.jpg',
    fit: 'cover',
  },
  {
    id: 'vmart-mall',
    code: 'MSN-11',
    title: 'V-Mart Shopping Mall Portal',
    category: 'COMMERCE',
    client: 'Magadh University (BCA Capstone)',
    year: '2022',
    tagline: 'Multi-category retail shopping mall application with inventory and billing.',
    description:
      'Complete online shopping application developed for the BCA degree final project. Included customer cart management, admin product catalog management, secure checkout, and invoice generation.',
    metrics: 'Top Grade Distinction · Scalable Relational Database · Complete CRUD',
    tech: ['PHP / Node.js', 'MySQL', 'JavaScript', 'CSS3'],
    githubUrl: 'https://github.com/Laraib207',
    status: 'COMPLETED',
    image: '/images/workspace.jpg',
    fit: 'cover',
  },
]

export default function ArchivePage() {
  const [filter, setFilter] = useState<'ALL' | 'WEB APP' | 'COMMERCE' | '3D & GAME' | 'FINTECH' | 'BRAND'>('ALL')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const filteredProjects =
    filter === 'ALL' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)

  return (
    <IbzaSubPage
      code="SECTOR: ARCHIVE-VAULT"
      kicker="MISSION ARCHIVE · SHIPPED PRODUCTION WORK"
      title="Code That Ships."
      highlight="Results That Matter."
      status="15+ MISSIONS DEPLOYED // REPOSITORIES ACTIVE"
    >
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap items-center gap-2">
          {(['ALL', 'WEB APP', 'COMMERCE', '3D & GAME', 'FINTECH'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-full px-4 py-2 ibza-mono text-xs font-bold transition ${
                filter === cat
                  ? 'bg-[var(--ibza-amber)] text-black shadow-lg shadow-[var(--ibza-amber)]/20'
                  : 'border border-[var(--ibza-line)] bg-black/50 text-slate-300 hover:border-slate-500 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="ibza-mono text-xs text-[var(--ibza-teal)] flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[var(--ibza-teal)] animate-pulse" />
          Showing {filteredProjects.length} Verified Deployments
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((proj, idx) => (
          <motion.div
            key={proj.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--ibza-line)] bg-black/60 transition-all duration-300 hover:border-[var(--ibza-amber)] hover:bg-[#0c0f17] hover:shadow-[0_10px_30px_rgba(0,0,0,0.7)]"
          >
            {/* Visual Cover Header */}
            <div className="relative h-44 w-full overflow-hidden border-b border-[var(--ibza-line)] bg-black/40">
              <Image
                src={proj.image}
                alt={proj.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className={`transition-all duration-500 group-hover:scale-105 ${
                  proj.fit === 'contain'
                    ? 'object-contain p-6 grayscale group-hover:grayscale-0'
                    : 'object-cover grayscale group-hover:grayscale-0'
                }`}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <div className="absolute left-3 top-3 flex items-center gap-1.5">
                <span className="ibza-mono rounded bg-black/80 px-2 py-0.5 text-[9px] font-bold text-[var(--ibza-amber)] backdrop-blur-sm">
                  {proj.code}
                </span>
                <span className="ibza-mono rounded bg-black/80 px-2 py-0.5 text-[9px] text-[var(--ibza-teal)] backdrop-blur-sm">
                  {proj.status}
                </span>
              </div>

              <div className="absolute right-3 top-3">
                <span className="ibza-mono rounded-full border border-white/20 bg-black/80 px-2.5 py-0.5 text-[9px] uppercase tracking-wider text-white backdrop-blur-sm">
                  {proj.category}
                </span>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                {/* Title & Client */}
                <h3 className="ibza-display text-2xl font-bold text-white group-hover:text-[var(--ibza-amber)] transition-colors">
                  {proj.title}
                </h3>
                <p className="ibza-mono text-[11px] text-[var(--ibza-text-dim)] mt-1 font-semibold">
                  Client: {proj.client} · <span className="text-slate-400">{proj.year}</span>
                </p>

                <p className="mt-3 text-xs leading-relaxed text-slate-300 line-clamp-2">
                  {proj.tagline}
                </p>

                {/* Metrics Badge */}
                <div className="mt-4 rounded-xl border border-[var(--ibza-line)] bg-black/80 p-3">
                  <span className="ibza-mono text-[9px] uppercase tracking-wider text-[var(--ibza-amber)] block">
                    ⚡ VERIFIED METRICS
                  </span>
                  <span className="ibza-mono text-[10px] font-bold text-white block mt-0.5 truncate">
                    {proj.metrics}
                  </span>
                </div>

                {/* Tech Stack Pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {proj.tech.map((t, i) => (
                    <span
                      key={i}
                      className="rounded-md border border-[var(--ibza-line)] bg-slate-900/60 px-2 py-0.5 ibza-mono text-[9px] text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="mt-6 flex items-center justify-between border-t border-[var(--ibza-line)] pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(proj)}
                  className="ibza-mono text-xs font-bold text-[var(--ibza-amber)] hover:underline"
                >
                  Inspect Mission →
                </button>

                <div className="flex items-center gap-2">
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-[var(--ibza-line)] p-2 text-slate-400 hover:border-white hover:text-white transition"
                      title="View GitHub Repository"
                    >
                      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                    </a>
                  )}
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target={proj.liveUrl.startsWith('http') ? '_blank' : undefined}
                      rel={proj.liveUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="rounded-full bg-[var(--ibza-amber)] px-3.5 py-1.5 ibza-mono text-[10px] font-black uppercase tracking-wider text-black transition hover:scale-105"
                    >
                      Launch ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Project Inspector Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
              onClick={() => setSelectedProject(null)}
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-3xl rounded-3xl border-2 border-[var(--ibza-amber)] bg-[#0d1018] p-6 sm:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-[var(--ibza-line)] pb-4">
                <div>
                  <span className="ibza-chip text-xs">{selectedProject.code} · {selectedProject.category}</span>
                  <h3 className="ibza-display text-2xl sm:text-3xl text-white mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-slate-300 hover:text-white ibza-mono text-xs"
                >
                  CLOSE [ESC] ✕
                </button>
              </div>

              {/* Cover & Screenshots Carousel */}
              <div className="mt-4 space-y-3">
                <div className="relative h-60 w-full overflow-hidden rounded-2xl border border-[var(--ibza-line)] bg-black/50 sm:h-72">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    fill
                    className={selectedProject.fit === 'contain' ? 'object-contain p-6' : 'object-cover'}
                  />
                </div>

                {selectedProject.gallery && selectedProject.gallery.length > 0 && (
                  <div>
                    <span className="ibza-mono text-[10px] uppercase tracking-wider text-[var(--ibza-amber)] block mb-2 font-bold">
                      ADDITIONAL CAPTURES & SCREENSHOTS
                    </span>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {selectedProject.gallery.map((g, i) => (
                        <div key={i} className="relative h-28 overflow-hidden rounded-xl border border-[var(--ibza-line)] bg-black/60">
                          <Image src={g} alt={`${selectedProject.title} screenshot ${i+1}`} fill className="object-cover hover:scale-105 transition-transform" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 space-y-4 text-slate-300 text-sm leading-relaxed">
                <p>{selectedProject.description}</p>

                <div className="rounded-2xl border border-[var(--ibza-line)] bg-black/60 p-4">
                  <span className="ibza-mono text-xs uppercase tracking-wider text-[var(--ibza-teal)] block font-bold">
                    VERIFIED BENCHMARKS
                  </span>
                  <p className="ibza-mono text-sm text-white font-bold mt-1">
                    {selectedProject.metrics}
                  </p>
                </div>

                <div>
                  <span className="ibza-mono text-xs text-slate-400 block mb-2 font-bold">
                    TECHNOLOGY STACK
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t, i) => (
                      <span
                        key={i}
                        className="rounded-lg border border-[var(--ibza-line)] bg-black/70 px-3 py-1 ibza-mono text-xs text-white"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-[var(--ibza-line)] pt-4">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target={selectedProject.liveUrl.startsWith('http') ? '_blank' : undefined}
                    rel={selectedProject.liveUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="rounded-full bg-[var(--ibza-amber)] px-6 py-3 ibza-mono text-xs font-black uppercase tracking-wider text-black"
                  >
                    Open Live Deployment ↗
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-slate-600 bg-white/5 px-6 py-3 ibza-mono text-xs font-bold text-white hover:bg-white/10"
                  >
                    View Source Repo on GitHub
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Start Project CTA */}
      <div className="mt-16 rounded-[2.5rem] border border-[var(--ibza-line-strong)] bg-black/80 p-8 sm:p-12 text-center">
        <span className="ibza-tag text-[var(--ibza-amber)]">HAVE A NEW MISSION?</span>
        <h3 className="ibza-display text-3xl sm:text-5xl text-white mt-3">
          Your Project Belongs in <span className="ibza-glow-amber">This Archive</span>
        </h3>
        <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
          From concept wireframes to full-stack production with continuous integration and real user monetization.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
              'Hi Laraib! I explored your Mission Archive and want to build a similar high-impact web application.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-emerald-500 px-8 py-4 ibza-mono text-xs font-black uppercase tracking-[0.2em] text-black transition hover:scale-105"
          >
            ⚡ Start on WhatsApp ({brand.phoneFormatted})
          </a>
          <Link
            href="/contact"
            className="rounded-full bg-[var(--ibza-amber)] px-8 py-4 ibza-mono text-xs font-bold uppercase tracking-[0.2em] text-black transition hover:scale-105"
          >
            Send Project Brief →
          </Link>
        </div>
      </div>
    </IbzaSubPage>
  )
}
