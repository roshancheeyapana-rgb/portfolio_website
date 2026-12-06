import { useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { profile } from '../data/profile'

// 3D tilt photo card: pointer-driven rotation with depth layers (shadow plane,
// photo, glare, floating badge/chips). Falls back to a monogram if no photo is set.
// Tilt is disabled for users who prefer reduced motion.
export default function ProfilePhoto({ badge = false, size = 'md', floaters = [] }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()

  const onMove = (e) => {
    if (reduce || e.pointerType === 'touch') return
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--ry', `${x * 18}deg`)
    el.style.setProperty('--rx', `${-y * 14}deg`)
    el.style.setProperty('--gx', `${(x + 0.5) * 100}%`)
    el.style.setProperty('--gy', `${(y + 0.5) * 100}%`)
  }
  const onLeave = () => {
    const el = ref.current
    ;['--rx', '--ry'].forEach((k) => el.style.setProperty(k, '0deg'))
  }

  return (
    <div className={`tilt tilt-${size}`} ref={ref} onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="tilt-inner">
        <div className="tilt-shadow" aria-hidden="true" />
        <figure className="photo-card">
          {profile.photo ? (
            <img src={profile.photo} alt={profile.photoAlt} />
          ) : (
            <div className="monogram" role="img" aria-label={`${profile.name} monogram`}>
              <span>{profile.brandShort}</span>
            </div>
          )}
          <span className="glare" aria-hidden="true" />
        </figure>
        {badge && (
          <p className="open-badge">
            <span className="status-dot" aria-hidden="true" /> Open to opportunities
          </p>
        )}
        {floaters.map((f, i) => (
          <span key={f} className={`floater floater-${i + 1}`} aria-hidden="true">{f}</span>
        ))}
      </div>
    </div>
  )
}
