import { useState } from 'react'
import { motion } from 'framer-motion'
import { Eye } from 'lucide-react'
import Icon from './Icon'

const ICONS = {
  'Cloud Architecture': 'Cloud', AWS: 'Cloud', Azure: 'Cloud', 'CI/CD': 'Workflow', Kubernetes: 'Container',
  Terraform: 'Boxes', Monitoring: 'Activity', 'Full-Stack': 'Code2', Security: 'ShieldCheck', GCP: 'Cloud',
}

export default function ProjectCard({ project, index }) {
  const [broken, setBroken] = useState(false)
  const href = `#/project/${project.id}`
  const base = import.meta.env.BASE_URL
  // Cards use the single `image`, or fall back to the first diagram in `images`.
  const cover = project.image || project.images?.[0]?.src
  const showImage = cover && !broken
  return (
    <motion.li
      className="card j-proj"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay: (index % 2) * 0.08 }}
      // The whole card opens the case study; the links inside handle their own clicks.
      onClick={(e) => { if (!e.target.closest('a')) window.location.hash = href }}
    >
      <a href={href} className="j-proj-media" aria-label={`View details: ${project.title}`}>
        {showImage ? (
          <img
            src={`${base}${cover.replace(/^\//, '')}`}
            alt=""
            loading="lazy"
            onError={() => setBroken(true)}
            style={project.imageFit === 'contain' ? { objectFit: 'contain', background: project.imageBg || '#101010' } : undefined}
          />
        ) : (
          <span className="j-proj-cover"><Icon name={ICONS[project.category[0]] || 'Cloud'} size={40} /></span>
        )}
        <span className="j-proj-view" aria-hidden="true"><Eye size={16} /> View details</span>
      </a>
      <ul className="j-proj-tags" aria-label="Categories">
        {project.category.slice(0, 3).map((c) => <li key={c}>{c}</li>)}
      </ul>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
    </motion.li>
  )
}
