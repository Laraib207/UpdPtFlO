import type { Metadata } from 'next'
import { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'iBzA Ecosystem — Multi-Product Universe | TheLaraib',
  description:
    'Explore the @iBzA Universe ecosystem — 5 active ventures spanning full-stack engineering, cinematic media, arcade gaming, urban mobility hardware and premium hydration products. Founded by Laraib Siddiqui.',
  keywords: [
    'iBzA ecosystem',
    'TheLaraib products',
    'multi product brand universe',
    'iBzA Studio',
    'iBzA Cycle',
    'iBzA Drink',
    'iBzA Flying Buds',
    'iBzA Story',
    'digital product ecosystem India',
    'technology brand ecosystem',
  ],
  alternates: { canonical: '/ecosystem' },
  openGraph: {
    title: 'iBzA Ecosystem — Multi-Product Universe | TheLaraib',
    description:
      '5 active ventures: engineering studio, cinematic media, arcade gaming, urban mobility and premium hydration.',
    url: 'https://thelaraib.com/ecosystem',
  },
}

export default function EcosystemLayout({ children }: { children: ReactNode }) {
  return children
}
