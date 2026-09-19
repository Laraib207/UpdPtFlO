'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import IbzaSubPage from '../../components/ibza/IbzaSubPage'
import IbzaStudioAudio from '../../components/ibza/IbzaStudioAudio'
import IbzaStudioCamera from '../../components/ibza/IbzaStudioCamera'
import IbzaStudioGrading from '../../components/ibza/IbzaStudioGrading'
import FlyingBudsGame from '../../components/ibza/FlyingBudsGame'
import { brand, services, flyBudsUrl } from '../../data/ibza'
import {
  Radio,
  Camera,
  Sliders,
  Gamepad2,
  Layers,
  Sparkles,
  Film,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Crown,
  Monitor,
  Mic,
  Cpu,
} from 'lucide-react'

type StudioTab = 'lofi' | 'camera' | 'grading' | 'arcade' | 'pipeline'

export default function IbzaStudioPage() {
  const [activeTab, setActiveTab] = useState<StudioTab>('camera')

  return (
    <IbzaSubPage
      code="PRD-03"
      kicker="CREATIVE & CINEMATIC LAB"
      title="@iBzA"
      highlight="Royal Studio"
      status="LIVE ON AIR"
    >
      {/* Intro Description */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <p className="max-w-3xl text-base leading-8 text-[var(--ibza-text-dim)] sm:text-lg">
          Welcome to <strong className="text-white font-bold">@iBzA Royal Studio</strong> — the flagship
          cinematic, engineering, and audio workstation crafted by <span className="text-[var(--ibza-amber)]">TheLaraib</span>.
          From live 4K shooting and interactive camera telemetry to relaxing analog lo-fi beats,
          color grading LUT engines, and in-house arcade gaming, this is the master control room where digital art meets high-performance engineering.
        </p>

        {/* Live Status Badge */}
        <div className="flex items-center gap-3 rounded-2xl border border-[var(--ibza-amber)]/40 bg-black/60 px-4 py-3 backdrop-blur-md shrink-0">
          <div className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500" />
          </div>
          <div>
            <div className="ibza-mono text-[10px] uppercase tracking-widest text-[var(--ibza-amber)] font-bold">
              STUDIO ON AIR
            </div>
            <div className="ibza-mono text-xs font-bold text-white">4K 60FPS ACEScc</div>
          </div>
        </div>
      </div>

      {/* Royal Master Studio Deck Navigation Tabs */}
      <div className="mt-10 overflow-x-auto pb-2">
        <div className="flex items-center gap-2 rounded-2xl border border-[var(--ibza-line)] bg-black/70 p-1.5 backdrop-blur-xl min-w-max">
          <button
            onClick={() => setActiveTab('camera')}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs ibza-mono font-bold transition-all ${
              activeTab === 'camera'
                ? 'bg-[var(--ibza-amber)] text-black shadow-[0_0_20px_rgba(246,181,60,0.4)]'
                : 'text-[var(--ibza-text-dim)] hover:text-white hover:bg-white/5'
            }`}
          >
            <Camera className="h-4 w-4" />
            <span>4K CAMERA & SHOOTING BAY</span>
          </button>

          <button
            onClick={() => setActiveTab('lofi')}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs ibza-mono font-bold transition-all ${
              activeTab === 'lofi'
                ? 'bg-[var(--ibza-amber)] text-black shadow-[0_0_20px_rgba(246,181,60,0.4)]'
                : 'text-[var(--ibza-text-dim)] hover:text-white hover:bg-white/5'
            }`}
          >
            <Radio className="h-4 w-4" />
            <span>LO-FI LOUNGE & SYNTH</span>
          </button>

          <button
            onClick={() => setActiveTab('grading')}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs ibza-mono font-bold transition-all ${
              activeTab === 'grading'
                ? 'bg-[var(--ibza-amber)] text-black shadow-[0_0_20px_rgba(246,181,60,0.4)]'
                : 'text-[var(--ibza-text-dim)] hover:text-white hover:bg-white/5'
            }`}
          >
            <Sliders className="h-4 w-4" />
            <span>COLOR CORRECTION & LUTs</span>
          </button>

          <button
            onClick={() => setActiveTab('arcade')}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs ibza-mono font-bold transition-all ${
              activeTab === 'arcade'
                ? 'bg-[var(--ibza-amber)] text-black shadow-[0_0_20px_rgba(246,181,60,0.4)]'
                : 'text-[var(--ibza-text-dim)] hover:text-white hover:bg-white/5'
            }`}
          >
            <Gamepad2 className="h-4 w-4" />
            <span>FLYING BUDS ARCADE</span>
          </button>

          <button
            onClick={() => setActiveTab('pipeline')}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs ibza-mono font-bold transition-all ${
              activeTab === 'pipeline'
                ? 'bg-[var(--ibza-amber)] text-black shadow-[0_0_20px_rgba(246,181,60,0.4)]'
                : 'text-[var(--ibza-text-dim)] hover:text-white hover:bg-white/5'
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>GEAR VAULT & PIPELINE</span>
          </button>
        </div>
      </div>

      {/* Active Studio Facility View */}
      <div className="mt-6">
        {activeTab === 'camera' && <IbzaStudioCamera />}
        {activeTab === 'lofi' && <IbzaStudioAudio />}
        {activeTab === 'grading' && <IbzaStudioGrading />}
        {activeTab === 'arcade' && (
          <div className="space-y-6">
            <FlyingBudsGame />
            <div className="rounded-3xl border border-[var(--ibza-line)] bg-black/40 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="ibza-mono text-base font-bold text-white flex items-center gap-2">
                  <Gamepad2 className="h-5 w-5 text-[var(--ibza-amber)]" />
                  WANT FULL SCREEN IMMERSION?
                </h4>
                <p className="ibza-mono text-xs text-[var(--ibza-text-dim)] mt-1">
                  Launch the full standalone Flying Buds game portal in dedicated high-res display.
                </p>
              </div>
              <a
                href={flyBudsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--ibza-amber)] px-6 py-3 text-xs font-black uppercase tracking-wider text-black transition hover:scale-105 shrink-0"
              >
                <span>OPEN FULL GAME PORTAL</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}
        {activeTab === 'pipeline' && (
          <div className="grid gap-6 md:grid-cols-2">
            {/* Hardware Rig */}
            <div className="ibza-panel rounded-3xl p-6 border border-[var(--ibza-line)]">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-[var(--ibza-amber)]/20 border border-[var(--ibza-amber)] flex items-center justify-center text-[var(--ibza-amber)]">
                  <Monitor className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="ibza-mono text-base font-bold text-white">WORKSTATION & HARDWARE</h4>
                  <p className="ibza-mono text-[9px] text-[var(--ibza-text-dim)]">PRODUCTION RIG 2026</p>
                </div>
              </div>
              <ul className="mt-4 space-y-2.5 text-xs ibza-mono text-[var(--ibza-text-dim)]">
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span>Display Architecture:</span>
                  <span className="text-white font-bold">Dual 4K Color-Accurate Monitors (10-bit DCI-P3)</span>
                </li>
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span>Camera Sensor:</span>
                  <span className="text-white font-bold">4K Full-Frame Cinema Rig (f/1.2 & f/1.4 Primes)</span>
                </li>
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span>Audio Interface:</span>
                  <span className="text-white font-bold">Analog Tube Preamp & Studio Condenser Mics</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Compute Engine:</span>
                  <span className="text-white font-bold">High-Bandwidth Edge Rendering & NVMe RAID</span>
                </li>
              </ul>
            </div>

            {/* Software Pipeline */}
            <div className="ibza-panel rounded-3xl p-6 border border-[var(--ibza-line)]">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-emerald-400">
                  <Cpu className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="ibza-mono text-base font-bold text-white">SOFTWARE & PIPELINE</h4>
                  <p className="ibza-mono text-[9px] text-[var(--ibza-text-dim)]">ACEScc WORKFLOW</p>
                </div>
              </div>
              <ul className="mt-4 space-y-2.5 text-xs ibza-mono text-[var(--ibza-text-dim)]">
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span>Full-Stack Development:</span>
                  <span className="text-white font-bold">Next.js 14/15 · React · TypeScript · Node.js</span>
                </li>
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span>Color Grading & LUTs:</span>
                  <span className="text-white font-bold">DaVinci Resolve Studio · 3D LUT Presets</span>
                </li>
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span>Motion & Visual FX:</span>
                  <span className="text-white font-bold">Framer Motion · WebGL · After Effects</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Audio Mastering:</span>
                  <span className="text-white font-bold">Web Audio API · Lo-Fi Synthesizer Engines</span>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Studio Production Capabilities */}
      <h2 className="ibza-display mt-16 text-3xl text-white sm:text-4xl">
        Studio <span className="ibza-glow-amber">Capabilities</span>
      </h2>
      <p className="mt-2 text-sm text-[var(--ibza-text-dim)] max-w-xl">
        Whether crafting an ultra-luxury web portal, a viral marketing reel, or proprietary interactive games, @iBzA Studio executes with royal craftsmanship.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((svc) => (
          <div key={svc.id} className="ibza-panel ibza-frame rounded-3xl p-6 transition hover:border-[var(--ibza-line-strong)]">
            <span className="ibza-tag ibza-glow-amber">{svc.id}</span>
            <h3 className="ibza-mono mt-3 text-lg font-bold text-white">{svc.title}</h3>
            <p className="mt-2 text-xs leading-6 text-[var(--ibza-text-dim)]">{svc.desc}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {svc.tags.map((t) => (
                <span
                  key={t}
                  className="ibza-mono rounded-full border border-[var(--ibza-line)] px-2.5 py-0.5 text-[9px] uppercase tracking-wider text-[var(--ibza-text-dim)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Royal Commission Direct CTA */}
      <div className="ibza-panel-strong ibza-frame mt-16 rounded-3xl p-8 text-center relative overflow-hidden">
        <div className="pointer-events-none absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-[var(--ibza-amber)] opacity-10 blur-3xl" />
        <Crown className="mx-auto h-10 w-10 text-[var(--ibza-amber)]" />
        <p className="ibza-tag mt-4">// ROYAL STUDIO PRODUCTION COMMISSION</p>
        <h3 className="ibza-mono mt-2 text-2xl sm:text-3xl font-bold text-white">
          Ready to Produce Your Next Masterpiece?
        </h3>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[var(--ibza-text-dim)]">
          Commission @iBzA Studio for full-stack engineering, high-conversion brand design, or interactive media experiences. Direct line to the founder.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
              'Hi Laraib! I explored @iBzA Royal Studio and want to discuss commissioning a project.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--ibza-amber)] px-8 py-3.5 text-xs font-black uppercase tracking-wider text-black transition hover:scale-105 shadow-[0_0_25px_rgba(246,181,60,0.35)]"
          >
            <span>Commission Studio via WhatsApp</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--ibza-line-strong)] px-8 py-3.5 text-xs font-black uppercase tracking-wider text-white transition hover:bg-white/5"
          >
            Transmission Dispatcher
          </Link>
        </div>
      </div>
    </IbzaSubPage>
  )
}
