import type { Metadata } from 'next'
import { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Services — Full-Stack Development, FinTech & Brand Growth | TheLaraib',
  description:
    'Comprehensive development services by Laraib Siddiqui — full-stack web apps, FinTech trading systems, brand identity, digital marketing, SEO, AI integration, e-commerce and cloud architecture. 12+ specialized domains.',
  keywords: [
    'full stack development services India',
    'Next.js development services',
    'FinTech development services',
    'brand identity design India',
    'digital marketing services',
    'SEO services India',
    'e-commerce development',
    'AI integration developer',
    'cloud architecture services',
    'web developer services Noida',
    'React developer services',
    'UI UX design services',
  ],
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Services — Full-Stack, FinTech & Brand Growth | TheLaraib',
    description:
      '12+ specialized development services: full-stack web apps, FinTech systems, brand identity, SEO and cloud architecture.',
    url: 'https://thelaraib.com/services',
  },
}

export default function ServicesLayout({ children }: { children: ReactNode }) {
  return children
}
