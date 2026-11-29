import type { Metadata } from 'next'
import { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Mission Archive — Shipped Projects & Deployments | TheLaraib',
  description:
    'Complete project archive of Laraib Siddiqui (TheLaraib) — 15+ verified deployments including web apps, e-commerce platforms, FinTech systems, 3D games and brand websites. Filter by category and inspect live deployments.',
  keywords: [
    'Laraib Siddiqui project archive',
    'TheLaraib deployed projects',
    'web development portfolio India',
    'Next.js projects archive',
    'e-commerce deployments',
    'FinTech trading dashboard projects',
    'React web app projects',
    'full stack developer portfolio India',
    'shipped projects developer',
    'live web deployments',
  ],
  alternates: { canonical: '/archive' },
  openGraph: {
    title: 'Mission Archive — Shipped Projects | TheLaraib',
    description:
      '15+ verified deployments: web apps, e-commerce, FinTech systems, 3D games and brand websites.',
    url: 'https://thelaraib.com/archive',
  },
}

export default function ArchiveLayout({ children }: { children: ReactNode }) {
  return children
}
