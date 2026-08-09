import { useEffect, useRef } from 'react'
import { registerGsap } from '../../utils/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export default function MediaReveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return undefined
    const { gsap, ScrollTrigger } = registerGsap()
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { clipPath: 'inset(12% 0 12% 0)', opacity: 0.35, scale: 1.04 },
        {
          clipPath: 'inset(0% 0 0% 0)',
          opacity: 1,
          scale: 1,
          duration: 1.1,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 85%',
            once: true,
          },
        },
      )
    }, ref)

    return () => {
      ctx.revert()
      ScrollTrigger.refresh()
    }
  }, [delay, reduced])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
