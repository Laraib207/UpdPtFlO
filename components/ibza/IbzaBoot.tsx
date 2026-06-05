'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { brand } from '../../data/ibza'

export default function IbzaBoot({ onDone }: { onDone: () => void }) {
  const [done, setDone] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => {
      setDone(true)
      setTimeout(onDone, 700)
    }, 5400)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          className="ibza-scanlines fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[var(--ibza-void)] px-6"
        >
          <motion.div
            className="ibza-grid-bg absolute inset-0 opacity-25"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.25 }}
            transition={{ duration: 0.8 }}
          />

          <div className="relative flex min-h-[380px] w-full max-w-3xl items-center justify-center">
            <motion.div
              className="absolute h-72 w-72 rounded-full bg-[var(--ibza-amber)]/10 blur-3xl"
              initial={{ scale: 0.55, opacity: 0 }}
              animate={{ x: [0, 0, -104], scale: [0.55, 1, 0.78], opacity: [0, 0.5, 0.2] }}
              transition={{ duration: 4.65, times: [0, 0.86, 1], ease: 'easeInOut' }}
            />

            <motion.div
              className="relative h-44 w-44 shrink-0 sm:h-56 sm:w-56"
              initial={{ scale: 0.86, opacity: 0 }}
              animate={{
                x: [0, 0, -124],
                scale: [0.86, 1, 0.74],
                opacity: 1,
              }}
              transition={{ duration: 4.65, times: [0, 0.86, 1], ease: [0.19, 1, 0.22, 1] }}
            >
              <motion.div
                className="absolute inset-0 rounded-[3.4rem] bg-[#1aa589]/10 blur-2xl"
                initial={{ opacity: 0, scale: 0.72 }}
                animate={{ opacity: [0, 0, 0.75, 0.16], scale: [0.72, 0.72, 1.16, 0.96] }}
                transition={{ duration: 3.2, times: [0, 0.62, 0.76, 1], ease: 'easeOut' }}
              />

              <motion.svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 256 256"
                role="img"
                aria-label="@iBzA logo"
                className="relative h-full w-full drop-shadow-[0_0_44px_rgba(246,181,60,0.24)]"
                initial={{ filter: 'brightness(0.8)' }}
                animate={{ filter: ['brightness(0.8)', 'brightness(1)', 'brightness(1.16)', 'brightness(1)'] }}
                transition={{ duration: 3.2, times: [0, 0.42, 0.74, 1] }}
              >
                <defs>
                  <linearGradient id="bootIbzaBg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#11151c" />
                    <stop offset="1" stopColor="#050608" />
                  </linearGradient>
                  <linearGradient id="bootIbzaAmber" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#ffcd6b" />
                    <stop offset="1" stopColor="#f6b53c" />
                  </linearGradient>
                  <radialGradient id="bootIbzaGlow" cx="0.5" cy="0.42" r="0.6">
                    <stop offset="0" stopColor="#f6b53c" stopOpacity="0.22" />
                    <stop offset="1" stopColor="#f6b53c" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <motion.rect
                  x="8"
                  y="8"
                  width="240"
                  height="240"
                  rx="56"
                  fill="url(#bootIbzaBg)"
                  stroke="#f6b53c"
                  strokeOpacity="0.28"
                  strokeWidth="2"
                  initial={{ opacity: 0, scale: 0.92, transformOrigin: '128px 128px' }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.75, ease: 'easeOut' }}
                />
                <motion.rect
                  x="8"
                  y="8"
                  width="240"
                  height="240"
                  rx="56"
                  fill="url(#bootIbzaGlow)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.7, 0.42] }}
                  transition={{ duration: 2.2, ease: 'easeOut' }}
                />

                <motion.path
                  d="M202.9 94.7 A82 82 0 1 1 161.3 53.1"
                  fill="none"
                  stroke="url(#bootIbzaAmber)"
                  strokeWidth="13"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.3 }}
                  animate={{ pathLength: [0, 1, 1], opacity: [0.3, 1, 1] }}
                  transition={{ delay: 0.35, duration: 2.95, times: [0, 0.86, 1], ease: [0.19, 1, 0.22, 1] }}
                />

                <motion.circle
                  r="12"
                  fill="#1aa589"
                  initial={{ cx: 186, cy: 70, opacity: 0 }}
                  animate={{
                    cx: [186, 210, 166, 92, 48, 70, 138, 186],
                    cy: [70, 112, 194, 210, 158, 82, 40, 70],
                    opacity: [0, 1, 1, 1, 1, 1, 1, 1],
                  }}
                  transition={{ delay: 0.28, duration: 1.55, times: [0, 0.14, 0.28, 0.44, 0.6, 0.76, 0.9, 1], ease: [0.19, 1, 0.22, 1], repeat: 1, repeatDelay: 0.26 }}
                />
                <motion.circle
                  r="12"
                  fill="none"
                  stroke="#1aa589"
                  strokeOpacity="0.35"
                  strokeWidth="8"
                  initial={{ cx: 186, cy: 70, opacity: 0 }}
                  animate={{
                    cx: [186, 210, 166, 92, 48, 70, 138, 186],
                    cy: [70, 112, 194, 210, 158, 82, 40, 70],
                    opacity: [0, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7],
                    scale: [1, 1, 1, 1, 1, 1, 1.4, 1],
                    transformOrigin: '186px 70px',
                  }}
                  transition={{ delay: 0.28, duration: 1.55, times: [0, 0.14, 0.28, 0.44, 0.6, 0.76, 0.9, 1], ease: [0.19, 1, 0.22, 1], repeat: 1, repeatDelay: 0.26 }}
                />

                <motion.g
                  initial={{ opacity: 0.28, scale: 0.92, transformOrigin: '128px 134px' }}
                  animate={{ opacity: [0.28, 0.5, 0.5, 1, 1], scale: [0.92, 0.96, 0.96, 1.12, 1] }}
                  transition={{ duration: 3.62, times: [0, 0.2, 0.72, 0.88, 1], ease: 'easeOut' }}
                >
                  <motion.rect
                    x="117"
                    y="80"
                    width="22"
                    height="22"
                    rx="7"
                    fill="url(#bootIbzaAmber)"
                    initial={{ opacity: 0.38, scale: 0.84, transformOrigin: '128px 91px' }}
                    animate={{ opacity: [0.38, 0.55, 1], scale: [0.84, 0.9, 1] }}
                    transition={{ duration: 3.34, times: [0, 0.78, 1], ease: 'easeOut' }}
                  />
                  <motion.rect
                    x="117"
                    y="116"
                    width="22"
                    height="72"
                    rx="11"
                    fill="url(#bootIbzaAmber)"
                    initial={{ opacity: 0.38, scaleY: 0.82, transformOrigin: '128px 188px' }}
                    animate={{ opacity: [0.38, 0.55, 1], scaleY: [0.82, 0.88, 1] }}
                    transition={{ duration: 3.44, times: [0, 0.78, 1], ease: [0.19, 1, 0.22, 1] }}
                  />
                </motion.g>
              </motion.svg>
            </motion.div>

            <motion.div
              className="absolute left-[45%] top-1/2 w-[min(58vw,430px)] -translate-y-1/2 pl-1 sm:left-1/2 sm:pl-8"
              initial={{ opacity: 0, x: 24, clipPath: 'inset(0 100% 0 0)' }}
              animate={{ opacity: 1, x: 0, clipPath: 'inset(0 0% 0 0)' }}
              transition={{ delay: 4.05, duration: 0.82, ease: [0.19, 1, 0.22, 1] }}
            >
              <p className="ibza-mono whitespace-nowrap text-xl font-black text-[var(--ibza-text)] sm:text-4xl">
                <span className="ibza-glow-amber">@</span>iBzA_TheLaraib
              </p>
              <p className="ibza-mono mt-3 text-[9px] font-bold uppercase tracking-[0.3em] text-[#1aa589] sm:text-xs sm:tracking-[0.42em]">
                Innovate Build Zeal Awareness
              </p>
            </motion.div>

            <motion.p
              className="ibza-tag absolute bottom-0 text-center text-[var(--ibza-text-dim)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 4.38, duration: 0.4 }}
            >
              {brand.caseId} // PROJECT SYSTEM ONLINE
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
