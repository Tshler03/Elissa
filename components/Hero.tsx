'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const drinks = [
  {
    id: 'matcha',
    name: 'Matcha',
    subtitle: 'Ceremonial Grade',
    description: 'Stone-ground Japanese matcha, steamed oat milk, a whisper of honey',
    price: '₹320',
    bg: '/bg-matcha.png',
    drink: '/drink-matcha.png',
    accent: '#4A8C5C',
    glow: '#2D6B3C',
    text: '#A8D4B0',
    bgWord: 'MATCHA',
  },
  {
    id: 'coldbrew',
    name: 'Cold Brew',
    subtitle: 'Single Origin',
    description: 'Steeped 18 hours, Ethiopian blend, smooth as midnight',
    price: '₹280',
    bg: '/bg-coldbrew.png',
    drink: '/drink-coldbrew.png',
    accent: '#C9A84C',
    glow: '#8B6914',
    text: '#E8C97A',
    bgWord: 'COLD BREW',
  },
  {
    id: 'cocktail',
    name: 'Cocktail',
    subtitle: 'House Special',
    description: 'Blood orange, rosemary, a secret we keep behind the bar',
    price: '₹580',
    bg: '/bg-cocktail.png',
    drink: '/drink-cocktail.png',
    accent: '#C4547A',
    glow: '#8B1A3A',
    text: '#F0A0B8',
    bgWord: 'COCKTAIL',
  },
  {
    id: 'mocktail',
    name: 'Blue Lagoon',
    subtitle: 'Zero Proof',
    description: 'Blue curacao, lychee, lemon, cherry — pure refreshment',
    price: '₹260',
    bg: '/bg-mocktail.png',
    drink: '/drink-mocktail.png',
    accent: '#4A8CC4',
    glow: '#1A4A8B',
    text: '#A0C8F0',
    bgWord: 'BLUE LAGOON',
  },
]

interface Props {
  onDrinkChange?: (id: string) => void
  floatingDrinkRef: React.RefObject<HTMLImageElement>
  heroRef: React.RefObject<HTMLDivElement>
}

export default function Hero({ onDrinkChange, floatingDrinkRef, heroRef }: Props) {
  const [current, setCurrent] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const bgRef = useRef<HTMLDivElement>(null)
  const drinkRef = useRef<HTMLImageElement>(null)
  const bgWordRef = useRef<HTMLDivElement>(null)
  const infoRef = useRef<HTMLDivElement>(null)
  const floatTween = useRef<gsap.core.Tween | null>(null)
  const touchStartX = useRef(0)

  const d = drinks[current]
  const prevDrink = drinks[(current - 1 + drinks.length) % drinks.length]
  const nextDrink = drinks[(current + 1) % drinks.length]

  useEffect(() => {
    floatTween.current?.kill()
    if (!drinkRef.current) return
    gsap.set(drinkRef.current, { y: 0 })
    floatTween.current = gsap.to(drinkRef.current, {
      y: -20, duration: 2.6, repeat: -1, yoyo: true, ease: 'sine.inOut',
    })
    return () => { floatTween.current?.kill() }
  }, [current])

  // scroll-linked drink follows down
  useEffect(() => {
    if (!heroRef.current || !drinkRef.current || !floatingDrinkRef.current) return

    const floating = floatingDrinkRef.current
    const heroDrink = drinkRef.current

    // sync floating drink src with current drink
    floating.src = d.drink

    const st = ScrollTrigger.create({
      trigger: heroRef.current,
      start: 'bottom bottom',
      end: 'bottom top',
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress

        // get hero drink position
        const drinkRect = heroDrink.getBoundingClientRect()
        const startX = drinkRect.left + drinkRect.width / 2
        const startY = drinkRect.top + drinkRect.height / 2

        // target: left side menu box center
        const targetX = window.innerWidth * 0.21
        const targetY = window.innerHeight * 0.5

        const currentX = startX + (targetX - startX) * progress
        const currentY = startY + (targetY - startY) * progress
        const scale = 1 - (progress * 0.35)
        const opacity = progress < 0.1 ? 0 : progress > 0.9 ? 0 : 1

        gsap.set(floating, {
          x: currentX - window.innerWidth / 2,
          y: currentY - window.innerHeight / 2,
          scale,
          opacity,
        })

        // hide hero drink as floating takes over
        gsap.set(heroDrink, {
          opacity: progress > 0.1 ? 1 - (progress * 1.5) : 1,
        })
      },
      onLeave: () => {
        gsap.set(floating, { opacity: 0 })
        gsap.set(heroDrink, { opacity: 1 })
      },
      onEnterBack: () => {
        gsap.set(heroDrink, { opacity: 1 })
      },
    })

    return () => st.kill()
  }, [current, d.drink, heroRef, floatingDrinkRef])

  const navigate = useCallback((dir: 'left' | 'right') => {
    if (isAnimating) return
    setIsAnimating(true)

    const next = dir === 'right'
      ? (current + 1) % drinks.length
      : (current - 1 + drinks.length) % drinks.length

    const exitX = dir === 'right' ? '-100%' : '100%'
    const enterFrom = dir === 'right' ? '100%' : '-100%'

    floatTween.current?.kill()

    const tl = gsap.timeline({ onComplete: () => setIsAnimating(false) })

    tl.to(drinkRef.current, { x: exitX, opacity: 0, scale: 0.85, duration: 0.5, ease: 'power3.in' }, 0)
    tl.to(bgWordRef.current, { opacity: 0, x: dir === 'right' ? '-5%' : '5%', duration: 0.4, ease: 'power2.in' }, 0)
    tl.to(infoRef.current, { opacity: 0, x: dir === 'right' ? -30 : 30, duration: 0.35, ease: 'power2.in' }, 0)
    tl.to(bgRef.current, { opacity: 0, duration: 0.5, ease: 'power2.inOut' }, 0.1)

    tl.call(() => {
      setCurrent(next)
      onDrinkChange?.(drinks[next].id)
      if (floatingDrinkRef.current) floatingDrinkRef.current.src = drinks[next].drink
      gsap.set(drinkRef.current, { x: enterFrom, opacity: 0, scale: 0.9 })
      gsap.set(bgWordRef.current, { opacity: 0, x: dir === 'right' ? '5%' : '-5%' })
      gsap.set(infoRef.current, { opacity: 0, x: dir === 'right' ? 30 : -30 })
    }, [], 0.55)

    tl.to(bgRef.current, { opacity: 1, duration: 0.6, ease: 'power2.out' }, 0.6)
    tl.to(bgWordRef.current, { opacity: 1, x: '0%', duration: 0.8, ease: 'power3.out' }, 0.65)
    tl.to(drinkRef.current, { x: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' }, 0.7)
    tl.to(infoRef.current, { opacity: 1, x: 0, duration: 0.6, ease: 'power2.out' }, 0.8)

  }, [current, isAnimating, onDrinkChange, floatingDrinkRef])

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') navigate('right')
      if (e.key === 'ArrowLeft') navigate('left')
    }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [navigate])

  const onTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX }
  const onTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) navigate(diff > 0 ? 'right' : 'left')
  }

  return (
    <div
      ref={heroRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        backgroundColor: '#080D08',
        fontFamily: "'Jost', sans-serif",
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* BG */}
      <div ref={bgRef} style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url(${d.bg})`,
        backgroundSize: 'cover', backgroundPosition: 'center', zIndex: 0,
      }} />
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.52)', zIndex: 1 }} />

      {/* BIG WORD */}
      <div ref={bgWordRef} style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 2, pointerEvents: 'none', overflow: 'hidden',
      }}>
        <span style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(80px, 18vw, 220px)',
          fontWeight: 700, textTransform: 'uppercase',
          color: 'transparent',
          WebkitTextStroke: `1px ${d.accent}33`,
          whiteSpace: 'nowrap', userSelect: 'none', lineHeight: 1,
        }}>{d.bgWord}</span>
      </div>

      {/* TOP BAR */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, zIndex: 20,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: 'clamp(16px, 2.5vw, 32px) clamp(20px, 4vw, 48px)',
      }}>
        <img src="/logo.png" alt="Elisaa" style={{ width: 'clamp(60px, 8vw, 100px)', height: 'auto', opacity: 0.92 }} />
        <nav style={{ display: 'flex', gap: 'clamp(16px, 3vw, 36px)', alignItems: 'center' }}>
          {['Menu', 'Reserve', 'About'].map(item => (
            <span key={item} style={{
              fontSize: 'clamp(9px, 1vw, 11px)', fontWeight: 300,
              letterSpacing: '0.2em', color: '#F5EFE0AA',
              textTransform: 'uppercase', cursor: 'pointer',
            }}>{item}</span>
          ))}
        </nav>
      </div>

      {/* LEFT NAV */}
      <div style={{
        position: 'absolute', left: 'clamp(10px, 2.5vw, 36px)',
        top: '50%', transform: 'translateY(-50%)', zIndex: 20,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px',
      }}>
        <button onClick={() => navigate('left')} style={{
          width: 'clamp(30px, 3.2vw, 42px)', height: 'clamp(30px, 3.2vw, 42px)',
          borderRadius: '50%', border: `1px solid ${d.accent}66`,
          backgroundColor: `${d.accent}11`, color: d.text,
          cursor: 'pointer', fontSize: 'clamp(11px, 1.4vw, 16px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          backdropFilter: 'blur(8px)', transition: 'all 0.3s ease',
        }}>←</button>
        <img src={prevDrink.drink} alt={prevDrink.name} onClick={() => navigate('left')}
          style={{
            width: 'clamp(36px, 5.5vw, 72px)', height: 'auto',
            objectFit: 'contain', opacity: 0.28, cursor: 'pointer',
            filter: 'blur(1.5px)', transition: 'opacity 0.3s, transform 0.3s',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLImageElement).style.opacity = '0.55'
            ;(e.currentTarget as HTMLImageElement).style.transform = 'scale(1.06)'
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLImageElement).style.opacity = '0.28'
            ;(e.currentTarget as HTMLImageElement).style.transform = 'scale(1)'
          }}
        />
      </div>

      {/* RIGHT NAV */}
      <div style={{
        position: 'absolute', right: 'clamp(10px, 2.5vw, 36px)',
        top: '50%', transform: 'translateY(-50%)', zIndex: 20,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px',
      }}>
        <button onClick={() => navigate('right')} style={{
          width: 'clamp(30px, 3.2vw, 42px)', height: 'clamp(30px, 3.2vw, 42px)',
          borderRadius: '50%', border: `1px solid ${d.accent}66`,
          backgroundColor: `${d.accent}11`, color: d.text,
          cursor: 'pointer', fontSize: 'clamp(11px, 1.4vw, 16px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          backdropFilter: 'blur(8px)', transition: 'all 0.3s ease',
        }}>→</button>
        <img src={nextDrink.drink} alt={nextDrink.name} onClick={() => navigate('right')}
          style={{
            width: 'clamp(36px, 5.5vw, 72px)', height: 'auto',
            objectFit: 'contain', opacity: 0.28, cursor: 'pointer',
            filter: 'blur(1.5px)', transition: 'opacity 0.3s, transform 0.3s',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLImageElement).style.opacity = '0.55'
            ;(e.currentTarget as HTMLImageElement).style.transform = 'scale(1.06)'
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLImageElement).style.opacity = '0.28'
            ;(e.currentTarget as HTMLImageElement).style.transform = 'scale(1)'
          }}
        />
      </div>

      {/* DRINK CENTER */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 10,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        pointerEvents: 'none',
      }}>
        <div style={{
          position: 'absolute', bottom: '20%', left: '50%',
          transform: 'translateX(-50%)',
          width: 'clamp(100px, 18vw, 240px)', height: 'clamp(28px, 4.5vw, 60px)',
          borderRadius: '50%',
          background: `radial-gradient(ellipse, ${d.glow}99 0%, transparent 70%)`,
          filter: 'blur(24px)', transition: 'background 0.8s ease',
        }} />
        <img
          ref={drinkRef}
          src={d.drink}
          alt={d.name}
          style={{
            width: 'clamp(160px, 28vw, 460px)', height: 'auto',
            objectFit: 'contain', position: 'relative', zIndex: 2,
            filter: `drop-shadow(0 30px 80px ${d.glow}bb)`,
            transition: 'filter 0.6s ease',
          }}
        />
      </div>

      {/* BOTTOM INFO */}
      <div ref={infoRef} style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 20,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: 'clamp(16px, 3vh, 32px) clamp(80px, 14vw, 160px)',
        gap: '6px',
        background: 'linear-gradient(0deg, rgba(0,0,0,0.7) 0%, transparent 100%)',
      }}>
        <div style={{
          display: 'flex', alignItems: 'baseline',
          gap: 'clamp(10px, 2vw, 24px)',
          justifyContent: 'center', flexWrap: 'wrap',
        }}>
          <span style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(24px, 4.5vw, 60px)',
            fontWeight: 300, color: '#F5EFE0',
            letterSpacing: '-0.01em', lineHeight: 1, whiteSpace: 'nowrap',
          }}>{d.name}</span>
          <span style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(14px, 2.2vw, 28px)',
            fontWeight: 300, color: d.accent, fontStyle: 'italic', whiteSpace: 'nowrap',
          }}>{d.price}</span>
        </div>

        <p style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: 'clamp(8px, 0.9vw, 10px)', fontWeight: 300,
          letterSpacing: '0.18em', color: '#F5EFE055',
          textTransform: 'uppercase', margin: 0, textAlign: 'center',
          overflow: 'hidden', textOverflow: 'ellipsis',
          whiteSpace: 'nowrap', maxWidth: '100%',
        }}>{d.subtitle} — {d.description}</p>

        <div style={{
          width: '28px', height: '1px',
          background: `linear-gradient(90deg, transparent, ${d.accent}88, transparent)`,
          margin: '2px 0',
        }} />

        <div style={{
          display: 'flex', alignItems: 'center',
          gap: 'clamp(10px, 2vw, 20px)',
          flexWrap: 'wrap', justifyContent: 'center',
          paddingBottom: 'clamp(10px, 2vh, 20px)',
        }}>
          <button style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 'clamp(8px, 0.85vw, 10px)', fontWeight: 400,
            letterSpacing: '0.22em', textTransform: 'uppercase',
            color: '#0A0F09', backgroundColor: d.accent, border: 'none',
            padding: 'clamp(9px, 1.1vh, 13px) clamp(16px, 1.8vw, 24px)',
            borderRadius: '2px', cursor: 'pointer',
            transition: 'background-color 0.6s ease', whiteSpace: 'nowrap',
          }}>Order Now</button>

          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
            {drinks.map((_, i) => (
              <div key={i} onClick={() => !isAnimating && navigate(i > current ? 'right' : 'left')} style={{
                width: i === current ? '18px' : '5px', height: '5px',
                borderRadius: '3px',
                backgroundColor: i === current ? d.accent : '#F5EFE022',
                cursor: 'pointer', transition: 'all 0.4s ease',
              }} />
            ))}
          </div>

          <button style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 'clamp(8px, 0.85vw, 10px)', fontWeight: 300,
            letterSpacing: '0.22em', textTransform: 'uppercase',
            color: d.text, backgroundColor: 'transparent',
            border: `1px solid ${d.accent}44`,
            padding: 'clamp(8px, 1.1vh, 12px) clamp(16px, 1.8vw, 24px)',
            borderRadius: '2px', cursor: 'pointer',
            transition: 'all 0.6s ease', whiteSpace: 'nowrap',
          }}>View Menu</button>
        </div>
      </div>

      {/* accent line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
        background: `linear-gradient(90deg, transparent, ${d.accent}55, transparent)`,
        zIndex: 20, transition: 'background 0.8s ease',
      }} />
    </div>
  )
}