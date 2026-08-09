import { Link } from 'react-router-dom'
import PageShell from '../components/layout/PageShell'
import Footer from '../components/layout/Footer'
import ResponsiveImage from '../components/media/ResponsiveImage'

export default function AboutPage() {
  return (
    <PageShell
      title="About — Nocturne"
      description="Nocturne is an independent creative production studio concept for film, motion, sound, studio and outdoor media."
    >
      <section className="page-gutter pt-[calc(var(--header-h)+clamp(2rem,6vh,4rem))] pb-12">
        <p className="type-meta mb-4 text-[var(--text-dim)]">About</p>
        <h1 className="type-display mb-8 max-w-[14ch]">Production with restraint.</h1>
        <p className="type-body-lg max-w-[48ch] text-[var(--text-muted)]">
          Nocturne is an independently built studio concept. The work and moving image carry the interface; the surrounding UI stays quiet on purpose.
        </p>
      </section>

      <section className="relative min-h-[50vh] overflow-hidden">
        <ResponsiveImage
          src="/media/studio/rig-floor/poster.webp"
          avif="/media/studio/rig-floor/poster.avif"
          alt="Studio production floor"
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-black/35" />
      </section>

      <section className="page-gutter grid gap-10 py-[clamp(3rem,8vh,6rem)] lg:grid-cols-2">
        <div>
          <h2 className="type-h2 mb-4">Approach</h2>
          <p className="type-body text-[var(--text-muted)]">
            Prefer clear marks over decorative motion. Prefer media that earns the frame. Prefer honest project status over invented clients.
          </p>
        </div>
        <div>
          <h2 className="type-h2 mb-4">Capabilities</h2>
          <p className="type-body text-[var(--text-muted)]">
            Commercial film, documentary, motion, animation, podcast production, studio rental, outdoor creative and editorial media.
          </p>
        </div>
      </section>

      <section className="page-gutter pb-[clamp(4rem,10vh,8rem)]">
        <h2 className="type-h2 mb-4">Philosophy</h2>
        <p className="type-body-lg max-w-[42ch] mb-8">
          If the film is strong, the site should get out of the way — then make entering the work feel inevitable.
        </p>
        <Link to="/contact" className="type-nav" data-cursor="link">
          Contact Nocturne →
        </Link>
      </section>
      <Footer />
    </PageShell>
  )
}
