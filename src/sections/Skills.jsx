import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import { skillGroups } from '../data/skills'

const total = new Set(skillGroups.flatMap((g) => g.items)).size

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          id="skills-title"
          eyebrow="My favourite tools"
          title="The tools behind my work"
          accentWords={2}
          intro={`${total}+ platforms, tools and languages across ${skillGroups.length} areas.`}
        />
        <ul className="plain-list skills-board">
          {skillGroups.map((g, i) => (
            <Reveal as="li" className="skills-cell" key={g.title} delay={i * 0.03}>
              <span className="skills-cell-ico"><Icon name={g.icon} size={18} /></span>
              <h3>{g.title}</h3>
              <p>{g.items.join(' · ')}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
