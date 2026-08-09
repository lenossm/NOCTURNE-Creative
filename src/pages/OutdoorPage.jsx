import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageShell from '../components/layout/PageShell'
import Footer from '../components/layout/Footer'
import OptimizedVideo from '../components/media/OptimizedVideo'
import { outdoorFormats } from '../data/media'

export default function OutdoorPage() {
  const [night, setNight] = useState(true)

  return (
    <PageShell
      title="Outdoor — Nocturne"
      description="Billboard and outdoor creative concepts from Nocturne — large-format studies for streets and screens."
    >
      <section className="relative min-h-[80vh] overflow-hidden">
        <OptimizedVideo
          mp4={night ? '/media/outdoor/harbor-lights/preview.mp4' : '/media/outdoor/lit-avenues/preview.mp4'}
          poster={night ? '/media/outdoor/harbor-lights/poster.webp' : '/media/outdoor/lit-avenues/poster.webp'}
          autoPlay
          className="absolute inset-0 h-full w-full"
          objectPosition="center 30%"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />
        <div className="page-gutter relative z-10 flex min-h-[80vh] flex-col justify-end pb-12 pt-[calc(var(--header-h)+2rem)]">
          <p className="type-meta mb-4 text-[var(--text-muted)]">Billboard / Outdoor</p>
          <h1 className="type-display max-w-[10ch]">Outdoor</h1>
        </div>
      </section>

      <section className="page-gutter grid gap-10 py-[clamp(3rem,8vh,6rem)] lg:grid-cols-[1fr_1fr]">
        <div>
          <h2 className="type-h2 mb-6">Campaign formats</h2>
          <ul className="space-y-6">
            {outdoorFormats.map((format) => (
              <li key={format.id} className="border-t border-[var(--line)] pt-4">
                <h3 className="type-h3 mb-2">{format.title}</h3>
                <p className="type-body text-[var(--text-muted)]">{format.description}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="type-meta mb-4 text-[var(--text-dim)]">Day / Night study</p>
          <div className="flex gap-3 mb-6">
            <button
              type="button"
              className={`type-nav border px-4 py-3 ${!night ? 'border-[var(--text)]' : 'border-[var(--line)] text-[var(--text-muted)]'}`}
              onClick={() => setNight(false)}
              data-cursor="link"
              aria-pressed={!night}
            >
              Day
            </button>
            <button
              type="button"
              className={`type-nav border px-4 py-3 ${night ? 'border-[var(--text)]' : 'border-[var(--line)] text-[var(--text-muted)]'}`}
              onClick={() => setNight(true)}
              data-cursor="link"
              aria-pressed={night}
            >
              Night
            </button>
          </div>
          <div className="overflow-hidden bg-[var(--bg-soft)]">
            <img
              src={night ? '/media/outdoor/torre-night/poster.webp' : '/media/outdoor/lit-avenues/poster.webp'}
              alt={night ? 'Night outdoor concept' : 'Day outdoor concept'}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
          <p className="type-caption mt-4">
            Concept media only — not a claim of owned inventory or booked locations.
          </p>
        </div>
      </section>

      <section className="page-gutter pb-[clamp(3rem,8vh,6rem)]">
        <h2 className="type-h2 mb-8">Selected location concepts</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ['Harbor Lights', '/media/outdoor/harbor-lights/poster.webp'],
            ['Lit Avenues', '/media/outdoor/lit-avenues/poster.webp'],
            ['Torre Night', '/media/outdoor/torre-night/poster.webp'],
          ].map(([title, src]) => (
            <figure key={title} className="overflow-hidden bg-[var(--bg-soft)]">
              <img src={src} alt={title} className="aspect-[4/5] w-full object-cover" />
              <figcaption className="type-meta p-4">{title} · Concept</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="page-gutter pb-[clamp(4rem,10vh,8rem)]">
        <h2 className="type-h2 mb-4">Process</h2>
        <p className="type-body mb-8 max-w-[52ch] text-[var(--text-muted)]">
          Brief → distance readability tests → day/night variants → motion loop if the placement is digital → production handoff.
        </p>
        <Link to="/contact" className="type-nav" data-cursor="link">
          Discuss outdoor creative →
        </Link>
      </section>
      <Footer />
    </PageShell>
  )
}
