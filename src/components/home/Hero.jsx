import { useEffect, useRef } from 'react'
import OptimizedVideo from '../media/OptimizedVideo'
import { useFinePointer } from '../../hooks/useFinePointer'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { registerGsap } from '../../utils/gsap'

export default function Hero() {
  const rootRef = useRef(null)
  const mediaRef = useRef(null)
  const fine = useFinePointer()
  const reduced = useReducedMotion()

  useEffect(() => {
    const { gsap } = registerGsap()
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      if (reduced) {
        gsap.set(['.hero-media', '.hero-line', '.hero-meta', '.hero-nav-slot'], { opacity: 1, y: 0 })
        return
      }

      gsap.set('.hero-media', { opacity: 0, scale: 1.04 })
      gsap.set('.hero-line span', { yPercent: 110, opacity: 0, skewY: 4 })
      gsap.set(['.hero-meta', '.hero-scroll'], { opacity: 0, y: 12 })

      tl.to('.hero-media', { opacity: 1, scale: 1, duration: 1.05 }, 0)
        .to('.hero-line span', { yPercent: 0, opacity: 1, skewY: 0, duration: 0.85, stagger: 0.08 }, 0.2)
        .to('.hero-meta', { opacity: 1, y: 0, duration: 0.5 }, 0.75)
        .to('.hero-scroll', { opacity: 1, y: 0, duration: 0.45 }, 0.95)
    }, rootRef)

    return () => ctx.revert()
  }, [reduced])

  useEffect(() => {
    if (!fine || reduced) return undefined
    const media = mediaRef.current
    if (!media) return undefined
    const { gsap } = registerGsap()
    const xTo = gsap.quickTo(media, 'x', { duration: 0.8, ease: 'power3.out' })
    const yTo = gsap.quickTo(media, 'y', { duration: 0.8, ease: 'power3.out' })

    const onMove = (event) => {
      const x = ((event.clientX / window.innerWidth) - 0.5) * 12
      const y = ((event.clientY / window.innerHeight) - 0.5) * 8
      xTo(x)
      yTo(y)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [fine, reduced])

  return (
    <section ref={rootRef} className="vh-screen relative overflow-hidden" aria-label="Hero">
      <div ref={mediaRef} className="hero-media absolute inset-[-2%] will-change-transform">
        <OptimizedVideo
          webm2160="/media/hero/hero-2160.webm"
          webm1440="/media/hero/hero-1440.webm"
          mp4="/media/hero/hero-1080.mp4"
          mobile="/media/hero/hero-mobile.mp4"
          poster="/media/hero/poster.webp"
          autoPlay
          className="h-full w-full"
          objectPosition="center 40%"
          style={{
            objectPosition:
              'center 40%',
          }}
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(8,8,8,0.28) 0%, rgba(8,8,8,0.08) 35%, rgba(8,8,8,0.2) 62%, rgba(8,8,8,0.72) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="page-gutter relative z-10 flex h-full flex-col justify-end pb-[clamp(1.5rem,4vh,3.5rem)] pt-[calc(var(--header-h)+var(--safe-top))]">
        <div className="mb-[clamp(1rem,3vh,2.5rem)] flex items-end justify-between gap-6">
          <div className="hero-meta">
            <p className="type-meta text-[var(--text)]">Creative Production Studio</p>
            <p className="type-meta mt-2 text-[var(--text-muted)]">Film / Motion / Sound / Media</p>
          </div>
          <p className="hero-meta type-meta hidden text-[var(--text-dim)] md:block">Est. Concept · 2026</p>
        </div>

        <h1 className="type-display-xl hero-title max-w-[18ch]">
          <span className="hero-line mask-reveal block">
            <span className="inline-block">Nocturne</span>
          </span>
        </h1>

        <div className="hero-scroll mt-8 flex items-center justify-between gap-4">
          <p className="type-caption max-w-[36ch]">
            Production for screens, streets and rooms where stories are heard.
          </p>
          <p className="type-meta text-[var(--text-dim)]">Scroll</p>
        </div>
      </div>
    </section>
  )
}
