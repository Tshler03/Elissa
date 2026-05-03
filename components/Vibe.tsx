'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Vibe() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLDivElement>(null)
  const line1Ref = useRef<HTMLSpanElement>(null)
  const line2Ref = useRef<HTMLSpanElement>(null)
  const line3Ref = useRef<HTMLSpanElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const galleryRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {

      // headline reveal
      gsap.fromTo(
        [line1Ref.current, line2Ref.current, line3Ref.current],
        { y: 80, opacity: 0, skewY: 3 },
        {
          y: 0, opacity: 1, skewY: 0,
          duration: 1.2, ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: headlineRef.current,
            start: 'top 75%',
          }
        }
      )

      // tagline
      gsap.fromTo(taglineRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 1, ease: 'power2.out',
          scrollTrigger: {
            trigger: headlineRef.current,
            start: 'top 65%',
          }
        }
      )

      // gallery photos reveal
      gsap.fromTo('.vibe-photo',
        { y: 60, opacity: 0, scale: 0.96 },
        {
          y: 0, opacity: 1, scale: 1,
          duration: 1.2, ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: galleryRef.current,
            start: 'top 80%',
          }
        }
      )

      // subtle parallax per photo
      gsap.utils.toArray<HTMLElement>('.vibe-photo').forEach((el) => {
        gsap.to(el, {
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.8,
          }
        })
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const photos = [
    { src: '/cafe1.png', label: 'The Craft' },
    { src: '/cafe2.png', label: 'The Space' },
    { src: '/cafe3.png', label: 'The Mood' },
    { src: '/cafe4.png', label: 'The Light' },
  ]

  return (
    <div
      ref={sectionRef}
      style={{
        width: '100%',
        backgroundColor: '#060C06',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* SINGLE BG behind everything */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url(/cafe2.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'blur(60px) brightness(0.12)',
        transform: 'scale(1.1)',
        zIndex: 0,
        pointerEvents: 'none',
      }} />

      {/* vignette */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 30%, #060C06 85%)',
        zIndex: 1, pointerEvents: 'none',
      }} />

      {/* top accent line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, #C9A84C33, transparent)',
        zIndex: 2,
      }} />

      {/* PART 1 — STATEMENT */}
      <div style={{
        position: 'relative', zIndex: 2,
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(80px, 12vh, 140px) clamp(24px, 8vw, 120px)',
      }}>

        {/* eyebrow */}
        <p style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: 'clamp(8px, 0.9vw, 10px)',
          fontWeight: 300, letterSpacing: '0.38em',
          color: '#C9A84C88', textTransform: 'uppercase',
          margin: '0 0 clamp(20px, 4vh, 40px) 0',
        }}>Our Story</p>

        {/* headline */}
        <div ref={headlineRef} style={{ textAlign: 'center' }}>
          <div style={{ overflow: 'hidden', marginBottom: '4px' }}>
            <span ref={line1Ref} style={{
              display: 'block',
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(36px, 6.5vw, 96px)',
              fontWeight: 300, lineHeight: 1.08,
              color: '#F5EFE0', letterSpacing: '-0.02em',
            }}>Not just a cafe.</span>
          </div>
          <div style={{ overflow: 'hidden', marginBottom: '4px' }}>
            <span ref={line2Ref} style={{
              display: 'block',
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(36px, 6.5vw, 96px)',
              fontWeight: 300, lineHeight: 1.08,
              color: '#F5EFE0', letterSpacing: '-0.02em',
            }}>A feeling you</span>
          </div>
          <div style={{ overflow: 'hidden' }}>
            <span ref={line3Ref} style={{
              display: 'block',
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(36px, 6.5vw, 96px)',
              fontWeight: 300, lineHeight: 1.08,
              color: '#C9A84C', fontStyle: 'italic',
              letterSpacing: '-0.02em',
            }}>come back for.</span>
          </div>
        </div>

        {/* divider */}
        <div style={{
          width: '40px', height: '1px',
          background: 'linear-gradient(90deg, transparent, #C9A84C88, transparent)',
          margin: 'clamp(20px, 4vh, 40px) 0',
        }} />

        {/* tagline */}
        <p ref={taglineRef} style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(14px, 1.5vw, 20px)',
          fontWeight: 300, fontStyle: 'italic',
          color: '#F5EFE066', textAlign: 'center',
          maxWidth: '480px', lineHeight: 1.8, margin: 0,
        }}>
          Elisaa was born from a simple belief — that a great cup of
          coffee, in the right space, can change the entire shape of your day.
        </p>

        {/* scroll line */}
        <div style={{
          position: 'absolute', bottom: '32px', left: '50%',
          transform: 'translateX(-50%)',
          width: '1px', height: '40px',
          background: 'linear-gradient(180deg, #C9A84C44, transparent)',
        }} />
      </div>

      {/* PART 2 — GALLERY */}
      <div style={{
        position: 'relative', zIndex: 2,
        width: '100%',
        padding: 'clamp(32px, 6vh, 80px) clamp(24px, 5vw, 80px) clamp(60px, 10vh, 120px)',
      }}>

        {/* gallery header */}
        <div style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 'clamp(24px, 4vh, 48px)',
          borderBottom: '1px solid #C9A84C22',
          paddingBottom: '14px',
        }}>
          <p style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 'clamp(8px, 0.9vw, 10px)', fontWeight: 300,
            letterSpacing: '0.35em', color: '#C9A84C88',
            textTransform: 'uppercase', margin: 0,
          }}>The Space</p>
          <p style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: 'clamp(8px, 0.9vw, 10px)', fontWeight: 300,
            letterSpacing: '0.35em', color: '#F5EFE033',
            textTransform: 'uppercase', margin: 0,
          }}>Siliguri, India</p>
        </div>

        {/* photo grid */}
        <div
          ref={galleryRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 'clamp(10px, 1.5vw, 18px)',
          }}
        >
          {photos.map((p, i) => (
            <div
              key={i}
              className="vibe-photo"
              style={{
                height: 'clamp(200px, 28vw, 400px)',
                borderRadius: '3px',
                overflow: 'hidden',
                position: 'relative',
                cursor: 'pointer',
              }}
            >
              <img
                src={p.src}
                alt={p.label}
                style={{
                  width: '100%', height: '100%',
                  objectFit: 'cover', display: 'block',
                  filter: 'brightness(0.82)',
                  transition: 'transform 0.7s ease, filter 0.4s ease',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.05)'
                  ;(e.currentTarget as HTMLImageElement).style.filter = 'brightness(1)'
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)'
                  ;(e.currentTarget as HTMLImageElement).style.filter = 'brightness(0.82)'
                }}
              />
              {/* label overlay */}
              <div style={{
                position: 'absolute', bottom: '14px', left: '14px',
              }}>
                <p style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '8px', fontWeight: 300,
                  letterSpacing: '0.25em', color: '#F5EFE077',
                  textTransform: 'uppercase', margin: 0,
                }}>{p.label}</p>
              </div>

              {/* corner bracket */}
              <div style={{
                position: 'absolute', top: '12px', right: '12px',
                width: '14px', height: '14px',
                borderTop: '1px solid #C9A84C44',
                borderRight: '1px solid #C9A84C44',
              }} />
            </div>
          ))}
        </div>

        {/* bottom quote */}
        <div style={{
          marginTop: 'clamp(40px, 6vh, 72px)',
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap', gap: '20px',
          borderTop: '1px solid #C9A84C22',
          paddingTop: '28px',
        }}>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(16px, 2.2vw, 28px)',
            fontWeight: 300, fontStyle: 'italic',
            color: '#F5EFE0AA', margin: 0,
            maxWidth: '480px', lineHeight: 1.5,
          }}>
            "Every corner of Elisaa was designed to make you feel something."
          </p>
          <div style={{
            display: 'flex', flexDirection: 'column',
            alignItems: 'flex-end', gap: '4px',
          }}>
            <p style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '9px', fontWeight: 300,
              letterSpacing: '0.25em', color: '#C9A84C88',
              textTransform: 'uppercase', margin: 0,
            }}>Est. 2026</p>
            <p style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '9px', fontWeight: 300,
              letterSpacing: '0.25em', color: '#F5EFE033',
              textTransform: 'uppercase', margin: 0,
            }}>Siliguri, India</p>
          </div>
        </div>
      </div>

      {/* bottom accent */}
      <div style={{
        position: 'relative', zIndex: 2,
        width: '100%', height: '1px',
        background: 'linear-gradient(90deg, transparent, #C9A84C22, transparent)',
      }} />
    </div>
  )
}