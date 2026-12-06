import { Mail, Phone, MessageCircle, ArrowUpRight, ArrowUp } from 'lucide-react'
import { profile, navLinks, contactLinks, contactHref } from '../data/profile'

const icons = { Mail, Phone, MessageCircle }

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cta">
          <div>
            <p className="footer-eyebrow">Let&apos;s work together</p>
            <h2>Have a project in mind?</h2>
            <p className="footer-cta-text">{profile.availability}. Tell me what you&apos;re building and I&apos;ll get back to you.</p>
          </div>
          <a href={contactHref} className="btn btn-primary footer-btn">
            Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="footer-grid">
          <div className="footer-about">
            <a href="#home" className="brand">
              <span className="brand-mark" aria-hidden="true">{profile.brandShort}</span>
              <span>{profile.name}</span>
            </a>
            <p className="footer-role">{profile.role}</p>
            <p className="footer-blurb">Designing, automating and running secure cloud infrastructure and modern applications across AWS, Azure and Google Cloud.</p>
            <p className="footer-loc"><span className="status-dot" aria-hidden="true" /> {profile.location}</p>
          </div>

          <nav aria-label="Footer">
            <p className="footer-h">Navigate</p>
            <ul className="footer-links">
              {navLinks.map((l) => (
                <li key={l.id}><a href={`#${l.id}`}>{l.label}</a></li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="footer-h">Contact</p>
            <ul className="contact-list plain-list" aria-label="Contact">
              {contactLinks.map((c) => {
                const I = icons[c.icon]
                return (
                  <li key={c.id}>
                    <a href={c.href} target={c.id === 'whatsapp' ? '_blank' : undefined} rel={c.id === 'whatsapp' ? 'noopener noreferrer' : undefined}>
                      <I size={16} aria-hidden="true" />
                      <span><small>{c.label}</small>{c.value}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="muted">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <a href="#home" className="to-top">Back to top <ArrowUp size={14} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  )
}
