'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import IbzaSubPage from '../../components/ibza/IbzaSubPage'
import { brand } from '../../data/ibza'

export default function AppOsPage() {
  const [activeTab, setActiveTab] = useState<'terminal' | 'trading' | 'game' | 'store'>('terminal')
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [passNumber, setPassNumber] = useState('')

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setLoading(true)

    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
      setPassNumber(`IBZA-ALPHA-${Math.floor(1000 + Math.random() * 9000)}`)
    }, 800)
  }

  return (
    <IbzaSubPage
      code="SECTOR: OS-LAB // ALPHA v0.9.4"
      kicker="THE FLAGSHIP UNIFIED MOBILE & DESKTOP ECOSYSTEM OS"
      title="The @iBzA Universe"
      highlight="Operating System."
      status="ALPHA ARCHITECTURE // CLOSED TESTFLIGHT PREVIEW"
    >
      {/* Overview Banner */}
      <div className="ibza-panel rounded-3xl p-8 sm:p-10 border border-[var(--ibza-line)] bg-black/50 mb-12">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div>
            <span className="ibza-tag text-[var(--ibza-amber)]">// ONE UNIFIED PLATFORM</span>
            <h2 className="ibza-display text-2xl sm:text-4xl text-white mt-2">
              All 5 Verticals in <span className="ibza-glow-amber">Your Pocket</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
              The @iBzA Universe App is our upcoming unified mobile and web operating platform. It harmonizes the entire ecosystem — real-time FinTech trading telemetry, 60 FPS arcade games, direct hardware commerce, and client project management into a single ultra-responsive interface.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 ibza-mono text-xs">
              <span className="rounded-lg border border-[var(--ibza-line)] bg-black/80 px-3 py-1.5 text-white font-bold">
                📱 React Native + Next.js PWA
              </span>
              <span className="rounded-lg border border-[var(--ibza-line)] bg-black/80 px-3 py-1.5 text-[var(--ibza-teal)] font-bold">
                ⚡ 60 FPS Hardware Acceleration
              </span>
              <span className="rounded-lg border border-[var(--ibza-line)] bg-black/80 px-3 py-1.5 text-[var(--ibza-amber)] font-bold">
                🔒 End-to-End Cryptographic Security
              </span>
            </div>
          </div>

          {/* Alpha Waitlist Pass Box */}
          <div className="rounded-3xl border-2 border-[var(--ibza-amber)] bg-[#0d1017] p-6 shadow-[0_0_30px_rgba(246,181,60,0.15)]">
            <span className="ibza-tag text-[var(--ibza-amber)]">EXCLUSIVE EARLY ACCESS</span>
            <h3 className="ibza-display text-xl sm:text-2xl text-white mt-2">
              Reserve Alpha VIP Pass
            </h3>
            <p className="text-xs text-slate-300 mt-1 mb-4">
              Get early TestFlight build invites and exclusive ecosystem access.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-2xl border border-emerald-500/50 bg-emerald-500/10 p-5 text-center"
              >
                <span className="text-2xl">🎉</span>
                <p className="ibza-mono text-xs font-black text-emerald-400 mt-1">
                  ACCESS GRANTED!
                </p>
                <p className="ibza-mono text-sm font-bold text-white mt-2">
                  PASS: {passNumber}
                </p>
                <p className="text-[11px] text-slate-300 mt-2">
                  We will notify {email} the moment the Alpha TestFlight build is released.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleWaitlistSubmit} className="space-y-3">
                <input
                  type="text"
                  placeholder="Your Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-[var(--ibza-line)] bg-black/60 px-4 py-2.5 text-xs text-white placeholder:text-slate-500 focus:border-[var(--ibza-amber)] focus:outline-none"
                />
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-[var(--ibza-line)] bg-black/60 px-4 py-2.5 text-xs text-white placeholder:text-slate-500 focus:border-[var(--ibza-amber)] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-[var(--ibza-amber)] py-3 text-center ibza-mono text-xs font-black uppercase tracking-wider text-black transition hover:scale-105"
                >
                  {loading ? 'Verifying Pass...' : 'Claim VIP Alpha Pass →'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Smartphone OS Simulator */}
      <div className="mt-16">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="ibza-tag">// INTERACTIVE OS PROTOTYPE</span>
          <h3 className="ibza-display text-3xl sm:text-5xl text-white mt-2">
            Experience the <span className="ibza-glow-amber">Live Simulator</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-2">
            Switch between simulated OS modules below to preview real-time interaction.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex rounded-full border border-[var(--ibza-line)] bg-black/70 p-1.5 gap-1.5 flex-wrap justify-center">
            {[
              { id: 'terminal', label: '⚡ OS Terminal' },
              { id: 'trading', label: '📈 Quant Desk' },
              { id: 'game', label: '🎮 Flying Buds' },
              { id: 'store', label: '🛒 Ecosystem Store' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`rounded-full px-4 py-2 ibza-mono text-xs font-bold transition ${
                  activeTab === tab.id
                    ? 'bg-[var(--ibza-amber)] text-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Smartphone Frame */}
        <div className="mx-auto max-w-sm rounded-[3rem] border-4 border-slate-700 bg-black p-3.5 shadow-[0_0_60px_rgba(0,0,0,0.9)]">
          {/* Phone Dynamic Island */}
          <div className="relative h-6 w-full flex items-center justify-center mb-2">
            <div className="h-4 w-24 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-slate-700" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
          </div>

          {/* Screen Body */}
          <div className="rounded-[2.2rem] border border-slate-800 bg-[#090b12] p-4 min-h-[440px] flex flex-col justify-between overflow-hidden">
            {/* Top Bar */}
            <div className="flex justify-between items-center ibza-mono text-[10px] text-slate-400 border-b border-slate-800 pb-2 mb-3">
              <span className="font-bold text-white">@iBzA OS v0.9.4</span>
              <span className="text-emerald-400 font-bold">5G // 100%</span>
            </div>

            {/* Screen Content based on Active Tab */}
            <div className="flex-1">
              {activeTab === 'terminal' && (
                <div className="space-y-2 ibza-mono text-[10px] text-slate-300">
                  <p className="text-[var(--ibza-amber)] font-bold">
                    &gt; init --operator &quot;TheLaraib&quot;
                  </p>
                  <p className="text-emerald-400">
                    [OK] Microkernel booted in 18ms
                  </p>
                  <p className="text-slate-400">
                    [OK] 5 Subsystems Synchronized
                  </p>
                  <p className="text-slate-400">
                    [OK] Quant Feed: 12ms WebSocket Ping
                  </p>
                  <p className="text-white font-bold bg-black/60 p-2 rounded border border-slate-800">
                    SYSTEM STATUS: 100% OPERATIONAL
                  </p>
                </div>
              )}

              {activeTab === 'trading' && (
                <div className="space-y-3">
                  <div className="rounded-xl border border-slate-800 bg-black/60 p-2.5">
                    <div className="flex justify-between text-[10px] ibza-mono text-slate-400">
                      <span>BTC/USDT</span>
                      <span className="text-emerald-400 font-bold">+3.84%</span>
                    </div>
                    <p className="text-lg font-black text-white mt-1">$64,892.40</p>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-black/60 p-2.5">
                    <div className="flex justify-between text-[10px] ibza-mono text-slate-400">
                      <span>NIFTY 50</span>
                      <span className="text-emerald-400 font-bold">+0.88%</span>
                    </div>
                    <p className="text-lg font-black text-white mt-1">₹24,850.30</p>
                  </div>
                </div>
              )}

              {activeTab === 'game' && (
                <div className="text-center py-6">
                  <span className="text-4xl block mb-2">🚀</span>
                  <h4 className="ibza-mono text-sm font-bold text-white">Flying Buds Arcade</h4>
                  <p className="text-[10px] text-slate-400 mt-1">Best Score: 8,420 PTS</p>
                  <a
                    href="https://fly-buds-game.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block rounded-full bg-[var(--ibza-amber)] px-4 py-2 ibza-mono text-[10px] font-black text-black"
                  >
                    Launch Full Game ↗
                  </a>
                </div>
              )}

              {activeTab === 'store' && (
                <div className="space-y-2">
                  <div className="rounded-xl border border-slate-800 bg-black/60 p-2 text-[11px] text-white">
                    <p className="font-bold">🚲 @iBzA Carbon Cycle</p>
                    <p className="text-[9px] text-emerald-400">In Stock · Ready to Ship</p>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-black/60 p-2 text-[11px] text-white">
                    <p className="font-bold">💧 @iBzA Thermal Bottle</p>
                    <p className="text-[9px] text-emerald-400">24H Cold · Medical Steel</p>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Home Indicator */}
            <div className="pt-2 border-t border-slate-800 flex justify-center">
              <div className="h-1 w-24 rounded-full bg-slate-700" />
            </div>
          </div>
        </div>
      </div>

      {/* Roadmap Section */}
      <div className="mt-20">
        <span className="ibza-tag">// RELEASE ROADMAP</span>
        <h3 className="ibza-display text-3xl sm:text-4xl text-white mt-2 mb-8">
          The Path to <span className="ibza-glow-amber">Public Launch</span>
        </h3>

        <div className="grid gap-6 md:grid-cols-4">
          {[
            { phase: 'PHASE 01', title: 'Architecture Kernel', status: 'COMPLETED', date: 'Q1-Q2 2026' },
            { phase: 'PHASE 02', title: 'Closed TestFlight Alpha', status: 'IN PROGRESS', date: 'Q3 2026' },
            { phase: 'PHASE 03', title: 'Public Beta & Android APK', status: 'UPCOMING', date: 'Q4 2026' },
            { phase: 'PHASE 04', title: 'Global App Store Launch', status: 'SCHEDULED', date: '2027' },
          ].map((item, i) => (
            <div key={i} className="ibza-panel rounded-3xl p-6 border border-[var(--ibza-line)] bg-black/60">
              <div className="flex justify-between items-center mb-2">
                <span className="ibza-tag text-[var(--ibza-amber)] text-[10px]">{item.phase}</span>
                <span className="ibza-mono text-[10px] text-slate-400">{item.date}</span>
              </div>
              <h4 className="ibza-mono text-base font-bold text-white mt-2">{item.title}</h4>
              <span className="ibza-mono text-[10px] text-[var(--ibza-teal)] block mt-2 font-bold">
                ● {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </IbzaSubPage>
  )
}
