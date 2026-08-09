import { useEffect, useRef } from 'react'
import { registerGsap } from '../../utils/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export default function StudioStatement() {
  const rootRef = useRef(null)
  const mediaRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return undefined
    const { gsap } = registerGsap()
    const ctx = gsap.context(() => {
      const media = mediaRef.current
      if (!media) return

      gsap
        .timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top 70%',
            end: 'bottom top',
            scrub: 0.65,
          },
        })
        .fromTo(
          media,
          { width: 'min(72%, 920px)', borderRadius: 0 },
          { width: '100%', ease: 'none' },
        )
        .to('.statement-meta', { opacity: 0.25, y: -24, ease: 'none' }, 0)
        .fromTo('.statement-copy', { opacity: 0, y: 36 }, { opacity: 1, y: 0, ease: 'none' }, 0.35)
    }, rootRef)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section
      ref={rootRef}
      className="page-gutter relative py-[clamp(5rem,12vh,10rem)]"
      aria-labelledby="statement-heading"
    >
      <div className="statement-meta mb-8 flex items-end justify-between gap-6">
        <p className="type-meta text-[var(--text-dim)]">03 — Studio</p>
        <p className="type-meta text-[var(--text-muted)]">One sequence</p>
      </div>

      <div className="mx-auto overflow-hidden bg-[var(--bg-soft)]" ref={mediaRef}>
        <video
          className="aspect-[16/9] w-full object-cover"
          src="/media/studio/voice-room/preview.mp4"
          poster="/media/studio/voice-room/poster.webp"
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
        />
      </div>

      <div className="statement-copy mx-auto mt-10 max-w-[28ch] md:max-w-[40ch] lg:max-w-[52ch]">
        <h2 id="statement-heading" className="type-h1 mb-6 text-balance">
          Images for screens, streets and rooms where stories are heard.
        </h2>
        <p className="type-body-lg text-[var(--text-muted)]">
          Nocturne is a production practice built around controlled light, patient cameras and finish that survives large formats.
        </p>
      </div>
    </section>
  )
}
