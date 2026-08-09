import { Link } from 'react-router-dom'
import { navLinks, secondaryNavLinks } from '../../data/media'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="page-gutter border-t border-[var(--line)] bg-[var(--bg)] pt-16 pb-[calc(var(--safe-bottom)+3rem)]">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="type-h2 mb-4">Nocturne</p>
          <p className="type-body max-w-[34ch] text-[var(--text-muted)]">
            Creative production for film, motion, sound, studio, outdoor and media.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="type-meta mb-4 text-[var(--text-dim)]">Navigate</p>
          <ul className="space-y-3">
            {[...navLinks, ...secondaryNavLinks].map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="type-nav transition-colors hover:text-[var(--accent)]" data-cursor="link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="type-meta mb-4 text-[var(--text-dim)]">Contact</p>
          <a
            href="mailto:studio@nocturne.example"
            className="type-body block transition-colors hover:text-[var(--accent)]"
            data-cursor="link"
          >
            studio@nocturne.example
          </a>
          <p className="type-caption mt-6 text-[var(--text-dim)]">Independent studio concept · {year}</p>
        </div>
      </div>
    </footer>
  )
}
