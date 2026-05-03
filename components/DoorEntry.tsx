'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

interface Props {
  onComplete: () => void
}

export default function DoorEntry({ onComplete }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const vignetteRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const ctx = gsap.context(() => {
      gsap.fromTo(wrapRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.2, ease: 'power2.out' }
      )
      gsap.fromTo(video,
        { scale: 1 },
        { scale: 1.1, duration: 7, ease: 'power1.inOut' }
      )
      gsap.fromTo(vignetteRef.current,
        { opacity: 0.3 },
        { opacity: 0.8, duration: 5, ease: 'power2.inOut' }
      )
    }, wrapRef)

    const triggerExit = () => {
      gsap.to(overlayRef.current, {
        opacity: 1,
        duration: 1.2,
        ease: 'power2.inOut',
        onComplete,
      })
    }

    const fallback = setTimeout(triggerExit, 6000)
    video.addEventListener('ended', triggerExit)

    return () => {
      ctx.revert()
      video.removeEventListener('ended', triggerExit)
      clearTimeout(fallback)
    }
  }, [onComplete])

  return (
    <div
      ref={wrapRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9998,
        overflow: 'hidden',
        backgroundColor: '#0A120C',
      }}
    >
      <video
        ref={videoRef}
        src="/Entrance.mp4"
        autoPlay
        muted
        playsInline
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transformOrigin: 'center center',
        }}
      />

      <div
        ref={vignetteRef}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at center, transparent 25%, #0A120Cdd 100%)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />

      <div
        ref={overlayRef}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#16231A',
          opacity: 0,
          pointerEvents: 'none',
          zIndex: 10,
        }}
      />
    </div>
  )
}