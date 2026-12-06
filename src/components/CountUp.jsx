import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

// Counts a leading number up from 0 when scrolled into view ("6+ years" -> 0..6 + " years").
export default function CountUp({ value, duration = 1100 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()
  const m = String(value).match(/^(\d+)(.*)$/)
  const target = m ? Number(m[1]) : null
  const rest = m ? m[2] : ''
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView || target === null) return
    if (reduce) { setN(target); return }
    let raf; const t0 = performance.now()
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / duration)
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, target, duration, reduce])

  if (target === null) return <span ref={ref}>{value}</span>
  return <span ref={ref}>{n}{rest}</span>
}
