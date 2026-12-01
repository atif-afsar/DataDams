// ─────────────────────────────────────────────────────────────
// All website copy lives here.
//
// ONE MESSAGE, EVERY PAGE:
//   DataDams connects the platforms an online brand sells and
//   advertises on, refines the raw data, and delivers a clear
//   report for each platform plus one combined view of profit.
//   Tagline: Turn data into growth.
//
// Flow used everywhere (copy + diagrams): Connect → Refine → Report → Grow
//
// Sample figures: one fictional brand, last 30 days, INR. Every
// diagram reads from SAMPLE so the numbers agree across pages.
// ─────────────────────────────────────────────────────────────

export const CONTACT_EMAIL = 'datadams032@gmail.com' // business inbox for leads

export const TAGLINE = 'Turn data into growth'

export const NAV = [
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/reports', label: 'Reports' },
  { to: '/platforms', label: 'Platforms' },
  { to: '/about', label: 'About' },
]

export const HERO = {
  badges: ['E-COMMERCE DATA & REPORTS', 'FOR ONLINE BRANDS'],
  line1: 'Turn Data',
  line2: 'Into Growth.',
  sub: 'DataDams connects your Shopify store, marketplaces and ad accounts, refines the raw data, and gives you a clear report for every platform — plus one view of your real profit.',
  cta: 'Get Your Free Data Check',
  stackLabel: 'WORKS WITH THE PLATFORMS YOU ALREADY USE',
}

/* The four steps — used on Home, How It Works, and in the hero diagram */
export const STEPS = [
  {
    code: '01',
    title: 'Connect',
    text: 'Link your store, marketplaces and ad accounts with secure, read-only access. Add product costs once.',
    you: 'Give read-only access and share your product costs.',
    we: ['Connect each platform', 'Pull past and new orders', 'Check nothing is missing'],
  },
  {
    code: '02',
    title: 'Refine',
    text: 'We clean messy exports, remove duplicates, match products across platforms and apply one set of rules.',
    you: 'Nothing. This is the heavy lifting we do for you.',
    we: ['Remove duplicates', 'Match SKUs & orders', 'Subtract returns & fees'],
  },
  {
    code: '03',
    title: 'Report',
    text: 'Get a report for each platform and one combined view: sales, returns, fees, ad spend and profit.',
    you: 'Open your reports, or receive them on a set schedule.',
    we: ['Platform reports', 'Combined profit view', 'Regular refresh'],
  },
  {
    code: '04',
    title: 'Grow',
    text: 'See which platform, product and campaign really makes money, and put your budget where it grows.',
    you: 'Make decisions with numbers you trust.',
    we: ['Review findings with you', 'Flag money leaks', 'Add platforms as you grow'],
  },
]

/* The questions every report answers (from the product blueprint) */
export const QUESTIONS = [
  { q: 'What did we sell?', a: 'Orders and net sales on every platform, in one place.' },
  { q: 'What came back?', a: 'Returns, refunds and cancelled orders, by platform and product.' },
  { q: 'What did platforms keep?', a: 'Marketplace commissions, payment fees and shipping charges.' },
  { q: 'What did ads cost?', a: 'Meta and Google spend set against the sales it brought in.' },
  { q: 'What is our real profit?', a: 'What is left after every cost, per platform and in total.' },
  { q: 'What is still pending?', a: 'Payouts not yet received, shown separately so nothing is overstated.' },
]

/* ── Sample brand · last 30 days · INR (illustrative) ── */
export const SAMPLE = {
  label: 'Sample brand · last 30 days · INR',
  // Combined: gross sales refined down to profit (waterfall)
  waterfall: [
    { label: 'Gross sales', value: 52.0, kind: 'total' },
    { label: 'Returns & refunds', value: -5.7 },
    { label: 'Platform & payment fees', value: -6.1 },
    { label: 'Shipping', value: -3.4 },
    { label: 'Ad spend', value: -14.9 },
    { label: 'Product cost', value: -17.32 },
    { label: 'Real profit', value: 4.58, kind: 'result' },
  ],
  // One report per platform
  platforms: {
    all: {
      name: 'All platforms',
      note: 'Every store, marketplace and ad account combined',
      rows: [['Net sales', '₹46.3L'], ['All costs', '₹41.7L'], ['Real profit', '₹4.58L']],
    },
    shopify: {
      name: 'Shopify',
      note: 'Your own store, after refunds and payment fees',
      rows: [['Net sales', '₹18.4L'], ['Refunds', '₹1.6L'], ['Real profit', '₹2.3L']],
    },
    amazon: {
      name: 'Amazon',
      note: 'Marketplace sales, after commission and returns',
      rows: [['Net sales', '₹15.6L'], ['Fees & returns', '₹4.2L'], ['Real profit', '₹2.02L']],
    },
    meta: {
      name: 'Meta Ads',
      note: 'Facebook & Instagram spend against real orders',
      rows: [['Ad spend', '₹9.6L'], ['Sales from ads', '₹30.7L'], ['Return on ad spend', '3.2×']],
    },
    google: {
      name: 'Google Ads',
      note: 'Search & Shopping spend against real orders',
      rows: [['Ad spend', '₹5.3L'], ['Sales from ads', '₹15.4L'], ['Return on ad spend', '2.9×']],
    },
  },
  // Profit by sales channel (sums to real profit)
  channelProfit: [
    ['Shopify', 2.30],
    ['Amazon', 2.02],
    ['Flipkart', 0.38],
    ['Myntra', -0.12],
  ],
}

export const PLATFORM_MARQUEE = [
  'Shopify', 'Amazon', 'Flipkart', 'Myntra', 'Meta Ads', 'Instagram', 'Google Ads',
  'Razorpay', 'Shiprocket', 'Product cost sheet',
]

/* Platforms page: what we collect from each, and what it powers */
export const INTEGRATIONS = [
  { name: 'Shopify', stage: 'Starting with', domains: 'Orders, products, refunds, discounts and payouts' },
  { name: 'Meta Ads (Facebook & Instagram)', stage: 'Starting with', domains: 'Campaigns, spend, clicks and the orders they drove' },
  { name: 'Google Ads', stage: 'Starting with', domains: 'Search and Shopping spend, clicks and conversions' },
  { name: 'Amazon', stage: 'Coming next', domains: 'Orders, settlements, fees and returns (direct link subject to Amazon approval)' },
  { name: 'Payments & shipping', stage: 'Coming next', domains: 'Payment fees, settlements, shipping costs and RTO status' },
  { name: 'Flipkart, Myntra & others', stage: 'Planned', domains: 'Orders, payouts, commissions and returns' },
]

export const SOURCES = [
  { name: 'Shopify', color: '#5E8E3E', group: 'Store' },
  { name: 'Amazon', color: '#E88A00', group: 'Marketplace' },
  { name: 'Flipkart', color: '#2874F0', group: 'Marketplace' },
  { name: 'Myntra', color: '#E2336B', group: 'Marketplace' },
  { name: 'Meta Ads', color: '#0866FF', group: 'Ads' },
  { name: 'Google Ads', color: '#EA4335', group: 'Ads' },
  { name: 'Payments', color: '#3395FF', group: 'Money' },
  { name: 'Shipping', color: '#7B61FF', group: 'Operations' },
]

/* What "refined" means — How It Works page */
export const REFINE_RULES = [
  { title: 'Duplicates removed', text: 'The same order showing up in two exports is counted once.' },
  { title: 'Products matched', text: '"KRT-BLU-M", "krt blu m" and "Kurta Blue M" become one product across every platform.' },
  { title: 'Formats aligned', text: 'Dates, currencies and status names follow one standard, whatever the platform calls them.' },
  { title: 'Every cost subtracted', text: 'Returns, commissions, payment fees, shipping and ad spend all come off before profit.' },
  { title: 'Pending kept separate', text: 'Money a marketplace has not paid you yet is shown on its own, never mixed into profit.' },
  { title: 'Traceable numbers', text: 'Every figure in a report can be traced back to the platform rows it came from.' },
]

/* Reports page: the reports you get */
export const REPORTS = [
  { title: 'Combined Profit Report', text: 'All platforms together: net sales, every cost, and the real profit left over.' },
  { title: 'Store Report', text: 'Your Shopify store on its own: orders, average order value, refunds and profit.' },
  { title: 'Marketplace Report', text: 'Amazon, Flipkart, Myntra and more: sales, commissions, returns and payouts.' },
  { title: 'Ad Spend Report', text: 'Meta and Google spend set against the real orders it brought in.' },
  { title: 'Returns & Shipping Report', text: 'Return rates, RTO and shipping cost by platform and product.' },
  { title: 'Product Profit Report', text: 'Which products earn money and which lose it once every cost is counted.' },
]

export const AUDIENCE = [
  { title: 'D2C brands on Shopify', text: 'You run your own store and want to know what each order really earns.' },
  { title: 'Marketplace sellers', text: 'You sell on Amazon, Flipkart or Myntra and need to see what is left after fees and returns.' },
  { title: 'Brands that run ads', text: 'You spend on Meta or Google and want to know which campaigns actually pay back.' },
  { title: 'Founders & finance teams', text: 'You need one trusted set of numbers for planning, investors and decisions.' },
]

/* Platforms page: plain-language data safety */
export const SECURITY = [
  { title: 'Read-only access', text: 'We only read your data. We never change orders, listings, prices or ads.' },
  { title: 'Kept separate', text: 'Your data is isolated from every other client, at the database level.' },
  { title: 'Encrypted logins', text: 'Platform access keys are stored encrypted and never shared.' },
  { title: 'You stay in control', text: 'Disconnect any platform at any time from your account.' },
]

export const PRINCIPLES = [
  { title: 'Accuracy First', text: 'Written rules for every metric, so a number means the same thing on every report.' },
  { title: 'Plain Language', text: 'Reports anyone on your team can read, without a data background.' },
  { title: 'Private by Default', text: 'Read-only access and strict separation between clients.' },
  { title: 'Focused on Commerce', text: 'We do one thing: e-commerce data and reports. Nothing else.' },
]

export const ENQUIRY_TYPES = [
  'Free data check',
  'Combined profit report',
  'Shopify store report',
  'Marketplace report',
  'Ad spend report',
  'Something else',
]
