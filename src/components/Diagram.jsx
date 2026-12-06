import { useState } from 'react'
import { ArrowRight, ArrowDown } from 'lucide-react'

// Renders a simple architecture diagram from project.diagram data.
// Simple HTML/CSS diagram used when a project has no image of its own
// (or when the image file is missing: it falls back to the built-in flow).
export default function Diagram({ project, compact = false }) {
  const { layout, stages } = project.diagram
  const [broken, setBroken] = useState(false)
  const label = `${layout === 'columns' ? 'Comparison' : 'Architecture flow'} diagram: ${stages
    .map((s) => s.title)
    .join(', ')}`

  const base = import.meta.env.BASE_URL
  const src = (p) => `${base}${p.replace(/^\//, '')}`

  // One or more real diagrams supplied by the author.
  if (project.images?.length) {
    return (
      <div className="diagram-figures">
        {project.images.map((im) => (
          <figure key={im.src}>
            <img className="diagram-img" src={src(im.src)} alt={im.alt || project.title} loading="lazy" />
            {im.caption && <figcaption>{im.caption}</figcaption>}
          </figure>
        ))}
      </div>
    )
  }
  if (project.image && !broken) {
    return <img className="diagram-img" src={src(project.image)} alt={project.imageAlt || project.title} loading="lazy" onError={() => setBroken(true)} />
  }

  if (compact) {
    return (
      <ol className={`stepper stepper-${layout}`} style={{ '--n': stages.length }} role="img" aria-label={label}>
        {stages.map((st, i) => (
          <li key={st.title} aria-hidden="true">
            <span className="step-dot">{layout === 'columns' ? st.title.slice(0, 1) : i + 1}</span>
            <span className="step-label">{st.title}</span>
          </li>
        ))}
      </ol>
    )
  }

  return (
    <div
      className={`diagram diagram-${layout}${compact ? ' diagram-compact' : ''}`}
      role="img"
      aria-label={label}
    >
      {stages.map((stage, i) => (
        <div className="diagram-step" key={stage.title} aria-hidden="true">
          <div className="diagram-node">
            <span className="diagram-title">{stage.title}</span>
            {!compact && stage.items.map((it) => <span key={it} className="diagram-item">{it}</span>)}
          </div>
          {layout === 'flow' && i < stages.length - 1 && (
            <>
              <ArrowRight className="arrow arrow-h" size={16} />
              <ArrowDown className="arrow arrow-v" size={16} />
            </>
          )}
        </div>
      ))}
    </div>
  )
}
