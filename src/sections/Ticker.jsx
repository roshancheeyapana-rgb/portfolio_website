import { skillGroups } from '../data/skills'

// Pick a spread of technologies from the skills data (no separate list to maintain).
const items = [...new Set(skillGroups.flatMap((g) => g.items))].slice(0, 36)

// Infinite-scrolling strip of technologies. Pure CSS animation; static wrap for reduced motion.
export default function Ticker() {
  const row = (hidden) => (
    <ul className="plain-list ticker-row" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t}><span className="ticker-dot" aria-hidden="true" />{t}</li>
      ))}
    </ul>
  )
  return (
    <div className="ticker" aria-label="Technologies">
      <div className="ticker-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
