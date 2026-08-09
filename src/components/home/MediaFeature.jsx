import { Link } from 'react-router-dom'
import { mediaStories } from '../../data/media'
import ResponsiveImage from '../media/ResponsiveImage'

export default function MediaFeature() {
  const [featured, second, third] = mediaStories

  return (
    <section className="page-gutter py-[clamp(4rem,10vh,8rem)]" aria-labelledby="media-feature-heading">
      <div className="mb-10 flex items-end justify-between gap-6 border-b border-[var(--line)] pb-6">
        <div>
          <p className="type-meta mb-3 text-[var(--text-dim)]">07 — Media</p>
          <h2 id="media-feature-heading" className="type-h2">
            Editorial / Media
          </h2>
        </div>
        <Link to="/media" className="type-nav text-[var(--text-muted)]" data-cursor="link">
          Browse media →
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <article>
          <Link to="/media" className="group block" data-cursor="link">
            <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-soft)]">
              <ResponsiveImage
                src={featured.image}
                avif={featured.imageAvif}
                alt={featured.title}
                className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <p className="type-meta mt-4 text-[var(--text-dim)]">{featured.category}</p>
            <h3 className="type-h2 mt-2">{featured.title}</h3>
            <p className="type-body mt-3 max-w-[42ch] text-[var(--text-muted)]">{featured.excerpt}</p>
          </Link>
        </article>

        <div className="grid gap-8">
          {[second, third].map((story) => (
            <article key={story.id}>
              <Link to="/media" className="group grid gap-4 sm:grid-cols-[0.9fr_1.1fr]" data-cursor="link">
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-soft)]">
                  <ResponsiveImage
                    src={story.image}
                    avif={story.imageAvif}
                    alt={story.title}
                    className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div>
                  <p className="type-meta text-[var(--text-dim)]">{story.category}</p>
                  <h3 className="type-h3 mt-2">{story.title}</h3>
                  <p className="type-caption mt-3">{story.excerpt}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
