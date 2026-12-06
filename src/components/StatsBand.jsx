import Reveal from './Reveal'
import CountUp from './CountUp'
import { profile } from '../data/profile'
import { skillGroups } from '../data/skills'
import { services } from '../data/services'

// Every figure here is derived from the site's own data, nothing invented.
const stats = [
  { value: profile.experience.split(' ')[0], label: 'Years of experience' },
  { value: '3', label: 'Cloud platforms', note: 'AWS · Azure · GCP' },
  { value: `${services.length}`, label: 'Service areas', note: 'Cloud · DevOps · Security · Apps' },
  { value: `${new Set(skillGroups.flatMap((g) => g.items)).size}+`, label: 'Tools & technologies' },
]

export default function StatsBand() {
  return (
    <ul className="plain-list stats-band" aria-label="Key numbers">
      {stats.map((s, i) => (
        <Reveal as="li" key={s.label} delay={i * 0.07}>
          <strong><CountUp value={s.value} /></strong>
          <span>{s.label}</span>
          {s.note && <small>{s.note}</small>}
        </Reveal>
      ))}
    </ul>
  )
}
