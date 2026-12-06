import { GraduationCap, Briefcase } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { education, experience } from '../data/experience'

export default function Journey() {
  return (
    <section id="journey" className="section" aria-labelledby="journey-title">
      <div className="container">
        <SectionHeading
          id="journey-title"
          eyebrow="Education and work"
          title="My academic and professional journey"
          accentWords={2}
        />
        <div className="j-journey">
          <Reveal className="card j-jcard">
            <div className="j-jhead">
              <span><GraduationCap size={20} aria-hidden="true" /></span>
              <h3>Education and certification</h3>
            </div>
            <ul className="j-jlist">
              {education.map((e) => (
                <li key={e.title} className="j-jrow">
                  <div className="j-jrow-top">
                    <div>
                      <strong>{e.title}</strong>
                      <span className="org">{e.org}</span>
                    </div>
                    <span className="j-pill">{e.period}</span>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="card j-jcard" delay={0.1}>
            <div className="j-jhead">
              <span><Briefcase size={20} aria-hidden="true" /></span>
              <h3>Work experience</h3>
            </div>
            <ul className="j-jlist">
              {experience.map((job) => (
                <li key={job.role + job.period}>
                  <details className="j-jrow">
                    <summary>
                      <div className="j-jrow-top">
                        <div>
                          <strong>{job.role}</strong>
                          <span className="org">{job.company}</span>
                        </div>
                        <span className="j-pill">{job.period}</span>
                      </div>
                    </summary>
                    <ul className="bullets">
                      {job.highlights.map((h) => <li key={h}>{h}</li>)}
                    </ul>
                  </details>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
