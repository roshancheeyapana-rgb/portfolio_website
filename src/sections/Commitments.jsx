import { CheckCircle2 } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import { commitments } from '../data/commitments'

export default function Commitments() {
  return (
    <section id="commitments" className="section section-alt" aria-labelledby="commitments-title">
      <div className="container">
        <SectionHeading
          id="commitments-title"
          eyebrow="My commitments"
          title="What I promise every client"
          intro="Clear rules for how we work together, agreed before the first line of code."
        />
        <ul className="commit-grid plain-list">
          {commitments.map((c, i) => (
            <Reveal as="li" key={c.title} className="card commit-card" delay={0.05 + i * 0.06}>
              <span className="commit-ico"><Icon name={c.icon} size={20} /></span>
              <div>
                <h3><CheckCircle2 size={16} aria-hidden="true" /> {c.title}</h3>
                <p>{c.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
