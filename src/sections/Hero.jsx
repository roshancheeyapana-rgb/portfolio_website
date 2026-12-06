import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Rocket, User, Star, Cloud, Code2, MapPin } from 'lucide-react'
import { profile, techLogos } from '../data/profile'

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}
const base = import.meta.env.BASE_URL

// Large rotating role headline. Static for reduced-motion users.
function RotatingRole() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const roles = profile.heroRoles
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 3200)
    return () => clearInterval(t)
  }, [reduce, roles.length])
  return (
    <div className="role-stage" aria-hidden="true">
      <AnimatePresence mode="wait">
        <motion.div key={i} className="role-words" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.4, ease: 'easeOut' }}>
          {roles[i].map((w, k) => (
            <motion.span key={w} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: k * 0.12, ease: [0.2, 0.8, 0.2, 1] }}>
              {w}
            </motion.span>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

// Greeting that reveals one word at a time, holds, then replays.
function TypedGreeting({ text }) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  const [n, setN] = useState(reduce ? words.length : 0)
  useEffect(() => {
    if (reduce) return
    let t
    if (n < words.length) t = setTimeout(() => setN(n + 1), n === 0 ? 400 : 380)
    else t = setTimeout(() => setN(0), 3200)
    return () => clearTimeout(t)
  }, [n, reduce, words.length])
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="typed" aria-hidden="true">
        {words.slice(0, n).map((w, i) => (
          <motion.span key={`${w}-${i}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
            {w}{' '}
          </motion.span>
        ))}
        {!reduce && <span className="typed-cursor" />}
      </span>
    </>
  )
}

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <span className="blob blob-1" />
        <span className="blob blob-2" />
        <span className="blob blob-3" />
        <span className="hero-grid-lines" />
      </div>
      <div className="container hero-grid">
        <motion.div className="hero-copy" initial="hidden" animate="show" transition={{ staggerChildren: 0.09 }}>
          <motion.p variants={item} className="hello">
            <span className="status-dot" aria-hidden="true" /> <TypedGreeting text={`Hi, I'm ${profile.name}`} />
          </motion.p>
          <div className="hero-head">
            <h1 id="hero-title">
              <span className="sr-only">{profile.name}: {profile.heroHeading}</span>
              <RotatingRole />
            </h1>
            <motion.p variants={item} className="hero-lead">
              <strong>{profile.heroHeading}</strong> {profile.supporting}
            </motion.p>
          </div>
          <motion.div variants={item} className="cta-row">
            <a href="#projects" className="btn btn-primary"><Rocket size={17} aria-hidden="true" /> View My Work <ArrowRight size={15} aria-hidden="true" /></a>
            <a href="#profile" className="btn btn-ghost"><User size={17} aria-hidden="true" /> View Profile</a>
          </motion.div>
          <motion.p variants={item} className="tech-label">Technologies I work with</motion.p>
          <motion.ul variants={item} className="tech-logos" aria-label="Core technologies">
            {techLogos.map((t, k) => (
              <motion.li key={t.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.5 + k * 0.06 }}>
                <img src={`${base}images/tech/${t.file}`} alt={t.showLabel === false ? t.name : ''} loading="lazy" />
                {t.showLabel !== false && <span>{t.name}</span>}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.aside className="glance" aria-label="At a glance" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.35 }}>
          <p className="glance-title"><span className="glance-ico"><Star size={14} /></span> At a Glance</p>
          <ul className="plain-list glance-rows">
            <li><Star size={15} aria-hidden="true" /><span>Experience</span><strong>{profile.experience}</strong></li>
            <li><Cloud size={15} aria-hidden="true" /><span>Cloud Platforms</span><strong>AWS · Azure · GCP</strong></li>
            <li><Code2 size={15} aria-hidden="true" /><span>Expertise</span><strong>DevOps · Full-Stack</strong></li>
            <li><MapPin size={15} aria-hidden="true" /><span>Location</span><strong>{profile.location}</strong></li>
          </ul>
          <p className="glance-status"><span className="status-dot" aria-hidden="true" /> {profile.availability}</p>
        </motion.aside>
      </div>
    </section>
  )
}
