'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import IbzaSubPage from '../../components/ibza/IbzaSubPage'
import { brand } from '../../data/ibza'

interface SkillCategory {
  id: string
  name: string
  icon: string
  summary: string
  skills: { name: string; level: number; tag: string; experience: string }[]
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'fullstack',
    name: 'Full-Stack Architecture',
    icon: '⚡',
    summary: 'High-performance Next.js 14/15, TypeScript, Node.js and scalable serverless backends engineered for speed.',
    skills: [
      { name: 'Next.js 14/15 (App Router)', level: 98, tag: 'Core Framework', experience: '3+ Years' },
      { name: 'TypeScript', level: 95, tag: 'Strict Typing', experience: '3+ Years' },
      { name: 'React 19 & Hooks', level: 96, tag: 'Reactive UI', experience: '3+ Years' },
      { name: 'Node.js / Express', level: 92, tag: 'Backend APIs', experience: '3+ Years' },
      { name: 'Tailwind CSS v4', level: 98, tag: 'Design Systems', experience: '3+ Years' },
      { name: 'Framer Motion', level: 94, tag: 'Fluid Dynamics', experience: '2+ Years' },
    ],
  },
  {
    id: 'fintech',
    name: 'FinTech & Quant Trading',
    icon: '📈',
    summary: 'Sub-millisecond WebSocket feeds, automated execution bots, risk engines and algorithmic indicators.',
    skills: [
      { name: 'WebSocket Real-Time Streams', level: 94, tag: '<12ms Latency', experience: '2+ Years' },
      { name: 'Zerodha Kite & Binance APIs', level: 90, tag: 'Broker Execution', experience: '2+ Years' },
      { name: 'Algorithmic Strategy Backtesting', level: 88, tag: 'Quant Models', experience: '2+ Years' },
      { name: 'Risk Management Guardrails', level: 92, tag: 'Capital Protection', experience: '2+ Years' },
      { name: 'Interactive Financial Charting', level: 90, tag: 'Order Flow & DOM', experience: '2+ Years' },
    ],
  },
  {
    id: 'threed',
    name: '3D WebGL & Creative Tech',
    icon: '🪐',
    summary: 'Hardware-accelerated Three.js, React Three Fiber, particle universes and cinematic cyber interfaces.',
    skills: [
      { name: 'Three.js / React Three Fiber', level: 88, tag: 'WebGL 3D Core', experience: '2+ Years' },
      { name: 'Custom Shaders & Canvas FX', level: 85, tag: 'Visual Computing', experience: '1.5+ Years' },
      { name: 'Interactive Micro-Interactions', level: 95, tag: 'Haptic & Audio UX', experience: '3+ Years' },
      { name: 'Responsive Mobile 3D Optimization', level: 90, tag: '60 FPS Mobile', experience: '2+ Years' },
    ],
  },
  {
    id: 'database',
    name: 'Database & Cloud DevOps',
    icon: '🗄️',
    summary: 'Rock-solid data layers, ACID compliance, Redis caching, Vercel Edge networks and Docker deployment.',
    skills: [
      { name: 'PostgreSQL & Drizzle / Prisma', level: 90, tag: 'Relational DB', experience: '2.5+ Years' },
      { name: 'MongoDB & Mongoose', level: 92, tag: 'Document DB', experience: '3+ Years' },
      { name: 'Redis Cache & Pub/Sub', level: 86, tag: 'In-Memory Scale', experience: '2+ Years' },
      { name: 'REST & GraphQL Architecture', level: 94, tag: 'API Standards', experience: '3+ Years' },
      { name: 'Vercel, Cloudflare & Docker', level: 90, tag: 'Edge Infrastructure', experience: '2.5+ Years' },
    ],
  },
  {
    id: 'ai',
    name: 'AI Models & Autonomous Agents',
    icon: '🧠',
    summary: 'Gemini 2.5/3.5 Pro integration, structured JSON pipelines, custom RAG vector search and LLM copilots.',
    skills: [
      { name: 'Google GenAI SDK (Gemini Pro)', level: 94, tag: 'Server-Side AI', experience: '2+ Years' },
      { name: 'Function Calling & Agent Tools', level: 90, tag: 'Autonomous Bots', experience: '1.5+ Years' },
      { name: 'RAG & Vector Knowledge Bases', level: 88, tag: 'Context Injection', experience: '1.5+ Years' },
      { name: 'Structured Data Extraction', level: 92, tag: 'JSON Schema Validation', experience: '2+ Years' },
    ],
  },
  {
    id: 'brand',
    name: 'Brand Systems & Growth Funnels',
    icon: '🎨',
    summary: 'Holistic brand design, identity systems, high-intent landing page copy and conversion rate optimization.',
    skills: [
      { name: 'Visual Identity & Design Systems', level: 96, tag: 'Brand Architecture', experience: '3+ Years' },
      { name: 'Conversion Rate Optimization (CRO)', level: 92, tag: 'Lead Engines', experience: '3+ Years' },
      { name: 'Technical & Organic SEO', level: 94, tag: 'Search Dominance', experience: '3+ Years' },
      { name: 'Storytelling & Product Positioning', level: 95, tag: 'Copywriting Craft', experience: '3+ Years' },
    ],
  },
]

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<string>('fullstack')
  const [copied, setCopied] = useState(false)

  const selectedCategory = SKILL_CATEGORIES.find((c) => c.id === activeCategory) || SKILL_CATEGORIES[0]

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(brand.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <IbzaSubPage
      code="SECTOR: SVC-HUB"
      kicker="SKILLSET & TECHNICAL ARCHITECTURE"
      title="Engineering Without"
      highlight="Compromise."
      status="SYSTEM CAPABILITIES // 100% OPERATIONAL"
    >
      {/* Intro Mission Statement */}
      <div className="ibza-panel rounded-3xl p-8 sm:p-10 border border-[var(--ibza-line)] bg-black/50">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr] items-center">
          <div>
            <span className="ibza-tag text-[var(--ibza-amber)]">// ARCHITECTURAL ETHOS</span>
            <h2 className="ibza-display text-2xl sm:text-3xl text-white mt-2">
              From Concept to <span className="ibza-glow-amber">High-Velocity Production</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
              I specialize in bridging high-level artistic aesthetics with rigorous full-stack engineering. Every digital application is architected from day one for sub-second page loads, pixel-perfect responsiveness, robust database security, and direct commercial monetization.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--ibza-line-strong)] bg-black/80 p-5 space-y-3 ibza-mono text-xs">
            <div className="flex justify-between items-center text-slate-300">
              <span>OPERATOR:</span>
              <span className="text-white font-bold">{brand.fullName}</span>
            </div>
            <div className="flex justify-between items-center text-slate-300">
              <span>STACK SPECIALTY:</span>
              <span className="text-[var(--ibza-amber)] font-bold">Full-Stack + FinTech</span>
            </div>
            <div className="flex justify-between items-center text-slate-300">
              <span>LIGHTHOUSE SCORE:</span>
              <span className="text-[var(--ibza-teal)] font-bold">100 / 100 OPTIMIZED</span>
            </div>
            <div className="flex justify-between items-center text-slate-300">
              <span>COMMERCIAL SPRINT:</span>
              <span className="text-white font-bold">5 – 18 Business Days</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Category Tabs */}
      <div className="mt-12">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
          <div>
            <span className="ibza-tag">INTERACTIVE CAPABILITY MATRIX</span>
            <h3 className="ibza-display text-2xl sm:text-4xl text-white mt-1">
              Select a <span className="ibza-glow-amber">Discipline</span>
            </h3>
          </div>
          <span className="ibza-mono text-xs text-[var(--ibza-teal)]">
            ⚡ 6 Specialized Engineering Domains
          </span>
        </div>

        {/* Tab Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-2xl border p-4 text-left transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'border-[var(--ibza-amber)] bg-[var(--ibza-amber)]/15 shadow-[0_0_20px_rgba(246,181,60,0.15)] text-white'
                  : 'border-[var(--ibza-line)] bg-black/40 text-slate-400 hover:border-slate-600 hover:text-slate-200'
              }`}
            >
              <div className="text-2xl mb-2">{cat.icon}</div>
              <p className="ibza-mono text-xs font-bold leading-tight">{cat.name}</p>
            </button>
          ))}
        </div>

        {/* Active Category Deep Dive */}
        <motion.div
          key={selectedCategory.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-6 rounded-3xl border border-[var(--ibza-line-strong)] bg-[#0d1017] p-6 sm:p-8"
        >
          <div className="flex items-center gap-3 border-b border-[var(--ibza-line)] pb-4 mb-6">
            <span className="text-3xl">{selectedCategory.icon}</span>
            <div>
              <h4 className="ibza-display text-xl sm:text-2xl text-white">{selectedCategory.name}</h4>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">{selectedCategory.summary}</p>
            </div>
          </div>

          {/* Skill Progress Matrix */}
          <div className="grid gap-4 sm:grid-cols-2">
            {selectedCategory.skills.map((skill, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[var(--ibza-line)] bg-black/50 p-4 transition hover:border-[var(--ibza-amber)]/50"
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="text-xs font-bold text-white block">{skill.name}</span>
                    <span className="ibza-mono text-[10px] text-[var(--ibza-teal)]">{skill.tag}</span>
                  </div>
                  <div className="text-right">
                    <span className="ibza-mono text-xs font-black text-[var(--ibza-amber)]">{skill.level}%</span>
                    <span className="ibza-mono text-[9px] text-slate-500 block">{skill.experience}</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 0.8, delay: idx * 0.05 }}
                    className="h-full rounded-full bg-gradient-to-r from-[var(--ibza-amber)] to-[var(--ibza-teal)]"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Engineering Studio & Physical Lab Workstation */}
      <div className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="ibza-tag">// PRODUCTION FACILITY · NOIDA SECTOR 62</span>
            <h3 className="ibza-display text-3xl sm:text-4xl text-white mt-2">
              Engineering Lab & <span className="ibza-glow-amber">Workstation</span>
            </h3>
          </div>
          <p className="ibza-mono text-xs text-[var(--ibza-text-dim)] max-w-sm">
            High-performance hardware setups dedicated to sub-second compilation, testing, and continuous client delivery.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              src: '/images/workspace.jpg',
              title: 'Primary Engineering Suite',
              desc: 'High-power development workstation with mechanical tooling and multi-monitor setup.',
              tag: 'STATION 01',
            },
            {
              src: '/images/codescreen.jpg',
              title: 'Real-Time Compilation & Testing',
              desc: 'Dual-screen matrix for synchronous frontend/backend execution and edge debugging.',
              tag: 'TERMINAL DUAL',
            },
            {
              src: '/images/coffeecoding.jpg',
              title: 'Late Night Production Sprints',
              desc: 'Relentless focus on delivery velocity, code cleanliness, and flawless responsive execution.',
              tag: 'NIGHT RUNNER',
            },
          ].map((item, i) => (
            <div key={i} className="ibza-panel group relative overflow-hidden rounded-3xl p-4 transition hover:border-[var(--ibza-amber)]">
              <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-[var(--ibza-line)] bg-black/60">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute left-2.5 top-2.5 z-10">
                  <span className="ibza-mono rounded bg-black/80 px-2 py-0.5 text-[8px] font-bold text-[var(--ibza-amber)] backdrop-blur-sm">
                    {item.tag}
                  </span>
                </div>
              </div>
              <div className="mt-4 px-2">
                <h4 className="ibza-mono text-base font-bold text-white group-hover:text-[var(--ibza-amber)] transition-colors">
                  {item.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Verified Client Trust Badges */}
      <div className="mt-16 rounded-3xl border border-[var(--ibza-line)] bg-black/60 p-8">
        <div className="text-center mb-6">
          <span className="ibza-tag text-[var(--ibza-teal)]">TRUSTED ACROSS SECTORS</span>
          <h4 className="ibza-display text-xl sm:text-2xl text-white mt-1">
            Enterprise & Institutional <span className="ibza-glow-amber">Partners</span>
          </h4>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5 items-center">
          {[
            { name: 'Veer Bharat', src: '/images/client-1.png', meta: 'Cultural Heritage' },
            { name: 'SeedSoul Foods', src: '/images/client-2.png', meta: 'Agri & FoodTech' },
            { name: 'Prime World', src: '/images/client-3.png', meta: 'Real Estate' },
            { name: 'Magadh University', src: '/images/client-4.png', meta: 'Academic Systems' },
            { name: 'Quantum Analytics', src: '/images/client-5.png', meta: 'FinTech' },
          ].map((client, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center rounded-2xl border border-[var(--ibza-line)] bg-white/[0.02] p-4 text-center transition hover:border-[var(--ibza-amber)]/50 hover:bg-white/[0.05]"
            >
              <div className="relative h-12 w-28 overflow-hidden">
                <Image
                  src={client.src}
                  alt={client.name}
                  fill
                  className="object-contain grayscale hover:grayscale-0 transition duration-300"
                />
              </div>
              <span className="ibza-mono text-[11px] font-bold text-white mt-2 block">{client.name}</span>
              <span className="ibza-mono text-[9px] text-[var(--ibza-text-dim)]">{client.meta}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 4 Core Pillars */}
      <div className="mt-16">
        <span className="ibza-tag">// PRODUCTION STANDARD</span>
        <h3 className="ibza-display text-3xl sm:text-4xl text-white mt-2 mb-8">
          The <span className="ibza-glow-amber">iBzA Engineering</span> Standard
        </h3>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              num: '01',
              title: 'Sub-Second Speed',
              desc: 'Optimized server-side rendering, streaming SSR, image compression, and zero runtime bloat.',
            },
            {
              num: '02',
              title: 'Clean Typography',
              desc: 'Mathematical step ratios, high-contrast readable color schemes, and polished responsive layouts.',
            },
            {
              num: '03',
              title: 'Real Monetization',
              desc: 'Native Stripe, Razorpay, and direct WhatsApp lead triggers designed to turn visitors into paying clients.',
            },
            {
              num: '04',
              title: '100% Ownership',
              desc: 'Clean, well-documented source code, IP transfer, zero vendor lock-in, and full deployment autonomy.',
            },
          ].map((pillar, i) => (
            <div
              key={i}
              className="ibza-panel rounded-3xl p-6 transition hover:border-[var(--ibza-line-strong)]"
            >
              <span className="ibza-tag text-[var(--ibza-amber)]">PILLAR {pillar.num}</span>
              <h4 className="ibza-mono text-lg font-bold text-white mt-3">{pillar.title}</h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Direct Contact / Sprint CTA Box */}
      <div className="mt-16 rounded-[2.5rem] border-2 border-[var(--ibza-amber)] bg-gradient-to-br from-black via-[#10131d] to-black p-8 sm:p-12 text-center shadow-[0_0_50px_rgba(246,181,60,0.12)]">
        <span className="ibza-tag text-[var(--ibza-amber)]">READY TO SHIP YOUR PRODUCT?</span>
        <h3 className="ibza-display text-3xl sm:text-5xl text-white mt-3">
          Let’s Architect Something <span className="ibza-glow-amber">Iconic</span>
        </h3>
        <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
          Have an idea for a high-converting web app, FinTech dashboard, or brand platform? Reach out directly via WhatsApp or Email for a same-day technical consultation.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
              'Hi Laraib! I reviewed your Skillset & Tech Stack on @iBzA and would like to discuss my project requirements.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-emerald-500 px-8 py-4 ibza-mono text-xs font-black uppercase tracking-[0.2em] text-black transition hover:scale-105 shadow-lg"
          >
            ⚡ Chat on WhatsApp ({brand.phoneFormatted})
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="rounded-full border border-slate-600 bg-white/5 px-8 py-4 ibza-mono text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-white/10"
          >
            {copied ? '✓ Email Copied!' : `✉ Copy Email (${brand.email})`}
          </button>

          <Link
            href="/pricing"
            className="rounded-full bg-[var(--ibza-amber)] px-8 py-4 ibza-mono text-xs font-bold uppercase tracking-[0.2em] text-black transition hover:scale-105"
          >
            Explore Pricing & Estimates →
          </Link>
        </div>
      </div>
    </IbzaSubPage>
  )
}
