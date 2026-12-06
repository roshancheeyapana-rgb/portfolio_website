import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { services } from '../data/services'
import { contactHref } from '../data/profile'

// Accordion list: one service open at a time, the open row is filled amber.
export default function Services() {
  const [open, setOpen] = useState(0)
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading
          id="services-title"
          eyebrow="My services"
          title="How I bring ideas to production"
          accentWords={2}
          action={{ href: contactHref, label: 'Start a project' }}
        />
        <Reveal>
          <ul className="j-acc">
            {services.map((s, i) => {
              const isOpen = open === i
              return (
                <li key={s.title} className={isOpen ? 'is-open' : ''}>
                  <button
                    type="button"
                    className="j-acc-btn"
                    aria-expanded={isOpen}
                    aria-controls={`svc-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span className="j-acc-num">{String(i + 1).padStart(2, '0')}.</span>
                    <span className="j-acc-title">{s.title}</span>
                    <span className="j-acc-arrow" aria-hidden="true"><Plus size={18} /></span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`svc-${i}`}
                        className="j-acc-body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        style={{ overflow: 'hidden' }}
                      >
                        <ul className="j-acc-tags">
                          {s.points.map((p) => <li key={p}>{p}</li>)}
                        </ul>
                        <p>{s.summary}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
