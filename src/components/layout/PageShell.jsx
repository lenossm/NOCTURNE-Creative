import { useEffect } from 'react'

export default function PageShell({ children, title, description, className = '' }) {
  useEffect(() => {
    if (title) document.title = title
    if (description) {
      const meta = document.querySelector('meta[name="description"]')
      if (meta) meta.setAttribute('content', description)
    }
    window.scrollTo(0, 0)
  }, [title, description])

  return <div className={`page-shell ${className}`}>{children}</div>
}
