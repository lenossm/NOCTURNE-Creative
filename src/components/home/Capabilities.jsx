import { useState } from 'react'
import { Link } from 'react-router-dom'
import { services } from '../../data/services'
import { useFinePointer } from '../../hooks/useFinePointer'

export default function Capabilities() {
  const [active, setActive] = useState(services[0].id)
  const fine = useFinePointer()
  const current = services.find((service) => service.id === active) || services[0]

  return (
    <section className="page-gutter py-[clamp(4rem,10vh,8rem)]" aria-labelledby="capabilities-heading">
      <div className="mb-10 flex items-end justify-between gap-6 border-b border-[var(--line)] pb-6">
        <div>
          <p className="type-meta mb-3 text-[var(--text-dim)]">04 — Capabilities</p>
          <h2 id="capabilities-heading" className="type-h2">
            Capabilities
          </h2>
        </div>
        <Link to="/services" className="type-nav text-[var(--text-muted)]" data-cursor="link">
          All services →
        </Link>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <ul>
          {services.map((service) => (
            <li key={service.id}>
              <button
                type="button"
                className="group flex w-full items-baseline justify-between gap-4 border-b border-[var(--line)] py-5 text-left"
                data-cursor="link"
                onMouseEnter={() => fine && setActive(service.id)}
                onFocus={() => setActive(service.id)}
                onClick={() => setActive(service.id)}
                aria-pressed={active === service.id}
              >
                <span className="type-meta text-[var(--text-dim)]">{service.index}</span>
                <span
                  className={`type-h3 flex-1 transition-transform duration-300 ${
                    active === service.id ? 'translate-x-2 text-[var(--text)]' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {service.title}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="relative min-h-[280px] overflow-hidden bg-[var(--bg-soft)] lg:min-h-[520px]">
          {current.mediaVideo ? (
            <video
              key={current.id}
              className="h-full w-full object-cover"
              src={current.mediaVideo}
              poster={current.media}
              muted
              loop
              playsInline
              autoPlay
              preload="metadata"
            />
          ) : (
            <img src={current.media} alt="" className="h-full w-full object-cover" />
          )}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6">
            <p className="type-body max-w-[36ch] text-[var(--text)]">{current.summary}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
