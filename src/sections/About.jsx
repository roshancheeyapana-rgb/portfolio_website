import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import StatsBand from '../components/StatsBand'
import { profile } from '../data/profile'

export default function About() {
  return (
    <section id="about" className="section section-alt j-about" aria-labelledby="about-title">
      <div className="container j-about-grid">
        <Reveal className="j-about-photo">
          <span className="j-about-shade" aria-hidden="true" />
          <img src={profile.photo} alt={profile.photoAlt} loading="lazy" />
          <p className="j-about-badge"><span className="status-dot" aria-hidden="true" /> {profile.availability}</p>
        </Reveal>
        <div>
          <SectionHeading id="about-title" eyebrow="About me" title={`Who is ${profile.name}?`} accentWords={2} />
          {profile.intro.map((p) => <p className="muted" key={p}>{p}</p>)}
          <StatsBand />
        </div>
      </div>
    </section>
  )
}
