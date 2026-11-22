import type { Metadata } from 'next'
import { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Pricing & Packages — Full-Stack Development Sprints | TheLaraib',
  description:
    'Transparent pricing for full-stack web development, FinTech trading systems, brand identity and enterprise digital products. MVP sprints from ₹24,999 to enterprise universe licenses. No hidden fees.',
  keywords: [
    'full stack developer pricing India',
    'Next.js developer cost',
    'web development packages India',
    'FinTech developer pricing',
    'MVP development sprint pricing',
    'enterprise web development cost',
    'brand identity pricing',
    'freelance developer rates India',
    'SaaS development pricing',
    'algorithmic trading system cost',
  ],
  alternates: { canonical: '/pricing' },
  openGraph: {
    title: 'Pricing & Packages — Development Sprints | TheLaraib',
    description:
      'Transparent value-based pricing for full-stack development, FinTech systems and brand projects. Fixed-scope milestones.',
    url: 'https://thelaraib.com/pricing',
  },
}

export default function PricingLayout({ children }: { children: ReactNode }) {
  return children
}
