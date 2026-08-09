import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageShell from '../components/layout/PageShell'
import Footer from '../components/layout/Footer'
import ServiceRow from '../components/services/ServiceRow'
import ServiceMedia from '../components/services/ServiceMedia'
import { services } from '../data/services'

export default function ServicesPage() {
  const [activeId, setActiveId] = useState(services[0].id)
  const active = services.find((service) => service.id === activeId) || services[0]

  return (
    <PageShell
      title="Services — Nocturne"
      description="Commercial film, documentary, motion, animation, podcast, studio, outdoor and editorial services."
    >
      <section className="page-gutter pt-[calc(var(--header-h)+clamp(2rem,6vh,4rem))] pb-10">
        <p className="type-meta mb-4 text-[var(--text-dim)]">Services</p>
        <h1 className="type-h1 mb-4 max-w-[12ch]">Production disciplines</h1>
        <p className="type-body max-w-[48ch] text-[var(--text-muted)]">
          Clear capabilities with media that shows the work — not a stack of generic agency cards.
        </p>
      </section>

      <section className="page-gutter grid gap-10 pb-[clamp(4rem,10vh,8rem)] lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          {services.map((service) => (
            <ServiceRow
              key={service.id}
              service={service}
              active={service.id === activeId}
              onActivate={() => setActiveId(service.id)}
            />
          ))}
          <Link to="/contact" className="type-nav mt-10 inline-flex text-[var(--text)]" data-cursor="link">
            Start a project →
          </Link>
        </div>
        <ServiceMedia service={active} />
      </section>
      <Footer />
    </PageShell>
  )
}
