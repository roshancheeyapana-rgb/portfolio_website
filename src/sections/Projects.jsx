import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="section section-alt" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          id="projects-title"
          eyebrow="My portfolio"
          title="Let's have a look at my projects"
          accentWords={2}
          intro="Architecture case studies: the problem, the design, and the security, reliability and automation decisions behind it."
        />
        <ul className="j-projects">
          {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </ul>
      </div>
    </section>
  )
}
