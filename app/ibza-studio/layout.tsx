import type { Metadata } from 'next'
import { ReactNode } from 'react'

export const metadata: Metadata = {
  title: '@ iBzA Studio — Royal Creative & Production Suite | TheLaraib',
  description:
    'Enter the @iBzA Studio — a 4K interactive creative command deck featuring camera controls, analog lo-fi audio, live color grading LUTs and Flying Buds arcade gaming. Built by Laraib Siddiqui.',
  keywords: [
    'iBzA Studio',
    'creative production suite',
    '4K camera interactive',
    'lo-fi audio lounge',
    'color grading LUT',
    'arcade game studio',
    'TheLaraib creative studio',
    'interactive studio experience',
    'digital creative lab India',
    '4K live studio',
  ],
  alternates: { canonical: '/ibza-studio' },
  openGraph: {
    title: 'iBzA Studio — Royal Creative Suite | TheLaraib',
    description:
      '4K interactive creative command deck: camera, lo-fi audio, color grading and arcade gaming.',
    url: 'https://thelaraib.com/ibza-studio',
  },
}

export default function IbzaStudioLayout({ children }: { children: ReactNode }) {
  return children
}
