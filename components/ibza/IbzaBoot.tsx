'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { brand } from '../../data/ibza'

// OnePlus-style boot: 3 phases, total ≤ 2.8 s
//  0 ms  → logo + name slides in from left
//  600 ms → amber sweep crosses left→right over 700 ms
//  1300 ms → full screen slides UP and content appears
export default function IbzaBoot({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<'in' | 'sweep' | 'out'>('in')
  const [gone, setGone] = useState(false)
  const called = useRef(false)

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('sweep'), 600)
    const t2 = setTimeout(() => setPhase('out'), 1300)
    const t3 = setTimeout(() => {
      if (called.current) return
      called.current = true
      setGone(true)
      onDone()
    }, 2600)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [onDone])

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          className="ibza-boot-screen ibza-scope fixed inset-0 z-[200] flex items-center justify-center overflow-hidden"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.77, 0, 0.18, 1] }}
        >
          {/* subtle grid */}
          <div className="ibza-boot-grid pointer-events-none absolute inset-0" />

          {/* ── Amber sweep bar ── */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-30"
            style={{ width: '140%', background: 'linear-gradient(90deg,transparent 0%,var(--ibza-amber) 18%,var(--ibza-amber) 38%,transparent 100%)', opacity: 0.92 }}
            initial={{ x: '-120%' }}
            animate={phase !== 'in' ? { x: '120%' } : { x: '-120%' }}
            transition={{ duration: 0.62, ease: [0.77, 0, 0.18, 1] }}
          />

          {/* ── Logo + Name ── */}
          <motion.div
            className="relative z-20 flex items-center gap-6 sm:gap-8"
            initial={{ x: -60, opacity: 0 }}
            animate={
              phase === 'in' || phase === 'sweep'
                ? { x: 0, opacity: 1 }
                : { x: 60, opacity: 0 }
            }
            transition={
              phase === 'in'
                ? { duration: 0.55, ease: [0.19, 1, 0.22, 1] }
                : { duration: 0.42, ease: [0.77, 0, 0.18, 1] }
            }
          >
            {/* Icon */}
            <div className="ibza-boot-logo-shell relative shrink-0 flex items-center justify-center"
              style={{ width: 'clamp(80px,20vw,110px)', height: 'clamp(80px,20vw,110px)' }}>
              <div className="ibza-boot-logo-ring" />
              <Image
                src="/images/iBzAthelaraib.png"
                alt="Official @iBzA TheLaraib Logo"
                width={88}
                height={88}
                priority
                className="relative z-10 object-contain"
                style={{ width: 'clamp(52px,14vw,76px)', height: 'clamp(52px,14vw,76px)' }}
              />
            </div>

            {/* Text block */}
            <div className="flex flex-col leading-none">
              {/* Brand name */}
              <span className="ibza-mono font-black text-[var(--ibza-text)]"
                style={{ fontSize: 'clamp(2.4rem,9vw,5rem)', letterSpacing: '-0.055em', lineHeight: 1 }}>
                <span style={{ color: 'var(--ibza-amber)', textShadow: '0 0 32px rgba(246,181,60,0.5)' }}>@</span>iBzA
              </span>

              {/* Operator name */}
              <span className="ibza-mono font-black uppercase tracking-[0.22em] text-[var(--ibza-text)]"
                style={{ fontSize: 'clamp(0.9rem,2.8vw,1.5rem)', marginTop: '0.5rem' }}>
                {brand.operator}
              </span>

              {/* Tagline */}
              <span className="ibza-mono uppercase tracking-[0.18em] text-[var(--ibza-text-dim)]"
                style={{ fontSize: 'clamp(0.6rem,1.4vw,0.78rem)', marginTop: '0.5rem', maxWidth: '38rem' }}>
                {brand.acronym}
              </span>
            </div>
          </motion.div>

          {/* ── Progress bar ── */}
          <motion.div
            className="pointer-events-none absolute bottom-10 left-1/2 z-20 h-[3px] w-48 -translate-x-1/2 overflow-hidden rounded-full bg-white/10"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase !== 'out' ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="h-full rounded-full ibza-boot-progress"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: phase === 'in' ? 0.35 : phase === 'sweep' ? 0.85 : 1 }}
              transition={{ duration: 0.55, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
