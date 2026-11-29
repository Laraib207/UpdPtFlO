import type { Metadata } from 'next'
import { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'iBzA OS — Unified Mobile & Desktop Ecosystem | TheLaraib',
  description:
    'The @iBzA Universe Operating System — an upcoming unified mobile and web platform integrating FinTech trading, arcade gaming, hardware commerce and project management. Join the Alpha TestFlight waitlist.',
  keywords: [
    'iBzA OS',
    'unified app ecosystem',
    'mobile app India',
    'React Native app',
    'PWA development',
    'FinTech mobile app',
    'alpha testflight waitlist',
    'universe operating system',
    'TheLaraib app',
    'multi platform app India',
  ],
  alternates: { canonical: '/app-os' },
  openGraph: {
    title: 'iBzA OS — Unified Ecosystem App | TheLaraib',
    description:
      'Upcoming unified mobile and web platform integrating all iBzA verticals. Join Alpha waitlist.',
    url: 'https://thelaraib.com/app-os',
  },
}

export default function AppOsLayout({ children }: { children: ReactNode }) {
  return children
}
