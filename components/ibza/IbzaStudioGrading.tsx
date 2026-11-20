'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Sliders, Sparkles, RotateCcw, Copy, Check, Eye, Layers } from 'lucide-react'

interface PresetLUT {
  id: string
  name: string
  mood: string
  brightness: number
  contrast: number
  saturate: number
  sepia: number
  hueRotate: number
}

const LUTS: PresetLUT[] = [
  {
    id: 'royal-gold',
    name: '👑 Royal Gold',
    mood: 'Warm Amber Luxury & Opulence',
    brightness: 105,
    contrast: 118,
    saturate: 130,
    sepia: 25,
    hueRotate: -8,
  },
  {
    id: 'teal-orange',
    name: '🎬 Hollywood Teal & Orange',
    mood: 'Blockbuster Cinema Grade',
    brightness: 98,
    contrast: 125,
    saturate: 140,
    sepia: 10,
    hueRotate: 15,
  },
  {
    id: 'cyber-neon',
    name: '🌌 Cyber Neon Emerald',
    mood: 'Futuristic High-Tech Glow',
    brightness: 104,
    contrast: 130,
    saturate: 155,
    sepia: 0,
    hueRotate: 65,
  },
  {
    id: 'film-noir',
    name: '🎞️ 35mm Film Noir',
    mood: 'High Contrast Monochromatic',
    brightness: 95,
    contrast: 145,
    saturate: 0,
    sepia: 15,
    hueRotate: 0,
  },
  {
    id: 'commercial',
    name: '⚡ Hyper Clarity Ultra',
    mood: 'Punchy Commercial Studio Master',
    brightness: 108,
    contrast: 122,
    saturate: 120,
    sepia: 0,
    hueRotate: 0,
  },
]

const SAMPLE_FOOTAGE = [
  { id: '1', title: 'Director Studio Portrait', src: '/images/lb1.jpeg' },
  { id: '2', title: 'MS Cycle Showcase', src: '/images/mscycleshop.png' },
  { id: '3', title: 'Creative Workstation Flow', src: '/images/coffeecoding.jpg' },
  { id: '4', title: 'Veer Bharat Production', src: '/images/veer-bharat-logo.png' },
]

export default function IbzaStudioGrading() {
  const [selectedFootage, setSelectedFootage] = useState(0)
  const [brightness, setBrightness] = useState(105)
  const [contrast, setContrast] = useState(118)
  const [saturate, setSaturate] = useState(130)
  const [sepia, setSepia] = useState(25)
  const [hueRotate, setHueRotate] = useState(-8)
  const [splitPos, setSplitPos] = useState(50)
  const [copied, setCopied] = useState(false)
  const [viewMode, setViewMode] = useState<'split' | 'graded' | 'raw'>('split')

  const filterString = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturate}%) sepia(${sepia}%) hue-rotate(${hueRotate}deg)`

  const applyLUT = (lut: PresetLUT) => {
    setBrightness(lut.brightness)
    setContrast(lut.contrast)
    setSaturate(lut.saturate)
    setSepia(lut.sepia)
    setHueRotate(lut.hueRotate)
  }

  const resetGrading = () => {
    setBrightness(100)
    setContrast(100)
    setSaturate(100)
    setSepia(0)
    setHueRotate(0)
  }

  const copyCSS = () => {
    navigator.clipboard.writeText(`filter: ${filterString};`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const currentSample = SAMPLE_FOOTAGE[selectedFootage]

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[var(--ibza-line-strong)] bg-[#07090e] p-4 sm:p-7 shadow-2xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ibza-line)] pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--ibza-amber)] text-black font-black text-sm">
            <Sliders className="h-4 w-4" />
          </div>
          <div>
            <h3 className="ibza-mono text-sm sm:text-base font-bold text-white tracking-wider flex items-center gap-2">
              @iBzA COLOR CORRECTION & LUT GRADING LAB
              <span className="rounded bg-[var(--ibza-amber)]/20 px-2 py-0.5 text-[9px] font-mono text-[var(--ibza-amber)] border border-[var(--ibza-amber)]/30">
                ACEScc COLOR PIPELINE
              </span>
            </h3>
            <p className="ibza-mono text-[9px] sm:text-[10px] text-[var(--ibza-text-dim)] uppercase tracking-wider">
              REALTIME BEFORE/AFTER SPLIT COMPARISON · 3D LUT ENGINE
            </p>
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-1.5 rounded-xl border border-[var(--ibza-line)] bg-black/50 p-1">
          {(['split', 'graded', 'raw'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`rounded-lg px-2.5 py-1 text-[9px] ibza-mono font-bold uppercase transition-all ${
                viewMode === mode
                  ? 'bg-[var(--ibza-amber)] text-black'
                  : 'text-[var(--ibza-text-dim)] hover:text-white'
              }`}
            >
              {mode === 'split' ? 'SPLIT VIEW' : mode === 'graded' ? 'GRADED 100%' : 'RAW LOG'}
            </button>
          ))}
        </div>
      </div>

      {/* Main Studio Grading Bay */}
      <div className="mt-5 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="flex flex-col items-center">
          {/* Graded Frame with interactive Split Slider */}
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border-2 border-[var(--ibza-line-strong)] bg-black shadow-2xl select-none">
            {/* RAW Base Image */}
            <div className="absolute inset-0">
              <Image
                src={currentSample.src}
                alt={currentSample.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 720px"
              />
              <div className="absolute left-3 top-3 rounded bg-black/80 px-2 py-0.5 text-[9px] ibza-mono font-bold text-white/70">
                RAW [REC 709]
              </div>
            </div>

            {/* Graded Image Overlay with Clip Path */}
            {(viewMode === 'split' || viewMode === 'graded') && (
              <div
                className="absolute inset-0 transition-all duration-75"
                style={{
                  clipPath: viewMode === 'graded' ? 'none' : `inset(0 0 0 ${splitPos}%)`,
                  filter: filterString,
                }}
              >
                <Image
                  src={currentSample.src}
                  alt={currentSample.title}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 720px"
                />
                <div className="absolute right-3 top-3 rounded bg-[var(--ibza-amber)] px-2 py-0.5 text-[9px] ibza-mono font-black text-black">
                  GRADED [ACES MASTER]
                </div>
              </div>
            )}

            {/* Split Divider Handle */}
            {viewMode === 'split' && (
              <div
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)] z-30"
                style={{ left: `${splitPos}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-white text-black text-[9px] font-bold shadow-lg">
                  ↔
                </div>
              </div>
            )}
          </div>

          {/* Draggable Split Positioner */}
          {viewMode === 'split' && (
            <div className="mt-3 flex w-full items-center gap-3 px-2">
              <span className="ibza-mono text-[10px] text-[var(--ibza-text-dim)]">RAW</span>
              <input
                type="range"
                min="5"
                max="95"
                value={splitPos}
                onChange={(e) => setSplitPos(parseInt(e.target.value, 10))}
                className="flex-1 h-1.5 accent-[var(--ibza-amber)] rounded bg-white/20 cursor-ew-resize"
                title="Slide to compare Raw vs Graded"
              />
              <span className="ibza-mono text-[10px] text-[var(--ibza-amber)] font-bold">GRADED</span>
            </div>
          )}

          {/* Footage Strip */}
          <div className="mt-4 flex w-full items-center justify-between gap-2 border-t border-[var(--ibza-line)] pt-3">
            <span className="ibza-mono text-[10px] text-[var(--ibza-text-dim)]">SWITCH FOOTAGE:</span>
            <div className="flex gap-2">
              {SAMPLE_FOOTAGE.map((sf, idx) => (
                <button
                  key={sf.id}
                  onClick={() => setSelectedFootage(idx)}
                  className={`rounded-lg border px-2.5 py-1 text-[9px] ibza-mono font-bold transition ${
                    selectedFootage === idx
                      ? 'border-[var(--ibza-amber)] bg-[var(--ibza-amber)]/20 text-white'
                      : 'border-white/10 text-white/50 hover:text-white'
                  }`}
                >
                  {sf.title}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* LUT Presets & Precision Slider Controls */}
        <div className="space-y-4">
          {/* 1-Click Studio LUTs */}
          <div className="rounded-2xl border border-[var(--ibza-line)] bg-black/40 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="ibza-mono text-[9px] uppercase tracking-wider text-[var(--ibza-text-faint)]">
                1-CLICK PRO STUDIO LUTS
              </span>
              <button
                onClick={resetGrading}
                className="flex items-center gap-1 text-[9px] ibza-mono text-red-400 hover:underline"
              >
                <RotateCcw className="h-2.5 w-2.5" /> RESET
              </button>
            </div>

            <div className="space-y-1.5">
              {LUTS.map((lut) => (
                <button
                  key={lut.id}
                  onClick={() => applyLUT(lut)}
                  className="w-full flex items-center justify-between rounded-xl border border-[var(--ibza-line)] bg-white/[0.02] p-2 text-left transition-all hover:border-[var(--ibza-amber)] hover:bg-[var(--ibza-amber)]/10"
                >
                  <div>
                    <p className="ibza-mono text-xs font-bold text-white">{lut.name}</p>
                    <p className="ibza-mono text-[8px] text-[var(--ibza-text-dim)]">{lut.mood}</p>
                  </div>
                  <Sparkles className="h-3.5 w-3.5 text-[var(--ibza-amber)]" />
                </button>
              ))}
            </div>
          </div>

          {/* Granular Color Grading Sliders */}
          <div className="rounded-2xl border border-[var(--ibza-line)] bg-black/40 p-4 space-y-3">
            <span className="ibza-mono text-[9px] uppercase tracking-wider text-[var(--ibza-text-faint)] block">
              PRECISION GRADING PARAMETERS
            </span>

            {/* Brightness */}
            <div>
              <div className="flex justify-between text-[10px] ibza-mono text-[var(--ibza-text-dim)]">
                <span>EXPOSURE</span>
                <span className="text-white font-bold">{brightness}%</span>
              </div>
              <input
                type="range"
                min="60"
                max="140"
                value={brightness}
                onChange={(e) => setBrightness(parseInt(e.target.value, 10))}
                className="w-full h-1 accent-[var(--ibza-amber)] bg-white/20 rounded cursor-pointer mt-1"
              />
            </div>

            {/* Contrast */}
            <div>
              <div className="flex justify-between text-[10px] ibza-mono text-[var(--ibza-text-dim)]">
                <span>CONTRAST</span>
                <span className="text-white font-bold">{contrast}%</span>
              </div>
              <input
                type="range"
                min="70"
                max="160"
                value={contrast}
                onChange={(e) => setContrast(parseInt(e.target.value, 10))}
                className="w-full h-1 accent-[var(--ibza-amber)] bg-white/20 rounded cursor-pointer mt-1"
              />
            </div>

            {/* Saturation */}
            <div>
              <div className="flex justify-between text-[10px] ibza-mono text-[var(--ibza-text-dim)]">
                <span>CHROMA SATURATION</span>
                <span className="text-white font-bold">{saturate}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="200"
                value={saturate}
                onChange={(e) => setSaturate(parseInt(e.target.value, 10))}
                className="w-full h-1 accent-[var(--ibza-amber)] bg-white/20 rounded cursor-pointer mt-1"
              />
            </div>

            {/* Warmth / Sepia */}
            <div>
              <div className="flex justify-between text-[10px] ibza-mono text-[var(--ibza-text-dim)]">
                <span>ROYAL AMBER WARMTH</span>
                <span className="text-white font-bold">{sepia}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="80"
                value={sepia}
                onChange={(e) => setSepia(parseInt(e.target.value, 10))}
                className="w-full h-1 accent-[var(--ibza-amber)] bg-white/20 rounded cursor-pointer mt-1"
              />
            </div>

            {/* Hue Rotate */}
            <div>
              <div className="flex justify-between text-[10px] ibza-mono text-[var(--ibza-text-dim)]">
                <span>HUE SHIFT</span>
                <span className="text-white font-bold">{hueRotate}°</span>
              </div>
              <input
                type="range"
                min="-60"
                max="60"
                value={hueRotate}
                onChange={(e) => setHueRotate(parseInt(e.target.value, 10))}
                className="w-full h-1 accent-[var(--ibza-amber)] bg-white/20 rounded cursor-pointer mt-1"
              />
            </div>
          </div>

          {/* Export / Copy Filter */}
          <button
            onClick={copyCSS}
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-[var(--ibza-amber)]/60 bg-[var(--ibza-amber)]/10 py-2.5 text-xs ibza-mono font-bold text-[var(--ibza-amber)] transition hover:bg-[var(--ibza-amber)] hover:text-black"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'COPIED TO CLIPBOARD!' : 'EXPORT CSS GRADE FILTER'}
          </button>
        </div>
      </div>
    </div>
  )
}
