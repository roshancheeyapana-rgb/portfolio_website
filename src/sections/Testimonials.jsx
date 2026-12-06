import { Star, Quote, ArrowUpRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { testimonials } from '../data/testimonials'
import { projects } from '../data/projects'

function Stars({ value }) {
  const n = Math.max(0, Math.min(5, Math.round(value)))
  return (
    <span className="stars" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={16} aria-hidden="true" className={i < n ? 'star on' : 'star'} />
      ))}
    </span>
  )
}

const initials = (name) => name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()

export default function Testimonials() {
  if (!testimonials.length) return null
  const avg = testimonials.reduce((a, t) => a + t.rating, 0) / testimonials.length
  const allReal = testimonials.every((t) => !t.sample)
  return (
    <section id="feedback" className="section section-alt" aria-labelledby="feedback-title">
      <div className="container">
        <SectionHeading
          id="feedback-title"
          eyebrow="Client feedback"
          title="What clients say"
          intro="Feedback from the people I have built and run cloud platforms for."
        />
        {allReal && (
          <Reveal className="rating-summary">
            <Stars value={avg} />
            <strong>{avg.toFixed(1)} / 5</strong>
            <span>average across {testimonials.length} client reviews</span>
          </Reveal>
        )}
        <ul className="testi-grid plain-list">
          {testimonials.map((t, i) => {
            const proj = t.project && projects.find((p) => p.id === t.project)
            return (
              <Reveal as="li" key={`${t.name}-${i}`} className="card testi-card" delay={0.05 + i * 0.07}>
                <div className="testi-top">
                  <Stars value={t.rating} />
                  {t.sample && <span className="testi-sample">Sample</span>}
                </div>
                <Quote size={26} aria-hidden="true" className="testi-quote-ico" />
                <blockquote className="testi-quote">
                  <p>{t.quote}</p>
                </blockquote>
                <footer className="testi-author">
                  <span className="testi-avatar" aria-hidden="true">{initials(t.name)}</span>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{[t.role, t.company].filter(Boolean).join(', ')}</span>
                  </div>
                </footer>
                {proj && (
                  <a className="testi-proj" href={`#/project/${proj.id}`}>
                    Project: {proj.title} <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
