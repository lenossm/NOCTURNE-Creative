import { useEffect, useRef } from 'react'
import PageShell from '../components/layout/PageShell'
import Footer from '../components/layout/Footer'
import ProjectInquiryForm from '../components/forms/ProjectInquiryForm'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { registerGsap } from '../utils/gsap'

export default function ContactPage() {
  const wordRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return undefined
    const { gsap } = registerGsap()
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordRef.current,
        { yPercent: 40, opacity: 0.2 },
        {
          yPercent: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wordRef.current,
            start: 'top 95%',
            end: 'top 55%',
            scrub: 0.5,
          },
        },
      )
    })
    return () => ctx.revert()
  }, [reduced])

  return (
    <PageShell
      title="Contact — Nocturne"
      description="Start a project with Nocturne — commercial film, documentary, motion, studio, outdoor or media."
    >
      <section className="relative min-h-[100svh] overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-35"
          src="/media/studio/voice-room/preview.mp4"
          poster="/media/studio/voice-room/poster.webp"
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,8,8,0.92)_0%,rgba(8,8,8,0.78)_48%,rgba(8,8,8,0.55)_100%)]" />

        <div className="page-gutter relative z-10 grid min-h-[100svh] gap-12 pt-[calc(var(--header-h)+clamp(2rem,5vh,3.5rem))] pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <p className="type-meta mb-6 text-[var(--text-muted)]">Contact</p>
            <h1 className="type-display max-w-[8ch]">
              Start
              <br />
              a project.
            </h1>
            <p className="type-body mt-8 max-w-[34ch] text-[var(--text-muted)]">
              Tell us the format, the pressure of the timeline, and what the image needs to do.
            </p>
            <a
              href="mailto:studio@nocturne.example"
              className="type-meta mt-8 inline-block text-[var(--text-dim)]"
              data-cursor="link"
            >
              studio@nocturne.example
            </a>
          </div>

          <div className="pb-4">
            <ProjectInquiryForm />
          </div>
        </div>
      </section>

      <section className="page-gutter overflow-hidden pt-20 pb-6">
        <p ref={wordRef} className="type-display-xl text-[var(--text)] opacity-90">
          Nocturne
        </p>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-[var(--line)] pt-6">
          <p className="type-meta text-[var(--text-dim)]">Final frame</p>
          <p className="type-caption">studio@nocturne.example</p>
        </div>
      </section>
      <Footer />
    </PageShell>
  )
}
