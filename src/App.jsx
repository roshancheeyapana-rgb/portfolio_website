import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import useTilt from './hooks/useTilt'
import useSmoothScroll from './hooks/useSmoothScroll'
import useHashRoute from './hooks/useHashRoute'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollTop from './components/ScrollTop'
import Hero from './sections/Hero'
import Ticker from './sections/Ticker'
import Services from './sections/Services'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Journey from './sections/Journey'
import ClientValue from './sections/ClientValue'
import Commitments from './sections/Commitments'
import Testimonials from './sections/Testimonials'
import CaseStudy from './pages/CaseStudy'

export default function App() {
  useTilt()
  useSmoothScroll()
  const route = useHashRoute()
  const isProject = route.page === 'project'

  // Coming back from a case-study page to '#projects' (or any section):
  // the section is only rendered after the route changes, so scroll once it exists.
  useEffect(() => {
    if (isProject || !route.anchor) return
    let raf2
    const jump = () => {
      const el = document.getElementById(route.anchor)
      if (!el) return
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 68
      const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - navH)
      const lenis = window.__lenis
      if (lenis) { lenis.resize(); lenis.scrollTo(y, { immediate: true, force: true }) }
      window.scrollTo(0, y)
    }
    // Wait two frames so the freshly mounted sections have their final layout.
    const raf1 = requestAnimationFrame(() => { raf2 = requestAnimationFrame(jump) })
    return () => { cancelAnimationFrame(raf1); cancelAnimationFrame(raf2) }
  }, [isProject, route.anchor])

  return (
    // reducedMotion="user": transform/layout animations are skipped when the OS asks for less motion.
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar key={isProject ? 'project' : 'home'} />
      <main id="main">
        {isProject ? (
          <CaseStudy id={route.id} />
        ) : (
          <>
            <Hero />
            <Ticker />
            <Services />
            <About />
            <Skills />
            <Projects />
            <Journey />
            <ClientValue />
            <Commitments />
            <Testimonials />
          </>
        )}
      </main>
      <Footer />
      <ScrollTop />
    </MotionConfig>
  )
}
