import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

// Floating "back to top" button, fixed bottom-right, shown once the page is scrolled.
export default function ScrollTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toTop = () => {
    const lenis = window.__lenis
    if (lenis) lenis.scrollTo(0)
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      type="button"
      className={`scroll-top${show ? ' is-visible' : ''}`}
      onClick={toTop}
      aria-label="Scroll to top"
      tabIndex={show ? 0 : -1}
    >
      <ArrowUp size={20} aria-hidden="true" />
    </button>
  )
}
