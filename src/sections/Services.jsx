import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import StatsBand from '../components/StatsBand'
import { services } from '../data/services'

export default function Services() {
  return (
    <section id="services" className="section section-dark" aria-labelledby="services-title">
      <div className="section-dark-bg" aria-hidden="true" />
      <div className="container">
        <StatsBand />
        <SectionHeading id="services-title" eyebrow="Services" title="How I can help" intro="End-to-end support across cloud, delivery pipelines, security, and application development." />
        <ul className="grid grid-2 plain-list">
          {services.map((s, i) => <ServiceCard key={s.title} service={s} index={i} />)}
        </ul>
      </div>
    </section>
  )
}
