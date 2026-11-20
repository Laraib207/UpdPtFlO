'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface MarketTicker {
  symbol: string
  pair: string
  price: string
  change: string
  isUp: boolean
  volume: string
  signal: 'STRONG BUY' | 'ACCUMULATE' | 'NEUTRAL' | 'TARGET HIT'
}

const initialTickers: MarketTicker[] = [
  { symbol: 'BTC', pair: 'BTC/USDT', price: '64,820.50', change: '+3.42%', isUp: true, volume: '$28.4B', signal: 'STRONG BUY' },
  { symbol: 'ETH', pair: 'ETH/USDT', price: '3,490.12', change: '+2.18%', isUp: true, volume: '$14.1B', signal: 'ACCUMULATE' },
  { symbol: 'SOL', pair: 'SOL/USDT', price: '158.40', change: '+5.76%', isUp: true, volume: '$4.8B', signal: 'STRONG BUY' },
  { symbol: 'NIFTY', pair: 'NIFTY 50', price: '24,850.10', change: '+0.84%', isUp: true, volume: '₹42,100Cr', signal: 'NEUTRAL' },
  { symbol: 'NASDAQ', pair: 'NDX 100', price: '19,740.80', change: '+1.15%', isUp: true, volume: '$92.0B', signal: 'TARGET HIT' },
]

const tradingTechPillars = [
  {
    code: 'SYS-01',
    title: 'Algorithmic Trading & Execution Engines',
    desc: 'High-frequency order routing, sub-millisecond execution connectors, automated risk management algorithms, and custom strategy bots for crypto and equities.',
    tags: ['WebSockets', 'Rust/Node.js', 'Binance API', 'Zerodha Kite', 'Low-Latency'],
    stat: '< 12ms Execution Latency',
  },
  {
    code: 'SYS-02',
    title: 'FinTech & Real-Time Telemetry Dashboards',
    desc: 'Institutional-grade charting, orderbook visualization, live portfolio analytics, and automated trade journaling interfaces built with Next.js & WebGL.',
    tags: ['Next.js 14', 'TradingView Lightweight', 'WebGL', 'Tailwind CSS'],
    stat: '60 FPS Canvas Rendering',
  },
  {
    code: 'SYS-03',
    title: 'AI Market Intelligence & Sentiment Engines',
    desc: 'Custom LLM-powered news sentiment scrapers, quantitative predictive models, and automated Telegram/Discord trade signal broadcasters.',
    tags: ['Gemini Pro', 'Vector DB', 'Python Microservices', 'RAG Pipelines'],
    stat: '94.2% Sentiment Precision',
  },
  {
    code: 'SYS-04',
    title: 'Web3 & Smart Contract Security Architecture',
    desc: 'Decentralized protocol integration, non-custodial wallet auth, automated smart contract auditing, and institutional liquidity pool analytics.',
    tags: ['Solidity', 'Ethers.js', 'Wagmi/Viem', 'Multi-Sig Security'],
    stat: '100% Non-Custodial Sync',
  },
]

export default function IbzaTradingTech() {
  const [tickers, setTickers] = useState<MarketTicker[]>(initialTickers)
  const [activeTab, setActiveTab] = useState<'TELEMETRY' | 'ARCHITECTURE' | 'SIGNALS'>('TELEMETRY')
  const [simulatedLogs, setSimulatedLogs] = useState<string[]>([])
  const [selectedIndicator, setSelectedIndicator] = useState<'EMA' | 'RSI' | 'MACD' | 'ORDERFLOW'>('EMA')

  // Simulate real-time live trading ticker stream
  useEffect(() => {
    const interval = setInterval(() => {
      setTickers((prev) =>
        prev.map((t) => {
          const numPrice = parseFloat(t.price.replace(/,/g, ''))
          const delta = (Math.random() - 0.48) * (numPrice * 0.002)
          const newPrice = (numPrice + delta).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })
          const isUp = delta >= 0
          return {
            ...t,
            price: newPrice,
            isUp,
          }
        })
      )
    }, 2400)

    return () => clearInterval(interval)
  }, [])

  // Simulate live engine logs
  useEffect(() => {
    const logs = [
      '[ORBIT-ENGINE] WebSockets Connected :: Latency: 9ms',
      '[AI-SENTIMENT] Gemini Core Analyzed 420 Macro Feeds :: Bullish Index 78.4%',
      '[EXEC-NODE] Arbitrage Opportunity Detected across 3 Liquidity Pools :: Margin +1.84%',
      '[RISK-GUARD] Stop-Loss Parameter Verified & Enforced across Active Webhooks',
      '[QUANT-RAG] Real-time Fibonacci & EMA 200 Convergence Confirmed on BTC/USDT',
    ]
    setSimulatedLogs(logs)

    const logInterval = setInterval(() => {
      const newLog = `[TELEMETRY-${Date.now().toString().slice(-4)}] Node ${Math.floor(
        Math.random() * 8 + 1
      )} :: Processed ${(Math.random() * 40 + 10).toFixed(1)}k signals/sec :: Memory 18%`
      setSimulatedLogs((prev) => [newLog, ...prev.slice(0, 4)])
    }, 3500)

    return () => clearInterval(logInterval)
  }, [])

  return (
    <section id="trading" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="ibza-tag">SECTOR: IT SYSTEMS & FINTECH</span>
              <span className="flex items-center gap-1 rounded-full border border-[var(--ibza-teal)]/30 bg-[var(--ibza-teal)]/10 px-2.5 py-0.5 ibza-mono text-[9px] text-[var(--ibza-teal)]">
                <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[var(--ibza-teal)]" />
                QUANTUM ENGINE LIVE
              </span>
            </div>
            <h2 className="ibza-display mt-3 text-4xl text-white sm:text-6xl">
              Trading & <span className="ibza-glow-amber">FinTech</span> Architecture
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[var(--ibza-text-dim)]">
            Engineering high-frequency trading systems, ultra-low latency market dashboards, quantitative algorithms, and AI-driven predictive intelligence.
          </p>
        </div>

        {/* Live Market Ticker Ribbon */}
        <div className="ibza-panel-strong mb-10 overflow-x-auto rounded-2xl border border-[var(--ibza-line)] p-3">
          <div className="flex min-w-[700px] items-center justify-between gap-4">
            {tickers.map((t) => (
              <div
                key={t.symbol}
                className="flex items-center gap-3 rounded-xl border border-[var(--ibza-line)] bg-black/40 px-4 py-2.5 transition hover:border-[var(--ibza-amber)]"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-xs">{t.symbol}</span>
                    <span className="ibza-mono text-[9px] text-[var(--ibza-text-faint)]">{t.pair}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="ibza-mono text-sm font-semibold text-white">${t.price}</span>
                    <span
                      className={`ibza-mono text-[10px] font-bold ${
                        t.isUp ? 'text-[var(--ibza-teal)]' : 'text-red-400'
                      }`}
                    >
                      {t.change}
                    </span>
                  </div>
                </div>
                <span className="rounded-md border border-[var(--ibza-line)] bg-white/5 px-2 py-1 ibza-mono text-[8px] font-bold uppercase tracking-wider text-[var(--ibza-amber)]">
                  {t.signal}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Interactive Grid */}
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          {/* LEFT: 4 Core IT Pillars */}
          <div className="grid gap-4 sm:grid-cols-2">
            {tradingTechPillars.map((p, i) => (
              <motion.div
                key={p.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="ibza-panel group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 transition hover:border-[var(--ibza-amber)]/60"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="ibza-tag ibza-glow-amber">{p.code}</span>
                    <span className="rounded-full border border-[var(--ibza-line)] bg-black/50 px-2.5 py-0.5 ibza-mono text-[9px] text-[var(--ibza-teal)]">
                      {p.stat}
                    </span>
                  </div>

                  <h3 className="ibza-mono mt-4 text-lg font-bold leading-snug text-white group-hover:text-[var(--ibza-amber)] transition-colors">
                    {p.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-6 text-[var(--ibza-text-dim)]">{p.desc}</p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="ibza-mono rounded-md border border-[var(--ibza-line)] bg-black/40 px-2 py-0.5 text-[9px] uppercase tracking-wider text-[var(--ibza-text-faint)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* RIGHT: Live Cyber Terminal & Simulator */}
          <div className="ibza-panel-strong ibza-frame flex flex-col justify-between rounded-[2rem] p-6">
            <div>
              {/* Terminal Titlebar */}
              <div className="flex items-center justify-between border-b border-[var(--ibza-line)] pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                  <span className="h-3 w-3 rounded-full bg-teal-500/80" />
                  <span className="ml-2 ibza-mono text-[11px] font-bold text-white">
                    IBZA-TERMINAL :: QUANT_NODE_01
                  </span>
                </div>
                <div className="flex gap-1.5">
                  {(['EMA', 'RSI', 'MACD', 'ORDERFLOW'] as const).map((ind) => (
                    <button
                      key={ind}
                      type="button"
                      onClick={() => setSelectedIndicator(ind)}
                      className={`ibza-mono rounded px-2 py-0.5 text-[9px] font-bold transition ${
                        selectedIndicator === ind
                          ? 'bg-[var(--ibza-amber)] text-black'
                          : 'border border-[var(--ibza-line)] text-[var(--ibza-text-dim)] hover:text-white'
                      }`}
                    >
                      {ind}
                    </button>
                  ))}
                </div>
              </div>

              {/* Simulated Chart Waveform */}
              <div className="relative my-5 h-44 w-full overflow-hidden rounded-xl border border-[var(--ibza-line)] bg-black/60 p-3">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:24px_24px]" />
                
                {/* SVG Visual Candlestick Waveform */}
                <svg className="h-full w-full" viewBox="0 0 400 120" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f6b53c" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#f6b53c" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  {/* Candlesticks lines */}
                  <path
                    d="M 10 90 L 40 75 L 70 85 L 110 50 L 150 65 L 190 35 L 230 45 L 280 20 L 320 30 L 360 15 L 390 10"
                    fill="none"
                    stroke="#f6b53c"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M 10 90 L 40 75 L 70 85 L 110 50 L 150 65 L 190 35 L 230 45 L 280 20 L 320 30 L 360 15 L 390 10 L 390 120 L 10 120 Z"
                    fill="url(#chartGrad)"
                  />
                  {/* Indicator Line */}
                  <path
                    d="M 10 95 L 60 88 L 120 72 L 180 58 L 240 46 L 300 38 L 360 26 L 390 20"
                    fill="none"
                    stroke="#1aa589"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                </svg>

                <div className="absolute right-3 top-3 rounded bg-black/80 px-2 py-1 ibza-mono text-[9px] text-[var(--ibza-teal)] border border-[var(--ibza-line)]">
                  ACTIVE: {selectedIndicator} 200 // MOMENTUM: +7.2%
                </div>
              </div>

              {/* Real-time Simulated Telemetry Stream */}
              <div className="space-y-1.5 rounded-xl border border-[var(--ibza-line)] bg-black/80 p-3.5 ibza-mono text-[10px]">
                <p className="text-[var(--ibza-text-faint)] uppercase tracking-wider">// REAL-TIME QUANT STREAM</p>
                {simulatedLogs.map((log, idx) => (
                  <p key={idx} className="truncate text-slate-300">
                    <span className="text-[var(--ibza-amber)]">›</span> {log}
                  </p>
                ))}
              </div>
            </div>

            {/* Bottom Action CTA */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row items-center justify-between border-t border-[var(--ibza-line)] pt-4">
              <div>
                <p className="ibza-mono text-[10px] text-[var(--ibza-text-faint)]">ENTERPRISE INQUIRIES</p>
                <p className="text-xs font-bold text-white">Custom Bot / FinTech Deployment</p>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <a
                  href="/trading"
                  className="w-full sm:w-auto rounded-full border border-[var(--ibza-line-strong)] bg-white/5 px-5 py-2.5 text-center ibza-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-white/10"
                >
                  Full Quant Terminal ↗
                </a>
                <a
                  href="/contact"
                  className="w-full sm:w-auto rounded-full bg-[var(--ibza-amber)] px-5 py-2.5 text-center ibza-mono text-[10px] font-black uppercase tracking-[0.18em] text-black transition hover:scale-105"
                >
                  Deploy Engine →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
