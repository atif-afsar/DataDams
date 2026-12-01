/* eslint-disable react/only-export-components -- build-time entry, never hot-reloaded */
// Server-side render entry used only at build time by scripts/prerender.mjs
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'

export { PAGES, pageMeta, structuredData, SITE_URL } from './seo.js'

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
