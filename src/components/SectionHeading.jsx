import { Sparkles, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'

// The last `accentWords` words of the title get the accent colour.
function splitTitle(title, n) {
  const words = title.split(' ')
  if (words.length <= n) return ['', title]
  return [words.slice(0, -n).join(' ') + ' ', words.slice(-n).join(' ')]
}

export default function SectionHeading({ id, eyebrow, title, intro, accentWords = 1, action }) {
  const [head, tail] = splitTitle(title, accentWords)
  const heading = (
    <Reveal className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>
        {head}
        {tail && <span className="title-accent">{tail}</span>}
        <Sparkles className="title-spark" size={26} aria-hidden="true" />
      </h2>
      {intro && <p className="lead">{intro}</p>}
    </Reveal>
  )
  if (!action) return heading
  return (
    <div className="heading-row">
      {heading}
      <a href={action.href} className="j-btn j-btn-amber heading-action">
        {action.label} <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </div>
  )
}
