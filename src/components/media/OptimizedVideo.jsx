import { useEffect, useRef, useState } from 'react'
import { useDocumentVisibility } from '../../hooks/useDocumentVisibility'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { pickVideoSources, safePause, safePlay } from '../../utils/media'

export default function OptimizedVideo({
  webm2160,
  webm1440,
  mp4,
  mobile,
  poster,
  className = '',
  style,
  autoPlay = false,
  loop = true,
  muted = true,
  controls = false,
  playsInline = true,
  objectPosition = 'center center',
  threshold = 0.25,
  onPlayStateChange,
}) {
  const videoRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [failed, setFailed] = useState(false)
  const [sources, setSources] = useState([])
  const visible = useDocumentVisibility()
  const reduced = useReducedMotion()

  useEffect(() => {
    const picked = pickVideoSources({ webm2160, webm1440, mp4, mobile, poster })
    setSources(picked.sources)
  }, [webm2160, webm1440, mp4, mobile, poster])

  useEffect(() => {
    const node = videoRef.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= threshold * 0.5),
      { threshold: [0, threshold, 0.5, 1], rootMargin: '120px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])

  useEffect(() => {
    const video = videoRef.current
    if (!video || failed) return

    const shouldPlay = autoPlay && inView && visible && !reduced && !controls

    if (shouldPlay) {
      safePlay(video).then(() => onPlayStateChange?.(true))
    } else if (!controls) {
      safePause(video)
      onPlayStateChange?.(false)
    }
  }, [autoPlay, inView, visible, reduced, controls, failed, onPlayStateChange])

  if (failed || (reduced && !controls)) {
    return (
      <picture>
        <source srcSet={poster?.replace('.webp', '.avif')} type="image/avif" />
        <img
          src={poster}
          alt=""
          className={`media-cover ${className}`}
          style={{ objectPosition, ...style }}
          draggable={false}
        />
      </picture>
    )
  }

  return (
    <video
      ref={videoRef}
      className={`media-cover ${className}`}
      style={{ objectPosition, ...style }}
      poster={poster}
      muted={muted}
      loop={loop}
      playsInline={playsInline}
      controls={controls}
      preload={autoPlay ? 'metadata' : 'none'}
      onError={() => setFailed(true)}
      aria-hidden={controls ? undefined : true}
    >
      {sources.map((source) => (
        <source key={source.src} src={source.src} type={source.type} />
      ))}
    </video>
  )
}
