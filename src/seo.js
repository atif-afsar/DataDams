// ─────────────────────────────────────────────────────────────
// SEO: one place for every page's title, description and the site URL.
// Used by the browser (usePageMeta) and by scripts/prerender.mjs, which
// writes real HTML for each route so search engines see full content.
//
// Set the live domain in .env.production:  VITE_SITE_URL=https://yourdomain.com
// ─────────────────────────────────────────────────────────────
import { CONTACT_EMAIL, TAGLINE, INDUSTRIES } from './data/content.js'

export const SITE_URL = (import.meta.env?.VITE_SITE_URL || 'https://datadams.in').replace(/\/$/, '')
export const SITE_NAME = 'DataDams'
export const OG_IMAGE = '/brand/og-image.jpg'

// Keep descriptions under ~160 characters without cutting a word in half
const clip = (t, n = 160) => (t.length <= n ? t : `${t.slice(0, t.lastIndexOf(' ', n - 1))}…`)

export const PAGES = {
  '/': {
    title: 'DataDams — Turn Data Into Growth | Data & AI Reports for E-Commerce, SaaS & IT Services',
    description: 'DataDams connects the tools your business runs on, from Shopify and Amazon to Stripe, HubSpot, Jira and Tally, refines the data, and delivers clear reports with AI summaries.',
    priority: '1.0',
  },
  '/how-it-works': {
    title: 'How It Works — Connect, Refine, Report, Grow | DataDams',
    description: 'Connect your store, billing, CRM, project tools and ad accounts. DataDams removes duplicates, matches records and subtracts every cost, then delivers clear reports.',
    priority: '0.8',
  },
  '/reports': {
    title: 'E-Commerce Reports for Shopify, Amazon & Ads | DataDams',
    description: 'Combined profit, store, marketplace, ad spend, returns and product profit reports. One refined set of numbers across every platform you sell on.',
    priority: '0.9',
  },
  '/platforms': {
    title: 'Shopify, Amazon, Meta & Google Ads Data Integrations | DataDams',
    description: 'DataDams works with Shopify, Meta Ads, Google Ads, Amazon, Flipkart, Myntra, payments and shipping, using secure read-only access.',
    priority: '0.8',
  },
  '/about': {
    title: 'About DataDams — Data & AI Reporting Company',
    description: 'DataDams helps online brands, SaaS companies and IT service firms turn scattered platform data into clear reports they can grow with. Accurate, plain-language, private by default.',
    priority: '0.6',
  },
  '/contact': {
    title: 'Contact DataDams — Get Your Free Data Check',
    description: 'Tell us which tools your business runs on. We reply within one working day and start with a free data check.',
    priority: '0.9',
  },
  '/industries': {
    title: 'Industries — E-Commerce, SaaS & IT Services Reporting | DataDams',
    description: 'One method, built for your industry: profit reports for online brands, MRR and churn for SaaS, project margin and utilisation for IT services.',
    priority: '0.9',
  },
  ...Object.fromEntries(INDUSTRIES.map((i) => [`/industries/${i.slug}`, {
    title: `${i.name} Data & AI Reports | DataDams`,
    description: clip(i.lede),
    priority: '0.8',
  }])),
  '/privacy': { title: 'Privacy Policy | DataDams', description: 'How DataDams handles the details you share with us.', priority: '0.2' },
  '/terms': { title: 'Terms of Use | DataDams', description: 'Terms for using the DataDams website.', priority: '0.2' },
  '/cookies': { title: 'Cookie Policy | DataDams', description: 'How the DataDams website uses cookies.', priority: '0.2' },
}

export const NOT_FOUND = { title: 'Page not found | DataDams', description: 'This page does not exist. Go back to DataDams home.' }

export function pageMeta(path) {
  const p = PAGES[path] || NOT_FOUND
  return { ...p, url: `${SITE_URL}${path === '/' ? '/' : path}`, image: `${SITE_URL}${OG_IMAGE}` }
}

/* Structured data (schema.org) — helps Google show the brand name, logo and sitelinks */
export function structuredData() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/brand/icon-512.png`,
      email: CONTACT_EMAIL,
      slogan: TAGLINE,
      description: PAGES['/'].description,
      contactPoint: { '@type': 'ContactPoint', email: CONTACT_EMAIL, contactType: 'sales', availableLanguage: ['English', 'Hindi'] },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      alternateName: ['Data Dams', 'DataDams Reports'],
      url: `${SITE_URL}/`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: 'Business data reporting',
      provider: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
      areaServed: 'IN',
      description: 'Connects the platforms a business runs on, refines the data, and delivers platform-wise and combined reports with AI summaries.',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Industries',
        itemListElement: INDUSTRIES.map((i) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: `${i.name} data & AI reports`, url: `${SITE_URL}/industries/${i.slug}`, description: i.short },
        })),
      },
    },
  ]
}
