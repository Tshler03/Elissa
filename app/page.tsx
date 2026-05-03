'use client'

import { useState, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Loader from '@/components/Loader'
import DoorEntry from '@/components/DoorEntry'
import Hero from '@/components/Hero'
import StickyMenu from '@/components/StickyMenu'
import Vibe from '@/components/Vibe'
import SeasonalSpecial from '@/components/SeasonalSpecial'
gsap.registerPlugin(ScrollTrigger)

type Stage = 'loader' | 'door' | 'main'

export default function Home() {
  const [stage, setStage] = useState<Stage>('loader')
  const [activeDrink, setActiveDrink] = useState('matcha')
  const floatingDrinkRef = useRef<HTMLImageElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  return (
    <main style={{ backgroundColor: '#080D08' }}>
      {stage === 'loader' && (
        <Loader onComplete={() => setStage('door')} />
      )}
      {stage === 'door' && (
        <DoorEntry onComplete={() => setStage('main')} />
      )}
      {stage === 'main' && (
        <>
          <img
            ref={floatingDrinkRef}
            src="/drink-matcha.png"
            alt="floating drink"
            style={{
              position: 'fixed',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 'clamp(160px, 28vw, 460px)',
              height: 'auto',
              objectFit: 'contain',
              zIndex: 9990,
              opacity: 0,
              pointerEvents: 'none',
              filter: 'drop-shadow(0 30px 80px rgba(0,0,0,0.5))',
            }}
          />
          <Hero
            onDrinkChange={setActiveDrink}
            floatingDrinkRef={floatingDrinkRef}
            heroRef={heroRef}
          />
          <StickyMenu
            activeDrink={activeDrink}
            floatingDrinkRef={floatingDrinkRef}
            menuRef={menuRef}
          />
          <Vibe />
          <SeasonalSpecial />
        </>
      )}
    </main>
  )
}