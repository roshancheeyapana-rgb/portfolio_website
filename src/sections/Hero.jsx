import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowDownRight, Mail, Phone, MessageCircle, Link2, GitBranch, Quote, Sparkles, Cloud, Workflow, Code2 } from 'lucide-react'
import { profile, contactHref, isPlaceholder } from '../data/profile'

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

// Only contacts that are actually filled in render as icons.
const socials = [
  { key: 'email', label: 'Email', Icon: Mail, href: `mailto:${profile.email}` },
  { key: 'phone', label: 'Phone', Icon: Phone, href: `tel:${profile.phone.replace(/\s+/g, '')}` },
  { key: 'whatsapp', label: 'WhatsApp', Icon: MessageCircle, href: `https://wa.me/${profile.whatsapp}`, ext: true },
  { key: 'linkedin', label: 'LinkedIn', Icon: Link2, href: profile.linkedin, ext: true },
  { key: 'github', label: 'GitHub', Icon: GitBranch, href: profile.github, ext: true },
].filter((s) => !isPlaceholder(profile[s.key]))

const roles = [
  { label: 'Cloud Architect', Icon: Cloud },
  { label: 'DevOps Engineer', Icon: Workflow },
  { label: 'Full-Stack Developer', Icon: Code2 },
]

export default function Hero() {
  return (
    <section id="home" className="j-hero" aria-labelledby="hero-title">
      <span className="j-hero-glow" aria-hidden="true" />
      <div className="container j-hero-wrap">
        <motion.div className="j-hero-head" initial="hidden" animate="show" transition={{ staggerChildren: 0.1 }}>
          <motion.p variants={item} className="j-hero-pill">
            <Cloud size={15} aria-hidden="true" /> Cloud Solutions Architect · DevOps · Full-Stack
          </motion.p>
          <motion.h1 variants={item} id="hero-title">
            I&apos;m <em>{profile.name}</em>
            <Sparkles className="title-spark" size={30} aria-hidden="true" />
          </motion.h1>
          <motion.p variants={item} className="j-hero-sub">
            Cloud Architect and DevOps Engineer based in {profile.location}
          </motion.p>
        </motion.div>

        <a href={contactHref} className="j-badge" aria-label="Hire me: send an email">
          <svg className="ring" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <path id="j-ring-path" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
            </defs>
            <text><textPath href="#j-ring-path">HIRE ME • OPEN TO WORK • LET&apos;S TALK •</textPath></text>
          </svg>
          <span className="j-badge-core"><ArrowDownRight size={20} aria-hidden="true" /></span>
        </a>

        <div className="j-hero-grid">
          <motion.div className="j-hero-side left" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.35 }}>
            <p className="eyebrow j-side-label">Reach me on</p>
            <ul className="j-social" aria-label="Contact links">
              {socials.map(({ key, label, Icon, href, ext }) => (
                <li key={key}>
                  <a href={href} aria-label={label} title={label} {...(ext && { target: '_blank', rel: 'noopener noreferrer' })}>
                    <Icon size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="j-avail"><span className="status-dot" aria-hidden="true" /> Available for new projects</p>
            <div className="j-hero-stats">
              <div className="j-hstat">
                <strong>{profile.experience.split(' ')[0]}</strong>
                <div><b>Years of experience</b><small>Cloud, DevOps and full-stack delivery</small></div>
              </div>
              <div className="j-hstat">
                <strong>3</strong>
                <div><b>Cloud platforms</b><small>AWS · Azure · Google Cloud</small></div>
              </div>
            </div>
          </motion.div>

          <motion.div className="j-hero-photo" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
            <img src={profile.photo} alt={profile.photoAlt} fetchPriority="high" />
            <div className="j-hero-cta">
              <a href="#projects" className="j-btn j-btn-amber">Portfolio <ArrowUpRight size={16} aria-hidden="true" /></a>
              <a href={contactHref} className="j-btn j-btn-white">Hire Me <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </motion.div>

          <motion.div className="j-hero-side right" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.35 }}>
            <div className="j-quote">
              <Quote size={22} aria-hidden="true" />
              <p>{profile.heroHeading}</p>
            </div>
            <ul className="j-roles" aria-label="Roles">
              {roles.map(({ label, Icon }) => (
                <li key={label}><Icon size={15} aria-hidden="true" /> {label}</li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
