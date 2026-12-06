import { Cloud, Workflow, Code2, Container, ShieldCheck, Zap, PiggyBank, LifeBuoy, Network, Activity, Database, Server, AppWindow, Terminal, Boxes } from 'lucide-react'

const map = { Cloud, Workflow, Code2, Container, ShieldCheck, Zap, PiggyBank, LifeBuoy, Network, Activity, Database, Server, AppWindow, Terminal, Boxes }

export default function Icon({ name, size = 22 }) {
  const C = map[name] || Cloud
  return <C size={size} aria-hidden="true" />
}
