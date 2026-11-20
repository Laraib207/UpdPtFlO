'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Sparkles, Film, Radio, Gamepad2, ArrowRight } from 'lucide-react'

interface Props {
  className?: string
  variant?: 'hero' | 'compact' | 'floating'
}

export default function EnterStudioButton({ className = '', variant = 'hero' }: Props) {
  const [isHovered, setIsHovered] = useState(false)
  const [isBooming, setIsBooming] = useState(false)

  const handleBoom = () => {
    setIsBooming(true)
    setTimeout(() => setIsBooming(false), 800)
  }

  if (variant === 'compact') {
    return (
      <Link
        href="/ibza-studio"
        onClick={handleBoom}
        className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[var(--ibza-amber)]/60 bg-black/80 px-4 py-2 text-xs font-black uppercase tracking-wider text-white backdrop-blur-xl transition-all duration-300 hover:border-[var(--ibza-amber)] hover:shadow-[0_0_25px_rgba(246,181,60,0.5)] ${className}`}
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--ibza-amber)] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--ibza-amber)]" />
        </span>
        <span className="ibza-mono text-[11px] text-[var(--ibza-amber)] font-bold">
          ENTER STUDIO
        </span>
        <ArrowRight className="h-3.5 w-3.5 text-[var(--ibza-amber)] transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    )
  }

  return (
    <div className={`relative ${className}`}>
      {/* Visual Energy Aura */}
      <div
        className={`pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-r from-[var(--ibza-amber)] via-amber-400 to-yellow-500 opacity-30 blur-xl transition-all duration-500 ${
          isHovered || isBooming ? 'opacity-70 scale-105' : ''
        }`}
      />

      <Link
        href="/ibza-studio"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleBoom}
        className="group relative flex flex-col sm:flex-row items-center justify-between gap-4 overflow-hidden rounded-3xl border-2 border-[var(--ibza-amber)]/70 bg-gradient-to-r from-black via-[#0f0c05] to-black p-5 sm:p-6 text-left shadow-[0_0_35px_rgba(246,181,60,0.25)] transition-all duration-500 hover:border-[var(--ibza-amber)] hover:shadow-[0_0_50px_rgba(246,181,60,0.55)] active:scale-[0.98]"
      >
        {/* Animated Cyber Ring / AI Graphic */}
        <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--ibza-amber)]/20 border border-[var(--ibza-amber)]/60 text-black shadow-inner">
          <div className="absolute inset-0 rounded-2xl border border-[var(--ibza-amber)] animate-ping opacity-25" />
          <span className="text-2xl animate-pulse">👑</span>
        </div>

        {/* Content Description */}
        <div className="min-w-0 flex-1 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="ibza-tag bg-[var(--ibza-amber)] text-black font-black text-[9px] px-2 py-0.5 rounded">
              ROYAL SUITE
            </span>
            <span className="ibza-mono text-[10px] text-emerald-400 font-bold flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
              NOW OPEN · 4K 60FPS
            </span>
          </div>

          <h3 className="ibza-display mt-1 text-xl sm:text-2xl font-black text-white group-hover:text-[var(--ibza-amber)] transition-colors">
            ENTER @iBzA ROYAL STUDIO
          </h3>

          <div className="mt-2 flex flex-wrap items-center justify-center sm:justify-start gap-3 ibza-mono text-[10px] text-[var(--ibza-text-dim)]">
            <span className="flex items-center gap-1">
              <Film className="h-3 w-3 text-[var(--ibza-amber)]" /> 4K Shooting
            </span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Radio className="h-3 w-3 text-[var(--ibza-teal)]" /> Lo-Fi Lounge
            </span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Sparkles className="h-3 w-3 text-amber-300" /> Color Grading Lab
            </span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Gamepad2 className="h-3 w-3 text-red-400" /> Flying Buds
            </span>
          </div>
        </div>

        {/* Boom Action Capsule Button */}
        <div className="shrink-0">
          <div className="inline-flex items-center gap-2 rounded-full bg-[var(--ibza-amber)] px-6 py-3.5 text-xs font-black uppercase tracking-[0.2em] text-black shadow-lg transition-transform duration-300 group-hover:scale-105">
            <span>BOOM! ENTER NOW</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </div>
      </Link>
    </div>
  )
}
