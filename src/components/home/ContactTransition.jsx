import { Link } from 'react-router-dom'

export default function ContactTransition() {
  return (
    <section className="page-gutter py-[clamp(5rem,12vh,9rem)]" aria-labelledby="contact-transition-heading">
      <div className="border-t border-[var(--line)] pt-12">
        <p className="type-meta mb-4 text-[var(--text-dim)]">08 — Contact</p>
        <h2 id="contact-transition-heading" className="type-display mb-8 max-w-[12ch]">
          Start a project.
        </h2>
        <Link
          to="/contact"
          className="type-nav inline-flex items-center gap-3 text-[var(--text)] transition-colors hover:text-[var(--accent)]"
          data-cursor="link"
        >
          Open inquiry →
        </Link>
      </div>
    </section>
  )
}
