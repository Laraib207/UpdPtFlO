import type { Metadata } from 'next'
import Futureplanes from '../../components/Futureplanes'

export const metadata: Metadata = {
  title: 'Future Plans — iBzA Universe Roadmap | TheLaraib',
  description:
    'The future roadmap of the @iBzA Universe by TheLaraib — upcoming products, features and digital systems in development across full-stack web, FinTech, branding and interactive experiences.',
  keywords: [
    'iBzA future plans',
    'TheLaraib roadmap',
    'upcoming projects',
    'FinTech roadmap',
    'web development roadmap India',
    'digital product roadmap',
  ],
  alternates: { canonical: '/futureplanes' },
  openGraph: {
    title: 'Future Plans — iBzA Universe Roadmap | TheLaraib',
    description: 'Upcoming products, features and digital systems in development by TheLaraib.',
    url: 'https://thelaraib.com/futureplanes',
  },
}

export default function FuturePlanesPage() {
  return <Futureplanes />
}
