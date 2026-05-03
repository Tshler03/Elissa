'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const specials = [
  {
    id: 'beverages',
    badge: 'May Special — Beverages',
    name: 'Matcha Latte',
    subtitle: 'Ceremonial Grade',
    description: 'Stone-ground Japanese matcha, steamed oat milk, a whisper of honey. Our most loved morning ritual.',
    price: '₹320',
    note: 'Available all day',
    image: '/featured1.png',
    accent: '#4A8C5C',
    glow: '#2D6B3C',
    text: '#A8D4B0',
    page: '01',
  },
  {
    id: 'bites',
    badge: 'May Special — Small Bites',
    name: 'Chilli Chicken Toast',
    subtitle: "Chef's Pick",
    description: 'Crispy chilli chicken, sriracha aioli, pickled cucumber on toasted sourdough. Bold, spicy, unforgettable.',
    price: '₹420',
    note: 'Lunch service only',
    image: '/featured2.png',
    accent: '#C9A84C',
    glow: '#8B6914',
    text: '#E8C97A',
    page: '02',
  },
  {
    id: 'pastries',
    badge: 'May Special — Pastries',
    name: 'Butter Cookies',
    subtitle: 'House Bakery',
    description: 'Classic house butter cookies, vanilla bean glaze, almond flakes. Baked fresh every morning, limited daily.',
    price: '₹180',
    note: 'Limited to 20 daily',
    image: '/featured3.png',
    accent: '#4A8CC4',
    glow: '#1A4A8B',
    text: '#A0C8F0',
    page: '03',
  },
  {
    id: 'desserts',
    badge: 'May Special — Desserts',
    name: 'Red Velvet Slice',
    subtitle: 'Plated Dessert',
    description: 'House red velvet, cream cheese frosting, berry coulis, edible gold dust. The showstopper of our dessert menu.',
    price: '₹380',
    note: 'Available evenings',
    image: '/featured4.png',
    accent: '#C4547A',
    glow: '#8B1A3A',
    text: '#F0A0B8',
    page: '04',
  },
]

function PageContent({ special }: { special: typeof specials[0] }) {
  return (
    <div style={{
      position: 'relative', zIndex: 2,
      padding: 'clamp(20px, 4vw, 48px)',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    }}>
      <p style={{
        fontFamily: "'Jost', sans-serif",
        fontSize: 'clamp(7px, 0.8vw, 9px)',
        fontWeight: 300, letterSpacing: '0.3em',
        color: special.text, textTransform: 'uppercase',
        margin: '0 0 clamp(10px, 1.8vh, 18px) 0',
      }}>{special.badge}</p>

      <h3 style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: 'clamp(22px, 3vw, 46px)',
        fontWeight: 300, lineHeight: 1.05,
        color: '#F5EFE0', margin: '0 0 4px 0',
        letterSpacing: '-0.01em',
      }}>{special.name}</h3>

      <p style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: 'clamp(11px, 1.1vw, 15px)',
        fontWeight: 300, fontStyle: 'italic',
        color: special.accent,
        margin: '0 0 clamp(12px, 2vh, 22px) 0',
      }}>{special.subtitle}</p>

      <div style={{
        width: '28px', height: '1px',
        background: `linear-gradient(90deg, ${special.accent}, transparent)`,
        margin: '0 0 clamp(12px, 2vh, 22px) 0',
      }} />

      <p style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: 'clamp(12px, 1.2vw, 16px)',
        fontWeight: 300, fontStyle: 'italic',
        lineHeight: 1.7, color: '#D0C8BC',
        margin: '0 0 clamp(14px, 2.2vh, 26px) 0',
      }}>{special.description}</p>

      <p style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: 'clamp(24px, 2.8vw, 40px)',
        fontWeight: 300, color: special.accent,
        margin: '0 0 clamp(4px, 1vh, 10px) 0',
      }}>{special.price}</p>

      <p style={{
        fontFamily: "'Jost', sans-serif",
        fontSize: 'clamp(7px, 0.75vw, 9px)',
        fontWeight: 300, letterSpacing: '0.2em',
        color: '#F5EFE066', textTransform: 'uppercase',
        margin: '0 0 clamp(14px, 2.2vh, 26px) 0',
      }}>{special.note}</p>

      <button style={{
        fontFamily: "'Jost', sans-serif",
        fontSize: 'clamp(8px, 0.85vw, 10px)',
        fontWeight: 400, letterSpacing: '0.25em',
        textTransform: 'uppercase',
        color: '#060C06', backgroundColor: special.accent,
        border: 'none',
        padding: 'clamp(10px, 1.3vh, 14px) clamp(18px, 2.2vw, 28px)',
        borderRadius: '2px', cursor: 'pointer',
        alignSelf: 'flex-start',
      }}>Order This</button>
    </div>
  )
}

function PageImage({ special }: { special: typeof specials[0] }) {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <img
        src={special.image}
        alt={special.name}
        style={{
          width: '100%', height: '100%',
          objectFit: 'cover', display: 'block',
        }}
      />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.5) 100%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 40%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: '18px', left: '18px', zIndex: 4,
      }}>
        <span style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: '8px', fontWeight: 500,
          letterSpacing: '0.2em', textTransform: 'uppercase',
          color: '#060C06', backgroundColor: special.accent,
          padding: '5px 12px', borderRadius: '1px',
        }}>May 2026</span>
      </div>
      <div style={{
        position: 'absolute', bottom: '16px', left: '18px', zIndex: 4,
        display: 'flex', alignItems: 'center', gap: '8px',
      }}>
        <div style={{ width: '18px', height: '1px', background: '#F5EFE055' }} />
        <span style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: '9px', fontWeight: 300,
          letterSpacing: '0.2em', color: '#F5EFE055',
        }}>{special.page}</span>
      </div>
    </div>
  )
}

export default function SeasonalSpecial() {
  const [current, setCurrent] = useState(0)
  const [isFlipping, setIsFlipping] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)
  const magazineRef = useRef<HTMLDivElement>(null)
  const bookRef = useRef<HTMLDivElement>(null)

  // page flip refs
  const flipPageRef = useRef<HTMLDivElement>(null)
  const flipFrontRef = useRef<HTMLDivElement>(null)
  const flipBackRef = useRef<HTMLDivElement>(null)

  const dragStartX = useRef(0)
  const isDragging = useRef(false)

  const d = specials[current]
  const nextIdx = (current + 1) % specials.length
  const prevIdx = (current - 1 + specials.length) % specials.length

  const flip = useCallback((dir: 'next' | 'prev') => {
    if (isFlipping) return
    setIsFlipping(true)

    const targetIdx = dir === 'next' ? nextIdx : prevIdx
    const target = specials[targetIdx]

    const flipPage = flipPageRef.current
    const flipFront = flipFrontRef.current
    const flipBack = flipBackRef.current
    if (!flipPage || !flipFront || !flipBack) return

    // set flip origin based on direction
    flipPage.style.transformOrigin = dir === 'next' ? 'left center' : 'right center'
    flipPage.style.left = dir === 'next' ? '50%' : '0'
    flipPage.style.right = dir === 'next' ? '0' : '50%'

    // front of flipping page = current right page content
    // back of flipping page = next right page content
    // we'll show it via background color + text
    flipFront.style.backgroundColor = '#111A11'
    flipBack.style.backgroundColor = '#111A11'

    const startRotate = dir === 'next' ? 0 : 0
    const endRotate = dir === 'next' ? -180 : 180

    // make flip page visible
    gsap.set(flipPage, {
      rotateY: startRotate,
      opacity: 1,
      zIndex: 30,
    })

    // animate the page turn
    gsap.to(flipPage, {
      rotateY: endRotate,
      duration: 0.8,
      ease: 'power2.inOut',
      onUpdate: function () {
        // add shadow halfway through for depth
        const progress = Math.abs(this.progress())
        const shadow = `0 ${20 + progress * 30}px ${40 + progress * 60}px rgba(0,0,0,${0.4 + progress * 0.4})`
        if (flipPage) flipPage.style.boxShadow = shadow
      },
      onComplete: () => {
        setCurrent(targetIdx)
        gsap.set(flipPage, { opacity: 0, rotateY: 0 })
        setIsFlipping(false)
      }
    })

  }, [current, isFlipping, nextIdx, prevIdx])

  // mouse drag
  const onMouseDown = (e: React.MouseEvent) => {
    dragStartX.current = e.clientX
    isDragging.current = true
  }
  const onMouseUp = (e: React.MouseEvent) => {
    if (!isDragging.current) return
    isDragging.current = false
    const diff = dragStartX.current - e.clientX
    if (Math.abs(diff) > 60) flip(diff > 0 ? 'next' : 'prev')
  }

  // touch
  const onTouchStart = (e: React.TouchEvent) => {
    dragStartX.current = e.touches[0].clientX
    isDragging.current = true
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!isDragging.current) return
    isDragging.current = false
    const diff = dragStartX.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) flip(diff > 0 ? 'next' : 'prev')
  }

  // 3D hover tilt
  const onMouseMove = (e: React.MouseEvent) => {
    if (!bookRef.current || isDragging.current) return
    const rect = bookRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    gsap.to(bookRef.current, {
      rotateY: x * 5, rotateX: -y * 3,
      duration: 0.5, ease: 'power2.out',
    })
  }

  const onMouseLeaveBook = () => {
    isDragging.current = false
    gsap.to(bookRef.current, {
      rotateY: 0, rotateX: 0,
      duration: 0.7, ease: 'power2.out',
    })
  }

  // ken burns
  useEffect(() => {
    const img = document.querySelector('.special-feature-img') as HTMLElement
    if (!img) return
    gsap.killTweensOf(img)
    gsap.fromTo(img,
      { scale: 1 },
      { scale: 1.07, duration: 8, ease: 'power1.inOut', repeat: -1, yoyo: true }
    )
  }, [current])

  // entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(magazineRef.current,
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const cornerBrackets = (accent: string) => [
    { top: '14px', left: '14px', bT: true, bL: true },
    { top: '14px', right: '14px', bT: true, bR: true },
    { bottom: '14px', left: '14px', bB: true, bL: true },
    { bottom: '14px', right: '14px', bB: true, bR: true },
  ].map((c, i) => (
    <div key={i} style={{
      position: 'absolute', zIndex: 1,
      width: '14px', height: '14px',
      ...(c.top && { top: c.top }),
      ...(c.bottom && { bottom: c.bottom }),
      ...(c.left && { left: c.left }),
      ...(c.right && { right: c.right }),
      borderTop: c.bT ? `1px solid ${accent}55` : undefined,
      borderBottom: c.bB ? `1px solid ${accent}55` : undefined,
      borderLeft: c.bL ? `1px solid ${accent}55` : undefined,
      borderRight: c.bR ? `1px solid ${accent}55` : undefined,
    }} />
  ))

  return (
    <div
      ref={sectionRef}
      style={{
        width: '100%',
        backgroundColor: '#060C06',
        padding: 'clamp(60px, 10vh, 120px) clamp(16px, 4vw, 60px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, #C9A84C33, transparent)',
      }} />

      <p style={{
        fontFamily: "'Jost', sans-serif",
        fontSize: 'clamp(8px, 0.9vw, 10px)',
        fontWeight: 300, letterSpacing: '0.38em',
        color: '#C9A84C88', textTransform: 'uppercase',
        margin: '0 0 12px 0',
      }}>This Month</p>

      <h2 style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: 'clamp(28px, 4vw, 52px)',
        fontWeight: 300, color: '#F5EFE0',
        margin: '0 0 clamp(32px, 6vh, 60px) 0',
        letterSpacing: '-0.01em', textAlign: 'center',
      }}>Seasonal <em style={{ color: '#C9A84C', fontStyle: 'italic' }}>Specials</em></h2>

      <div ref={magazineRef} style={{ width: '100%', maxWidth: '900px' }}>

        {/* 3D BOOK WRAPPER */}
        <div style={{ perspective: '1400px' }}>
          <div
            ref={bookRef}
            style={{
              width: '100%',
              transformStyle: 'preserve-3d',
              cursor: isFlipping ? 'grabbing' : 'grab',
              userSelect: 'none',
              position: 'relative',
            }}
            onMouseDown={onMouseDown}
            onMouseUp={onMouseUp}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeaveBook}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {/* BOOK PAGES */}
            <div style={{
              display: 'flex',
              borderRadius: '3px',
              overflow: 'hidden',
              position: 'relative',
              boxShadow: `
                0 50px 100px rgba(0,0,0,0.7),
                0 20px 40px rgba(0,0,0,0.5),
                0 0 0 1px ${d.accent}33,
                6px 6px 20px rgba(0,0,0,0.4),
                -2px 2px 8px rgba(0,0,0,0.3)
              `,
              transition: 'box-shadow 0.8s ease',
            }}>

              {/* LEFT PAGE — image */}
              <div style={{
                width: '50%', aspectRatio: '3/4',
                position: 'relative', overflow: 'hidden',
                backgroundColor: '#080808', flexShrink: 0,
              }}>
                <img
                  className="special-feature-img"
                  src={d.image} alt={d.name}
                  style={{
                    width: '100%', height: '100%',
                    objectFit: 'cover', display: 'block',
                    transformOrigin: 'center',
                  }}
                />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.5) 100%)',
                  zIndex: 2,
                }} />
                <div style={{
                  position: 'absolute', inset: 0, zIndex: 3,
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 40%)',
                  pointerEvents: 'none',
                }} />
                <div style={{ position: 'absolute', top: '18px', left: '18px', zIndex: 4 }}>
                  <span style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: '8px', fontWeight: 500,
                    letterSpacing: '0.2em', textTransform: 'uppercase',
                    color: '#060C06', backgroundColor: d.accent,
                    padding: '5px 12px', borderRadius: '1px',
                  }}>May 2026</span>
                </div>
                <div style={{
                  position: 'absolute', bottom: '16px', left: '18px', zIndex: 4,
                  display: 'flex', alignItems: 'center', gap: '8px',
                }}>
                  <div style={{ width: '18px', height: '1px', background: '#F5EFE055' }} />
                  <span style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: '9px', fontWeight: 300,
                    letterSpacing: '0.2em', color: '#F5EFE055',
                  }}>{d.page}</span>
                </div>
              </div>

              {/* SPINE */}
              <div style={{
                width: '4px', flexShrink: 0,
                background: `linear-gradient(180deg, ${d.accent}99, ${d.glow}55, ${d.accent}99)`,
                position: 'relative', zIndex: 10,
                boxShadow: `0 0 12px ${d.glow}66`,
                transition: 'background 0.8s ease',
              }} />

              {/* RIGHT PAGE — content */}
              <div style={{
                width: '50%', aspectRatio: '3/4', flexShrink: 0,
                position: 'relative',
                backgroundColor: '#111A11',
                overflow: 'hidden',
              }}>
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(225deg, rgba(255,255,255,0.04) 0%, transparent 50%)',
                  pointerEvents: 'none',
                }} />
                {cornerBrackets(d.accent)}
                <div style={{
                  position: 'absolute', bottom: '16px', right: '18px', zIndex: 2,
                  display: 'flex', alignItems: 'center', gap: '8px',
                }}>
                  <span style={{
                    fontFamily: "'Jost', sans-serif", fontSize: '9px',
                    fontWeight: 300, letterSpacing: '0.2em', color: '#F5EFE055',
                  }}>{d.page}</span>
                  <div style={{ width: '18px', height: '1px', background: '#F5EFE055' }} />
                </div>
                <PageContent special={d} />
              </div>

              {/* PAGE FLIP ELEMENT — sits on top, animates */}
              <div
                ref={flipPageRef}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: '50%',
                  width: '50%',
                  height: '100%',
                  transformStyle: 'preserve-3d',
                  transformOrigin: 'left center',
                  zIndex: 30,
                  opacity: 0,
                  pointerEvents: 'none',
                }}
              >
                {/* front of flipping page — current */}
                <div
                  ref={flipFrontRef}
                  style={{
                    position: 'absolute', inset: 0,
                    backfaceVisibility: 'hidden',
                    backgroundColor: '#111A11',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 40%)',
                  }} />
                  <PageContent special={d} />
                </div>

                {/* back of flipping page — next */}
                <div
                  ref={flipBackRef}
                  style={{
                    position: 'absolute', inset: 0,
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    backgroundColor: '#111A11',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(225deg, rgba(255,255,255,0.04) 0%, transparent 50%)',
                  }} />
                  <PageContent special={specials[nextIdx]} />
                </div>
              </div>
            </div>

            {/* book bottom edge — 3D depth */}
            <div style={{
              position: 'absolute',
              bottom: '-6px', left: '2%', right: '2%',
              height: '6px',
              background: `linear-gradient(180deg, #1a1a1a, #0a0a0a)`,
              borderRadius: '0 0 3px 3px',
              transform: 'rotateX(90deg)',
              transformOrigin: 'top center',
            }} />

            {/* book right edge — 3D depth */}
            <div style={{
              position: 'absolute',
              top: '1%', bottom: '1%', right: '-5px',
              width: '5px',
              background: `linear-gradient(90deg, #1a1a1a, #0a0a0a)`,
              borderRadius: '0 3px 3px 0',
              transform: 'rotateY(-90deg)',
              transformOrigin: 'left center',
            }} />
          </div>
        </div>

        {/* drag hint */}
        <p style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: '9px', fontWeight: 300,
          letterSpacing: '0.2em', color: '#F5EFE022',
          textTransform: 'uppercase', textAlign: 'center',
          margin: 'clamp(12px, 2vh, 20px) 0 0 0',
        }}>Hold & drag or use arrows to flip</p>

        {/* NAVIGATION */}
        <div style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'center', gap: '20px',
          marginTop: 'clamp(14px, 2vh, 22px)',
        }}>
          <button
            onClick={() => flip('prev')} disabled={isFlipping}
            style={{
              width: '40px', height: '40px', borderRadius: '50%',
              border: `1px solid ${d.accent}55`, backgroundColor: 'transparent',
              color: d.text, cursor: 'pointer', fontSize: '16px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.3s ease', opacity: isFlipping ? 0.4 : 1,
            }}
          >←</button>

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {specials.map((s, i) => (
              <div key={i}
                onClick={() => !isFlipping && flip(i > current ? 'next' : 'prev')}
                style={{
                  width: i === current ? '20px' : '5px', height: '5px',
                  borderRadius: '3px',
                  backgroundColor: i === current ? d.accent : '#F5EFE022',
                  cursor: 'pointer', transition: 'all 0.4s ease',
                }}
              />
            ))}
          </div>

          <button
            onClick={() => flip('next')} disabled={isFlipping}
            style={{
              width: '40px', height: '40px', borderRadius: '50%',
              border: `1px solid ${d.accent}55`, backgroundColor: 'transparent',
              color: d.text, cursor: 'pointer', fontSize: '16px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.3s ease', opacity: isFlipping ? 0.4 : 1,
            }}
          >→</button>
        </div>

        {/* category labels */}
        <div style={{
          display: 'flex', justifyContent: 'center',
          gap: 'clamp(12px, 2vw, 28px)',
          marginTop: '14px', flexWrap: 'wrap',
        }}>
          {specials.map((s, i) => (
            <span key={i}
              onClick={() => !isFlipping && flip(i > current ? 'next' : 'prev')}
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 'clamp(8px, 0.85vw, 10px)',
                fontWeight: 300, letterSpacing: '0.2em',
                textTransform: 'uppercase', cursor: 'pointer',
                color: i === current ? s.accent : '#F5EFE044',
                borderBottom: i === current ? `1px solid ${s.accent}` : '1px solid transparent',
                paddingBottom: '2px', transition: 'all 0.3s ease',
              }}
            >{s.id}</span>
          ))}
        </div>
      </div>

      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, #C9A84C22, transparent)',
      }} />
    </div>
  )
}