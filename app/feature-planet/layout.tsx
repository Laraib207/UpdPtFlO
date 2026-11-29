import type { Metadata } from 'next'
import { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Feature Planet — Immersive Frontend Learning System | TheLaraib',
  description:
    'An interactive rotating frontend universe exploring HTML, CSS, JavaScript, React, Next.js, TypeScript, Node.js, Docker, Kubernetes and cloud architecture through immersive orbital zones and achievement milestones.',
  keywords: [
    'frontend learning system',
    'web development learning',
    'React learning interactive',
    'Next.js tutorial',
    'full stack learning path',
    'frontend skills interactive',
    'TheLaraib feature planet',
    'immersive learning experience',
    'web development roadmap',
    'technology learning zones',
  ],
  alternates: { canonical: '/feature-planet' },
  openGraph: {
    title: 'Feature Planet — Immersive Frontend Learning | TheLaraib',
    description:
      'A rotating frontend universe for mastering web development through interactive orbital zones.',
    url: 'https://thelaraib.com/feature-planet',
  },
}

export default function FeaturePlanetLayout({ children }: { children: ReactNode }) {
  return children
}
