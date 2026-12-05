// ─────────────────────────────────────────────────────────────
// Website copy: hero, navigation, the Data & GenAI Reports product
// (steps, sample data, platforms) and INDUSTRIES.
// Company-level copy (services, process, FAQ) is in ./company.js.
// Legal pages are in ./legal.js.
//
// WHAT DATADAMS IS (keep every page consistent with it):
//   DataDams is a technology company that helps businesses grow
//   with data, software and AI. Four services: Data & GenAI Reports,
//   Custom Software Development, AI Automation, IT Services.
//   Industries we know best: E-commerce, SaaS, IT services firms.
//   Tagline: Turn data into growth.
//
// Reporting product flow (copy + diagrams): Connect → Refine → Report → Grow
// Project delivery flow (company.js PROCESS): Understand → Plan → Build → Launch → Support
//
// Sample figures: one fictional brand, last 30 days, INR. Every
// e-commerce diagram reads from SAMPLE so the numbers agree across
// pages. Each industry has its own labelled sample KPIs.
// ─────────────────────────────────────────────────────────────

export const CONTACT_EMAIL = 'info@datadams.in' // official business email, shown across the site

export const TAGLINE = 'Turn data into growth'

export const NAV = [
  { to: '/services', label: 'Services' },
  { to: '/industries', label: 'Industries' },
  { to: '/how-it-works', label: 'How We Work' },
  { to: '/reports', label: 'Reports' },
  { to: '/about', label: 'About' },
]

export const HERO = {
  badges: ['DATA · SOFTWARE · AI', 'E-COMMERCE · SAAS · IT SERVICES'],
  line1: 'Turn Data',
  line2: 'Into Growth.',
  sub: 'DataDams is a technology company that helps businesses grow with data, software and AI. We turn scattered numbers into clear reports, build custom software, automate repetitive work with AI, and keep your IT running.',
  cta: 'Get a Free Consultation',
  secondary: 'Explore our services',
  stackLabel: 'CONNECTS WITH THE TOOLS YOU ALREADY USE',
  moreLabel: 'Stripe, HubSpot, Jira & more',
}

/* The four steps — used on Home, How It Works, and in the hero diagram */
export const STEPS = [
  {
    code: '01',
    title: 'Connect',
    text: 'Link your store, billing, CRM, project tools and ad accounts with secure, read-only access. Add your costs once.',
    you: 'Give read-only access and share your costs (products, salaries or tools).',
    we: ['Connect each platform', 'Pull past and new orders', 'Check nothing is missing'],
  },
  {
    code: '02',
    title: 'Refine',
    text: 'We clean messy exports, remove duplicates, match records across platforms and apply one set of rules.',
    you: 'Nothing. This is the heavy lifting we do for you.',
    we: ['Remove duplicates', 'Match products, customers & projects', 'Subtract every cost'],
  },
  {
    code: '03',
    title: 'Report',
    text: 'Get a report for each platform and one combined view, with a plain-language AI summary of what changed and why.',
    you: 'Open your reports, or receive them on a set schedule.',
    we: ['Platform reports', 'Combined view', 'AI summary', 'Regular refresh'],
  },
  {
    code: '04',
    title: 'Grow',
    text: 'See which channel, product, customer or project really makes money, and put your budget where it grows.',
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
  { title: 'Built for Your Industry', text: 'An online brand, a SaaS company and an IT services firm measure success differently. We build for how yours works.' },
]

/* Contact form "What do you need?" — the four services, plus a free data check */
export const ENQUIRY_TYPES = [
  'Data & GenAI Reports',
  'Custom Software Development',
  'AI Automation',
  'IT Services',
  'Free data check',
  'Not sure yet',
]

/* ─────────────────────────────────────────────────────────────
   INDUSTRIES: one object per domain DataDams serves.
   Each one generates: /industries/<slug> page, SEO entry, nav and
   footer links, and an option on the contact form.
   `stage` is shown as a tag. Keep it honest: 'Live' only once
   clients are actually served in that industry.
   Sample KPIs are illustrative and always labelled as sample.
   ───────────────────────────────────────────────────────────── */
export const INDUSTRIES = [
  {
    slug: 'ecommerce',
    name: 'E-commerce',
    stage: 'Live',
    short: 'D2C brands, Shopify stores and marketplace sellers.',
    headline: 'Real profit across *every channel you sell on.*',
    lede: 'Connect your store, marketplaces and ad accounts. DataDams refines the data and shows what is left after returns, fees, shipping, ads and product costs.',
    problem: 'Shopify shows sales. Amazon shows payouts. Meta and Google show ad results. None of them agree, and none of them show what you actually keep.',
    keyMetric: 'Real profit',
    sample: {
      label: 'Sample brand · last 30 days · INR',
      kpis: [['Net sales', '₹46.3L'], ['Real profit', '₹4.58L'], ['Return on ads', '3.1×'], ['Return rate', '11%']],
      ask: 'Why did profit drop on Myntra this month?',
      answer: 'Returns rose to 31% on two kurta sizes, and commission now takes more than the margin on those orders.',
    },
    questions: QUESTIONS,
    reports: REPORTS,
    sources: INTEGRATIONS.map((x) => ({ name: x.name, data: x.domains, tag: x.stage })),
    refine: [
      { title: 'Products matched', text: '"KRT-BLU-M", "krt blu m" and "Kurta Blue M" become one product on every platform.' },
      { title: 'Every cost subtracted', text: 'Returns, commissions, payment fees, shipping and ad spend come off before profit.' },
      { title: 'Pending kept separate', text: 'Money a marketplace has not paid you yet is never mixed into profit.' },
    ],
    audience: AUDIENCE,
    marquee: PLATFORM_MARQUEE,
    placeholder: 'e.g. We sell on Shopify and Amazon and run Meta ads. We want to know our real profit on each platform.',
  },
  {
    slug: 'saas',
    name: 'SaaS',
    stage: 'Early access',
    short: 'Subscription software companies tracking revenue, churn and growth.',
    headline: 'Know your MRR, churn and *what growth really costs.*',
    lede: 'Connect billing, CRM, product analytics and ad accounts. DataDams turns them into one trusted view of recurring revenue, retention and acquisition cost.',
    problem: 'Stripe shows payments. The CRM shows deals. Analytics shows sign-ups. Each counts customers differently, so MRR, churn and CAC change depending on who you ask.',
    keyMetric: 'Net revenue retention',
    sample: {
      label: 'Sample SaaS company · last 30 days · INR',
      kpis: [['MRR', '₹18.6L'], ['Net revenue retention', '104%'], ['Monthly churn', '2.1%'], ['CAC payback', '7.4 mo']],
      ask: 'Which sign-up channel brings customers who stay?',
      answer: 'Customers from search ads churn half as often as those from social ads, so their acquisition cost pays back about three months sooner.',
    },
    questions: [
      { q: 'How did MRR move?', a: 'New, expansion, contraction and churned revenue, month by month.' },
      { q: 'Who is leaving?', a: 'Logo and revenue churn by plan, cohort and customer size.' },
      { q: 'What does a customer cost?', a: 'Ad, sales and marketing spend set against the customers it brought in.' },
      { q: 'Where do trials drop off?', a: 'Sign-up to activation to paid, by channel and plan.' },
      { q: 'Which accounts are at risk?', a: 'Falling usage, failed payments and open tickets, flagged before renewal.' },
      { q: 'Is growth efficient?', a: 'Net revenue retention, payback period and burn against new revenue.' },
    ],
    reports: [
      { title: 'MRR & Revenue Report', text: 'Recurring revenue with new, expansion, contraction and churn shown separately.' },
      { title: 'Churn & Retention Report', text: 'Logo and revenue churn, cohort retention and net revenue retention.' },
      { title: 'Acquisition & CAC Report', text: 'Spend by channel against new customers, CAC and payback period.' },
      { title: 'Trial & Funnel Report', text: 'Sign-up, activation and trial-to-paid conversion by channel and plan.' },
      { title: 'Account Health Report', text: 'Usage, payments and support signals combined into one risk list.' },
      { title: 'Board & Investor Pack', text: 'The SaaS metrics investors ask for, built from one refined set of numbers.' },
    ],
    sources: [
      { name: 'Stripe, Razorpay & Chargebee', data: 'Subscriptions, invoices, refunds, failed payments and plan changes', tag: 'Billing' },
      { name: 'HubSpot, Salesforce & Zoho CRM', data: 'Deals, pipeline stages, owners and closed revenue', tag: 'CRM' },
      { name: 'Google Analytics, Mixpanel & PostHog', data: 'Sign-ups, activation events and feature usage', tag: 'Product' },
      { name: 'Google, Meta & LinkedIn Ads', data: 'Campaign spend, clicks and the sign-ups they drove', tag: 'Ads' },
      { name: 'Intercom, Zendesk & Freshdesk', data: 'Tickets, response times and account conversations', tag: 'Support' },
      { name: 'Your product database', data: 'Accounts, seats and usage, through a read-only replica or export', tag: 'Product' },
    ],
    refine: [
      { title: 'One customer, one record', text: 'A Stripe customer, a CRM company and a product workspace are matched into one account.' },
      { title: 'Revenue normalised', text: 'Annual plans, discounts, taxes and currencies are turned into true monthly recurring revenue.' },
      { title: 'Churn defined once', text: 'Written rules for when a customer counts as churned, paused or downgraded, applied everywhere.' },
    ],
    audience: [
      { title: 'Founders', text: 'You want one trusted MRR and churn number before every board meeting.' },
      { title: 'Growth & marketing teams', text: 'You need to know which channels bring customers who stay and pay back.' },
      { title: 'Customer success teams', text: 'You want to see at-risk accounts early enough to save them.' },
      { title: 'Finance teams', text: 'You need revenue reporting that matches billing, not a spreadsheet estimate.' },
    ],
    marquee: ['Stripe', 'Razorpay', 'Chargebee', 'HubSpot', 'Salesforce', 'Google Analytics', 'Mixpanel', 'Intercom', 'Zendesk', 'LinkedIn Ads'],
    placeholder: 'e.g. We bill through Stripe, track deals in HubSpot and run Google ads. We want one reliable view of MRR, churn and CAC.',
  },
  {
    slug: 'it-services',
    name: 'IT Services',
    stage: 'Early access',
    short: 'Agencies, consultancies and IT service firms that sell time and projects.',
    headline: 'See which projects and clients *actually make money.*',
    lede: 'Connect project tools, timesheets, accounting, CRM and HR. DataDams shows project margin, team utilisation and the revenue that slips through unbilled.',
    problem: 'Hours live in timesheets, invoices in accounting, salaries in HR and deals in the CRM. Nobody can say which project or client is really profitable until the quarter is over.',
    keyMetric: 'Project margin',
    sample: {
      label: 'Sample IT services firm · last 30 days · INR',
      kpis: [['Billable utilisation', '71%'], ['Project margin', '28%'], ['Unbilled hours', '312'], ['Overdue receivables', '₹6.4L']],
      ask: 'Why is the Atlas project losing money?',
      answer: 'It ran 38% over its estimated hours, mostly senior time on change requests that were never billed.',
    },
    questions: [
      { q: 'Which projects make money?', a: 'Revenue against the real cost of every hour spent, by project.' },
      { q: 'Is the team busy on the right work?', a: 'Billable and non-billable utilisation, by person, team and role.' },
      { q: 'What did we forget to bill?', a: 'Logged hours and change requests that never reached an invoice.' },
      { q: 'Who owes us money?', a: 'Invoices, payments received and overdue amounts, by client.' },
      { q: 'What is coming in?', a: 'Pipeline and signed work turned into a revenue and capacity forecast.' },
      { q: 'Which clients are worth it?', a: 'Margin, payment speed and support load for every client.' },
    ],
    reports: [
      { title: 'Project Profitability Report', text: 'Budget, hours, cost and margin for every project, fixed price or time and material.' },
      { title: 'Utilisation Report', text: 'Billable, non-billable and bench time across people and teams.' },
      { title: 'Billing & Leakage Report', text: 'Unbilled hours, write-offs and work done outside the agreed scope.' },
      { title: 'Receivables Report', text: 'Outstanding and overdue invoices with average days to get paid.' },
      { title: 'Pipeline & Forecast Report', text: 'Expected revenue and staffing needs from deals and signed work.' },
      { title: 'Client Profitability Report', text: 'Which clients earn the most once every hour and cost is counted.' },
    ],
    sources: [
      { name: 'Jira, Asana & ClickUp', data: 'Projects, tasks, estimates and change requests', tag: 'Projects' },
      { name: 'Clockify, Harvest & Zoho Projects', data: 'Timesheets, billable flags and hours by person', tag: 'Time' },
      { name: 'Tally, Zoho Books & QuickBooks', data: 'Invoices, payments, receivables and expenses', tag: 'Accounts' },
      { name: 'HubSpot, Salesforce & Zoho CRM', data: 'Deals, proposals, deal values and expected close dates', tag: 'CRM' },
      { name: 'Keka, greytHR & Darwinbox', data: 'Cost per person and team, so every hour carries its real cost', tag: 'People' },
      { name: 'Freshdesk, Zendesk & Jira Service Management', data: 'Tickets, SLA performance and support effort per client', tag: 'Support' },
    ],
    refine: [
      { title: 'Hours matched to work', text: 'Timesheet entries are linked to the right project, client and invoice, even when names differ.' },
      { title: 'Real cost per hour', text: 'Salary and overhead turn each person’s hour into a cost, so margin is real, not estimated.' },
      { title: 'Billing gaps surfaced', text: 'Logged billable work with no matching invoice line is flagged, never silently dropped.' },
    ],
    audience: [
      { title: 'Founders & partners', text: 'You want to know which projects and clients to grow and which to reprice.' },
      { title: 'Delivery & project managers', text: 'You need to see overruns and bench time while there is still time to act.' },
      { title: 'Finance teams', text: 'You want unbilled work and overdue invoices in one place every week.' },
      { title: 'Sales leaders', text: 'You need a forecast that matches what the team can actually deliver.' },
    ],
    marquee: ['Jira', 'Asana', 'ClickUp', 'Clockify', 'Harvest', 'Tally', 'Zoho Books', 'QuickBooks', 'HubSpot', 'Keka'],
    placeholder: 'e.g. We track time in Clockify, invoice from Zoho Books and run projects in Jira. We want project margin and utilisation every week.',
  },
]

export const industryBySlug = (slug) => INDUSTRIES.find((i) => i.slug === slug)

export const INDUSTRY_OPTIONS = [...INDUSTRIES.map((i) => i.name), 'Other']
