import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { Menu, X, Home, User, Wrench, Code2, FolderKanban, GraduationCap, ArrowUpRight } from 'lucide-react'
import { profile, navLinks, contactHref } from '../data/profile'

const navIcons = { home: Home, about: User, services: Wrench, skills: Code2, projects: FolderKanban, journey: GraduationCap }

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const { scrollYProgress } = useScroll()

  // Highlight the section currently in view.
  useEffect(() => {
    const els = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const link = (l) => (
    <a
      key={l.id}
      href={`#${l.id}`}
      className={active === l.id ? 'active' : ''}
      aria-current={active === l.id ? 'true' : undefined}
      onClick={() => setOpen(false)}
    >
      {(() => { const I = navIcons[l.id]; return I ? <I size={15} aria-hidden="true" /> : null })()}
      {l.label}
    </a>
  )

  return (
    <header className="navbar">
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      <div className="container nav-inner">
        <a href="#home" className="brand" aria-label={`${profile.name} – home`}>
          <span className="brand-mark" aria-hidden="true">{profile.brandShort}</span>
          <span className="brand-name">{profile.name}</span>
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          {navLinks.map(link)}
        </nav>

        <div className="nav-actions">
        <a href={contactHref} className="nav-cta">Let&apos;s Talk <ArrowUpRight size={14} aria-hidden="true" /></a>
        <button
          type="button"
          className="icon-btn nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="nav-mobile"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="container nav-mobile-inner">{navLinks.map(link)}</div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
