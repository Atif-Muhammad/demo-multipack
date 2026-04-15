import { useEffect, useRef, useState } from 'react'

/** Bidirectional — toggles true/false as element enters/leaves viewport */
export function useInView(threshold = 0.12) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => setInView(e.isIntersecting),
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  return [ref, inView]
}

/** Scroll progress 0→1 for an element passing through the viewport */
export function useScrollProgress() {
  const ref = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const fn = () => {
      const r = el.getBoundingClientRect()
      const h = window.innerHeight
      setProgress(Math.min(1, Math.max(0, (h - r.top) / (r.height + h))))
    }
    window.addEventListener('scroll', fn, { passive: true })
    fn()
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return [ref, progress]
}
