import { ArrowUpRight, MessageCircle } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import StatsBand from '../components/StatsBand'
import { profile, contactHref } from '../data/profile'

export default function About() {
  return (
    <section id="about" className="section section-alt j-about" aria-labelledby="about-title">
      <div className="container j-about-grid">
        <Reveal className="j-about-photo">
          <img src={`${import.meta.env.BASE_URL}images/profile.jpg`} alt={profile.photoAlt} loading="lazy" />
          <p className="j-about-badge"><span className="status-dot" aria-hidden="true" /> {profile.availability}</p>
        </Reveal>
        <div>
          <SectionHeading id="about-title" eyebrow="About me" title={`Who is ${profile.name}?`} accentWords={2} />
          {profile.intro.map((p) => <p className="muted" key={p}>{p}</p>)}
          <StatsBand />
          <div className="j-about-actions">
            <a href={contactHref} className="j-btn j-btn-amber">Hire Me <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noopener noreferrer" className="j-btn j-btn-dark">
              <MessageCircle size={16} aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
