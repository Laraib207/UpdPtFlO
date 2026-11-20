'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { brand } from '../../data/ibza'

export default function IbzaUpcomingApp() {
  const [email, setEmail] = useState('')
  const [platform, setPlatform] = useState<'iOS' | 'Android' | 'All'>('All')
  const [loading, setLoading] = useState(false)
  const [ticketResult, setTicketResult] = useState<{
    ticketNumber: number
    message: string
  } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [activePhoneTab, setActivePhoneTab] = useState<'TERMINAL' | 'TRADING' | 'GAME' | 'STORE'>('TERMINAL')

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, platform, interests: ['Trading', 'Game', 'IoT', 'AI'] }),
      })
      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to join waitlist.')
      }

      setTicketResult({
        ticketNumber: data.ticketNumber,
        message: data.message,
      })
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError('An unexpected error occurred. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="upcoming-app" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="ibza-tag">SECTOR: UPCOMING FLAGSHIP APP</span>
              <span className="flex items-center gap-1 rounded-full border border-[var(--ibza-amber)]/30 bg-[var(--ibza-amber)]/10 px-2.5 py-0.5 ibza-mono text-[9px] text-[var(--ibza-amber)]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--ibza-amber)]" />
                ALPHA BUILD v0.9.4
              </span>
            </div>
            <h2 className="ibza-display mt-3 text-4xl text-white sm:text-6xl">
              iBzA <span className="ibza-glow-amber">Universe OS</span> Mobile
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[var(--ibza-text-dim)]">
            Suggested Flagship App: One unified command hub for iOS & Android connecting Trading Telemetry, Flying Buds arcade sync, @iBzA Cycle smart tracking, and AI Terminal.
          </p>
        </div>

        {/* Main 2-Column Showcase */}
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-center">
          {/* LEFT: App Roadmap & Waitlist Form */}
          <div>
            <div className="ibza-panel rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[var(--ibza-line)] pb-4">
                <div>
                  <span className="ibza-tag text-[var(--ibza-teal)]">PROPOSED APPLICATION NAME</span>
                  <h3 className="ibza-mono text-2xl font-bold text-white mt-1">iBzA Universe OS™</h3>
                </div>
                <div className="text-right">
                  <span className="ibza-tag">TARGET RELEASE</span>
                  <p className="ibza-mono text-xs font-bold text-[var(--ibza-amber)]">Q4 2026</p>
                </div>
              </div>

              {/* 4 Core In-App Modules */}
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  {
                    title: '📈 Trading & Quant Hub',
                    desc: 'Real-time multi-exchange price alerts, automated strategy triggers, and portfolio analytics.',
                  },
                  {
                    title: '🎮 Flying Buds Game Sync',
                    desc: 'Cross-device cloud saves, global tournament rankings, and unlockable custom ship skins.',
                  },
                  {
                    title: '🚲 Smart IoT Ecosystem',
                    desc: 'Bluetooth telemetry with @iBzA Cycle & Drink smart hydration logging.',
                  },
                  {
                    title: '🧠 Autonomous AI Terminal',
                    desc: 'Gemini-powered voice assistant capable of scheduling, coding analysis, and market briefing.',
                  },
                ].map((mod, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-[var(--ibza-line)] bg-black/40 p-4 transition hover:border-[var(--ibza-line-strong)]"
                  >
                    <p className="font-bold text-white text-sm">{mod.title}</p>
                    <p className="mt-1 text-xs text-[var(--ibza-text-dim)] leading-5">{mod.desc}</p>
                  </div>
                ))}
              </div>

              {/* Priority Alpha Waitlist Box */}
              <div className="mt-8 rounded-2xl border border-[var(--ibza-amber)]/40 bg-[var(--ibza-amber)]/5 p-5">
                <div className="flex items-center justify-between mb-3">
                  <p className="ibza-mono text-xs font-bold text-white uppercase tracking-wider">
                    ⚡ Claim Early Alpha Access Pass
                  </p>
                  <span className="ibza-mono text-[9px] text-[var(--ibza-amber)]">MAX: 1,000 SEATS</span>
                </div>

                {ticketResult ? (
                  <div className="rounded-xl border border-[var(--ibza-teal)] bg-black/80 p-4 text-center">
                    <div className="inline-flex items-center gap-2 text-[var(--ibza-teal)] font-bold text-sm">
                      <span>✓ ACCESS TICKET RESERVED: #{ticketResult.ticketNumber}</span>
                    </div>
                    <p className="mt-2 text-xs text-[var(--ibza-text-dim)]">{ticketResult.message}</p>
                  </div>
                ) : (
                  <form onSubmit={handleWaitlistSubmit} className="space-y-3">
                    <div className="flex gap-2">
                      {(['iOS', 'Android', 'All'] as const).map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setPlatform(p)}
                          className={`flex-1 rounded-lg py-1.5 ibza-mono text-[10px] font-bold transition ${
                            platform === p
                              ? 'bg-[var(--ibza-amber)] text-black'
                              : 'border border-[var(--ibza-line)] bg-black/60 text-[var(--ibza-text-dim)]'
                          }`}
                        >
                          {p === 'All' ? 'ALL PLATFORMS' : p}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter email for TestFlight / APK invite..."
                        className="flex-1 rounded-xl border border-[var(--ibza-line)] bg-black/70 px-4 py-3 text-xs text-white placeholder-slate-500 outline-none focus:border-[var(--ibza-amber)]"
                      />
                      <button
                        type="submit"
                        disabled={loading}
                        className="rounded-xl bg-[var(--ibza-amber)] px-6 py-3 ibza-mono text-xs font-bold uppercase tracking-wider text-black transition hover:scale-105 disabled:opacity-50"
                      >
                        {loading ? 'Securing...' : 'Reserve Spot →'}
                      </button>
                    </div>

                    {error && <p className="text-xs text-red-400 font-mono mt-1">{error}</p>}
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: Futuristic Phone UI Mockup */}
          <div className="flex justify-center">
            <div className="relative w-[320px] sm:w-[350px] overflow-hidden rounded-[3rem] border-[6px] border-slate-800 bg-[#0c0e14] p-4 shadow-[0_0_60px_rgba(246,181,60,0.18)]">
              {/* Dynamic Island / Camera pill */}
              <div className="mx-auto mb-4 h-5 w-28 rounded-full bg-black flex items-center justify-between px-3">
                <span className="h-2 w-2 rounded-full bg-slate-800" />
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              {/* App Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-lg bg-[var(--ibza-amber)] flex items-center justify-center font-black text-black text-xs">
                    iB
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">iBzA OS</p>
                    <p className="ibza-mono text-[8px] text-[var(--ibza-teal)]">OPERATOR CONNECTED</p>
                  </div>
                </div>
                <span className="rounded bg-black/60 px-2 py-0.5 ibza-mono text-[8px] text-[var(--ibza-amber)] border border-slate-800">
                  v0.9.4
                </span>
              </div>

              {/* Phone App Content Switcher */}
              <div className="my-4 h-64 overflow-y-auto rounded-2xl border border-slate-800 bg-black/50 p-3 ibza-mono text-[10px]">
                {activePhoneTab === 'TERMINAL' && (
                  <div className="space-y-2">
                    <p className="text-[var(--ibza-teal)]">// SYSTEM LOG INITIATED</p>
                    <p className="text-slate-300">› Quantum Core: Active</p>
                    <p className="text-slate-300">› Trading Signals: 14 New</p>
                    <p className="text-slate-300">› Flying Buds High Score: 4,820</p>
                    <div className="mt-4 rounded-xl border border-[var(--ibza-amber)]/30 bg-[var(--ibza-amber)]/10 p-2.5 text-white">
                      <p className="text-[9px] font-bold text-[var(--ibza-amber)]">🤖 AI COPILOT READY</p>
                      <p className="text-[8px] text-slate-300 mt-1">"Ready to deploy trading webhook or start game sync?"</p>
                    </div>
                  </div>
                )}

                {activePhoneTab === 'TRADING' && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-white font-bold">
                      <span>BTC/USDT</span>
                      <span className="text-[var(--ibza-teal)]">$64,820 (+3.4%)</span>
                    </div>
                    <div className="h-16 w-full rounded bg-slate-900/80 flex items-center justify-center text-[9px] text-[var(--ibza-text-dim)] border border-slate-800">
                      [ Interactive Mini-Chart ]
                    </div>
                    <p className="text-[9px] text-[var(--ibza-amber)]">⚡ Algorithmic Bot: Running Strategy Alpha</p>
                  </div>
                )}

                {activePhoneTab === 'GAME' && (
                  <div className="space-y-2 text-center py-2">
                    <p className="text-xs font-bold text-white">🎮 FLYING BUDS SYNC</p>
                    <p className="text-[9px] text-[var(--ibza-text-dim)]">Global Rank: #12</p>
                    <div className="my-2 rounded-xl bg-slate-900 p-2 text-xs text-[var(--ibza-amber)] font-mono border border-slate-800">
                      BEST: 4,820 PTS
                    </div>
                    <a
                      href="/ibza-flying-buds"
                      className="inline-block rounded-full bg-[var(--ibza-teal)] px-4 py-1 text-[9px] font-bold text-black"
                    >
                      Play Web Version
                    </a>
                  </div>
                )}

                {activePhoneTab === 'STORE' && (
                  <div className="space-y-2">
                    <p className="text-[var(--ibza-amber)]">// ECOSYSTEM STORE</p>
                    <div className="rounded border border-slate-800 p-2 text-slate-200">
                      <p className="font-bold">@iBzA Cycle Sport</p>
                      <p className="text-[8px] text-[var(--ibza-text-dim)]">Smart Connected Edition</p>
                    </div>
                    <div className="rounded border border-slate-800 p-2 text-slate-200">
                      <p className="font-bold">@iBzA Drink Thermos</p>
                      <p className="text-[8px] text-[var(--ibza-text-dim)]">Hydration Telemetry Sync</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Phone Bottom Navigation Bar */}
              <div className="grid grid-cols-4 gap-1 border-t border-slate-800 pt-2">
                {(['TERMINAL', 'TRADING', 'GAME', 'STORE'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActivePhoneTab(tab)}
                    className={`rounded-lg py-1.5 text-center ibza-mono text-[8px] font-bold transition ${
                      activePhoneTab === tab
                        ? 'bg-[var(--ibza-amber)] text-black'
                        : 'text-[var(--ibza-text-faint)] hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="mt-2 text-center">
                <a
                  href="/app-os"
                  className="ibza-mono text-[9px] text-[var(--ibza-amber)] hover:underline font-bold"
                >
                  Open Full Screen OS Lab ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
