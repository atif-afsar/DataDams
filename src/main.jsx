import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'lenis/dist/lenis.css'
import './styles/base.css'
import './styles/ui.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// First-load loader (#boot in index.html): keep it up for a short minimum so the
// logo animation can finish, wait for fonts (max 1.5s), then fade it out and remove it.
function hideBoot() {
  const boot = document.getElementById('boot')
  if (!boot) return
  const MIN_MS = 1100
  const fonts = document.fonts?.ready ?? Promise.resolve()
  const capped = Promise.race([fonts, new Promise((r) => setTimeout(r, 1500))])
  capped.then(() => {
    const wait = Math.max(0, MIN_MS - performance.now())
    setTimeout(() => {
      boot.classList.add('out')
      setTimeout(() => boot.remove(), 750)
    }, wait)
  })
}

// Pages are prerendered to HTML at build time (SEO); hydrate them when present.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
hideBoot()
