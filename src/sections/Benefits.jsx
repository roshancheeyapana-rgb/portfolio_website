import { ArrowRight, MessageSquare } from 'lucide-react'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import { profile, contactHref, heroBenefits } from '../data/profile'

export default function Benefits() {
  return (
    <section id="why" className="benefit-strip-wrap" aria-label="Why work with me">
      <div className="container">
        <div className="benefit-strip">
          <ul className="plain-list benefit-items">
            {heroBenefits.map((b, i) => (
              <Reveal as="li" key={b.title} className="benefit-item" delay={0.1 + i * 0.08}>
                <span className="benefit-ico"><Icon name={b.icon} size={20} /></span>
                <div>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <a href={contactHref} className="benefit-cta-card">
            <span className="cta-top"><MessageSquare size={16} aria-hidden="true" /> Discuss Your Project</span>
            <span className="cta-bottom">
              <span>{profile.availability}</span>
              <span className="cta-arrow"><ArrowRight size={16} aria-hidden="true" /></span>
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
