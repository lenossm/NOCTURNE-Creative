import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { registerGsap } from '../../utils/gsap'

export default function RouteTransition() {
  const location = useLocation()
  const panelRef = useRef(null)
  const reduced = useReducedMotion()
  const first = useRef(true)

  useEffect(() => {
    const panel = panelRef.current
    if (!panel) return undefined
    const { gsap } = registerGsap()

    if (first.current) {
      first.current = false
      gsap.set(panel, { autoAlpha: 0, pointerEvents: 'none' })
      return undefined
    }

    const duration = reduced ? 0.12 : 0.55
    const tl = gsap.timeline()
    tl.set(panel, { pointerEvents: 'all', autoAlpha: 1, yPercent: -100 })
      .to(panel, { yPercent: 0, duration: duration * 0.55, ease: 'power3.inOut' })
      .to(panel, { yPercent: 100, duration: duration * 0.45, ease: 'power3.inOut' })
      .set(panel, { autoAlpha: 0, pointerEvents: 'none', yPercent: -100 })

    return () => {
      tl.kill()
      gsap.set(panel, { autoAlpha: 0, pointerEvents: 'none' })
    }
  }, [location.pathname, reduced])

  return (
    <div
      ref={panelRef}
      className="fixed inset-0 z-[var(--z-transition)] bg-[var(--text)] opacity-0"
      style={{ pointerEvents: 'none' }}
      aria-hidden="true"
    />
  )
}
