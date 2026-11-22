import type { Metadata } from 'next'
import { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'FinTech & Algorithmic Trading Systems — TheLaraib | Laraib Siddiqui',
  description:
    'High-frequency algorithmic trading dashboards, WebSocket market feeds, broker API integrations (Zerodha Kite, Binance), automated risk guardrails and AI sentiment analysis. FinTech architecture by Laraib Siddiqui.',
  keywords: [
    'algorithmic trading developer India',
    'FinTech architecture developer',
    'high frequency trading dashboard',
    'trading bot developer India',
    'Zerodha Kite API developer',
    'Binance trading bot developer',
    'WebSocket trading systems',
    'quantitative developer India',
    'real time trading dashboard Next.js',
    'automated trading systems',
    'crypto trading bot developer',
    'stock market algorithmic developer',
  ],
  alternates: { canonical: '/trading' },
  openGraph: {
    title: 'FinTech & Algorithmic Trading Systems | TheLaraib',
    description:
      'High-frequency trading dashboards, broker API integrations, WebSocket feeds and AI sentiment analysis.',
    url: 'https://thelaraib.com/trading',
  },
}

export default function TradingLayout({ children }: { children: ReactNode }) {
  return children
}
