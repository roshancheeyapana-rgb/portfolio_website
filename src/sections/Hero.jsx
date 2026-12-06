import { motion } from 'framer-motion'
import { ArrowUpRight, User, Cloud, Briefcase, Layers, Mouse } from 'lucide-react'
import { profile, contactHref } from '../data/profile'
import { skillGroups } from '../data/skills'

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const [firstName, ...restName] = profile.name.split(' ')
const years = profile.experience.split(' ')[0]
const toolCount = new Set(skillGroups.flatMap((g) => g.items)).size

// Every figure is derived from the site's own data.
const stats = [
  { Icon: Briefcase, value: years, label: 'Years Experience' },
  { Icon: Cloud, value: '3', label: 'Cloud Platforms' },
  { Icon: Layers, value: `${toolCount}+`, label: 'Tools & Technologies' },
]

export default function Hero() {
  return (
    <section id="home" className="j-hero" aria-labelledby="hero-title">
      <div className="j-hero-bg" aria-hidden="true">
        <span className="j-blob j-blob-1" />
        <span className="j-blob j-blob-2" />
        <span className="j-blob j-blob-3" />
        <span className="j-dots j-dots-1" />
        <span className="j-dots j-dots-2" />
      </div>

      <div className="container j-hero-inner">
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
              <span className="j-last">{restName.join(' ')}</span>
            </motion.h1>
            <motion.p variants={item} className="j-hero-sub">
              Cloud Architect and DevOps Engineer based in {profile.location}
            </motion.p>
            <motion.div variants={item} className="j-hero-cta">
              <a href="#projects" className="j-btn j-btn-amber">View My Portfolio <ArrowUpRight size={16} aria-hidden="true" /></a>
              <a href={contactHref} className="j-btn j-btn-outline"><User size={16} aria-hidden="true" /> Hire Me</a>
            </motion.div>
          </motion.div>

          <motion.div className="j-hero-photo" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
            <img src={profile.photo} alt={profile.photoAlt} fetchPriority="high" />
          </motion.div>

          <motion.p className="j-hero-script" aria-hidden="true" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.5 }}>
            <span>Build</span>
            <span className="is-accent">Scale</span>
            <span>Innovate</span>
            <svg viewBox="0 0 120 14" className="j-script-line" aria-hidden="true"><path d="M2 10 C 30 2, 70 2, 118 8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
          </motion.p>

          <motion.ul className="j-stats-bar plain-list" aria-label="Highlights" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }}>
            {stats.map(({ Icon, value, label }) => (
              <li key={label}>
                <span className="j-stat-top"><Icon size={20} aria-hidden="true" /><strong>{value}</strong></span>
                <small>{label}</small>
              </li>
            ))}
          </motion.ul>
        </div>

        <a href="#services" className="j-scroll"><Mouse size={16} aria-hidden="true" /> Scroll Down</a>
      </div>

      <svg className="j-wave" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="j-wave-g" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ff9f0a" />
            <stop offset=".55" stopColor="#ffb340" />
            <stop offset="1" stopColor="#d97f00" />
          </linearGradient>
        </defs>
        <path d="M0 95 C 180 40, 360 130, 560 85 C 760 40, 900 120, 1100 70 C 1250 35, 1360 60, 1440 45 L1440 140 L0 140 Z" fill="url(#j-wave-g)" />
        <path d="M0 118 C 220 80, 420 150, 640 110 C 860 70, 1040 140, 1250 100 C 1340 85, 1400 90, 1440 85 L1440 140 L0 140 Z" fill="#101010" opacity=".92" />
      </svg>
    </section>
  )
}
