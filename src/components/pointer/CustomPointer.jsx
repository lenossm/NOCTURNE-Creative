import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useFinePointer } from '../../hooks/useFinePointer'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { registerGsap } from '../../utils/gsap'
import ProjectPreview from './ProjectPreview'

const TEXT_TARGETS = 'input, textarea, select, [contenteditable="true"]'

function resolveMode(target) {
  if (!target || !(target instanceof Element)) return 'default'
  if (target.closest(TEXT_TARGETS)) return 'hidden'
  const marked = target.closest('[data-cursor]')
  if (!marked) {
    if (target.closest('a, button')) return 'link'
    return 'default'
  }
  return marked.getAttribute('data-cursor') || 'default'
}

export default function CustomPointer() {
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const location = useLocation()
  const rootRef = useRef(null)
  const ringRef = useRef(null)
  const labelRef = useRef(null)
  const modeRef = useRef('default')
  const activeProjectRef = useRef(null)
  const previewApiRef = useRef(null)

  useEffect(() => {
    if (!fine) {
      document.documentElement.classList.remove('pointer-ready')
      return undefined
    }

    const { gsap } = registerGsap()
    const root = rootRef.current
    const ring = ringRef.current
    if (!root || !ring) return undefined

    const duration = reduced ? 0.01 : 0.14
    const xTo = gsap.quickTo(root, 'x', { duration, ease: 'power3.out' })
    const yTo = gsap.quickTo(root, 'y', { duration, ease: 'power3.out' })

    let mounted = true
    document.documentElement.classList.add('pointer-ready')

    const setMode = (mode) => {
      if (!mounted || modeRef.current === mode) return
      modeRef.current = mode
      root.dataset.mode = mode
      if (labelRef.current) {
        if (mode === 'view') labelRef.current.textContent = 'View'
        if (mode === 'play') labelRef.current.textContent = 'Play'
      }
      if (mode !== 'view') {
        activeProjectRef.current = null
        previewApiRef.current?.hide()
      }
    }

    const onMove = (event) => {
      xTo(event.clientX)
      yTo(event.clientY)
      previewApiRef.current?.move(event.clientX, event.clientY)

      const mode = resolveMode(event.target)
      setMode(mode)

      const projectNode = event.target.closest?.('[data-project-slug]')
      if (mode === 'view' && projectNode) {
        const slug = projectNode.getAttribute('data-project-slug')
        if (slug && activeProjectRef.current !== slug) {
          activeProjectRef.current = slug
          previewApiRef.current?.show(slug)
        }
      }
    }

    const onDown = () => {
      gsap.to(ring, { scale: 0.9, duration: 0.12, ease: 'power2.out' })
    }

    const onUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.18, ease: 'power2.out' })
    }

    const onLeave = () => setMode('hidden')
    const onEnter = () => setMode('default')

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    const previewApi = previewApiRef

    return () => {
      mounted = false
      document.documentElement.classList.remove('pointer-ready')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      previewApi.current?.hide()
    }
  }, [fine, reduced])

  useEffect(() => {
    activeProjectRef.current = null
    previewApiRef.current?.hide()
    if (rootRef.current) rootRef.current.dataset.mode = 'default'
    modeRef.current = 'default'
  }, [location.pathname])

  if (!fine) return null

  return (
    <>
      <div ref={rootRef} className="custom-pointer" data-mode="default" aria-hidden="true">
        <div ref={ringRef} className="custom-pointer__ring">
          <span ref={labelRef} className="custom-pointer__label">
            View
          </span>
        </div>
        <div className="custom-pointer__dot" />
      </div>
      <ProjectPreview apiRef={previewApiRef} />
    </>
  )
}
