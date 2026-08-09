import { Link } from 'react-router-dom'
import MediaReveal from '../media/MediaReveal'
import OptimizedVideo from '../media/OptimizedVideo'

export default function OutdoorFeature() {
  return (
    <section className="relative py-[clamp(4rem,10vh,8rem)]" aria-labelledby="outdoor-feature-heading">
      <div className="page-gutter mb-8 flex items-end justify-between gap-6">
        <div>
          <p className="type-meta mb-3 text-[var(--text-dim)]">06 — Outdoor</p>
          <h2 id="outdoor-feature-heading" className="type-h2">
            Billboard / Outdoor
          </h2>
        </div>
        <Link to="/outdoor" className="type-nav text-[var(--text-muted)]" data-cursor="link">
          Outdoor concepts →
        </Link>
      </div>

      <MediaReveal className="relative min-h-[70vh] overflow-hidden bg-[var(--bg-soft)]">
        <OptimizedVideo
          mp4="/media/outdoor/harbor-lights/preview.mp4"
          poster="/media/outdoor/harbor-lights/poster.webp"
          autoPlay
          className="h-full min-h-[70vh] w-full"
          objectPosition="center 30%"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />
        <div className="page-gutter absolute inset-x-0 bottom-0 pb-10">
          <p className="type-h3 max-w-[20ch]">Creative that holds at walking speed and highway distance.</p>
        </div>
      </MediaReveal>
    </section>
  )
}
