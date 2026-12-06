import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import { clientValue } from '../data/clientValue'

export default function ClientValue() {
  return (
    <section id="why" className="section" aria-labelledby="why-title">
      <div className="container">
        <SectionHeading
          id="why-title"
          eyebrow="Why clients work with me"
          title="What you get when we work together"
          intro="Secure, automated and cost-aware delivery, backed by the case studies above. Here is what that means for your project."
        />
        <ul className="value-grid plain-list">
          {clientValue.map((v, i) => (
            <Reveal as="li" key={v.title} className="card value-card" delay={0.05 + i * 0.06}>
              <span className="value-ico"><Icon name={v.icon} size={22} /></span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
              {v.proof && (
                <a className="value-proof" href={`#/project/${v.proof.id}`}>
                  <span className="value-proof-label">Proof</span>
                  {v.proof.label}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
