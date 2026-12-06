import { useEffect } from 'react'
import Lenis from 'lenis'

// Inertia smooth scrolling for the whole page. Skipped when the OS asks for
// reduced motion; anchor links (#section) glide to their target under the nav.
export default function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 1,
      smoothWheel: true,
      prevent: (node) => !!node.closest('dialog, .nav-mobile'),
    })
    window.__lenis = lenis // used by the hash router to jump after a page change
    let raf
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)

    const navH = () => parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 68
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href').slice(1)
      const el = id ? document.getElementById(id) : document.body
      if (!el) return
      e.preventDefault()
      const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - navH())
      lenis.scrollTo(y, { duration: 1.2 })
      history.replaceState(null, '', `#${id}`)
    }
    document.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('click', onClick)
      cancelAnimationFrame(raf)
      lenis.destroy()
      if (window.__lenis === lenis) delete window.__lenis
    }
  }, [])
}
