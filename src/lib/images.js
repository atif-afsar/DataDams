// Site images live in src/assets/images/. Drop a file named after its slot
// (e.g. service-ai-automation.webp) and it appears on the site automatically
// at the next build. Missing files are simply not shown. See IMAGE-PROMPTS.md.
const files = import.meta.glob('../assets/images/*.{webp,avif,jpg,jpeg,png}', { eager: true, import: 'default' })

const byName = {}
for (const [path, url] of Object.entries(files)) {
  const name = path.split('/').pop().replace(/\.[^.]+$/, '')
  byName[name] = url
}

export const imageUrl = (name) => byName[name] || null
