import { useEffect, useRef } from 'react'
import { registerGsap } from '../../utils/gsap'

export default function ProjectTransition({ active, project, onComplete }) {
  const layerRef = useRef(null)

  useEffect(() => {
    if (!active || !project) return undefined
    const layer = layerRef.current
    if (!layer) return undefined
    const { gsap } = registerGsap()

    const media = layer.querySelector('img')
    const title = layer.querySelector('[data-title]')

    const tl = gsap.timeline({
      onComplete: () => {
        onComplete?.()
        gsap.set(layer, { autoAlpha: 0, pointerEvents: 'none' })
      },
    })

    tl.set(layer, { autoAlpha: 1, pointerEvents: 'none' })
      .fromTo(
        media,
        { scale: 0.72, yPercent: 8, opacity: 0.85 },
        { scale: 1, yPercent: 0, opacity: 1, duration: 0.85, ease: 'power3.inOut' },
      )
      .fromTo(title, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' }, 0.35)

    return () => {
      tl.kill()
      gsap.set(layer, { autoAlpha: 0, pointerEvents: 'none' })
    }
  }, [active, project, onComplete])

  if (!project) return null

  return (
    <div
      ref={layerRef}
      className="fixed inset-0 z-[var(--z-transition)] bg-[var(--bg)] opacity-0"
      style={{ pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <img src={project.poster} alt="" className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
      <p data-title className="page-gutter absolute bottom-10 type-display">
        {project.title}
      </p>
    </div>
  )
}
