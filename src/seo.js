// ─────────────────────────────────────────────────────────────
// SEO: one place for every page's title, description and the site URL.
// Used by the browser (usePageMeta) and by scripts/prerender.mjs, which
// writes real HTML for each route so search engines see full content.
//
// Set the live domain in .env.production:  VITE_SITE_URL=https://yourdomain.com
// ─────────────────────────────────────────────────────────────
import { CONTACT_EMAIL, TAGLINE, INDUSTRIES } from './data/content.js'
import { SERVICES, COMPANY_LINE } from './data/company.js'

export const SITE_URL = (import.meta.env?.VITE_SITE_URL || 'https://datadams.in').replace(/\/$/, '')
export const SITE_NAME = 'DataDams'
export const OG_IMAGE = '/brand/og-image.jpg'

// Keep descriptions under ~160 characters without cutting a word in half
const clip = (t, n = 160) => (t.length <= n ? t : `${t.slice(0, t.lastIndexOf(' ', n - 1))}…`)

export const PAGES = {
  '/': {
    title: 'DataDams — Data & GenAI Reports, Custom Software, AI Automation & IT Services',
    description: 'DataDams helps businesses grow with data, software and AI: clear reports with AI summaries, custom software development, AI automation and IT services.',
    priority: '1.0',
  },
  '/services': {
    title: 'Services — Data Reports, Custom Software, AI Automation & IT | DataDams',
    description: 'Four services that work alone or together: Data & GenAI Reports, Custom Software Development, AI Automation and IT Services. Free first consultation.',
    priority: '0.9',
  },
  ...Object.fromEntries(SERVICES.map((sv) => [`/services/${sv.slug}`, {
    title: `${sv.name} Services | DataDams`,
    description: clip(`${sv.short} ${sv.forWho}`),
    priority: '0.9',
  }])),
  '/industries': {
    title: 'Industries — E-Commerce, SaaS & IT Services | DataDams',
    description: 'Data, software and AI built for how your industry works: online brands, SaaS companies and IT service firms.',
    priority: '0.8',
  },
  ...Object.fromEntries(INDUSTRIES.map((i) => [`/industries/${i.slug}`, {
    title: `${i.name} Data & AI Reports | DataDams`,
    description: clip(i.lede),
    priority: '0.8',
  }])),
  '/how-it-works': {
    title: 'How We Work — Clear Steps, No Surprises | DataDams',
    description: 'Understand, Plan, Build, Launch, Support: how DataDams delivers software, automation and IT projects, and how our Data & GenAI Reports work.',
    priority: '0.7',
  },
  '/reports': {
    title: 'Sample E-Commerce Reports for Shopify, Amazon & Ads | DataDams',
    description: 'Combined profit, store, marketplace, ad spend, returns and product profit reports. Try the interactive sample report.',
    priority: '0.7',
  },
  '/platforms': {
    title: 'Integrations — Shopify, Amazon, Stripe, HubSpot, Jira & More | DataDams',
    description: 'The tools DataDams connects to for e-commerce, SaaS and IT services businesses, using secure read-only access.',
    priority: '0.6',
  },
  '/about': {
    title: 'About DataDams — Data, Software & AI Company',
    description: 'DataDams is a technology company helping online brands, SaaS companies and IT service firms grow with data, software and AI.',
    priority: '0.7',
  },
  '/faq': {
    title: 'FAQ — Services, Pricing & Data Safety | DataDams',
    description: 'Answers about DataDams services, GenAI reports, pricing, timelines, code ownership, support and how we keep your data safe.',
    priority: '0.6',
  },
  '/careers': {
    title: 'Careers at DataDams — Data, Software & AI Jobs',
    description: 'Join DataDams as a developer, data engineer, AI engineer or designer. Send your CV to our team.',
    priority: '0.4',
  },
  '/contact': {
    title: 'Contact DataDams — Get a Free Consultation',
    description: 'Tell us what you want to measure, build or automate. We reply within one working day. Email info@datadams.in.',
    priority: '0.9',
  },
  '/privacy': { title: 'Privacy Policy | DataDams', description: 'How DataDams collects, uses and protects personal and client data, in line with India’s DPDP Act.', priority: '0.3' },
  '/terms': { title: 'Terms & Conditions | DataDams', description: 'Terms for using the DataDams website and services: scope, payment, IP ownership, confidentiality and liability.', priority: '0.3' },
  '/refund-policy': { title: 'Refund & Cancellation Policy | DataDams', description: 'How cancellations and refunds work for DataDams projects, subscriptions and dedicated teams.', priority: '0.3' },
  '/cookies': { title: 'Cookie Policy | DataDams', description: 'How the DataDams website uses cookies.', priority: '0.2' },
  '/disclaimer': { title: 'Disclaimer | DataDams', description: 'Important information about sample data, third-party trademarks and the content of the DataDams website.', priority: '0.2' },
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
      description: COMPANY_LINE,
      contactPoint: { '@type': 'ContactPoint', email: CONTACT_EMAIL, contactType: 'sales', availableLanguage: ['English', 'Hindi'] },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      alternateName: ['Data Dams', 'DataDams Reports'],
      url: `${SITE_URL}/`,
    },
    ...SERVICES.map((sv) => ({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: sv.name,
      serviceType: sv.name,
      url: `${SITE_URL}/services/${sv.slug}`,
      description: sv.short,
      provider: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
      areaServed: 'IN',
      audience: { '@type': 'BusinessAudience', name: INDUSTRIES.map((i) => i.name).join(', ') },
    })),
  ]
}
