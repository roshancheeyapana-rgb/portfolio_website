import { useEffect } from 'react'

// Pointer-driven 3D tilt for any element with [data-tilt]. One set of
// delegated listeners for the whole page; disabled for reduced motion / touch.
export default function useTilt() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const max = 7
    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      const el = e.target.closest?.('[data-tilt]')
      if (!el) return
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      el.style.setProperty('--ry', `${x * max * 2}deg`)
      el.style.setProperty('--rx', `${-y * max * 2}deg`)
      el.style.setProperty('--gx', `${(x + 0.5) * 100}%`)
      el.style.setProperty('--gy', `${(y + 0.5) * 100}%`)
    }
    const onLeave = (e) => {
      const el = e.target.closest?.('[data-tilt]')
      if (!el) return
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerout', onLeave, { passive: true })
    return () => {
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerout', onLeave)
    }
  }, [])
}
