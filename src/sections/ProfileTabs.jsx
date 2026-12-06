import { useRef, useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import CountUp from '../components/CountUp'
import { profile } from '../data/profile'
import { profileDetails, experience } from '../data/experience'

const tabs = [
  { id: 'profile', label: 'Profile' },
  { id: 'experience', label: 'Work Experience' },
]

const isPh = (v) => typeof v === 'string' && v.startsWith('YOUR_')

export default function ProfileTabs() {
  const [active, setActive] = useState('profile')
  const refs = useRef({})

  // Arrow keys / Home / End move between tabs (WAI-ARIA tabs pattern).
  const onKeyDown = (e, i) => {
    let n = null
    if (e.key === 'ArrowRight') n = (i + 1) % tabs.length
    if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length
    if (e.key === 'Home') n = 0
    if (e.key === 'End') n = tabs.length - 1
    if (n === null) return
    e.preventDefault()
    setActive(tabs[n].id)
    refs.current[tabs[n].id]?.focus()
  }

  return (
    <section id="profile" className="section" aria-labelledby="profile-title">
      <div className="container">
        <SectionHeading id="profile-title" eyebrow="Profile" title="Background and experience" />

        <div className="tablist" role="tablist" aria-label="Profile sections">
          {tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => (refs.current[t.id] = el)}
              role="tab"
              type="button"
              id={`tab-${t.id}`}
              aria-selected={active === t.id}
              aria-controls={`panel-${t.id}`}
              tabIndex={active === t.id ? 0 : -1}
              className="tab"
              onClick={() => setActive(t.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div role="tabpanel" id="panel-profile" aria-labelledby="tab-profile" hidden={active !== 'profile'} className="card tab-panel">
          <div className="profile-grid">
            <img className="profile-photo" src={`${import.meta.env.BASE_URL}images/profile.jpg`} alt={profile.photoAlt} loading="lazy" />
            <div className="profile-id">
              <h3 className="profile-name">{profile.name}</h3>
              <p className="profile-role">{profile.role}</p>
            </div>
            <div className="profile-intro">
              {profile.intro.map((p) => <p className="muted" key={p}>{p}</p>)}
            </div>
            <ul className="profile-facts" aria-label="Key facts">
              <li><strong><CountUp value={profile.experience} /></strong><span>Experience</span></li>
              <li><strong>AWS · Azure · GCP</strong><span>Cloud platforms</span></li>
              <li><strong>DevOps · Full-Stack</strong><span>Expertise</span></li>
              <li><strong>{profile.location.split(',')[0]}</strong><span>Location</span></li>
            </ul>
          </div>
          <dl className="detail-list">
            {profileDetails.map((d) => (
              <div key={d.label}>
                <dt>{d.label}</dt>
                <dd className={isPh(d.value) ? 'is-placeholder' : ''}>{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div role="tabpanel" id="panel-experience" aria-labelledby="tab-experience" hidden={active !== 'experience'} className="tab-panel">
          <ol className="timeline plain-list">
            {experience.map((job, i) => (
              <Reveal as="li" className="card timeline-item" key={job.role + job.period} delay={i * 0.1}>
                <div className="badges">
                  <span className="badge badge-muted">{job.period}</span>
                  {job.placeholder && <span className="badge badge-muted">Sample entry – replace</span>}
                </div>
                <h3>{job.role}</h3>
                <p className="job-company">{job.company}{job.location ? ` · ${job.location}` : ''}</p>
                <p className="muted">{job.summary}</p>
                {job.highlights?.length > 0 && (
                  <ul className="bullets">
                    {job.highlights.map((h) => <li key={h}>{h}</li>)}
                  </ul>
                )}
                {job.tech?.length > 0 && (
                  <ul className="chips chips-sm" aria-label="Technologies">
                    {job.tech.map((t) => <li className="chip" key={t}>{t}</li>)}
                  </ul>
                )}
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
