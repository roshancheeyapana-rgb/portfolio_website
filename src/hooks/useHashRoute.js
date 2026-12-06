import { useEffect, useState } from 'react'

// Tiny hash router. '#/project/<id>' opens a case-study page; any other hash
// (e.g. '#services') is a section anchor on the main page.
export const projectPath = (id) => `#/project/${id}`

export function parseRoute(hash = window.location.hash) {
  const m = hash.match(/^#\/project\/([\w-]+)/)
  return m ? { page: 'project', id: m[1] } : { page: 'home', anchor: hash.replace(/^#/, '') }
}

export default function useHashRoute() {
  const [route, setRoute] = useState(() => parseRoute())
  useEffect(() => {
    const onChange = () => setRoute(parseRoute())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}
