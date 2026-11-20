'use client'

import { useEffect, useState } from 'react'
import { Sun, Moon, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../../context/ThemeContext'

export default function IbzaThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const isDark = mounted ? theme === 'dark' : true

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to Titanium Light mode' : 'Switch to Cyber Dark mode'}
      className="group relative inline-flex items-center gap-2 rounded-full border border-[var(--ibza-line-strong)] bg-black/60 px-3 py-1.5 backdrop-blur-xl transition-all duration-300 hover:border-[var(--ibza-amber)]/60 hover:shadow-[0_0_20px_rgba(246,181,60,0.25)] focus:outline-none"
    >
      {/* Dynamic Animated Icon Shell */}
      <div className="relative flex h-6 w-6 items-center justify-center rounded-full bg-white/[0.06] border border-white/10 text-white transition-transform duration-300 group-hover:scale-110">
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.div
              key="moon"
              initial={{ scale: 0.5, rotate: -90, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.5, rotate: 90, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="text-[var(--ibza-amber)]"
            >
              <Moon className="h-3.5 w-3.5" />
            </motion.div>
          ) : (
            <motion.div
              key="sun"
              initial={{ scale: 0.5, rotate: 90, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.5, rotate: -90, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="text-amber-500"
            >
              <Sun className="h-3.5 w-3.5" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Cyberpunk Telemetry Label */}
      <div className="hidden sm:flex items-center gap-1.5">
        <span className="ibza-mono text-[10px] font-black uppercase tracking-[0.18em] text-[var(--ibza-text)]">
          {isDark ? 'CYBER' : 'TITANIUM'}
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--ibza-amber)] animate-pulse" />
      </div>
    </button>
  )
}