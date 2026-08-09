import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import PageShell from '../components/layout/PageShell'
import Footer from '../components/layout/Footer'
import WorkIndex from '../components/work/WorkIndex'
import ProjectTransition from '../components/transitions/ProjectTransition'
import { useFinePointer } from '../hooks/useFinePointer'

export default function WorkPage() {
  const navigate = useNavigate()
  const fine = useFinePointer()
  const [transitionProject, setTransitionProject] = useState(null)

  const onNavigate = (event, project) => {
    if (!fine) return
    event.preventDefault()
    setTransitionProject(project)
    window.setTimeout(() => navigate(project.href), 420)
  }

  return (
    <PageShell
      title="Work — Nocturne"
      description="Selected independent concepts and self-initiated studies from Nocturne."
    >
      <WorkIndex onNavigate={onNavigate} />
      <Footer />
      <ProjectTransition
        active={Boolean(transitionProject)}
        project={transitionProject}
        onComplete={() => setTransitionProject(null)}
      />
    </PageShell>
  )
}
