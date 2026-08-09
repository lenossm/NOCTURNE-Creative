import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { getProjectBySlug } from '../../data/projects'
import { useDocumentVisibility } from '../../hooks/useDocumentVisibility'
import { registerGsap } from '../../utils/gsap'
import { safePause, safePlay } from '../../utils/media'

const MARGIN = 32

export default function ProjectPreview({ apiRef }) {
  const rootRef = useRef(null)
  const videoRef = useRef(null)
  const posterRef = useRef(null)
  const labelRef = useRef(null)
  const activeSlug = useRef(null)
  const dims = useRef({ w: 420, h: 262 })
  const visible = useDocumentVisibility()
  const location = useLocation()
  const xTo = useRef(null)
  const yTo = useRef(null)

  useEffect(() => {
    const { gsap } = registerGsap()
    const root = rootRef.current
    if (!root) return undefined

    xTo.current = gsap.quickTo(root, 'x', { duration: 0.38, ease: 'power3.out' })
    yTo.current = gsap.quickTo(root, 'y', { duration: 0.38, ease: 'power3.out' })

    const measure = () => {
      dims.current = {
        w: root.offsetWidth || 420,
        h: root.offsetHeight || 262,
      }
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  useEffect(() => {
    apiRef.current?.hide?.()
    activeSlug.current = null
  }, [location.pathname, apiRef])

  useEffect(() => {
    if (!visible) safePause(videoRef.current)
  }, [visible])

  useEffect(() => {
    const clampPosition = (x, y) => {
      const { w, h } = dims.current
      const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72
      const maxX = window.innerWidth - w - MARGIN
      const maxY = window.innerHeight - h - MARGIN
      const minY = Math.max(MARGIN, header + 12)
      const nextX = Math.min(Math.max(MARGIN, x + 28), maxX)
      const nextY = Math.min(Math.max(minY, y - h * 0.35), maxY)
      return { x: nextX, y: nextY }
    }

    const show = (slug) => {
      const project = getProjectBySlug(slug)
      const root = rootRef.current
      const video = videoRef.current
      if (!project || !root || !video) return

      // Pause the old preview first so fast hover changes don't leave two videos running.
      if (activeSlug.current && activeSlug.current !== slug) {
        safePause(video)
        video.removeAttribute('src')
        video.load()
      }

      activeSlug.current = slug
      if (posterRef.current) {
        posterRef.current.src = project.poster
        posterRef.current.alt = project.title
      }
      if (labelRef.current) labelRef.current.textContent = project.title

      video.src = project.previewVideo
      video.poster = project.poster
      video.load()
      root.classList.add('is-active')

      const onReady = () => {
        if (activeSlug.current !== slug) return
        safePlay(video)
      }
      video.addEventListener('loadeddata', onReady, { once: true })
    }

    const hide = () => {
      const root = rootRef.current
      const video = videoRef.current
      activeSlug.current = null
      root?.classList.remove('is-active')
      safePause(video)
      if (video) {
        video.removeAttribute('src')
        video.load()
      }
    }

    const move = (clientX, clientY) => {
      if (!xTo.current || !yTo.current) return
      const { x, y } = clampPosition(clientX, clientY)
      xTo.current(x)
      yTo.current(y)
    }

    apiRef.current = { show, hide, move }
    return () => {
      hide()
      apiRef.current = null
    }
  }, [apiRef])

  return (
    <div ref={rootRef} className="project-preview" aria-hidden="true">
      <img ref={posterRef} className="project-preview__poster" alt="" />
      <video
        ref={videoRef}
        className="project-preview__media"
        muted
        loop
        playsInline
        preload="none"
      />
      <p ref={labelRef} className="project-preview__label type-meta" />
    </div>
  )
}
