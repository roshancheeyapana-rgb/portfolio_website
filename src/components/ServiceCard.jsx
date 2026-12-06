import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import Icon from './Icon'

export default function ServiceCard({ service, index }) {
  return (
    <motion.li
      className="card service-card"
      data-tilt
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      whileHover={{ y: -4 }}
    >
      <span className="icon-badge">
        <Icon name={service.icon} />
      </span>
      <h3>{service.title}</h3>
      <p className="muted">{service.summary}</p>
      <ul className="check-list">
        {service.points.map((p) => (
          <li key={p}>
            <Check size={16} aria-hidden="true" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </motion.li>
  )
}
