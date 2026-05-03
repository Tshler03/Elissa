'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

interface Props {
  onComplete: () => void
}

export default function Loader({ onComplete }: Props) {
  const loaderRef = useRef<HTMLDivElement>(null)
  const bracketTLRef = useRef<HTMLDivElement>(null)
  const bracketTRRef = useRef<HTMLDivElement>(null)
  const bracketBLRef = useRef<HTMLDivElement>(null)
  const bracketBRRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLImageElement>(null)
  const dividerRef = useRef<HTMLDivElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const [done, setDone] = useState(false)

  // ==============================
  // SPACING CONTROLS — ADJUST HERE
  // ==============================
  const spacing = {
    dividerMarginTop: {
      phone:   '-45px',   // ≤ 480px
      tablet:  '-70px',   // ≤ 1024px
      desktop: '-100px',  // > 1024px — DO NOT TOUCH
    },
    taglineMarginTop: {
      phone:   '12px',    // ≤ 480px
      tablet:  '16px',    // ≤ 1024px
      desktop: '20px',    // > 1024px — DO NOT TOUCH
    },
    logoWidth: {
      phone:   '160px',   // ≤ 480px
      tablet:  '300px',   // ≤ 1024px
      desktop: '460px',   // > 1024px — DO NOT TOUCH
    },
  }
  // ==============================

  const getScreenSize = () => {
    if (typeof window === 'undefined') return 'desktop'
    if (window.innerWidth <= 480) return 'phone'
    if (window.innerWidth <= 1024) return 'tablet'
    return 'desktop'
  }

  const screen = getScreenSize()

  const dividerMargin = spacing.dividerMarginTop[screen]
  const taglineMargin = spacing.taglineMarginTop[screen]
  const logoWidth = spacing.logoWidth[screen]

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.lp').forEach((p, i) => {
        gsap.fromTo(p,
          { y: 0, opacity: parseFloat(p.dataset.o ?? '0.2') },
          {
            y: -(20 + i * 10),
            opacity: 0,
            duration: 2.8 + i * 0.4,
            repeat: -1,
            delay: i * 0.55,
            ease: 'power1.out',
          }
        )
      })

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo(
        [bracketTLRef.current, bracketTRRef.current, bracketBLRef.current, bracketBRRef.current],
        { opacity: 0 },
        { opacity: 1, duration: 0.8, stagger: 0.08 }
      )
      .fromTo(logoRef.current,
        { opacity: 0, scale: 0.93, filter: 'blur(16px)' },
        { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.8 },
        '-=0.4'
      )
      .fromTo(dividerRef.current,
        { scaleX: 0, transformOrigin: 'center' },
        { scaleX: 1, duration: 0.8, ease: 'power2.inOut' },
        '-=0.5'
      )
      .fromTo(taglineRef.current,
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.9 },
        '-=0.4'
      )
      .fromTo(progressBarRef.current,
        { scaleX: 0, transformOrigin: 'left' },
        { scaleX: 1, duration: 2, ease: 'power1.inOut' },
        '-=0.7'
      )
      .to({}, { duration: 0.5 })
      .to(loaderRef.current, {
        opacity: 0,
        duration: 0.8,
        ease: 'power2.inOut',
        onComplete: () => {
          setDone(true)
          onComplete()
        },
      })
    }, loaderRef)
    return () => ctx.revert()
  }, [onComplete])

  if (done) return null

  return (
    <div
      ref={loaderRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: '#16231A',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* vignette */}
      <div style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        background: 'radial-gradient(ellipse at center, transparent 35%, #0A120C99 100%)',
        zIndex: 1,
      }} />

      {/* glow */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 'clamp(280px, 60vw, 520px)',
        height: 'clamp(140px, 30vw, 260px)',
        borderRadius: '50%',
        background: 'radial-gradient(ellipse, #2C4A2E30 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      {/* particles */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        {[
          { left: '8%',  top: '55%', size: 2, o: '0.16' },
          { left: '18%', top: '35%', size: 2, o: '0.22' },
          { left: '32%', top: '70%', size: 3, o: '0.14' },
          { left: '47%', top: '22%', size: 2, o: '0.18' },
          { left: '61%', top: '65%', size: 2, o: '0.20' },
          { left: '74%', top: '40%', size: 3, o: '0.15' },
          { left: '86%', top: '58%', size: 2, o: '0.17' },
          { left: '93%', top: '30%', size: 2, o: '0.13' },
        ].map((p, i) => (
          <div
            key={i}
            className="lp"
            data-o={p.o}
            style={{
              position: 'absolute',
              width: `${p.size}px`,
              height: `${p.size}px`,
              borderRadius: '50%',
              backgroundColor: '#C9A84C',
              left: p.left,
              top: p.top,
              opacity: parseFloat(p.o),
            }}
          />
        ))}
      </div>

      {/* corner bracket — top left */}
      <div ref={bracketTLRef} style={{
        position: 'absolute',
        top: 'clamp(16px, 3vw, 32px)',
        left: 'clamp(16px, 3vw, 32px)',
        width: 'clamp(24px, 3vw, 36px)',
        height: 'clamp(24px, 3vw, 36px)',
        borderTop: '1px solid #C9A84C44',
        borderLeft: '1px solid #C9A84C44',
        zIndex: 2,
      }} />

      {/* corner bracket — top right */}
      <div ref={bracketTRRef} style={{
        position: 'absolute',
        top: 'clamp(16px, 3vw, 32px)',
        right: 'clamp(16px, 3vw, 32px)',
        width: 'clamp(24px, 3vw, 36px)',
        height: 'clamp(24px, 3vw, 36px)',
        borderTop: '1px solid #C9A84C44',
        borderRight: '1px solid #C9A84C44',
        zIndex: 2,
      }} />

      {/* corner bracket — bottom left */}
      <div ref={bracketBLRef} style={{
        position: 'absolute',
        bottom: 'clamp(16px, 3vw, 32px)',
        left: 'clamp(16px, 3vw, 32px)',
        width: 'clamp(24px, 3vw, 36px)',
        height: 'clamp(24px, 3vw, 36px)',
        borderBottom: '1px solid #C9A84C44',
        borderLeft: '1px solid #C9A84C44',
        zIndex: 2,
      }} />

      {/* corner bracket — bottom right */}
      <div ref={bracketBRRef} style={{
        position: 'absolute',
        bottom: 'clamp(16px, 3vw, 32px)',
        right: 'clamp(16px, 3vw, 32px)',
        width: 'clamp(24px, 3vw, 36px)',
        height: 'clamp(24px, 3vw, 36px)',
        borderBottom: '1px solid #C9A84C44',
        borderRight: '1px solid #C9A84C44',
        zIndex: 2,
      }} />

      {/* progress bar pinned to bottom */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '2px',
        backgroundColor: '#1E2E22',
        zIndex: 3,
        overflow: 'hidden',
      }}>
        <div
          ref={progressBarRef}
          style={{
            height: '100%',
            width: '100%',
            background: 'linear-gradient(90deg, #2C4A2E, #C9A84C, #E8C97A)',
          }}
        />
      </div>

      {/* center group */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          padding: '0 24px',
        }}
      >
        {/* logo */}
        <img
          ref={logoRef}
          src="/logo.png"
          alt="Elisaa"
          style={{
            opacity: 0,
            width: logoWidth,
            height: 'auto',
            objectFit: 'contain',
            display: 'block',
          }}
        />

        {/* divider */}
        <div
          ref={dividerRef}
          style={{
            width: '40px',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, #C9A84C88, transparent)',
            marginTop: dividerMargin,
          }}
        />

        {/* tagline */}
        <p
          ref={taglineRef}
          style={{
            opacity: 0,
            margin: 0,
            fontFamily: "'Jost', sans-serif",
            fontSize: 'clamp(7px, 1vw, 9px)',
            fontWeight: 300,
            letterSpacing: '0.36em',
            color: '#7A9470',
            textTransform: 'uppercase',
            textAlign: 'center',
            whiteSpace: 'nowrap',
            marginTop: taglineMargin,
          }}
        >
          Where every cup tells a story
        </p>
      </div>
    </div>
  )
}