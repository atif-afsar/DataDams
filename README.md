# DataDams — website (React · v2 "editorial minimal")

Light, minimal marketing site built from the DataDams handoff, SaaS blueprint,
partner deck and HTML drafts in the parent folder.

## Run
    npm install
    npm run dev       # http://localhost:5173
    npm run build     # build + prerender every page to HTML (SEO) + sitemap.xml/robots.txt → dist/

Lead form API (emails leads to info@datadams.in): `cd server && npm install && npm start`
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
DataDams is a technology company that helps businesses grow with data, software and AI.
Four services: Data & GenAI Reports · Custom Software Development · AI Automation · IT Services.
Industries we know best: E-commerce · SaaS · IT services firms (no industry is singled out).
Tagline: **Turn data into growth.** Official email: info@datadams.in.

- Services, delivery process, engagement models, FAQ: `src/data/company.js`
- Industries, hero, nav, reporting-product copy: `src/data/content.js`
- Legal pages (+ company legal name / address / GSTIN slots): `src/data/legal.js`
- First-load loader: inline in `index.html` (`#boot`), removed by `src/main.jsx`

## Pages
`/` · `/services` + `/services/<slug>` (4) · `/industries` + `/industries/<slug>` (3) · `/how-it-works` (How We Work) ·
`/reports` (sample, demo at `#demo`) · `/platforms` (Integrations) · `/about` · `/faq` · `/careers` · `/contact`
(`?type=<service>` and `?industry=<name>` preselect) · legal: `/privacy` `/terms` `/refund-policy` `/cookies` `/disclaimer`

## Edit
- All copy: `src/data/content.js`
- Contact email: `CONTACT_EMAIL` in the same file
- Form destination: `/api/lead` → `server/index.js` (override with `VITE_LEAD_ENDPOINT`)
- Logo: `public/brand/` (SVG + PNG icons + social share image) and `src/components/Logo.jsx`

Content rule: no invented clients, results or testimonials; sample figures are labelled.
All sample figures come from `SAMPLE` in `content.js` (one fictional brand, 30 days, INR) so diagrams agree across pages.
