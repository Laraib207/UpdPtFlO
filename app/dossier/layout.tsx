import type { ReactNode } from 'react'

export const metadata = {
  title: 'TheLaraib Dossier — Full-Stack Developer | @iBzA | Laraib Siddiqui',
  description:
    'Official dossier of TheLaraib (Laraib Siddiqui) — full-stack developer, brand strategist, quick learner and great thinker. MCA from Magadh University, internship at GenNext IT, built Veer Bharat from scratch. Part of the @iBzA ecosystem.',
  keywords: [
    'TheLaraib',
    '@iBzA',
    'Laraib Siddiqui',
    'full stack developer India',
    'full stack developer Noida',
    'MCA developer India',
    'quick learner developer',
    'great thinker developer',
    'freelance full stack developer',
    'hire developer India',
    'Next.js developer portfolio',
    'React developer India',
    'web developer Bihar',
    'brand strategist India',
    'portfolio website developer',
    'Magadh University MCA',
    'GenNext IT internship',
    'Veer Bharat developer',
    'digital growth strategy',
    'creative technologist India',
  ],
  openGraph: {
    title: 'TheLaraib Dossier — Full-Stack Developer, Brand Strategist & Great Thinker',
    description:
      'The full operator profile of Laraib Siddiqui — education, experience, certifications, mindset library, and personal zones. @iBzA ecosystem.',
    type: 'profile',
  },
}

export default function DossierLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
