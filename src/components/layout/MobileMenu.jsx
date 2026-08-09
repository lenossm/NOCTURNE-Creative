import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { navLinks, secondaryNavLinks } from '../../data/media'

export default function MobileMenu({ open, onClose }) {
  useEffect(() => {
    document.body.classList.toggle('is-locked', open)
    return () => document.body.classList.remove('is-locked')
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <div
      id="mobile-menu"
      className={`fixed inset-0 z-[var(--z-menu)] bg-[var(--bg)] transition-[clip-path,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      style={{
        clipPath: open ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)',
        paddingTop: 'calc(var(--header-h) + var(--safe-top))',
        paddingBottom: 'calc(2rem + var(--safe-bottom))',
      }}
      aria-hidden={!open}
    >
      <nav className="page-gutter flex h-full flex-col justify-between" aria-label="Mobile">
        <ul className="space-y-4 pt-8">
          {navLinks.map((link, index) => (
            <li
              key={link.to}
              style={{
                transitionDelay: open ? `${80 + index * 40}ms` : '0ms',
                transform: open ? 'translateY(0)' : 'translateY(18px)',
                opacity: open ? 1 : 0,
                transition: 'transform 420ms ease, opacity 420ms ease',
              }}
            >
              <Link to={link.to} className="type-display block text-[clamp(2.8rem,12vw,5rem)]" onClick={onClose}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-[var(--line)] pt-6">
          <div className="flex flex-col gap-3">
            {secondaryNavLinks.map((link) => (
              <Link key={link.to} to={link.to} className="type-nav text-[var(--text-muted)]" onClick={onClose}>
                {link.label}
              </Link>
            ))}
          </div>
          <a href="mailto:studio@nocturne.example" className="type-meta text-[var(--text-dim)]">
            studio@nocturne.example
          </a>
        </div>
      </nav>
    </div>
  )
}
