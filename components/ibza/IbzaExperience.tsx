'use client'

import { useState } from 'react'
import IbzaBoot from './IbzaBoot'
import IbzaCursor from './IbzaCursor'
import IbzaNav from './IbzaNav'
import IbzaHero from './IbzaHero'
import IbzaMarquee from './IbzaMarquee'
import IbzaServices from './IbzaServices'
import IbzaTradingTech from './IbzaTradingTech'
import IbzaArchive from './IbzaArchive'
import IbzaProducts from './IbzaProducts'
import IbzaUpcomingApp from './IbzaUpcomingApp'
import IbzaPricing from './IbzaPricing'
import IbzaProfile from './IbzaProfile'
import IbzaContact from './IbzaContact'
import IbzaFooter from './IbzaFooter'
import IbzaWhatsApp from './IbzaWhatsApp'
import PremiumBackground from './PremiumBackground'
import PremiumGlassLab from './PremiumGlassLab'

export default function IbzaExperience() {
  const [booted, setBooted] = useState(false)

  return (
    <div id="top" className="ibza-scope relative min-h-screen overflow-x-hidden">
      <PremiumBackground />
      <IbzaBoot onDone={() => setBooted(true)} />
      <IbzaCursor />
      <IbzaNav />

      <main className={`relative z-10 transition-opacity duration-700 ${booted ? 'opacity-100' : 'opacity-0'}`}>
        <IbzaHero />
        <IbzaMarquee />
        <IbzaServices />
        <IbzaTradingTech />
        <IbzaArchive />
        <IbzaProducts />
        <IbzaUpcomingApp />
        <IbzaPricing />
        <PremiumGlassLab />
        <IbzaProfile />
        <IbzaContact />
        <IbzaFooter />
      </main>

      <IbzaWhatsApp />
    </div>
  )
}
