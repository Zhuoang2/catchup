import { useEffect, useState } from 'react'

export function useNarrowWindow(): boolean {
  const [narrow, setNarrow] = useState(() =>
    window.matchMedia?.('(max-width: 640px)').matches ?? false)
  useEffect(() => {
    const list = window.matchMedia?.('(max-width: 640px)')
    if (!list) return
    const update = () => setNarrow(list.matches)
    update()
    if (!list.addEventListener) return
    list.addEventListener('change', update)
    return () => list.removeEventListener('change', update)
  }, [])
  return narrow
}
