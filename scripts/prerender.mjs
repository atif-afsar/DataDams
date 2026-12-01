// Build step: turn every route into real HTML (title, description, canonical,
// social tags, structured data and full page content) for search engines,
// then write sitemap.xml and robots.txt.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'dist')
const SSR = path.join(ROOT, 'dist-ssr', 'entry-server.js')

const { render, PAGES, pageMeta, structuredData, SITE_URL } = await import(pathToFileURL(SSR).href)

console.log('Prerendering for', SITE_URL)

const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function page(route, notFound = false) {
  const m = pageMeta(notFound ? '/404' : route)
  const url = notFound ? `${SITE_URL}/` : m.url
  const app = render(route)
  const ld = structuredData().map((d) => `<script type="application/ld+json">${JSON.stringify(d)}</script>`).join('\n    ')
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${attr(m.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${attr(m.description)}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${attr(m.title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${attr(m.description)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:image" content=")[^"]*/, `$1${m.image}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${attr(m.title)}`)
    .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${attr(m.description)}`)
    .replace(/(<meta name="twitter:image" content=")[^"]*/, `$1${m.image}`)
    .replace('<!--structured-data-->', ld)
    .replace('<!--app-html-->', app)
  if (notFound) html = html.replace(/<meta name="robots" content="[^"]*"/, '<meta name="robots" content="noindex"')
  return html
}

const routes = Object.keys(PAGES)
for (const route of routes) {
  const file = route === '/' ? path.join(DIST, 'index.html') : path.join(DIST, route.slice(1), 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, page(route))
  console.log('prerendered', route)
}
fs.writeFileSync(path.join(DIST, '404.html'), page('/404', true))
console.log('prerendered 404')

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${SITE_URL}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod><priority>${PAGES[r].priority}</priority></url>`).join('\n')}
</urlset>
`
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap)
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
fs.rmSync(path.join(ROOT, 'dist-ssr'), { recursive: true, force: true })
console.log('sitemap.xml + robots.txt written for', SITE_URL)
