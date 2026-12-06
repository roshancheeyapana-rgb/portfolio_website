import { motion } from 'framer-motion'
import { ArrowUpRight, User, Cloud, Briefcase, Box, ChevronDown } from 'lucide-react'
import { profile, contactHref } from '../data/profile'

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const [firstName, ...restName] = profile.name.split(' ')
const years = profile.experience.split(' ')[0]

const cards = [
  { Icon: Briefcase, value: years, title: 'Years of Experience', text: 'Cloud, DevOps and full-stack delivery' },
  { Icon: Cloud, value: '3', title: 'Cloud Platforms', text: 'AWS · Azure · Google Cloud' },
  { Icon: Box, value: '', title: 'Building Secure Cloud', text: 'Infrastructure and scalable applications' },
]

export default function Hero() {
  return (
    <section id="home" className="j-hero" aria-labelledby="hero-title">
      <span className="j-hero-glow" aria-hidden="true" />
      <div className="container">
        <div className="j-hero-grid">
          <motion.div className="j-hero-copy" initial="hidden" animate="show" transition={{ staggerChildren: 0.1 }}>
            <motion.p variants={item} className="j-hero-pill">
              <Cloud size={15} aria-hidden="true" />
              <span className="pill-full">Cloud Solutions Architect · DevOps · Full-Stack</span>
              <span className="pill-short" aria-hidden="true">Cloud · DevOps · Full-Stack</span>
            </motion.p>
            <motion.h1 variants={item} id="hero-title">
              I&apos;m <em>{firstName}</em>
              <br />
              {restName.join(' ')}
            </motion.h1>
            <motion.span variants={item} className="j-brush" aria-hidden="true" />
            <motion.p variants={item} className="j-hero-sub">
              Cloud Architect and DevOps Engineer based in {profile.location}
            </motion.p>
            <motion.div variants={item} className="j-hero-cta">
              <a href="#projects" className="j-btn j-btn-amber">Portfolio <ArrowUpRight size={16} aria-hidden="true" /></a>
              <a href={contactHref} className="j-btn j-btn-dark"><User size={16} aria-hidden="true" /> Hire Me</a>
            </motion.div>
          </motion.div>

          <motion.div className="j-hero-photo" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
            <span className="j-shape" aria-hidden="true" />
            <span className="j-dots j-dots-1" aria-hidden="true" />
            <span className="j-dots j-dots-2" aria-hidden="true" />
            <img src={profile.photo} alt={profile.photoAlt} fetchPriority="high" />
          </motion.div>
        </div>

        <ul className="j-hero-cards plain-list" aria-label="Highlights">
          {cards.map(({ Icon, value, title, text }, i) => (
            <motion.li key={title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.45 + i * 0.1 }}>
              <span className="j-card-top">
                <Icon size={22} aria-hidden="true" />
                {value && <strong>{value}</strong>}
              </span>
              <b>{title}</b>
              <small>{text}</small>
            </motion.li>
          ))}
        </ul>

        <a href="#services" className="j-scroll">
          Scroll Down <span><ChevronDown size={14} aria-hidden="true" /></span>
        </a>
      </div>
    </section>
  )
}
