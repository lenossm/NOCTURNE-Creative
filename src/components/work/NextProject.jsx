import { useRef } from 'react'
import { Link } from 'react-router-dom'
import ResponsiveImage from '../media/ResponsiveImage'

export default function NextProject({ project }) {
  const mediaRef = useRef(null)

  if (!project) return null

  return (
    <section className="page-gutter py-[clamp(4rem,10vh,8rem)]">
      <Link
        to={project.href}
        data-cursor="view"
        data-project-slug={project.slug}
        className="group relative block overflow-hidden border-t border-[var(--line)] pt-10"
      >
        <p className="type-meta mb-4 text-[var(--text-dim)]">Next</p>
        <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_1fr]">
          <h2 className="type-display transition-transform duration-500 group-hover:translate-x-2">{project.title}</h2>
          <div
            ref={mediaRef}
            className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-soft)] transition-transform duration-700 group-hover:scale-[1.03]"
          >
            <ResponsiveImage
              src={project.poster}
              avif={project.posterAvif}
              alt={`${project.title} next project`}
              className="h-full w-full"
            />
          </div>
        </div>
        <p className="type-meta mt-6 text-[var(--text-muted)]">
          {project.category} · {project.year}
        </p>
      </Link>
    </section>
  )
}
