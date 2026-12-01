// ─────────────────────────────────────────────────────────────
// SEO: one place for every page's title, description and the site URL.
// Used by the browser (usePageMeta) and by scripts/prerender.mjs, which
// writes real HTML for each route so search engines see full content.
//
// Set the live domain in .env.production:  VITE_SITE_URL=https://yourdomain.com
// ─────────────────────────────────────────────────────────────
import { CONTACT_EMAIL, TAGLINE } from './data/content.js'

export const SITE_URL = (import.meta.env?.VITE_SITE_URL || 'https://datadams.in').replace(/\/$/, '')
export const SITE_NAME = 'DataDams'
export const OG_IMAGE = '/brand/og-image.jpg'

export const PAGES = {
  '/': {
    title: 'DataDams — Turn Data Into Growth | E-Commerce Data & Reports',
    description: 'DataDams connects your Shopify store, Amazon, Flipkart, Meta Ads and Google Ads, refines the data, and gives you a clear report for every platform plus your real profit.',
    priority: '1.0',
  },
  '/how-it-works': {
    title: 'How It Works — Connect, Refine, Report, Grow | DataDams',
    description: 'Connect your store, marketplaces and ad accounts. DataDams removes duplicates, matches products and subtracts every cost, then delivers clear e-commerce reports.',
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
    title: 'About DataDams — E-Commerce Data & Reporting Company',
    description: 'DataDams helps online brands turn scattered platform data into clear reports they can grow with. Accurate, plain-language, private by default.',
    priority: '0.6',
  },
  '/contact': {
    title: 'Contact DataDams — Get Your Free E-Commerce Data Check',
    description: 'Tell us which platforms you sell and advertise on. We reply within one working day and start with a free data check.',
    priority: '0.9',
  },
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
      serviceType: 'E-commerce data reporting',
      provider: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
      areaServed: 'IN',
      description: 'Connects Shopify, Amazon, Flipkart, Myntra, Meta Ads and Google Ads, refines the data, and delivers platform-wise and combined profit reports.',
    },
  ]
}
