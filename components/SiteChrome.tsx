'use client'

import { usePathname } from 'next/navigation'
import Header from './Header'
import CustomCursor from './CustomCursor'

// Pages that render their own immersive nav — no global header needed.
const IMMERSIVE_PREFIXES = ['/', '/ibza-', '/ibza-story', '/dossier']

export default function SiteChrome() {
  const pathname = usePathname()

  const isImmersive =
    pathname === '/' ||
    pathname.startsWith('/ibza-') ||
    pathname.startsWith('/dossier') ||
    pathname.startsWith('/ibza-story')

  if (isImmersive) return null

  return (
    <>
      <CustomCursor />
      <Header />
    </>
  )
}
