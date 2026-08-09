import { Link } from 'react-router-dom'
import { getFeaturedProjects } from '../../data/projects'
import ProjectRow from '../work/ProjectRow'
import ProjectGridMobile from '../work/ProjectGridMobile'

export default function SelectedWork() {
  const projects = getFeaturedProjects().slice(0, 6)

  return (
    <section className="page-gutter py-[clamp(4rem,10vh,8rem)]" aria-labelledby="selected-work-heading">
      <div className="mb-10 flex items-end justify-between gap-6 border-b border-[var(--line)] pb-6">
        <div>
          <p className="type-meta mb-3 text-[var(--text-dim)]">02 — Selected Work</p>
          <h2 id="selected-work-heading" className="type-h2">
            Selected Work
          </h2>
        </div>
        <Link to="/work" className="type-nav text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]" data-cursor="link">
          View all →
        </Link>
      </div>

      <div className="hidden md:block">
        {projects.map((project, index) => (
          <ProjectRow key={project.id} project={project} index={index + 1} />
        ))}
      </div>

      <div className="md:hidden">
        <ProjectGridMobile projects={projects} />
      </div>
    </section>
  )
}
