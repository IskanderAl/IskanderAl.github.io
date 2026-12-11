import { useEffect, useState } from 'react'

const pad = (n: number) => String(n).padStart(2, '0')

export interface SessionClock {
  mins: string
  secs: string
  centis: string
  /** whole seconds since the page opened */
  elapsed: number
}

/**
 * Time since the page opened, shaped for the kit's m:ss:cc seven-segment
 * display (minutes wrap at 10). Ticks once a second under reduced motion.
 */
export function useSessionClock(): SessionClock {
  const [ms, setMs] = useState(0)

  useEffect(() => {
    const start = performance.now()
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const id = window.setInterval(() => setMs(performance.now() - start), reduced ? 1000 : 50)
    return () => window.clearInterval(id)
  }, [])

  const elapsed = Math.floor(ms / 1000)
  return {
    mins: String(Math.floor(elapsed / 60) % 10),
    secs: pad(elapsed % 60),
    centis: pad(Math.floor((ms % 1000) / 10)),
    elapsed,
  }
}
