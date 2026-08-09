import { Link } from 'react-router-dom'
import ResponsiveImage from '../media/ResponsiveImage'

export default function ProjectGridMobile({ projects }) {
  return (
    <ul className="grid gap-8">
      {projects.map((project, index) => (
        <li key={project.id}>
          <Link to={project.href} className="block">
            <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-soft)]">
              <ResponsiveImage
                src={project.poster}
                avif={project.posterAvif}
                alt={`${project.title} poster`}
                className="h-full w-full"
              />
            </div>
            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <p className="type-meta mb-2 text-[var(--text-dim)]">{String(index + 1).padStart(2, '0')}</p>
                <h3 className="type-h3">{project.title}</h3>
                <p className="type-meta mt-2 text-[var(--text-muted)]">{project.category}</p>
              </div>
              <p className="type-meta text-[var(--text-dim)]">{project.year}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
