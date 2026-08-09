import { Link } from 'react-router-dom'
import MediaReveal from '../media/MediaReveal'
import OptimizedVideo from '../media/OptimizedVideo'

export default function StudioFeature() {
  return (
    <section className="page-gutter py-[clamp(4rem,10vh,8rem)]" aria-labelledby="studio-feature-heading">
      <div className="mb-8 flex items-end justify-between gap-6">
        <div>
          <p className="type-meta mb-3 text-[var(--text-dim)]">05 — Studio</p>
          <h2 id="studio-feature-heading" className="type-h2">
            Podcast & Studio
          </h2>
        </div>
        <Link to="/studio" className="type-nav text-[var(--text-muted)]" data-cursor="link">
          Enter studio →
        </Link>
      </div>

      <MediaReveal className="relative aspect-[16/9] overflow-hidden bg-[var(--bg-soft)] md:aspect-[21/9]">
        <OptimizedVideo
          mp4="/media/studio/soundproof-booth/preview.mp4"
          poster="/media/studio/soundproof-booth/poster.webp"
          autoPlay
          className="h-full w-full"
          objectPosition="center center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 max-w-[40ch] p-6 md:p-10">
          <p className="type-body-lg">
            Controlled rooms for voice, interview and video podcast days — with production marks, not stage props.
          </p>
        </div>
      </MediaReveal>
    </section>
  )
}
