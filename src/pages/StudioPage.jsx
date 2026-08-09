import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageShell from '../components/layout/PageShell'
import Footer from '../components/layout/Footer'
import OptimizedVideo from '../components/media/OptimizedVideo'
import { studioModes } from '../data/media'

export default function StudioPage() {
  const [modeId, setModeId] = useState(studioModes[0].id)
  const mode = studioModes.find((item) => item.id === modeId) || studioModes[0]

  return (
    <PageShell
      title="Studio — Nocturne"
      description="Podcast studio and studio production at Nocturne — voice rooms, video podcasts and interview setups."
    >
      <section className="relative min-h-[80vh] overflow-hidden">
        <OptimizedVideo
          key={mode.id}
          mp4={mode.media}
          poster={mode.poster}
          autoPlay
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/35" />
        <div className="page-gutter relative z-10 flex min-h-[80vh] flex-col justify-end pb-12 pt-[calc(var(--header-h)+2rem)]">
          <p className="type-meta mb-4 text-[var(--text-muted)]">Podcast Studio / Studio Production</p>
          <h1 className="type-display max-w-[10ch]">Studio</h1>
        </div>
      </section>

      <section className="page-gutter grid gap-10 py-[clamp(3rem,8vh,6rem)] lg:grid-cols-[1fr_1fr]">
        <div>
          <h2 className="type-h2 mb-6">Rooms built for record</h2>
          <p className="type-body max-w-[46ch] text-[var(--text-muted)]">
            Nocturne studio days cover podcast, video podcast and interview formats with clear marks, quiet floors and lighting that survives close framing.
          </p>
        </div>
        <div>
          <p className="type-meta mb-4 text-[var(--text-dim)]">Production modes</p>
          <div className="flex flex-wrap gap-3">
            {studioModes.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`type-nav border px-4 py-3 transition-colors ${
                  modeId === item.id
                    ? 'border-[var(--text)] text-[var(--text)]'
                    : 'border-[var(--line)] text-[var(--text-muted)]'
                }`}
                data-cursor="link"
                onClick={() => setModeId(item.id)}
                aria-pressed={modeId === item.id}
              >
                {item.title}
              </button>
            ))}
          </div>
          <p className="type-body mt-6 max-w-[42ch] text-[var(--text-muted)]">{mode.description}</p>
        </div>
      </section>

      <section className="page-gutter pb-[clamp(3rem,8vh,6rem)]">
        <h2 className="type-h2 mb-8">What can be produced</h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {['Podcast episodes', 'Video podcasts', 'Interview series', 'Branded talk formats', 'Voiceovers', 'Studio rental days'].map(
            (item) => (
              <li key={item} className="border-t border-[var(--line)] pt-4 type-h3">
                {item}
              </li>
            ),
          )}
        </ul>
      </section>

      <section className="page-gutter grid gap-6 pb-[clamp(3rem,8vh,6rem)] md:grid-cols-3">
        {studioModes.map((item) => (
          <figure key={item.id} className="overflow-hidden bg-[var(--bg-soft)]">
            <img src={item.poster} alt={item.title} className="aspect-[4/3] w-full object-cover" />
            <figcaption className="type-meta p-4 text-[var(--text-muted)]">{item.title}</figcaption>
          </figure>
        ))}
      </section>

      <section className="page-gutter pb-[clamp(4rem,10vh,8rem)]">
        <h2 className="type-h2 mb-4">Workflow</h2>
        <ol className="grid gap-6 md:grid-cols-4">
          {['Brief & format', 'Room & kit', 'Record day', 'Edit handoff'].map((step, index) => (
            <li key={step} className="border-t border-[var(--line)] pt-4">
              <p className="type-meta mb-2 text-[var(--text-dim)]">{String(index + 1).padStart(2, '0')}</p>
              <p className="type-h3">{step}</p>
            </li>
          ))}
        </ol>
        <Link to="/contact" className="type-nav mt-10 inline-flex" data-cursor="link">
          Inquire about studio time →
        </Link>
      </section>
      <Footer />
    </PageShell>
  )
}
