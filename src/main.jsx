import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import '@fontsource/montserrat/400.css'
import '@fontsource/montserrat/600.css'
import '@fontsource/montserrat/700.css'
import '@fontsource/montserrat/800.css'
import App from './App.jsx'
import LandingAlt from './LandingAlt.jsx'

const path = window.location.pathname.replace(/\/$/, '') || '/'
const isAltLanding = path === '/v2' || path === '/landing-alt'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {isAltLanding ? <LandingAlt /> : <App />}
  </StrictMode>,
)
