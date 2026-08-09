import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navLinks } from '../../data/media'
import MobileMenu from './MobileMenu'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[var(--z-header)] transition-colors duration-300 ${
          scrolled || menuOpen ? 'bg-[rgba(8,8,8,0.88)] backdrop-blur-sm' : 'bg-transparent'
        }`}
      >
        <div
          className="page-gutter flex items-center justify-between"
          style={{
            height: 'var(--header-h)',
            paddingTop: 'var(--safe-top)',
          }}
        >
          <Link to="/" className="type-nav tracking-[0.18em]" data-cursor="link" aria-label="Nocturne home">
            Nocturne
          </Link>

          <nav className="hidden items-center gap-[clamp(1.25rem,2vw,2.5rem)] lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `type-nav relative transition-colors hover:text-[var(--text)] ${
                    isActive ? 'text-[var(--text)]' : 'text-[var(--text-muted)]'
                  }`
                }
                data-cursor="link"
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive ? (
                      <span
                        className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                    ) : null}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <Link
              to="/contact"
              className="type-nav hidden text-[var(--text)] transition-colors hover:text-[var(--accent)] md:inline-flex"
              data-cursor="link"
            >
              Contact
            </Link>

            <button
              type="button"
              className="type-nav inline-flex min-h-11 min-w-11 items-center justify-center lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
