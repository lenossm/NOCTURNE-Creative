import { Link } from 'react-router-dom'
import PageShell from '../components/layout/PageShell'

export default function NotFoundPage() {
  return (
    <PageShell title="404 — Nocturne" description="Frame lost. Return to Nocturne.">
      <section className="page-gutter flex min-h-[100svh] flex-col justify-center pt-[var(--header-h)]">
        <p className="type-meta mb-4 text-[var(--text-dim)]">404</p>
        <h1 className="type-display mb-6">Frame lost.</h1>
        <p className="type-body mb-10 max-w-[36ch] text-[var(--text-muted)]">
          This route is not in the cut. Return to the studio home or browse work.
        </p>
        <div className="flex flex-wrap gap-6">
          <Link to="/" className="type-nav" data-cursor="link">
            Back to Nocturne →
          </Link>
          <Link to="/work" className="type-nav text-[var(--text-muted)]" data-cursor="link">
            View work
          </Link>
        </div>
      </section>
    </PageShell>
  )
}
