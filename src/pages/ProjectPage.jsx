import { useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageShell from '../components/layout/PageShell'
import Footer from '../components/layout/Footer'
import NextProject from '../components/work/NextProject'
import ResponsiveImage from '../components/media/ResponsiveImage'
import { getNextProject, getProjectBySlug } from '../data/projects'
import NotFoundPage from './NotFoundPage'
import { safePause, safePlay } from '../utils/media'

export default function ProjectPage() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)
  const next = useMemo(() => (project ? getNextProject(project.slug) : null), [project])
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  if (!project) return <NotFoundPage />

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      safePlay(video).then(() => setPlaying(true))
    } else {
      safePause(video)
      setPlaying(false)
    }
  }

  return (
    <PageShell
      title={`${project.title} — Nocturne`}
      description={project.description}
    >
      <section className="relative min-h-[85vh] overflow-hidden">
        <ResponsiveImage
          src={project.poster}
          avif={project.posterAvif}
          alt={`${project.title} hero`}
          className="absolute inset-0 h-full w-full"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />
        <div className="page-gutter relative z-10 flex min-h-[85vh] flex-col justify-end pb-12 pt-[calc(var(--header-h)+2rem)]">
          <p className="type-meta mb-4 text-[var(--text-muted)]">
            {project.category} · {project.year} · {project.status}
          </p>
          <h1 className="type-display max-w-[12ch]">{project.title}</h1>
        </div>
      </section>

      <section className="page-gutter grid gap-10 border-b border-[var(--line)] py-12 md:grid-cols-3">
        <Meta label="Type" value={project.category} />
        <Meta label="Year" value={project.year} />
        <Meta label="Status" value={project.status} />
        <Meta label="Disciplines" value={project.disciplines.join(' / ')} />
        <Meta label="Role" value={project.role} />
        <Meta label="Tools" value={project.tools.join(' · ')} />
      </section>

      <section className="page-gutter py-[clamp(3rem,8vh,6rem)]">
        <p className="type-meta mb-4 text-[var(--text-dim)]">The Idea</p>
        <h2 className="type-h2 mb-6 max-w-[18ch]">Concept</h2>
        <p className="type-body-lg max-w-[48ch] text-[var(--text-muted)]">{project.idea}</p>
        <p className="type-body mt-6 max-w-[54ch] text-[var(--text-muted)]">{project.description}</p>
      </section>

      <section className="page-gutter pb-[clamp(3rem,8vh,6rem)]">
        <div className="relative overflow-hidden bg-[var(--bg-soft)]">
          <video
            ref={videoRef}
            className="aspect-video w-full object-cover"
            src={project.heroVideo}
            poster={project.poster}
            playsInline
            controls={playing}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
          {!playing ? (
            <button
              type="button"
              className="absolute inset-0 grid place-items-center bg-black/25"
              onClick={togglePlay}
              data-cursor="play"
              aria-label={`Play ${project.title}`}
            >
              <span className="type-nav rounded-full border border-[var(--text)] px-8 py-6 bg-[rgba(242,239,231,0.92)] text-[var(--bg)]">
                Play
              </span>
            </button>
          ) : null}
        </div>
      </section>

      <section className="page-gutter pb-[clamp(3rem,8vh,6rem)]">
        <p className="type-meta mb-6 text-[var(--text-dim)]">Selected Frames</p>
        <div className="grid gap-4">
          <div className="relative aspect-[21/9] overflow-hidden bg-[var(--bg-soft)]">
            <ResponsiveImage src={project.gallery[0].src} alt={project.gallery[0].alt} className="h-full w-full" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-soft)]">
              <ResponsiveImage src={project.gallery[1].src} alt={project.gallery[1].alt} className="h-full w-full" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-soft)]">
              <ResponsiveImage src={project.gallery[2].src} alt={project.gallery[2].alt} className="h-full w-full" />
              <p className="type-meta absolute bottom-4 left-4 text-[var(--text)]">Frame study</p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-gutter pb-8">
        <p className="type-meta mb-3 text-[var(--text-dim)]">Technical Note</p>
        <p className="type-body max-w-[54ch] text-[var(--text-muted)]">
          Built as an honest portfolio concept. Status remains {project.status.toLowerCase()} — no fabricated client or award claims.
        </p>
        <Link to="/work" className="type-nav mt-8 inline-flex text-[var(--text-muted)]" data-cursor="link">
          ← Back to work
        </Link>
      </section>

      <NextProject project={next} />
      <Footer />
    </PageShell>
  )
}

function Meta({ label, value }) {
  return (
    <div>
      <p className="type-meta mb-2 text-[var(--text-dim)]">{label}</p>
      <p className="type-body">{value}</p>
    </div>
  )
}
