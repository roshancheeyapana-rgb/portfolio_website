import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/variables.css'
import './styles/globals.css'
import './styles/theme.css'
import './styles/cinematic.css'
import './styles/neutral.css'
import './styles/mono.css'
import './styles/amber.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
