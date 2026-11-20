'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function PremiumBackground() {
  const ref = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 180])
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 35])

  return (
    <div ref={ref} className="ibza-premium-bg pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        style={{ y, rotate }}
        className="absolute -left-40 top-16 h-[32rem] w-[32rem] rounded-full bg-[var(--ibza-amber)] opacity-[0.08] blur-[150px]"
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -140]) }}
        className="absolute -right-48 top-1/3 h-[36rem] w-[36rem] rounded-full bg-[var(--ibza-teal)] opacity-[0.07] blur-[170px]"
      />
      <div className="ibza-premium-orbit absolute left-1/2 top-1/2 h-[52rem] w-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--ibza-line)] opacity-40" />
      <div className="ibza-premium-orbit-delay absolute left-1/2 top-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--ibza-line-strong)] opacity-25" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.06),transparent_28%),radial-gradient(circle_at_20%_80%,rgba(246,181,60,0.08),transparent_30%),linear-gradient(180deg,transparent,rgba(0,0,0,0.18))] opacity-90" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.028)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.028)_1px,transparent_1px)] bg-[length:72px_72px] opacity-40 [mask-image:radial-gradient(circle_at_center,black,transparent_72%)]" />
      <div className="ibza-premium-noise absolute inset-0 opacity-[0.055] mix-blend-overlay" />
    </div>
  )
}