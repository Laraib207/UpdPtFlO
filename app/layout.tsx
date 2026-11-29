import './globals.css'
import type { ReactNode } from 'react'
import SiteChrome from '../components/SiteChrome'
import { ThemeProvider } from '../context/ThemeContext'

export const metadata = {
  metadataBase: new URL('https://thelaraib.com'),
  title: '@iBzA Universe by TheLaraib | Laraib Siddiqui Portfolio, Full-Stack Coder & Creative Thinker',
  description:
    'The official portfolio of Laraib Siddiqui, known as TheLaraib and founder of the @iBzA Universe. India-based full-stack coder, creative thinker, brand strategist and digital builder creating premium websites, web apps, portfolio experiences and growth-focused brand systems for clients worldwide.',
  applicationName: '@iBzA Universe by TheLaraib',
  keywords: [
    // Brand
    'iBzA',
    '@iBzA',
    'iBzA Universe',
    '@iBzA Universe',
    'TheLaraib',
    'the laraib',
    'iBzA TheLaraib',
    '@iBzA TheLaraib',
    '@iBzA_TheLaraib',
    'Laraib Siddiqui',
    'Laraib Siddiqui portfolio',
    'TheLaraib portfolio',
    'iBzA studio',
    // Trading & FinTech Systems (high-intent)
    'algorithmic trading',
    'FinTech architecture',
    'high-frequency trading dashboards',
    'high-frequency trading',
    'algorithmic trading systems',
    'fintech architecture',
    'high frequency trading dashboard',
    'algorithmic trading developer',
    'trading bot developer India',
    'fintech web architecture',
    'fintech dashboards',
    'HFT trading dashboard',
    'automated trading systems',
    'quantitative trading architecture',
    'low latency trading dashboard',
    'crypto trading bot developer',
    'stock market algorithmic developer Noida',
    'Zerodha Kite API developer',
    'Binance trading bot developer',
    'quantitative developer India',
    'real time trading dashboard Next.js',
    'Web3 developer India',
    'smart contract developer',
    'AI market analysis developer',
    // Core roles (lead intent)
    'full stack developer',
    'full stack developer India',
    'full stack developer Noida',
    'India based full stack coder',
    'hire Next.js developer India',
    'portfolio website developer',
    'premium portfolio website developer',
    'Next.js developer',
    'React developer',
    'web app developer',
    'best coder in India portfolio',
    'creative coder India',
    // Branding + growth (high-intent)
    'brand identity designer',
    'branding expert',
    'digital marketing expert',
    'growth strategist',
    'business growth consultant',
    'creative technologist',
    'creative thinker India',
    'best creative thinker for digital brands',
    'digital brand strategist India',
    'product launch',
    // Local
    'web developer Bihar',
    'developer Aurangabad',
    'web developer Noida India',
  ],
  authors: [{ name: 'Laraib Siddiqui', url: 'https://github.com/Laraib207' }],
  creator: 'TheLaraib (Laraib Siddiqui)',
  publisher: 'iBzA',
  category: 'technology',
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  verification: {
    google: '9kYS-oeaGcTlgCSF_f4zeecc2RpfbWbav5awcDmeGaw',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '64x64' },
      { url: '/brand/ibza-icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
    shortcut: '/favicon.ico',
    manifest: '/manifest.json',
  },
  openGraph: {
    title: '@iBzA Universe by TheLaraib | Laraib Siddiqui Portfolio',
    description:
      'Official portfolio of Laraib Siddiqui, TheLaraib: full-stack coder, creative thinker and founder of the @iBzA Universe. Building premium websites, web apps, brand systems and growth-focused digital products.',
    url: 'https://thelaraib.com',
    siteName: '@iBzA Universe by TheLaraib',
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: '@iBzA Universe official round i logo by TheLaraib' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '@iBzA Universe by TheLaraib | Laraib Siddiqui Portfolio',
    description:
      'India-based full-stack coder, creative thinker and brand strategist building premium websites, web apps, portfolio experiences and digital growth systems.',
    images: ['/og-image.png'],
  },
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://thelaraib.com/#laraib-siddiqui',
  name: 'Laraib Siddiqui',
  alternateName: ['TheLaraib', '@iBzA_TheLaraib', 'iBzA Universe'],
  url: 'https://thelaraib.com',
  image: 'https://thelaraib.com/og-image.png',
  logo: 'https://thelaraib.com/og-image.png',
  jobTitle: 'Full-Stack Coder, Creative Thinker and Brand Strategist',
  worksFor: { '@id': 'https://thelaraib.com/#ibza' },
  brand: { '@id': 'https://thelaraib.com/#ibza' },
  address: { '@type': 'PostalAddress', addressLocality: 'Noida', addressCountry: 'India' },
  email: 'mailto:laraibsiddiqui10ki@gmail.com',
  sameAs: [
    'https://github.com/Laraib207',
    'https://www.linkedin.com/in/laraib-siddiqui',
    'https://instagram.com/thelaraib',
    'https://x.com/thelaraib',
    'https://t.me/thelaraib',
  ],
  knowsAbout: [
    'Full-Stack Development',
    'Next.js',
    'React',
    'Algorithmic Trading Systems',
    'FinTech Architecture',
    'High-Frequency Dashboards',
    'Web3 & Smart Contracts',
    'AI & Machine Learning Integration',
    'Brand Identity',
    'Digital Marketing',
    'Growth Strategy',
    'Portfolio Website Design',
    'Creative Technology',
  ],
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://thelaraib.com/#ibza',
  name: '@iBzA Universe',
  alternateName: ['iBzA', '@iBzA_TheLaraib', 'TheLaraib'],
  url: 'https://thelaraib.com',
  logo: {
    '@type': 'ImageObject',
    url: 'https://thelaraib.com/og-image.png',
    width: 1200,
    height: 1200,
  },
  founder: { '@id': 'https://thelaraib.com/#laraib-siddiqui' },
  description:
    '@iBzA Universe by TheLaraib is a portfolio and digital brand ecosystem for premium websites, web apps, brand identity, growth systems and future products.',
  sameAs: [
    'https://github.com/Laraib207',
    'https://www.linkedin.com/in/laraib-siddiqui',
    'https://instagram.com/thelaraib',
    'https://x.com/thelaraib',
    'https://t.me/thelaraib',
  ],
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: '@iBzA Universe by TheLaraib',
  alternateName: ['TheLaraib', 'Laraib Siddiqui Portfolio', '@iBzA_TheLaraib'],
  url: 'https://thelaraib.com',
  publisher: { '@id': 'https://thelaraib.com/#ibza' },
  inLanguage: 'en',
}

const jsonLd = [personJsonLd, organizationJsonLd, websiteJsonLd]

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="theme-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <SiteChrome />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
