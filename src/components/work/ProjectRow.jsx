import { Link } from 'react-router-dom'

export default function ProjectRow({ project, index, onNavigate }) {
  return (
    <Link
      to={project.href}
      data-cursor="view"
      data-project-slug={project.slug}
      className="project-row group grid grid-cols-[auto_1fr_auto] items-end gap-x-[clamp(1rem,3vw,3rem)] border-b border-[var(--line)] py-[clamp(1.4rem,2.4vw,2.4rem)] transition-opacity duration-300"
      onMouseEnter={(event) => {
        const rows = event.currentTarget.parentElement?.querySelectorAll('.project-row')
        rows?.forEach((row) => {
          row.style.opacity = row === event.currentTarget ? '1' : '0.42'
        })
      }}
      onMouseLeave={(event) => {
        const rows = event.currentTarget.parentElement?.querySelectorAll('.project-row')
        rows?.forEach((row) => {
          row.style.opacity = '1'
        })
      }}
      onClick={(event) => onNavigate?.(event, project)}
    >
      <span className="type-meta text-[var(--text-dim)]">{String(index).padStart(2, '0')}</span>
      <div className="min-w-0">
        <h3 className="type-h2 translate-x-0 transition-transform duration-300 group-hover:translate-x-[0.55rem] group-focus-visible:translate-x-[0.55rem]">
          {project.title}
        </h3>
        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
          <p className="type-meta text-[var(--text-muted)]">{project.category}</p>
          <p className="type-meta text-[var(--text-dim)]">{project.year}</p>
        </div>
      </div>
      <span
        className="type-meta text-[var(--text-dim)] transition-transform duration-300 group-hover:translate-x-1"
        aria-hidden="true"
      >
        →
      </span>
    </Link>
  )
}
