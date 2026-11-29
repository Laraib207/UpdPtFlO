import type { Metadata } from 'next'
import { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Contact Laraib Siddiqui — Hire Full-Stack Developer | TheLaraib',
  description:
    'Get in touch with Laraib Siddiqui (TheLaraib) for full-stack web development, FinTech trading systems, brand identity and digital growth projects. Direct WhatsApp, email and secure project brief transmission available.',
  keywords: [
    'hire full stack developer India',
    'contact Laraib Siddiqui',
    'TheLaraib contact',
    'hire Next.js developer',
    'FinTech developer contact',
    'web developer Noida contact',
    'brand strategist hire',
    'freelance developer India',
    'project inquiry',
    'WhatsApp developer India',
  ],
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact Laraib Siddiqui — Hire Full-Stack Developer | TheLaraib',
    description:
      'Direct contact channel for full-stack web development, FinTech systems and brand growth projects. WhatsApp, email and secure brief submission.',
    url: 'https://thelaraib.com/contact',
  },
}

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children
}
