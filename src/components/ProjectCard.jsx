import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Icon from './Icon'

const ICONS = {
  'Cloud Architecture': 'Cloud', AWS: 'Cloud', Azure: 'Cloud', 'CI/CD': 'Workflow', Kubernetes: 'Container',
  Terraform: 'Boxes', Monitoring: 'Activity', 'Full-Stack': 'Code2', Security: 'ShieldCheck', GCP: 'Cloud',
}

export default function ProjectCard({ project, index }) {
  const icon = ICONS[project.category[0]] || 'Cloud'
  return (
    <motion.li
      layout
      className={`card project-card tone-${(index % 4) + 1}`}
      data-tilt
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="project-cover" aria-hidden="true">
        <span className="cover-num">{String(index + 1).padStart(2, '0')}</span>
        <span className="cover-icon"><Icon name={icon} size={30} /></span>
        <span className="cover-badge">{project.type}</span>
      </div>
      <div className="project-body">
        <p className="project-cat">{project.category.join(' · ')}</p>
        <h3>{project.title}</h3>
        <p className="muted">{project.summary}</p>
        <ul className="chips chips-sm" aria-label="Technologies">
          {project.tools.slice(0, 4).map((t) => (
            <li className="chip" key={t}>{t}</li>
          ))}
        </ul>
        <div className="project-foot">
          <a href={`#/project/${project.id}`} className="btn btn-sm project-btn">
            View case study <ArrowUpRight size={15} aria-hidden="true" />
            <span className="sr-only">: {project.title}</span>
          </a>
        </div>
      </div>
    </motion.li>
  )
}
