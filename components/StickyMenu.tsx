'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const menuCategories = [
  {
    id: 'beverages',
    label: 'Beverages',
    drink: '/drink-matcha.png',
    accent: '#4A8C5C',
    glow: '#2D6B3C',
    text: '#A8D4B0',
    bgColor: '#060E08',
    items: [
      { name: 'Ceremonial Matcha', desc: 'Stone-ground Japanese matcha, steamed oat milk, honey', price: '₹320' },
      { name: 'Elissa Cold Brew', desc: 'Single origin Ethiopian, steeped 18 hours', price: '₹280' },
      { name: 'Saffron Latte', desc: 'Oat milk, Kashmiri saffron, house syrup', price: '₹320' },
      { name: 'Rose Cappuccino', desc: 'Full cream, edible rose, freshly ground', price: '₹280' },
      { name: 'Filter Kaapi', desc: 'South Indian decoction, fresh cream, traditional', price: '₹180' },
      { name: 'Iced Matcha', desc: 'Cold brew matcha, coconut milk, vanilla', price: '₹300' },
      { name: 'Cold Brew Tonic', desc: 'Cold brew, Indian tonic water, citrus', price: '₹320' },
      { name: 'Hojicha Latte', desc: 'Roasted Japanese green tea, oat milk', price: '₹260' },
    ],
  },
  {
    id: 'small-bites',
    label: 'Small Bites',
    drink: '/drink-coldbrew.png',
    accent: '#C9A84C',
    glow: '#8B6914',
    text: '#E8C97A',
    bgColor: '#0A0700',
    items: [
      { name: 'Truffle Mushroom Toast', desc: 'Sourdough, wild mushroom, truffle oil, microgreens', price: '₹380' },
      { name: 'Avocado Smash', desc: 'House bread, smashed avocado, chilli flakes, lemon', price: '₹360' },
      { name: 'Croque Monsieur', desc: 'Ham, gruyère, béchamel, toasted brioche', price: '₹420' },
      { name: 'Caprese Crostini', desc: 'Buffalo mozzarella, heirloom tomato, fresh basil', price: '₹340' },
      { name: 'Shakshuka', desc: 'Spiced tomato, poached eggs, sourdough, feta', price: '₹400' },
      { name: 'Cheese & Charcuterie', desc: 'Seasonal selection, house preserves, crackers', price: '₹580' },
    ],
  },
  {
    id: 'pastries',
    label: 'Pastries & Bakery',
    drink: '/drink-mocktail.png',
    accent: '#4A8CC4',
    glow: '#1A4A8B',
    text: '#A0C8F0',
    bgColor: '#04080F',
    items: [
      { name: 'Butter Croissant', desc: 'House-baked, layered, served warm', price: '₹180' },
      { name: 'Pain au Chocolat', desc: 'Dark Valrhona chocolate, flaky pastry', price: '₹220' },
      { name: 'Cardamom Danish', desc: 'House cardamom custard, caramelised edges', price: '₹240' },
      { name: 'Banana Walnut Loaf', desc: 'Slow-baked, toasted walnuts, honey glaze', price: '₹200' },
      { name: 'Matcha Financier', desc: 'Ceremonial matcha, brown butter, almond', price: '₹260' },
      { name: 'Rose Pistachio Tart', desc: 'Rose cream, pistachio frangipane, shortcrust', price: '₹320' },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    drink: '/drink-cocktail.png',
    accent: '#C4547A',
    glow: '#8B1A3A',
    text: '#F0A0B8',
    bgColor: '#0A0008',
    items: [
      { name: 'Dark Chocolate Fondant', desc: 'Valrhona 70%, liquid center, vanilla bean ice cream', price: '₹420' },
      { name: 'Crème Brûlée', desc: 'Classic vanilla, caramelised sugar, seasonal berries', price: '₹380' },
      { name: 'Tiramisu', desc: 'House espresso, mascarpone, Savoiardi, cocoa', price: '₹360' },
      { name: 'Mango Panna Cotta', desc: 'Alphonso mango, coconut milk, lime gel', price: '₹340' },
      { name: 'Affogato', desc: 'Double espresso, Madagascar vanilla ice cream', price: '₹300' },
      { name: 'Basque Cheesecake', desc: 'Burnt Basque style, seasonal fruit compote', price: '₹380' },
    ],
  },
]

interface Props {
  activeDrink: string
}

export default function StickyMenu({ activeDrink }: Props) {
  const startIndex = menuCategories.findIndex(c => c.drink.includes(activeDrink))
  const initialCat = menuCategories[startIndex >= 0 ? startIndex : 0]

  const [activeCat, setActiveCat] = useState(initialCat.id)

  const sectionRef = useRef<HTMLDivElement>(null)
  const drinkImgRef = useRef<HTMLImageElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const leftBgRef = useRef<HTMLDivElement>(null)
  const drinkLabelRef = useRef<HTMLParagraphElement>(null)
  const floatTween = useRef<gsap.core.Tween | null>(null)
  const heroSectionRef = useRef<HTMLDivElement>(null)

  const currentCat = menuCategories.find(c => c.id === activeCat) || menuCategories[0]

  const switchTheme = (cat: typeof menuCategories[0], animate = true) => {
    setActiveCat(cat.id)
    if (!animate) {
      if (drinkImgRef.current) drinkImgRef.current.src = cat.drink
      if (drinkLabelRef.current) {
        drinkLabelRef.current.textContent = cat.label
        drinkLabelRef.current.style.color = cat.text
      }
      if (glowRef.current) glowRef.current.style.background = `radial-gradient(ellipse, ${cat.glow}88 0%, transparent 70%)`
      if (boxRef.current) {
        boxRef.current.style.borderColor = `${cat.accent}33`
        boxRef.current.style.boxShadow = `0 0 60px ${cat.glow}33, inset 0 0 30px ${cat.glow}11`
      }
      if (leftBgRef.current) leftBgRef.current.style.background = `radial-gradient(ellipse at center, ${cat.glow}18 0%, transparent 65%)`
      return
    }

    floatTween.current?.kill()
    const tl = gsap.timeline()

    tl.to(drinkImgRef.current, { opacity: 0, y: 16, scale: 0.94, duration: 0.35, ease: 'power2.in' }, 0)
    tl.to(glowRef.current, { opacity: 0, duration: 0.3 }, 0)
    tl.to(leftBgRef.current, { opacity: 0, duration: 0.4 }, 0)

    tl.call(() => {
      if (drinkImgRef.current) drinkImgRef.current.src = cat.drink
      if (drinkLabelRef.current) {
        drinkLabelRef.current.textContent = cat.label
        drinkLabelRef.current.style.color = cat.text
      }
      if (glowRef.current) glowRef.current.style.background = `radial-gradient(ellipse, ${cat.glow}88 0%, transparent 70%)`
      if (boxRef.current) {
        boxRef.current.style.borderColor = `${cat.accent}33`
        boxRef.current.style.boxShadow = `0 0 60px ${cat.glow}33, inset 0 0 30px ${cat.glow}11`
      }
      if (leftBgRef.current) leftBgRef.current.style.background = `radial-gradient(ellipse at center, ${cat.glow}18 0%, transparent 65%)`
    })

    tl.to(leftBgRef.current, { opacity: 1, duration: 0.5 })
    tl.to(drinkImgRef.current, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'power3.out' }, '-=0.3')
    tl.to(glowRef.current, { opacity: 1, duration: 0.5 }, '-=0.4')
    tl.call(() => {
      floatTween.current = gsap.to(drinkImgRef.current, {
        y: -14, duration: 2.4, repeat: -1, yoyo: true, ease: 'sine.inOut',
      })
    })
  }

  useEffect(() => {
    // start float
    floatTween.current = gsap.to(drinkImgRef.current, {
      y: -14, duration: 2.4, repeat: -1, yoyo: true, ease: 'sine.inOut',
    })

    // scroll-linked drink entry from hero
    const heroEl = document.getElementById('hero-section')
    if (heroEl && drinkImgRef.current) {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(drinkImgRef.current,
            { y: 80, opacity: 0, scale: 0.9 },
            { y: 0, opacity: 1, scale: 1, duration: 1, ease: 'power3.out' }
          )
        },
      })
    }

    return () => {
      floatTween.current?.kill()
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  const goCategory = (dir: 'prev' | 'next') => {
    const idx = menuCategories.findIndex(c => c.id === activeCat)
    const next = dir === 'next'
      ? menuCategories[(idx + 1) % menuCategories.length]
      : menuCategories[(idx - 1 + menuCategories.length) % menuCategories.length]
    switchTheme(next)
  }

  return (
    <div
      ref={sectionRef}
      style={{
        width: '100%',
        backgroundColor: '#080D08',
        display: 'flex',
        alignItems: 'flex-start',
        minHeight: '100vh',
      }}
    >
      {/* LEFT — sticky drink */}
      <div style={{
        position: 'sticky',
        top: 0,
        width: 'clamp(280px, 40%, 500px)',
        height: '100vh',
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        borderRight: `1px solid ${currentCat.accent}22`,
        backgroundColor: currentCat.bgColor,
        overflow: 'hidden',
        transition: 'background-color 0.8s ease',
      }}>

        {/* ambient glow */}
        <div ref={leftBgRef} style={{
          position: 'absolute', inset: 0,
          background: `radial-gradient(ellipse at center, ${initialCat.glow}18 0%, transparent 65%)`,
          pointerEvents: 'none',
        }} />

        {/* glass box */}
        <div ref={boxRef} style={{
          position: 'relative',
          width: 'clamp(180px, 26vw, 340px)',
          height: 'clamp(240px, 34vw, 440px)',
          border: `1px solid ${initialCat.accent}33`,
          borderRadius: '4px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: `0 0 60px ${initialCat.glow}33, inset 0 0 30px ${initialCat.glow}11`,
          backdropFilter: 'blur(2px)',
          backgroundColor: `${initialCat.bgColor}88`,
          overflow: 'hidden',
        }}>

          {/* corner brackets */}
          {[
            { top: '10px', left: '10px', bT: true, bL: true },
            { top: '10px', right: '10px', bT: true, bR: true },
            { bottom: '10px', left: '10px', bB: true, bL: true },
            { bottom: '10px', right: '10px', bB: true, bR: true },
          ].map((c, i) => (
            <div key={i} style={{
              position: 'absolute',
              width: '14px', height: '14px',
              ...(c.top && { top: c.top }),
              ...(c.bottom && { bottom: c.bottom }),
              ...(c.left && { left: c.left }),
              ...(c.right && { right: c.right }),
              borderTop: c.bT ? `1px solid ${initialCat.accent}55` : undefined,
              borderBottom: c.bB ? `1px solid ${initialCat.accent}55` : undefined,
              borderLeft: c.bL ? `1px solid ${initialCat.accent}55` : undefined,
              borderRight: c.bR ? `1px solid ${initialCat.accent}55` : undefined,
            }} />
          ))}

          {/* glow under */}
          <div ref={glowRef} style={{
            position: 'absolute', bottom: '8%', left: '50%',
            transform: 'translateX(-50%)',
            width: '80%', height: '28%', borderRadius: '50%',
            background: `radial-gradient(ellipse, ${initialCat.glow}88 0%, transparent 70%)`,
            filter: 'blur(20px)', pointerEvents: 'none',
          }} />

          <img
            ref={drinkImgRef}
            src={initialCat.drink}
            alt={initialCat.label}
            style={{
              width: '62%', height: 'auto',
              objectFit: 'contain',
              position: 'relative', zIndex: 2,
              filter: `drop-shadow(0 20px 40px ${initialCat.glow}99)`,
            }}
          />
        </div>

        {/* label */}
        <p ref={drinkLabelRef} style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: 'clamp(8px, 0.9vw, 10px)',
          fontWeight: 300, letterSpacing: '0.3em',
          color: initialCat.text,
          textTransform: 'uppercase',
          margin: '18px 0 0 0',
          transition: 'color 0.6s ease',
        }}>{initialCat.label}</p>
      </div>

      {/* RIGHT — menu */}
      <div style={{
        flex: 1,
        backgroundColor: '#080D08',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
      }}>

        {/* CATEGORY TABS */}
        <div style={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          backgroundColor: '#080D08',
          borderBottom: `1px solid ${currentCat.accent}22`,
          padding: 'clamp(14px, 2vh, 22px) clamp(20px, 3vw, 40px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
        }}>

          {/* prev arrow */}
          <button onClick={() => goCategory('prev')} style={{
            width: '32px', height: '32px',
            borderRadius: '50%',
            border: `1px solid ${currentCat.accent}44`,
            backgroundColor: 'transparent',
            color: currentCat.text,
            cursor: 'pointer', fontSize: '14px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, transition: 'all 0.3s ease',
          }}>←</button>

          {/* tabs */}
          <div style={{
            display: 'flex', gap: 'clamp(8px, 1.5vw, 16px)',
            alignItems: 'center', flex: 1, justifyContent: 'center',
            flexWrap: 'wrap',
          }}>
            {menuCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => switchTheme(cat)}
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 'clamp(8px, 0.9vw, 10px)',
                  fontWeight: 300,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: activeCat === cat.id ? cat.accent : '#F5EFE044',
                  backgroundColor: 'transparent',
                  border: 'none',
                  borderBottom: activeCat === cat.id ? `1px solid ${cat.accent}` : '1px solid transparent',
                  padding: '4px 0',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  whiteSpace: 'nowrap',
                }}
              >{cat.label}</button>
            ))}
          </div>

          {/* next arrow */}
          <button onClick={() => goCategory('next')} style={{
            width: '32px', height: '32px',
            borderRadius: '50%',
            border: `1px solid ${currentCat.accent}44`,
            backgroundColor: 'transparent',
            color: currentCat.text,
            cursor: 'pointer', fontSize: '14px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, transition: 'all 0.3s ease',
          }}>→</button>
        </div>

        {/* MENU ITEMS */}
        <div style={{
          flex: 1,
          padding: 'clamp(28px, 4vh, 48px) clamp(20px, 3vw, 48px)',
          overflowY: 'auto',
        }}>

          {/* category title */}
          <div style={{
            marginBottom: '28px',
            paddingBottom: '16px',
            borderBottom: `1px solid ${currentCat.accent}22`,
          }}>
            <p style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '9px', fontWeight: 300,
              letterSpacing: '0.35em', color: currentCat.text,
              textTransform: 'uppercase', margin: '0 0 6px 0',
            }}>Elissa Cafe</p>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(24px, 3.5vw, 44px)',
              fontWeight: 300, color: '#F5EFE0',
              margin: 0, letterSpacing: '-0.01em',
            }}>{currentCat.label}</h2>
          </div>

          {/* items */}
          {currentCat.items.map((item, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                padding: 'clamp(12px, 1.8vh, 18px) 0',
                borderBottom: '1px solid #F5EFE00A',
                gap: '16px',
                cursor: 'pointer',
                transition: 'padding-left 0.2s ease, border-color 0.2s ease',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.paddingLeft = '8px'
                ;(e.currentTarget as HTMLDivElement).style.borderBottomColor = `${currentCat.accent}33`
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.paddingLeft = '0'
                ;(e.currentTarget as HTMLDivElement).style.borderBottomColor = '#F5EFE00A'
              }}
            >
              <div style={{ flex: 1 }}>
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 'clamp(15px, 1.8vw, 21px)',
                  fontWeight: 400, color: '#F5EFE0',
                  margin: '0 0 3px 0', lineHeight: 1.2,
                }}>{item.name}</p>
                <p style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 'clamp(9px, 0.9vw, 11px)',
                  fontWeight: 300, color: '#F5EFE044',
                  margin: 0, lineHeight: 1.5, fontStyle: 'italic',
                }}>{item.desc}</p>
              </div>
              <p style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(15px, 1.6vw, 20px)',
                fontWeight: 400, color: currentCat.accent,
                margin: 0, whiteSpace: 'nowrap', flexShrink: 0,
              }}>{item.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}