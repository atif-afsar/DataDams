# DataDams — website (React · v2 "editorial minimal")

Light, minimal marketing site built from the DataDams handoff, SaaS blueprint,
partner deck and HTML drafts in the parent folder.

## Run
    npm install
    npm run dev       # http://localhost:5173
    npm run build     # build + prerender every page to HTML (SEO) + sitemap.xml/robots.txt → dist/

Lead form API (emails leads to datadams032@gmail.com): `cd server && npm install && npm start`
(port 8787; Vite proxies `/api` to it in dev). Without SMTP settings it runs in dry-run mode.

Deploying to the Hostinger VPS: see `deploy/DEPLOY.md`.
SEO titles/descriptions per page: `src/seo.js`. Live domain is passed at build time as `VITE_SITE_URL`.

## Design
- Paper background `#FAFAF8`, ink `#0B0D12`, single cobalt accent `#2D5BFF`
- Inter Tight (display) · Inter (body) · Instrument Serif italic (accent words)
- Tokens in `src/styles/base.css`; components & pages in `src/styles/ui.css`

## Motion (motion/react + Lenis)
- Smooth scrolling (Lenis); all motion respects "reduce motion"
- Ink curtain page transitions (`components/Page.jsx`)
- Masked word-by-word headlines (`SplitText`, wrap words in `*…*` for the serif accent, `/` for a line break)
- Scroll-lit statements (`ScrollWords`), magnetic buttons, counters, marquee, self-drawing lines
- Hero "dam" particle field that reacts to the cursor (`FlowField.jsx`)
- Pinned "How it works" story: sources scatter → align → report → AI answer (`Story.jsx`)
- 3D-tilt product preview, sideways-scrolling journey on /product, auto-hiding header

## Message (keep every page on it)
DataDams connects the tools a business runs on, refines the raw data, and delivers
a clear report for each platform plus one combined view, with plain-language AI
summaries. Tagline: **Turn data into growth.**

Industries: E-commerce (flagship, Live), SaaS and IT Services (Early access).
Each is one object in `INDUSTRIES` in `src/data/content.js`. Adding an object
creates its `/industries/<slug>` page, SEO entry, sitemap URL, footer link,
Platforms-page section and contact-form option automatically.
Flow used in copy and diagrams: Connect → Refine → Report → Grow.

## Pages
`/` · `/industries` · `/industries/ecommerce|saas|it-services` · `/how-it-works` · `/reports` (sample demo at `#demo`) · `/platforms` (connectors + data safety) · `/about` · `/contact` (`?type=<enquiry type>` preselects) · `/privacy` `/terms` `/cookies` (drafts)
Old URLs `/services`, `/solutions`, `/product` redirect to the new pages.

## Edit
- All copy: `src/data/content.js`
- Contact email: `CONTACT_EMAIL` in the same file
- Form destination: `/api/lead` → `server/index.js` (override with `VITE_LEAD_ENDPOINT`)
- Logo: `public/brand/` (SVG + PNG icons + social share image) and `src/components/Logo.jsx`

Content rule: no invented clients, results or testimonials; sample figures are labelled.
All sample figures come from `SAMPLE` in `content.js` (one fictional brand, 30 days, INR) so diagrams agree across pages.
