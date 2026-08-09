import { useMemo, useState } from 'react'
import PageShell from '../components/layout/PageShell'
import Footer from '../components/layout/Footer'
import ResponsiveImage from '../components/media/ResponsiveImage'
import { mediaCategories, mediaStories } from '../data/media'

export default function MediaPage() {
  const [category, setCategory] = useState('All')
  const featured = mediaStories.find((story) => story.featured) || mediaStories[0]
  const filtered = useMemo(() => {
    if (category === 'All') return mediaStories.filter((story) => story.id !== featured.id)
    return mediaStories.filter((story) => story.category === category && story.id !== featured.id)
  }, [category, featured.id])

  return (
    <PageShell
      title="Media — Nocturne"
      description="Editorial notes, interviews and behind-the-scenes stories from Nocturne."
    >
      <section className="page-gutter pt-[calc(var(--header-h)+clamp(2rem,6vh,4rem))] pb-10">
        <p className="type-meta mb-4 text-[var(--text-dim)]">Media</p>
        <h1 className="type-h1 mb-4">Editorial archive</h1>
        <p className="type-body max-w-[48ch] text-[var(--text-muted)]">
          Short production stories — film notes, interviews, studio process. Structured for a future media platform.
        </p>
      </section>

      <section className="page-gutter pb-12">
        <article className="grid gap-8 lg:grid-cols-[1.4fr_1fr] border-b border-[var(--line)] pb-12">
          <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-soft)]">
            <ResponsiveImage
              src={featured.image}
              avif={featured.imageAvif}
              alt={featured.title}
              className="h-full w-full"
              loading="eager"
            />
          </div>
          <div className="flex flex-col justify-end">
            <p className="type-meta text-[var(--text-dim)]">Featured · {featured.category}</p>
            <h2 className="type-h2 mt-3">{featured.title}</h2>
            <p className="type-body mt-4 text-[var(--text-muted)]">{featured.excerpt}</p>
            <p className="type-caption mt-6">{featured.date}</p>
          </div>
        </article>
      </section>

      <section className="page-gutter pb-8">
        <div className="mb-8 flex flex-wrap gap-3">
          {['All', ...mediaCategories].map((item) => (
            <button
              key={item}
              type="button"
              className={`type-meta border px-3 py-2 ${
                category === item ? 'border-[var(--text)] text-[var(--text)]' : 'border-[var(--line)] text-[var(--text-muted)]'
              }`}
              onClick={() => setCategory(item)}
              data-cursor="link"
              aria-pressed={category === item}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((story) => (
            <article key={story.id} className="group">
              <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-soft)]">
                <ResponsiveImage
                  src={story.image}
                  avif={story.imageAvif}
                  alt={story.title}
                  className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <p className="type-meta mt-4 text-[var(--text-dim)]">{story.category}</p>
              <h3 className="type-h3 mt-2">{story.title}</h3>
              <p className="type-caption mt-3">{story.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </PageShell>
  )
}
