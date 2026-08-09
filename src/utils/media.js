export function pickVideoSources({ webm2160, webm1440, mp4, mobile, poster }) {
  if (typeof window === 'undefined') {
    return { sources: [], poster }
  }

  const width = window.innerWidth
  const dpr = window.devicePixelRatio || 1
  const effective = width * Math.min(dpr, 2)
  const isCoarse = window.matchMedia('(pointer: coarse)').matches
  const connection = navigator.connection?.effectiveType
  const saveData = navigator.connection?.saveData
  const slow = saveData || connection === '2g' || connection === 'slow-2g'

  if (isCoarse || width < 768 || slow) {
    return {
      sources: [
        mobile ? { src: mobile, type: 'video/mp4' } : null,
        mp4 ? { src: mp4, type: 'video/mp4' } : null,
      ].filter(Boolean),
      poster,
    }
  }

  if (effective >= 3000 && webm2160) {
    return {
      sources: [
        { src: webm2160, type: 'video/webm' },
        mp4 ? { src: mp4, type: 'video/mp4' } : null,
      ].filter(Boolean),
      poster,
    }
  }

  if (effective >= 1800 && webm1440) {
    return {
      sources: [
        { src: webm1440, type: 'video/webm' },
        mp4 ? { src: mp4, type: 'video/mp4' } : null,
      ].filter(Boolean),
      poster,
    }
  }

  return {
    sources: [
      webm1440 ? { src: webm1440, type: 'video/webm' } : null,
      mp4 ? { src: mp4, type: 'video/mp4' } : null,
    ].filter(Boolean),
    poster,
  }
}

export function safePlay(video) {
  if (!video) return Promise.resolve()
  const playPromise = video.play()
  if (playPromise?.catch) {
    return playPromise.catch(() => {})
  }
  return Promise.resolve()
}

export function safePause(video) {
  if (!video) return
  try {
    video.pause()
  } catch {
    // ignore pause race
  }
}
