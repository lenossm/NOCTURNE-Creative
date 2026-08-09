import { projects } from '../../data/projects'
import ProjectRow from './ProjectRow'
import ProjectGridMobile from './ProjectGridMobile'

export default function WorkIndex({ onNavigate }) {
  return (
    <section className="page-gutter pb-[clamp(4rem,10vh,8rem)] pt-[calc(var(--header-h)+clamp(2rem,6vh,4rem))]">
      <div className="mb-12 max-w-[40ch]">
        <p className="type-meta mb-4 text-[var(--text-dim)]">Work</p>
        <h1 className="type-h1 mb-4">Selected Work</h1>
        <p className="type-body text-[var(--text-muted)]">
          Independent concepts and self-initiated studies across film, motion, studio and outdoor media.
        </p>
      </div>

      <div className="hidden md:block">
        {projects.map((project, index) => (
          <ProjectRow key={project.id} project={project} index={index + 1} onNavigate={onNavigate} />
        ))}
      </div>

      <div className="md:hidden">
        <ProjectGridMobile projects={projects} />
      </div>
    </section>
  )
}
