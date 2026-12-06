import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { processSteps } from '../data/profile'

export default function Process() {
  return (
    <section id="process" className="section" aria-labelledby="process-title">
      <div className="container">
        <SectionHeading id="process-title" eyebrow="Work process" title="A simple, predictable way of working" />
        <ol className="grid grid-4 plain-list steps">
          {processSteps.map((s, i) => (
            <Reveal as="li" className="card step" key={s.title} delay={i * 0.07} data-num={String(i + 1).padStart(2, '0')}>
              <span className="step-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p className="muted">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
