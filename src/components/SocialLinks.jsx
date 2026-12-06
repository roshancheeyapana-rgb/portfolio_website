import { GitBranch, Link2, Briefcase, Mail } from 'lucide-react'
import { profile, isPlaceholder } from '../data/profile'

const items = [
  { key: 'email', label: 'Email', Icon: Mail, href: (v) => `mailto:${v}` },
  { key: 'linkedin', label: 'LinkedIn', Icon: Link2, href: (v) => v },
  { key: 'github', label: 'GitHub', Icon: GitBranch, href: (v) => v },
  { key: 'upwork', label: 'Upwork', Icon: Briefcase, href: (v) => v },
]

// Real values render as links; unfilled placeholders render as plain text so
// nothing points at a broken URL.
export default function SocialLinks({ withValue = false, only }) {
  return (
    <ul className="social">
      {items
        .filter((i) => !only || only.includes(i.key))
        .map(({ key, label, Icon, href }) => {
          const value = profile[key]
          const ph = isPlaceholder(value)
          const inner = (
            <>
              <Icon size={18} aria-hidden="true" />
              <span>{withValue ? value : label}</span>
              {ph && <span className="sr-only"> (placeholder – not set yet)</span>}
            </>
          )
          return (
            <li key={key}>
              {ph ? (
                <span className="social-link is-placeholder" title="Placeholder – edit src/data/profile.js">
                  {inner}
                </span>
              ) : (
                <a
                  className="social-link"
                  href={href(value)}
                  {...(key !== 'email' && { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  {inner}
                </a>
              )}
            </li>
          )
        })}
    </ul>
  )
}
