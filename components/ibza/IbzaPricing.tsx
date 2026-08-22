'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { brand } from '../../data/ibza'

type Currency = 'INR' | 'USD' | 'EUR'

interface PricingPlan {
  id: string
  name: string
  badge?: string
  popular?: boolean
  tagline: string
  prices: Record<Currency, string>
  turnaround: string
  features: string[]
  cta: string
}

const pricingPlans: PricingPlan[] = [
  {
    id: 'PLAN-01',
    name: 'Starter MVP Launch',
    tagline: 'High-converting modern landing page & brand presence for new ventures.',
    prices: { INR: '₹24,999', USD: '$349', EUR: '€319' },
    turnaround: '5–7 Business Days',
    features: [
      'Next.js 14 Responsive Web Architecture',
      'Custom Brand Identity & Color Palette',
      'SEO & OpenGraph Meta Configuration',
      'Direct WhatsApp & Email Lead Capture',
      'Fast CDN Deployment on Vercel/Cloud',
      '1 Month Post-Launch Maintenance',
    ],
    cta: 'Select Starter Plan',
  },
  {
    id: 'PLAN-02',
    name: 'Growth SaaS & Custom Web',
    popular: true,
    badge: 'MOST POPULAR',
    tagline: 'Complete full-stack platform with database, authentication, and payment flows.',
    prices: { INR: '₹59,999', USD: '$799', EUR: '€739' },
    turnaround: '12–16 Business Days',
    features: [
      'Full-Stack Next.js 14 + Node.js Backend',
      'Database (PostgreSQL / MongoDB / Firebase)',
      'User Authentication & Protected Dashboards',
      'Stripe / Razorpay Payment Gateway Integration',
      'Interactive Glassmorphism & Framer Motion UI',
      'Admin Control Panel & Lead Analytics',
      '3 Months Priority Tech Support',
    ],
    cta: 'Deploy Growth Platform',
  },
  {
    id: 'PLAN-03',
    name: 'FinTech & AI Trading Suite',
    tagline: 'High-frequency algorithmic dashboards, Gemini AI integrations, and WebSockets.',
    prices: { INR: '₹1,19,999', USD: '$1,599', EUR: '€1,470' },
    turnaround: '3–4 Weeks',
    features: [
      'Real-Time WebSocket Market Telemetry Feed',
      'Custom Algorithmic Execution / Trading Bot Connectors',
      'Gemini AI / LLM Intelligence & Custom RAG Pipeline',
      'Interactive 3D Three.js / WebGL Visual Core',
      'Bank-Grade Encryption & Multi-Layer Auth',
      'Automated Risk Guard & Telegram/Discord Webhooks',
      '6 Months Dedicated SLA Support',
    ],
    cta: 'Architect FinTech Engine',
  },
  {
    id: 'PLAN-04',
    name: 'Enterprise Universe License',
    tagline: 'Multi-product brand ecosystem, cross-platform app, game dev & full ownership.',
    prices: { INR: '₹2,49,999', USD: '$3,299', EUR: '€2,999' },
    turnaround: '4–6 Weeks',
    features: [
      'Entire Brand Universe (Web + Mobile App + Game UI)',
      'Cross-Platform iOS & Android App (React Native/Flutter)',
      'Custom 3D Physics / WebGL Interactive Game Engine',
      'Multi-Server Microservice & Cloud DevOps Pipeline',
      'Dedicated Strategy, Go-To-Market & Growth Funnels',
      'Full Source Code & IP Transfer with NDA',
      '1 Year 24/7 Priority Operator SLA',
    ],
    cta: 'Acquire Universe License',
  },
]

export default function IbzaPricing() {
  const [currency, setCurrency] = useState<Currency>('INR')
  const [selectedPlan, setSelectedPlan] = useState<string>('PLAN-02')

  // Custom Quote Estimator State
  const [customFeatures, setCustomFeatures] = useState<{ [key: string]: boolean }>({
    threeD: true,
    aiModel: false,
    mobileApp: false,
    cryptoGate: false,
    speedRush: false,
  })

  const basePriceINR = 30000
  const addOns: { id: string; name: string; priceINR: number; priceUSD: number }[] = [
    { id: 'threeD', name: 'Interactive 3D Three.js Visual Canvas', priceINR: 15000, priceUSD: 199 },
    { id: 'aiModel', name: 'Gemini AI Assistant / Copilot Integration', priceINR: 20000, priceUSD: 249 },
    { id: 'mobileApp', name: 'iOS & Android Companion App Build', priceINR: 45000, priceUSD: 599 },
    { id: 'cryptoGate', name: 'Web3 Wallet Auth & Crypto Checkout', priceINR: 18000, priceUSD: 229 },
    { id: 'speedRush', name: 'Priority Express 48h Delivery Dispatch', priceINR: 12000, priceUSD: 149 },
  ]

  const calculateCustomTotalINR = () => {
    let total = basePriceINR
    addOns.forEach((addon) => {
      if (customFeatures[addon.id]) total += addon.priceINR
    })
    return total
  }

  const calculateCustomTotalUSD = () => {
    let total = 399
    addOns.forEach((addon) => {
      if (customFeatures[addon.id]) total += addon.priceUSD
    })
    return total
  }

  const getCustomTotalFormatted = () => {
    if (currency === 'INR') return `₹${calculateCustomTotalINR().toLocaleString('en-IN')}`
    if (currency === 'USD') return `$${calculateCustomTotalUSD().toLocaleString('en-US')}`
    return `€${Math.round(calculateCustomTotalUSD() * 0.92).toLocaleString('en-US')}`
  }

  const handleBooking = (planName: string, price: string) => {
    const text = `Hi Laraib! I am interested in booking the "${planName}" (${price}) for my upcoming project under @iBzA. Let's discuss requirements.`
    window.open(`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`, '_blank')
  }

  return (
    <section id="pricing" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="ibza-tag">SECTOR: COMMERCIAL PACKAGES</span>
            <h2 className="ibza-display mt-3 text-4xl text-white sm:text-6xl">
              Transparent <span className="ibza-glow-amber">Pricing</span>
            </h2>
          </div>

          {/* Currency Switcher */}
          <div className="flex items-center gap-1.5 rounded-full border border-[var(--ibza-line)] bg-black/60 p-1.5 backdrop-blur-md">
            {(['INR', 'USD', 'EUR'] as Currency[]).map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => setCurrency(curr)}
                className={`rounded-full px-4 py-1.5 ibza-mono text-xs font-bold transition ${
                  currency === curr
                    ? 'bg-[var(--ibza-amber)] text-black shadow-md'
                    : 'text-[var(--ibza-text-dim)] hover:text-white'
                }`}
              >
                {curr === 'INR' ? '₹ INR' : curr === 'USD' ? '$ USD' : '€ EUR'}
              </button>
            ))}
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className={`ibza-panel group relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 transition ${
                plan.popular
                  ? 'border-2 border-[var(--ibza-amber)] bg-black/60 shadow-[0_0_40px_rgba(246,181,60,0.15)]'
                  : 'hover:border-[var(--ibza-line-strong)]'
              }`}
            >
              {plan.badge && (
                <div className="absolute right-6 top-6 rounded-full bg-[var(--ibza-amber)] px-3 py-1 ibza-mono text-[9px] font-black tracking-wider text-black">
                  {plan.badge}
                </div>
              )}

              <div>
                <span className="ibza-tag ibza-glow-amber">{plan.id}</span>
                <h3 className="ibza-mono mt-4 text-2xl font-bold text-white">{plan.name}</h3>
                <p className="mt-2 text-xs leading-6 text-[var(--ibza-text-dim)]">{plan.tagline}</p>

                {/* Price Display */}
                <div className="my-6 border-y border-[var(--ibza-line)] py-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-white">{plan.prices[currency]}</span>
                    <span className="ibza-mono text-[10px] text-[var(--ibza-text-faint)]">/ project</span>
                  </div>
                  <p className="mt-1 ibza-mono text-[10px] text-[var(--ibza-teal)]">
                    ⚡ Turnaround: {plan.turnaround}
                  </p>
                </div>

                {/* Features List */}
                <ul className="space-y-3">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <span className="text-[var(--ibza-amber)] font-bold">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="mt-8 pt-4 border-t border-[var(--ibza-line)]">
                <button
                  type="button"
                  onClick={() => handleBooking(plan.name, plan.prices[currency])}
                  className={`w-full rounded-full py-3.5 text-center ibza-mono text-[11px] font-bold uppercase tracking-[0.18em] transition ${
                    plan.popular
                      ? 'bg-[var(--ibza-amber)] text-black hover:scale-105 shadow-md'
                      : 'border border-[var(--ibza-line-strong)] text-white hover:bg-white/10'
                  }`}
                >
                  {plan.cta} →
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Custom Quote Estimator */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="ibza-panel-strong ibza-frame mt-12 overflow-hidden rounded-[2.5rem] p-8 sm:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] items-center">
            {/* LEFT: Addons Selector */}
            <div>
              <span className="ibza-tag">// INTERACTIVE ARCHITECTURE ESTIMATOR</span>
              <h3 className="ibza-display mt-3 text-3xl text-white sm:text-4xl">
                Build a <span className="ibza-glow-amber">Custom Specification</span>
              </h3>
              <p className="mt-2 text-sm text-[var(--ibza-text-dim)]">
                Select your required stack layers to estimate delivery investment and timeline:
              </p>

              <div className="mt-6 space-y-3">
                {addOns.map((addon) => (
                  <label
                    key={addon.id}
                    className={`flex cursor-pointer items-center justify-between rounded-2xl border p-3.5 transition ${
                      customFeatures[addon.id]
                        ? 'border-[var(--ibza-amber)] bg-[var(--ibza-amber)]/10 text-white'
                        : 'border-[var(--ibza-line)] bg-black/40 text-[var(--ibza-text-dim)] hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={!!customFeatures[addon.id]}
                        onChange={(e) =>
                          setCustomFeatures((prev) => ({ ...prev, [addon.id]: e.target.checked }))
                        }
                        className="h-4 w-4 rounded border-gray-600 text-amber-500 focus:ring-amber-400"
                      />
                      <span className="text-sm font-semibold">{addon.name}</span>
                    </div>
                    <span className="ibza-mono text-xs font-bold text-[var(--ibza-amber)]">
                      +{currency === 'INR' ? `₹${addon.priceINR.toLocaleString('en-IN')}` : `$${addon.priceUSD}`}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* RIGHT: Live Estimate Calculator Card */}
            <div className="rounded-3xl border border-[var(--ibza-line)] bg-black/70 p-6 text-center shadow-xl">
              <span className="ibza-tag">ESTIMATED ARCHITECTURE INVESTMENT</span>
              <div className="my-6">
                <span className="text-4xl sm:text-5xl font-black text-white">{getCustomTotalFormatted()}</span>
                <p className="mt-1 ibza-mono text-xs text-[var(--ibza-teal)]">
                  ⚡ Estimated Sprint: 10–18 Days
                </p>
              </div>

              <div className="space-y-2 mb-6 ibza-mono text-[11px] text-[var(--ibza-text-dim)] text-left bg-black/40 p-4 rounded-xl border border-[var(--ibza-line)]">
                <p className="flex justify-between">
                  <span>BASE NEXT.JS PLATFORM:</span>
                  <span className="text-white">INCLUDED</span>
                </p>
                <p className="flex justify-between">
                  <span>ACTIVE MODULES:</span>
                  <span className="text-[var(--ibza-amber)]">
                    {Object.values(customFeatures).filter(Boolean).length} ADD-ONS
                  </span>
                </p>
                <p className="flex justify-between">
                  <span>DIRECT OPERATOR ACCESS:</span>
                  <span className="text-[var(--ibza-teal)]">100% UNRESTRICTED</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  handleBooking('Custom Architecture Specification', getCustomTotalFormatted())
                }
                className="w-full rounded-full bg-[var(--ibza-amber)] py-4 ibza-mono text-xs font-bold uppercase tracking-[0.2em] text-black transition hover:scale-105 shadow-lg"
              >
                Lock In Custom Quote →
              </button>

              <div className="mt-4 text-center">
                <a
                  href="/pricing"
                  className="ibza-mono text-xs text-[var(--ibza-teal)] hover:underline font-bold"
                >
                  View Full Commercial Sprints & Detailed Deliverables ↗
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
