'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import { Camera, Eye, Zap, Crosshair, Grid, Sliders, Maximize2, RefreshCw } from 'lucide-react'

interface StudioScene {
  id: string
  title: string
  category: string
  image: string
  focal: string
}

const SCENES: StudioScene[] = [
  {
    id: 'scene-1',
    title: 'TheLaraib Executive Portrait',
    category: 'Director / Founder Shoot',
    image: '/images/lb1.jpeg',
    focal: '85mm f/1.2 Royal Portrait',
  },
  {
    id: 'scene-2',
    title: 'Studio Command & Dual Monitors',
    category: 'Production Control Room',
    image: '/images/codescreen.jpg',
    focal: '24mm f/2.8 Ultra-Wide Suite',
  },
  {
    id: 'scene-3',
    title: 'Workstation Coffee & Creative Flow',
    category: 'Physical Lab Workstation',
    image: '/images/coffeecoding.jpg',
    focal: '50mm f/1.4 Master Prime',
  },
  {
    id: 'scene-4',
    title: 'Hardware & Code Architecture Lab',
    category: 'Studio Hardware Bay',
    image: '/images/workspace.jpg',
    focal: '35mm f/1.8 Cinema Rig',
  },
]

export default function IbzaStudioCamera() {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0)
  const [aspectRatio, setAspectRatio] = useState<'16/9' | '2.39/1' | '4/3' | '9/16'>('16/9')
  const [showGrid, setShowGrid] = useState(true)
  const [showZebra, setShowZebra] = useState(false)
  const [iso, setIso] = useState('400')
  const [fStop, setFStop] = useState('f/1.4')
  const [shutterSpeed, setShutterSpeed] = useState('1/250')
  const [lensZoom, setLensZoom] = useState(1.0)
  const [isFlashing, setIsFlashing] = useState(false)
  const [shotsCount, setShotsCount] = useState(14)
  const [recentShots, setRecentShots] = useState<string[]>([
    '/images/lb1.jpeg',
    '/images/codescreen.jpg',
    '/images/coffeecoding.jpg',
  ])

  const audioCtxRef = useRef<AudioContext | null>(null)
  const scene = SCENES[activeSceneIndex]

  // Play realistic mechanical camera shutter click
  const triggerShutter = () => {
    setIsFlashing(true)
    setTimeout(() => setIsFlashing(false), 120)

    setShotsCount((prev) => prev + 1)
    setRecentShots((prev) => [scene.image, ...prev.slice(0, 5)])

    // Camera shutter audio
    try {
      if (!audioCtxRef.current && typeof window !== 'undefined') {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
        audioCtxRef.current = new AudioCtx()
      }
      if (audioCtxRef.current) {
        const ctx = audioCtxRef.current
        if (ctx.state === 'suspended') ctx.resume()
        const now = ctx.currentTime

        // Dual click-clack mechanical sound
        const osc1 = ctx.createOscillator()
        const gain1 = ctx.createGain()
        osc1.type = 'triangle'
        osc1.frequency.setValueAtTime(800, now)
        osc1.frequency.exponentialRampToValueAtTime(120, now + 0.04)
        gain1.gain.setValueAtTime(0.3, now)
        gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.04)
        osc1.connect(gain1)
        gain1.connect(ctx.destination)
        osc1.start(now)
        osc1.stop(now + 0.04)

        // Secondary mirror slap
        const osc2 = ctx.createOscillator()
        const gain2 = ctx.createGain()
        osc2.type = 'sine'
        osc2.frequency.setValueAtTime(450, now + 0.05)
        osc2.frequency.exponentialRampToValueAtTime(80, now + 0.09)
        gain2.gain.setValueAtTime(0.25, now + 0.05)
        gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.09)
        osc2.connect(gain2)
        gain2.connect(ctx.destination)
        osc2.start(now + 0.05)
        osc2.stop(now + 0.09)
      }
    } catch {
      // Audio error ignored
    }
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[var(--ibza-line-strong)] bg-[#07090e] p-4 sm:p-7 shadow-2xl">
      {/* Studio Header Ribbon */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ibza-line)] pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--ibza-amber)] text-black font-black text-sm">
            <Camera className="h-4 w-4" />
          </div>
          <div>
            <h3 className="ibza-mono text-sm sm:text-base font-bold text-white tracking-wider flex items-center gap-2">
              @iBzA CINEMA CAMERA & SHOOTING BAY
              <span className="rounded bg-red-500/20 px-2 py-0.5 text-[9px] font-mono text-red-400 border border-red-500/30 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping" />
                REC 4K 60FPS
              </span>
            </h3>
            <p className="ibza-mono text-[9px] sm:text-[10px] text-[var(--ibza-text-dim)] uppercase tracking-wider">
              VIRTUAL DIRECTOR RIG · REALTIME LENS TELEMETRY
            </p>
          </div>
        </div>

        {/* Viewfinder Aspect Selector */}
        <div className="flex items-center gap-1.5 rounded-xl border border-[var(--ibza-line)] bg-black/50 p-1">
          {(['16/9', '2.39/1', '4/3', '9/16'] as const).map((ratio) => (
            <button
              key={ratio}
              onClick={() => setAspectRatio(ratio)}
              className={`rounded-lg px-2.5 py-1 text-[9px] ibza-mono font-bold transition-all ${
                aspectRatio === ratio
                  ? 'bg-[var(--ibza-amber)] text-black'
                  : 'text-[var(--ibza-text-dim)] hover:text-white'
              }`}
            >
              {ratio === '2.39/1' ? 'ANAMORPHIC' : ratio}
            </button>
          ))}
        </div>
      </div>

      {/* Main Viewfinder Monitor */}
      <div className="mt-5 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="flex flex-col items-center">
          {/* Viewfinder Frame Shell */}
          <div
            className={`relative w-full max-w-2xl overflow-hidden rounded-2xl border-2 border-[var(--ibza-amber)]/60 bg-black shadow-[0_0_30px_rgba(0,0,0,0.9)] transition-all duration-300 ${
              aspectRatio === '16/9'
                ? 'aspect-[16/9]'
                : aspectRatio === '2.39/1'
                ? 'aspect-[2.39/1]'
                : aspectRatio === '4/3'
                ? 'aspect-[4/3]'
                : 'aspect-[9/16] max-w-xs'
            }`}
          >
            {/* Viewfinder Target Photo */}
            <div
              className="relative h-full w-full transition-transform duration-300"
              style={{ transform: `scale(${lensZoom})` }}
            >
              <Image
                src={scene.image}
                alt={scene.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 720px"
              />
            </div>

            {/* Shutter Flash Animation */}
            {isFlashing && (
              <div className="absolute inset-0 bg-white z-50 pointer-events-none transition-opacity duration-100" />
            )}

            {/* Viewfinder Rule-of-Thirds Grid */}
            {showGrid && (
              <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3 z-20">
                <div className="border-r border-b border-white/20" />
                <div className="border-r border-b border-white/20" />
                <div className="border-b border-white/20" />
                <div className="border-r border-b border-white/20" />
                <div className="border-r border-b border-white/20 flex items-center justify-center">
                  {/* Central Crosshair */}
                  <Crosshair className="h-6 w-6 text-[var(--ibza-amber)] opacity-70" />
                </div>
                <div className="border-b border-white/20" />
                <div className="border-r border-white/20" />
                <div className="border-r border-white/20" />
                <div />
              </div>
            )}

            {/* Corner Framing Brackets */}
            <div className="pointer-events-none absolute left-3 top-3 h-5 w-5 border-l-2 border-t-2 border-[var(--ibza-amber)] z-20" />
            <div className="pointer-events-none absolute right-3 top-3 h-5 w-5 border-r-2 border-t-2 border-[var(--ibza-amber)] z-20" />
            <div className="pointer-events-none absolute left-3 bottom-3 h-5 w-5 border-l-2 border-b-2 border-[var(--ibza-amber)] z-20" />
            <div className="pointer-events-none absolute right-3 bottom-3 h-5 w-5 border-r-2 border-b-2 border-[var(--ibza-amber)] z-20" />

            {/* Camera Viewfinder OSD Overlays */}
            <div className="pointer-events-none absolute left-4 top-4 z-30 flex items-center gap-2">
              <span className="ibza-mono rounded bg-red-600/90 px-1.5 py-0.5 text-[9px] font-black text-white">
                ● REC
              </span>
              <span className="ibza-mono rounded bg-black/70 px-2 py-0.5 text-[10px] text-white">
                00:14:32:08
              </span>
            </div>

            <div className="pointer-events-none absolute right-4 top-4 z-30 flex items-center gap-2 ibza-mono text-[10px] text-white bg-black/70 px-2.5 py-0.5 rounded">
              <span>BATT: 98%</span>
              <span className="text-[var(--ibza-amber)]">4K UHD</span>
            </div>

            <div className="pointer-events-none absolute left-4 bottom-4 z-30 flex flex-wrap gap-2 ibza-mono text-[10px] text-white bg-black/80 p-1.5 rounded-lg border border-white/10">
              <span className="text-[var(--ibza-amber)] font-bold">ISO {iso}</span>
              <span>·</span>
              <span>{fStop}</span>
              <span>·</span>
              <span>{shutterSpeed}</span>
              <span>·</span>
              <span className="text-emerald-400">WB 5600K</span>
            </div>

            <div className="pointer-events-none absolute right-4 bottom-4 z-30 ibza-mono text-[9px] text-white/80 bg-black/70 px-2 py-0.5 rounded">
              LENS: {lensZoom.toFixed(1)}x MAG
            </div>
          </div>

          {/* Quick Shutter Trigger Bar */}
          <div className="mt-4 flex w-full max-w-2xl items-center justify-between gap-4 rounded-2xl border border-[var(--ibza-line)] bg-black/50 p-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowGrid(!showGrid)}
                className={`rounded-xl border p-2 text-xs transition ${
                  showGrid
                    ? 'border-[var(--ibza-amber)] bg-[var(--ibza-amber)]/20 text-[var(--ibza-amber)]'
                    : 'border-white/10 text-white/60 hover:text-white'
                }`}
                title="Toggle Rule-of-Thirds Grid"
              >
                <Grid className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-1">
                <span className="ibza-mono text-[10px] text-[var(--ibza-text-dim)]">ZOOM:</span>
                {[1.0, 1.2, 1.5, 2.0].map((z) => (
                  <button
                    key={z}
                    onClick={() => setLensZoom(z)}
                    className={`rounded px-2 py-0.5 text-[9px] ibza-mono font-bold transition ${
                      lensZoom === z
                        ? 'bg-white text-black'
                        : 'bg-white/5 text-white/70 hover:bg-white/10'
                    }`}
                  >
                    {z}x
                  </button>
                ))}
              </div>
            </div>

            {/* Big Shutter Button */}
            <button
              onClick={triggerShutter}
              className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-2.5 text-xs font-black uppercase tracking-wider text-white transition hover:bg-red-500 hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(239,68,68,0.5)]"
            >
              <Zap className="h-4 w-4 fill-white" /> SNAP SHOT ({shotsCount})
            </button>
          </div>
        </div>

        {/* Scene Selection & Camera Telemetry Deck */}
        <div className="space-y-4">
          {/* Target Scene Selector */}
          <div className="rounded-2xl border border-[var(--ibza-line)] bg-black/40 p-4">
            <span className="ibza-mono text-[9px] uppercase tracking-wider text-[var(--ibza-text-faint)] block mb-2">
              ACTIVE SHOOTING SCENE
            </span>
            <div className="space-y-2">
              {SCENES.map((sc, idx) => (
                <button
                  key={sc.id}
                  onClick={() => setActiveSceneIndex(idx)}
                  className={`w-full flex items-center gap-3 rounded-xl border p-2.5 text-left transition-all ${
                    activeSceneIndex === idx
                      ? 'border-[var(--ibza-amber)] bg-[var(--ibza-amber)]/10 text-white'
                      : 'border-[var(--ibza-line)] bg-white/[0.02] text-[var(--ibza-text-dim)] hover:border-white/20 hover:text-white'
                  }`}
                >
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-white/10">
                    <Image src={sc.image} alt={sc.title} fill className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="ibza-mono text-xs font-bold text-white truncate">{sc.title}</p>
                    <p className="ibza-mono text-[9px] text-[var(--ibza-teal)]">{sc.focal}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Camera Settings Parameters */}
          <div className="rounded-2xl border border-[var(--ibza-line)] bg-black/40 p-4 space-y-3">
            <span className="ibza-mono text-[9px] uppercase tracking-wider text-[var(--ibza-text-faint)] block">
              CAMERA TELEMETRY ADJUSTMENTS
            </span>

            {/* Aperture F-Stop */}
            <div className="flex items-center justify-between text-xs">
              <span className="ibza-mono text-[10px] text-[var(--ibza-text-dim)]">APERTURE:</span>
              <div className="flex gap-1">
                {['f/1.2', 'f/1.4', 'f/2.8', 'f/5.6'].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFStop(f)}
                    className={`rounded px-2 py-0.5 text-[9px] ibza-mono font-bold ${
                      fStop === f ? 'bg-[var(--ibza-amber)] text-black' : 'bg-white/5 text-white/60 hover:text-white'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* ISO Sensitivity */}
            <div className="flex items-center justify-between text-xs">
              <span className="ibza-mono text-[10px] text-[var(--ibza-text-dim)]">ISO:</span>
              <div className="flex gap-1">
                {['100', '400', '800', '1600'].map((val) => (
                  <button
                    key={val}
                    onClick={() => setIso(val)}
                    className={`rounded px-2 py-0.5 text-[9px] ibza-mono font-bold ${
                      iso === val ? 'bg-[var(--ibza-amber)] text-black' : 'bg-white/5 text-white/60 hover:text-white'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            {/* Shutter Speed */}
            <div className="flex items-center justify-between text-xs">
              <span className="ibza-mono text-[10px] text-[var(--ibza-text-dim)]">SHUTTER:</span>
              <div className="flex gap-1">
                {['1/50', '1/120', '1/250', '1/1000'].map((s) => (
                  <button
                    key={s}
                    onClick={() => setShutterSpeed(s)}
                    className={`rounded px-2 py-0.5 text-[9px] ibza-mono font-bold ${
                      shutterSpeed === s ? 'bg-[var(--ibza-amber)] text-black' : 'bg-white/5 text-white/60 hover:text-white'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Captured Roll Film Stills */}
          <div className="rounded-2xl border border-[var(--ibza-line)] bg-black/40 p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="ibza-mono text-[9px] uppercase tracking-wider text-[var(--ibza-text-faint)]">
                LIVE ROLL FILM STRIP ({recentShots.length})
              </span>
              <span className="ibza-mono text-[9px] text-emerald-400">PRORES RAW</span>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {recentShots.map((img, i) => (
                <div
                  key={i}
                  className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-white/20 shadow-md"
                >
                  <Image src={img} alt="Shot" fill className="object-cover" />
                  <div className="absolute bottom-0 inset-x-0 bg-black/70 text-center text-[7px] ibza-mono text-[var(--ibza-amber)]">
                    #{(shotsCount - i).toString().padStart(3, '0')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
