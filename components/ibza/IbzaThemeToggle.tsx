'use client'

import { useEffect, useState } from 'react'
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
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="ibza-theme-toggle"
    >
      <span aria-hidden="true">{isDark ? '☀' : '☾'}</span>
      <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
    </button>
  )
}