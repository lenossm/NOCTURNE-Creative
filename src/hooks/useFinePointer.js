import { useEffect, useState } from 'react'

export function useFinePointer() {
  const [fine, setFine] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(pointer: fine) and (hover: hover)').matches
  })

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine) and (hover: hover)')
    const onChange = () => setFine(media.matches)
    onChange()
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return fine
}
