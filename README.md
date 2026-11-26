# DataDams — website (React · v2 "editorial minimal")

Light, minimal marketing site built from the DataDams handoff, SaaS blueprint,
partner deck and HTML drafts in the parent folder.

## Run
    npm install
    npm run dev       # http://localhost:5173
    npm run build     # production build → dist/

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

## Pages
`/` · `/services` · `/solutions` (Commerce Intelligence) · `/product` (SaaS + waitlist) · `/about` · `/contact` (`?type=demo|audit` preselects) · `/privacy` `/terms` `/cookies` (drafts)

## Edit
- All copy: `src/data/content.js`
- Contact email: `CONTACT_EMAIL` in the same file
- Form destination: set `VITE_LEAD_ENDPOINT` in `.env` (until then submissions are simulated — `src/data/submitLead.js`)

Content rule: no invented clients, results or testimonials; sample figures are labelled.
