'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { brand } from '../../data/ibza'

export default function IbzaBoot({ onDone }: { onDone: () => void }) {
  const [done, setDone] = useState(false)
  const [canEnter, setCanEnter] = useState(false)

  function complete() {
    if (done) return
    setDone(true)
    setTimeout(onDone, 650)
  }

  useEffect(() => {
    const enterTimer = setTimeout(() => setCanEnter(true), 1200)
    const autoTimer = setTimeout(complete, 3600)

    return () => {
      clearTimeout(enterTimer)
      clearTimeout(autoTimer)
    }
  }, [onDone, done])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          className="ibza-boot-screen fixed inset-0 z-[100] flex items-center justify-center overflow-hidden px-6"
        >
          <div className="ibza-boot-grid absolute inset-0" />

          <motion.div
            className="ibza-boot-logo-wrap relative z-10"
            initial={{ opacity: 0, scale: 0.86, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          >
            <div className="ibza-boot-logo-shell">
              <div className="ibza-boot-logo-ring" />
              <div className="relative z-10 h-24 w-24 sm:h-32 sm:w-32">
                <Image
                  src="/brand/ibza-icon.svg"
                  alt="@iBzA logo"
                  width={128}
                  height={128}
                  priority
                  className="h-full w-full"
                />
              </div>
            </div>
          </motion.div>

          <div className="relative z-10 mx-auto mt-10 w-full max-w-2xl text-center">
            <motion.p
              className="ibza-tag mx-auto inline-flex items-center gap-2 text-[10px] sm:text-xs"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 0.82, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <span className="ibza-ping"><span /><span /></span>
              OFFICIAL LAUNCH
            </motion.p>

            <motion.h1
              className="ibza-boot-title"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            >
              <span>@</span>iBzA
            </motion.h1>

            <motion.p
              className="ibza-boot-name"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.72, duration: 0.7 }}
            >
              {brand.operator}
            </motion.p>

            <motion.p
              className="ibza-boot-tagline"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.7 }}
            >
              {brand.acronym}
            </motion.p>

            <motion.div
              className="ibza-boot-progress-shell mx-auto mt-8 h-1.5 w-full max-w-md overflow-hidden rounded-full"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.6 }}
            >
              <motion.div
                className="ibza-boot-progress h-full rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.45, duration: 2.35, ease: [0.19, 1, 0.22, 1] }}
              />
            </motion.div>

            <motion.button
              type="button"
              disabled={!canEnter}
              onClick={complete}
              className="ibza-boot-enter"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: canEnter ? 1 : 0.55, y: 0 }}
              transition={{ delay: 1.35, duration: 0.5 }}
            >
              {canEnter ? 'Enter Universe' : 'Booting interface'}
            </motion.button>

            <motion.p
              className="ibza-boot-footer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 1.7, duration: 0.5 }}
            >
              {brand.caseId} // {brand.operator.toUpperCase()} OFFICIAL DIGITAL UNIVERSE
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}