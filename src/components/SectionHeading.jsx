import { motion } from 'framer-motion'
import Reveal from './Reveal'

// The last word of the title gets the accent colour.
function splitTitle(title) {
  const i = title.lastIndexOf(' ')
  if (i < 0) return [title, '']
  return [title.slice(0, i + 1), title.slice(i + 1)]
}

export default function SectionHeading({ id, eyebrow, title, intro }) {
  const [head, tail] = splitTitle(title)
  return (
    <Reveal className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>
        {head}{tail && <span className="title-accent">{tail}</span>}
        <motion.span
          className="title-bar"
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
        />
      </h2>
      {intro && <p className="lead">{intro}</p>}
    </Reveal>
  )
}
