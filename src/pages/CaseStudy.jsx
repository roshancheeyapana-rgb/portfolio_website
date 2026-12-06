import { useEffect, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import Diagram from '../components/Diagram'
import Reveal from '../components/Reveal'
import { projects } from '../data/projects'
import { contactHref } from '../data/profile'

function BackButton() {
  const [stuck, setStuck] = useState(false)
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 140)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div className={`case-back${stuck ? ' is-stuck' : ''}`}>
      <a href="#projects" className="btn btn-ghost back-btn" aria-label="Back to projects">
        <ArrowLeft size={16} aria-hidden="true" /><span className="back-text">Back to projects</span>
      </a>
    </div>
  )
}

function List({ title, items }) {
  if (!items?.length) return null
  return (
    <section className="case-block">
      <h3>{title}</h3>
      <ul className="bullets">
        {items.map((i) => <li key={i}>{i}</li>)}
      </ul>
    </section>
  )
}

// Full-page case study, opened from a project card via #/project/<id>.
export default function CaseStudy({ id }) {
  const project = projects.find((p) => p.id === id)

  useEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
    const prev = document.title
    if (project) document.title = `${project.title} · Case study`
    return () => { document.title = prev }
  }, [id, project])

  if (!project) {
    return (
      <section className="section case">
        <div className="container">
          <BackButton />
          <h1>Case study not found</h1>
        </div>
      </section>
    )
  }

  return (
    <article className="section case" aria-labelledby="case-title">
      <div className="container">
        <BackButton />
        <Reveal className="case-head">
          <p className="eyebrow">{project.type}</p>
          <h1 id="case-title">{project.title}</h1>
          <p className="case-label">{project.label}</p>
          <p className="lead">{project.summary}</p>
        </Reveal>

        <Reveal className="case-diagram" delay={0.1}>
          <Diagram project={project} />
        </Reveal>

        <div className="case-layout">
          <div className="case-main">
            <section className="case-block">
              <h3>Goal</h3>
              <p>{project.problem}</p>
            </section>
            <section className="case-block">
              <h3>Architecture &amp; implementation</h3>
              <p>{project.solution}</p>
            </section>
            {project.outcome && (
              <section className="case-block">
                <h3>Outcome</h3>
                <p>{project.outcome}</p>
              </section>
            )}
            <div className="case-grid">
              <List title="Key components" items={project.architecture} />
              <List title="Security considerations" items={project.security} />
              <List title="Reliability considerations" items={project.reliability} />
              <List title="Deployment & automation" items={project.automation} />
            </div>
          </div>

          <aside className="case-side">
            <div className="card case-card">
              <h3>Services &amp; tools</h3>
              <ul className="chips">
                {project.tools.map((t) => <li className="chip" key={t}>{t}</li>)}
              </ul>
            </div>
            <div className="card case-card case-cta">
              <h3>Need something similar?</h3>
              <p className="muted">Tell me what you're building and I'll get back to you.</p>
              <a href={contactHref} className="btn btn-primary">Discuss a similar project</a>
            </div>
          </aside>
        </div>

        <nav className="case-foot" aria-label="Case study navigation">
          <a href="#projects" className="btn btn-ghost"><ArrowLeft size={16} aria-hidden="true" /> Back to projects</a>
        </nav>
      </div>
    </article>
  )
}
