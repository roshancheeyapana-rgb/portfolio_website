import { ArrowRight, Cloud, Server, Hexagon } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import { profile } from '../data/profile'

const highlights = [
  { icon: 'Cloud', title: 'Cloud Architecture', text: 'Design and implementation on AWS, Azure and GCP' },
  { icon: 'Workflow', title: 'DevOps & CI/CD', text: 'Automate, deploy and monitor at scale' },
  { icon: 'Code2', title: 'Full-Stack Development', text: 'Build modern web applications' },
  { icon: 'ShieldCheck', title: 'Secure & Scalable', text: 'Implement secure and highly available systems' },
]

export default function About() {
  return (
    <section id="about" className="section section-alt j-about" aria-labelledby="about-title">
      <div className="container j-about-grid">
        <div className="j-about-copy">
          <SectionHeading id="about-title" eyebrow="About me" title="Turning ideas into scalable solutions" accentWords={2} />
          <p className="muted">{profile.intro[0]}</p>
          <a href="#journey" className="j-btn j-btn-outline">Learn More <ArrowRight size={16} aria-hidden="true" /></a>
        </div>

        <ul className="j-about-cards plain-list">
          {highlights.map((h, i) => (
            <Reveal as="li" key={h.title} delay={0.05 + i * 0.07}>
              <span className="j-about-ico"><Icon name={h.icon} size={22} /></span>
              <b>{h.title}</b>
              <small>{h.text}</small>
            </Reveal>
          ))}
        </ul>

        <Reveal className="j-about-art" aria-hidden="true" delay={0.2}>
          <span className="j-art-glow" />
          <Cloud className="j-art-cloud" size={150} strokeWidth={1.4} />
          <Server className="j-art-server" size={64} strokeWidth={1.4} />
          <Hexagon className="j-art-hex j-art-hex-1" size={26} />
          <Hexagon className="j-art-hex j-art-hex-2" size={18} />
          <Hexagon className="j-art-hex j-art-hex-3" size={34} />
        </Reveal>
      </div>
    </section>
  )
}
