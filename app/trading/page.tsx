'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import IbzaSubPage from '../../components/ibza/IbzaSubPage'
import { brand } from '../../data/ibza'

interface MarketTicker {
  symbol: string
  name: string
  price: string
  change: string
  positive: boolean
  high: string
  low: string
  volume: string
}

const LIVE_TICKERS: MarketTicker[] = [
  { symbol: 'BTC/USDT', name: 'Bitcoin Perpetual', price: '$64,892.40', change: '+3.84%', positive: true, high: '$65,420', low: '$62,110', volume: '$28.4B' },
  { symbol: 'ETH/USDT', name: 'Ethereum Staking', price: '$3,482.15', change: '+2.41%', positive: true, high: '$3,510', low: '$3,390', volume: '$14.2B' },
  { symbol: 'SOL/USDT', name: 'Solana High Speed', price: '$158.30', change: '+6.12%', positive: true, high: '$162.00', low: '$149.50', volume: '$6.8B' },
  { symbol: 'NIFTY 50', name: 'NSE Benchmark', price: '₹24,850.30', change: '+0.88%', positive: true, high: '₹24,920', low: '₹24,710', volume: '₹34,200 Cr' },
  { symbol: 'BANKNIFTY', name: 'Bank Index', price: '₹51,340.80', change: '-0.32%', positive: false, high: '₹51,800', low: '₹51,200', volume: '₹18,900 Cr' },
  { symbol: 'NDX 100', name: 'Nasdaq Tech Index', price: '19,840.20', change: '+1.15%', positive: true, high: '19,950', low: '19,720', volume: '$42.1B' },
]

export default function TradingPage() {
  const [activeStrategy, setActiveStrategy] = useState<'ALPHA-MOMENTUM' | 'ORDERFLOW-SCALP' | 'MEAN-REVERSION' | 'ARBITRAGE'>('ALPHA-MOMENTUM')
  const [selectedIndicator, setSelectedIndicator] = useState<'EMA' | 'RSI' | 'MACD' | 'DELTA'>('EMA')
  const [logs, setLogs] = useState<string[]>([])

  useEffect(() => {
    const initialLogs = [
      `[${new Date().toLocaleTimeString()}] WebSocket Stream Connected: wss://feed.ibza.quant/telemetry`,
      `[${new Date().toLocaleTimeString()}] Algorithmic Bot: Strategy 'ALPHA-MOMENTUM' Initialized`,
      `[${new Date().toLocaleTimeString()}] Risk Engine: Maximum Daily Drawdown Guard Active (Hard Cap: 2.0%)`,
      `[${new Date().toLocaleTimeString()}] Kite API Token Verified: Zero Slippage Routing Enabled`,
      `[${new Date().toLocaleTimeString()}] AI Market Sentiment Score: 84/100 (Bullish Momentum)`,
    ]
    setLogs(initialLogs)

    const interval = setInterval(() => {
      const symbols = ['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'NIFTY 50']
      const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)]
      const signals = ['SIGNAL: Long Entry Triggered', 'LIMIT FILLED', 'TRAILING STOP ADJUSTED', 'AI Sentiment Confirmed']
      const randomSignal = signals[Math.floor(Math.random() * signals.length)]
      const newEntry = `[${new Date().toLocaleTimeString()}] ${randomSymbol} :: ${randomSignal}`

      setLogs((prev) => [newEntry, ...prev.slice(0, 7)])
    }, 4500)

    return () => clearInterval(interval)
  }, [])

  return (
    <IbzaSubPage
      code="SECTOR: FIN-TECH & QUANT LAB"
      kicker="HIGH-FREQUENCY ARCHITECTURE · ALGORITHMIC TRADING SYSTEMS"
      title="Precision Trading &"
      highlight="Algorithmic Engines."
      status="QUANT INFRASTRUCTURE // LIVE TELEMETRY STREAM"
    >
      {/* Live Market Ticker Ribbon */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 mb-10">
        {LIVE_TICKERS.map((ticker) => (
          <div
            key={ticker.symbol}
            className="ibza-panel rounded-2xl p-4 border border-[var(--ibza-line)] bg-black/60 transition hover:border-[var(--ibza-line-strong)]"
          >
            <div className="flex justify-between items-center">
              <span className="ibza-mono text-xs font-bold text-white">{ticker.symbol}</span>
              <span
                className={`ibza-mono text-[10px] font-bold px-1.5 py-0.5 rounded ${
                  ticker.positive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                }`}
              >
                {ticker.change}
              </span>
            </div>
            <p className="text-lg font-black text-white mt-1.5">{ticker.price}</p>
            <div className="flex justify-between text-[9px] text-slate-400 ibza-mono mt-2">
              <span>H: {ticker.high}</span>
              <span>L: {ticker.low}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Cyber Trading Terminal Overview */}
      <div className="ibza-panel-strong rounded-3xl p-6 sm:p-8 border border-[var(--ibza-line)] bg-[#090b12]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--ibza-line)] pb-5 mb-6">
          <div>
            <span className="ibza-tag text-[var(--ibza-teal)]">// TELEMETRY CONSOLE v4.2</span>
            <h3 className="ibza-display text-2xl sm:text-3xl text-white mt-1">
              Autonomous <span className="ibza-glow-amber">Execution Pipeline</span>
            </h3>
          </div>

          {/* Strategy Selectors */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {(['ALPHA-MOMENTUM', 'ORDERFLOW-SCALP', 'MEAN-REVERSION', 'ARBITRAGE'] as const).map((strat) => (
              <button
                key={strat}
                type="button"
                onClick={() => setActiveStrategy(strat)}
                className={`rounded-xl px-3 py-1.5 ibza-mono text-[10px] font-bold transition ${
                  activeStrategy === strat
                    ? 'bg-[var(--ibza-amber)] text-black shadow-md'
                    : 'border border-[var(--ibza-line)] bg-black/50 text-slate-400 hover:text-white'
                }`}
              >
                {strat}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Terminal Canvas & Simulated Orderflow */}
        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          {/* Main Chart Simulator */}
          <div className="rounded-2xl border border-[var(--ibza-line)] bg-black/70 p-5 flex flex-col justify-between min-h-[340px]">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="ibza-mono text-xs font-bold text-white">BTC/USDT · 1-MINUTE HIGH FREQUENCY</span>
              </div>
              <div className="flex gap-1">
                {(['EMA', 'RSI', 'MACD', 'DELTA'] as const).map((ind) => (
                  <button
                    key={ind}
                    type="button"
                    onClick={() => setSelectedIndicator(ind)}
                    className={`rounded px-2 py-0.5 ibza-mono text-[9px] font-bold ${
                      selectedIndicator === ind
                        ? 'bg-[var(--ibza-teal)] text-black'
                        : 'bg-slate-900 text-slate-400 hover:text-white'
                    }`}
                  >
                    {ind}
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated Dynamic Candle Bars */}
            <div className="my-6 flex items-end justify-between gap-1.5 h-36 px-2">
              {[42, 58, 52, 65, 78, 70, 85, 92, 88, 95, 84, 98, 110, 105, 122, 118, 134, 140, 132, 148].map(
                (val, idx) => {
                  const isUp = idx === 0 || val >= [42, 58, 52, 65, 78, 70, 85, 92, 88, 95, 84, 98, 110, 105, 122, 118, 134, 140, 132, 148][idx - 1]
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-1 group">
                      <div className="h-4 w-[1px] bg-slate-700 group-hover:bg-amber-400" />
                      <div
                        style={{ height: `${(val / 150) * 100}%` }}
                        className={`w-full rounded-sm transition-all duration-300 ${
                          isUp
                            ? 'bg-emerald-500/80 group-hover:bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.3)]'
                            : 'bg-rose-500/80 group-hover:bg-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.3)]'
                        }`}
                      />
                    </div>
                  )
                }
              )}
            </div>

            {/* Active Telemetry Stats */}
            <div className="grid grid-cols-4 gap-2 border-t border-slate-800 pt-3 ibza-mono text-[10px]">
              <div>
                <span className="text-slate-500 block">EXECUTION LATENCY</span>
                <span className="text-[var(--ibza-teal)] font-bold">11.4 ms</span>
              </div>
              <div>
                <span className="text-slate-500 block">WIN RATIO</span>
                <span className="text-emerald-400 font-bold">78.4%</span>
              </div>
              <div>
                <span className="text-slate-500 block">SHARPE RATIO</span>
                <span className="text-white font-bold">2.84</span>
              </div>
              <div>
                <span className="text-slate-500 block">KILL SWITCH</span>
                <span className="text-[var(--ibza-amber)] font-bold">STANDBY (0.0% DD)</span>
              </div>
            </div>
          </div>

          {/* Right: Live Signal Terminal Stream */}
          <div className="rounded-2xl border border-[var(--ibza-line)] bg-black/80 p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
                <span className="ibza-mono text-[10px] font-bold text-[var(--ibza-amber)]">
                  ⚡ REAL-TIME EXECUTION LOGS
                </span>
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              </div>

              <div className="space-y-2 overflow-y-auto max-h-56 pr-1 ibza-mono text-[10px]">
                {logs.map((log, i) => (
                  <p key={i} className="text-slate-300 leading-relaxed border-l-2 border-[var(--ibza-amber)]/40 pl-2">
                    {log}
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-4 border-t border-slate-800 pt-3">
              <a
                href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
                  'Hi Laraib! I am interested in architecting a FinTech / Algorithmic Trading System for my fund or personal trading desk.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full block rounded-xl bg-[var(--ibza-amber)] py-2.5 text-center ibza-mono text-[10px] font-black uppercase tracking-wider text-black transition hover:scale-105"
              >
                Book FinTech Architecture Sprint →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Quant Terminal Hardware & Cluster Lab Showcase */}
      <div className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="ibza-tag">// HARDWARE COCKPIT & CLUSTER LAB</span>
            <h3 className="ibza-display text-3xl sm:text-4xl text-white mt-2">
              Quant Trading <span className="ibza-glow-amber">Command Center</span>
            </h3>
          </div>
          <p className="ibza-mono text-xs text-[var(--ibza-text-dim)] max-w-sm">
            High-density multi-display terminals & low-latency execution node pipelines.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              src: '/images/codescreen.jpg',
              title: 'Multi-Display Matrix & Code Stream',
              desc: 'Dual-display terminal monitoring Level 2 depth and real-time execution pipelines.',
              tag: 'TERMINAL 01',
            },
            {
              src: '/images/aifuture.jpg',
              title: 'Neural Matrix & Algorithmic Indicators',
              desc: 'AI-assisted pattern recognition and automated volatility cluster modeling.',
              tag: 'AI ENGINE',
            },
            {
              src: '/images/workspace.jpg',
              title: 'Systems Workstation & Edge Node',
              desc: 'Dedicated hardware workstation with redundant power and fiber backhaul.',
              tag: 'STATION LRB',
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

      {/* 4 Quantitative Pillars */}
      <div className="mt-16">
        <span className="ibza-tag">// QUANT ARCHITECTURE CAPABILITIES</span>
        <h3 className="ibza-display text-3xl sm:text-4xl text-white mt-2 mb-8">
          FinTech Systems <span className="ibza-glow-amber">Built for Alpha</span>
        </h3>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'Sub-Millisecond WebSockets',
              desc: 'High-frequency binary streams and zero-overhead JSON event pumps built on Node.js and Next.js Edge handlers.',
              tag: '< 12ms PING',
            },
            {
              title: 'Automated Broker Connectors',
              desc: 'Direct multi-threaded integration with Zerodha Kite, Binance Futures, Interactive Brokers, and Angel One.',
              tag: '100% RELIABLE',
            },
            {
              title: 'Capital Preservation Guard',
              desc: 'Automated circuit breakers, maximum slippage protection, and algorithmic position sizing based on Kelly Criterion.',
              tag: 'ZERO DRAWDOWN RISK',
            },
            {
              title: 'AI Sentiment Intelligence',
              desc: 'Gemini-driven real-time financial news sentiment extraction and automated macro correlation alerting.',
              tag: 'GEMINI LLM ENGINE',
            },
          ].map((card, i) => (
            <div key={i} className="ibza-panel rounded-3xl p-6 transition hover:border-[var(--ibza-line-strong)]">
              <span className="ibza-tag text-[var(--ibza-teal)]">{card.tag}</span>
              <h4 className="ibza-mono text-lg font-bold text-white mt-3">{card.title}</h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing & Booking Callout */}
      <div className="mt-16 rounded-[2.5rem] border-2 border-[var(--ibza-teal)] bg-black/80 p-8 sm:p-12 text-center shadow-[0_0_40px_rgba(45,212,191,0.15)]">
        <span className="ibza-tag text-[var(--ibza-teal)]">BESPOKE TRADING INFRASTRUCTURE</span>
        <h3 className="ibza-display text-3xl sm:text-5xl text-white mt-3">
          Deploy Your Custom <span className="text-[var(--ibza-teal)]">Trading Suite</span>
        </h3>
        <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
          Whether you require a proprietary trading dashboard, automated signal dispatch bot, or complete broker connector suite — let’s architect your engine today.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
              'Hi Laraib! I want to discuss building a custom FinTech / Trading Bot application.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[var(--ibza-teal)] px-8 py-4 ibza-mono text-xs font-black uppercase tracking-[0.2em] text-black transition hover:scale-105"
          >
            ⚡ Connect on WhatsApp ({brand.phoneFormatted})
          </a>
          <Link
            href="/pricing"
            className="rounded-full border border-[var(--ibza-line-strong)] bg-white/5 px-8 py-4 ibza-mono text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-white/10"
          >
            View Trading Suite Pricing →
          </Link>
        </div>
      </div>
    </IbzaSubPage>
  )
}
