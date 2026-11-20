'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import IbzaSubPage from '../../components/ibza/IbzaSubPage'
import { brand } from '../../data/ibza'

type Currency = 'INR' | 'USD' | 'EUR'

interface Package {
  id: string
  code: string
  name: string
  popular?: boolean
  prices: { INR: string; USD: string; EUR: string }
  timeline: string
  description: string
  features: string[]
  cta: string
}

const PACKAGES: Package[] = [
  {
    id: 'mvp-launch',
    code: 'TIER-01',
    name: 'MVP Launch Sprint',
    prices: { INR: '₹24,999', USD: '$349', EUR: '€320' },
    timeline: '5 Business Days',
    description: 'Perfect for startups, founders and creators who need a high-impact, fast-loading digital presence that converts.',
    features: [
      'High-Converting Next.js 15 Landing Page',
      'Pixel-Perfect Responsive UI with Tailwind v4',
      'Interactive 3D WebGL / Framer Motion Accents',
      'SEO Architecture & Meta Optimization (100 Score)',
      'Direct WhatsApp & Lead Capture Integration',
      '100% Source Code Ownership & Deployment',
    ],
    cta: 'Book MVP Sprint',
  },
  {
    id: 'growth-saas',
    code: 'TIER-02',
    name: 'Growth SaaS Platform',
    popular: true,
    prices: { INR: '₹59,999', USD: '$799', EUR: '€740' },
    timeline: '10–12 Business Days',
    description: 'Complete full-stack web application with authentication, database models, payment gateways and administrative controls.',
    features: [
      'Everything in MVP Launch Sprint',
      'Full-Stack App Router Architecture (React 19)',
      'PostgreSQL or MongoDB Database Integration',
      'User Authentication (OAuth, JWT, NextAuth)',
      'Payment Gateway Integration (Stripe / Razorpay)',
      'Admin Telemetry Dashboard & Data Visualizers',
      '30 Days Dedicated Post-Launch Support',
    ],
    cta: 'Deploy SaaS Platform',
  },
  {
    id: 'fintech-ai',
    code: 'TIER-03',
    name: 'FinTech & Quant Suite',
    prices: { INR: '₹1,19,999', USD: '$1,499', EUR: '€1,390' },
    timeline: '15–18 Business Days',
    description: 'High-frequency market interfaces, automated broker connectors, WebSocket streaming and autonomous AI copilots.',
    features: [
      'Sub-Millisecond Real-Time WebSocket Feeds',
      'Broker API Integration (Zerodha Kite, Binance, IBKR)',
      'Automated Orderflow, Indicator & Risk Guardrails',
      'Google Gemini AI Intelligence & Sentiment Parsing',
      'Low-Latency Edge Functions & Redis Caching',
      'Complete Algorithmic Backtesting Console',
      '60 Days Priority Engineering SLA',
    ],
    cta: 'Architect Quant Suite',
  },
  {
    id: 'enterprise-custom',
    code: 'TIER-04',
    name: 'Universe Enterprise License',
    prices: { INR: '₹2,49,999', USD: '$2,999', EUR: '€2,790' },
    timeline: 'Bespoke Roadmap',
    description: 'End-to-end multi-product ecosystem architecture, mobile native wrappers, proprietary AI models, and dedicated advisory.',
    features: [
      'Multi-Platform Web + React Native Mobile App',
      'Custom Three.js WebGL Shaders & Physics Engines',
      'Multi-Tenant Enterprise Architecture & RBAC',
      'Direct Private Slack / WhatsApp 24/7 Channel',
      'Continuous CI/CD Pipeline & Zero-Downtime Scaling',
      'IP Transfer, NDA & Full Architecture Documentation',
    ],
    cta: 'Schedule Enterprise Call',
  },
]

interface Addon {
  id: string
  name: string
  priceINR: number
  priceUSD: number
  selected: boolean
}

export default function PricingPage() {
  const [currency, setCurrency] = useState<Currency>('INR')
  const [addons, setAddons] = useState<Addon[]>([
    { id: '3d-canvas', name: 'Custom 3D WebGL / Three.js Scene', priceINR: 9999, priceUSD: 130, selected: false },
    { id: 'ai-agent', name: 'Gemini Autonomous AI Copilot / RAG', priceINR: 14999, priceUSD: 190, selected: false },
    { id: 'websockets', name: 'Real-Time WebSocket Streaming Engine', priceINR: 12999, priceUSD: 160, selected: false },
    { id: 'mobile-app', name: 'React Native / PWA Mobile Wrapper', priceINR: 19999, priceUSD: 250, selected: false },
    { id: 'express-48h', name: '48-Hour Priority Express Delivery', priceINR: 11999, priceUSD: 150, selected: false },
  ])

  const toggleAddon = (id: string) => {
    setAddons((prev) =>
      prev.map((item) => (item.id === id ? { ...item, selected: !item.selected } : item))
    )
  }

  const basePriceINR = 24999
  const basePriceUSD = 349
  const addonsTotalINR = addons.reduce((sum, item) => sum + (item.selected ? item.priceINR : 0), 0)
  const addonsTotalUSD = addons.reduce((sum, item) => sum + (item.selected ? item.priceUSD : 0), 0)

  const totalEstimateINR = basePriceINR + addonsTotalINR
  const totalEstimateUSD = basePriceUSD + addonsTotalUSD

  return (
    <IbzaSubPage
      code="SECTOR: COMMERCIAL-TIERS"
      kicker="TRANSPARENT VALUE-BASED PRICING · NO HIDDEN FEES"
      title="Transparent Sprints &"
      highlight="Commercial Packages."
      status="SLOTS OPEN FOR Q3-Q4 2026 // SPRINT READY"
    >
      {/* Currency Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10 ibza-panel rounded-2xl p-4 border border-[var(--ibza-line)] bg-black/60">
        <div className="flex items-center gap-2">
          <span className="ibza-mono text-xs font-bold text-white">SELECT CURRENCY:</span>
          <div className="inline-flex rounded-xl border border-[var(--ibza-line)] bg-slate-900/80 p-1">
            {(['INR', 'USD', 'EUR'] as const).map((cur) => (
              <button
                key={cur}
                type="button"
                onClick={() => setCurrency(cur)}
                className={`rounded-lg px-3 py-1 ibza-mono text-xs font-bold transition ${
                  currency === cur
                    ? 'bg-[var(--ibza-amber)] text-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cur === 'INR' ? '₹ INR (India)' : cur === 'USD' ? '$ USD (Global)' : '€ EUR (Europe)'}
              </button>
            ))}
          </div>
        </div>

        <div className="ibza-mono text-xs text-[var(--ibza-teal)] font-bold">
          ⚡ 100% Transparent · Fixed-Scope Milestones
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {PACKAGES.map((pkg, idx) => (
          <motion.div
            key={pkg.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-7 border transition-all duration-300 ${
              pkg.popular
                ? 'border-2 border-[var(--ibza-amber)] bg-[#0e111a] shadow-[0_0_35px_rgba(246,181,60,0.15)]'
                : 'border-[var(--ibza-line)] bg-black/60 hover:border-slate-600'
            }`}
          >
            {pkg.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[var(--ibza-amber)] px-4 py-0.5 ibza-mono text-[9px] font-black uppercase tracking-widest text-black shadow-md">
                MOST POPULAR CHOICE
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="ibza-chip text-[10px]">{pkg.code}</span>
                <span className="ibza-mono text-[10px] font-bold text-[var(--ibza-teal)]">
                  ⏱ {pkg.timeline}
                </span>
              </div>

              <h3 className="ibza-display text-xl sm:text-2xl text-white font-bold">{pkg.name}</h3>

              <div className="my-4">
                <span className="ibza-display text-3xl sm:text-4xl font-black text-white">
                  {pkg.prices[currency]}
                </span>
                <span className="ibza-mono text-[11px] text-slate-400 block mt-0.5">
                  Single All-Inclusive Milestone
                </span>
              </div>

              <p className="text-xs leading-relaxed text-slate-300 mb-6">{pkg.description}</p>

              {/* Feature Checklist */}
              <div className="space-y-2.5 border-t border-slate-800 pt-4 mb-6">
                <span className="ibza-mono text-[9px] uppercase tracking-wider text-[var(--ibza-amber)] block font-bold">
                  DELIVERABLE SPECIFICATIONS:
                </span>
                {pkg.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span className="leading-snug">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
                `Hi Laraib! I am interested in booking the "${pkg.name}" package (${pkg.prices[currency]}) for my project.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full rounded-2xl py-3 text-center ibza-mono text-xs font-black uppercase tracking-wider transition ${
                pkg.popular
                  ? 'bg-[var(--ibza-amber)] text-black hover:scale-105 shadow-lg'
                  : 'border border-[var(--ibza-line-strong)] bg-white/5 text-white hover:bg-white/10'
              }`}
            >
              {pkg.cta} →
            </a>
          </motion.div>
        ))}
      </div>

      {/* Interactive Custom Quote Estimator */}
      <div className="mt-16 rounded-[2.5rem] border border-[var(--ibza-line-strong)] bg-[#0d1017] p-8 sm:p-10">
        <div className="border-b border-[var(--ibza-line)] pb-6 mb-8">
          <span className="ibza-tag text-[var(--ibza-amber)]">// MODULAR ARCHITECTURE CALCULATOR</span>
          <h3 className="ibza-display text-2xl sm:text-4xl text-white mt-1">
            Build Your <span className="ibza-glow-amber">Custom Scope</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-2">
            Select specialized components below to calculate a real-time architectural estimate.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] items-start">
          {/* Add-on selection */}
          <div className="space-y-3">
            <span className="ibza-mono text-xs font-bold text-slate-400 block mb-2">
              SELECT CUSTOM MODULES:
            </span>
            {addons.map((add) => (
              <div
                key={add.id}
                onClick={() => toggleAddon(add.id)}
                className={`flex cursor-pointer items-center justify-between rounded-2xl border p-4 transition ${
                  add.selected
                    ? 'border-[var(--ibza-amber)] bg-[var(--ibza-amber)]/10 text-white'
                    : 'border-[var(--ibza-line)] bg-black/40 text-slate-300 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`h-5 w-5 rounded-md border flex items-center justify-center text-xs font-bold ${
                      add.selected
                        ? 'border-[var(--ibza-amber)] bg-[var(--ibza-amber)] text-black'
                        : 'border-slate-600'
                    }`}
                  >
                    {add.selected ? '✓' : ''}
                  </div>
                  <span className="text-xs sm:text-sm font-semibold">{add.name}</span>
                </div>
                <span className="ibza-mono text-xs font-bold text-[var(--ibza-amber)]">
                  +{currency === 'INR' ? `₹${add.priceINR.toLocaleString('en-IN')}` : `$${add.priceUSD}`}
                </span>
              </div>
            ))}
          </div>

          {/* Real-Time Total Box */}
          <div className="rounded-3xl border-2 border-[var(--ibza-amber)] bg-black/80 p-6 sm:p-8 space-y-4">
            <span className="ibza-tag text-[var(--ibza-amber)]">ESTIMATED ARCHITECTURE INVESTMENT</span>
            <div>
              <span className="ibza-display text-4xl sm:text-5xl font-black text-white">
                {currency === 'INR'
                  ? `₹${totalEstimateINR.toLocaleString('en-IN')}`
                  : `$${totalEstimateUSD.toLocaleString()}`}
              </span>
              <span className="ibza-mono text-xs text-slate-400 block mt-1">
                Base MVP + {addons.filter((a) => a.selected).length} Selected Modules
              </span>
            </div>

            <div className="border-t border-slate-800 pt-4 space-y-2 ibza-mono text-xs text-slate-300">
              <div className="flex justify-between">
                <span>ESTIMATED SPRINT:</span>
                <span className="text-white font-bold">5–14 Business Days</span>
              </div>
              <div className="flex justify-between">
                <span>PAYMENT STRUCTURE:</span>
                <span className="text-[var(--ibza-teal)] font-bold">50% Advance / 50% Handover</span>
              </div>
            </div>

            <a
              href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
                `Hi Laraib! I generated a custom estimate of ${
                  currency === 'INR' ? `₹${totalEstimateINR}` : `$${totalEstimateUSD}`
                } with ${addons
                  .filter((a) => a.selected)
                  .map((a) => a.name)
                  .join(', ')} on @iBzA and want to initiate the sprint.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full block rounded-2xl bg-emerald-500 py-3.5 text-center ibza-mono text-xs font-black uppercase tracking-wider text-black transition hover:scale-105 shadow-lg mt-4"
            >
              ⚡ Instant WhatsApp Booking →
            </a>
          </div>
        </div>
      </div>
    </IbzaSubPage>
  )
}
