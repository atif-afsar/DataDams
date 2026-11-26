// ─────────────────────────────────────────────────────────────
// All website copy lives here.
// Source material: developer handoff, SaaS blueprint, partner deck, HTML drafts.
// House rules: plain words, short sentences, no invented clients, results,
// testimonials or certifications. Sample numbers are always labelled.
// ─────────────────────────────────────────────────────────────

export const CONTACT_EMAIL = 'hello@datadams.com' // TODO: replace once the domain + inbox exist

export const NAV = [
  { to: '/services', label: 'Services' },
  { to: '/solutions', label: 'Commerce' },
  { to: '/product', label: 'Product' },
  { to: '/about', label: 'About' },
]

export const HERO = {
  eyebrow: 'Data engineering · Analytics · AI',
  title: ['Turn', 'data', 'into'],
  accent: 'growth.',
  sub: 'Your sales, ads, payments and shipping data live in a dozen tools that never agree. We bring them together, make every number reconcile, and put the answers one question away.',
  primary: 'Book a free data audit',
  secondary: 'See how it works',
}

export const STATEMENT =
  'Shopify says one number. Amazon says another. Your ad dashboard says a third. So which one do you run the business on? We build the one you can trust.'

export const TECH = ['Azure', 'AWS', 'Google Cloud', 'Snowflake', 'Databricks', 'Microsoft Fabric', 'Power BI', 'dbt', 'Python', 'PostgreSQL', 'Airflow', 'FastAPI']

export const SOURCES = [
  { name: 'Shopify', color: '#5E8E3E' },
  { name: 'Amazon', color: '#E88A00' },
  { name: 'Flipkart', color: '#2874F0' },
  { name: 'Myntra', color: '#C2185B' },
  { name: 'Meta Ads', color: '#0866FF' },
  { name: 'Google Ads', color: '#EA4335' },
  { name: 'Razorpay', color: '#3395FF' },
  { name: 'Shiprocket', color: '#7B61FF' },
]

export const STORY = [
  {
    key: 'connect',
    label: 'Connect',
    title: 'Every source, one pipe.',
    text: 'We plug into the platforms you sell and advertise on, through official APIs or simple file uploads. No copy-pasting. No Monday-morning exports.',
  },
  {
    key: 'unify',
    label: 'Unify',
    title: 'One version of the truth.',
    text: 'Dates, SKUs, currencies and channels are cleaned and matched. Orders meet payouts. Ad spend meets revenue. Duplicates disappear.',
  },
  {
    key: 'report',
    label: 'Report',
    title: 'Numbers that match your books.',
    text: 'Dashboards for profit, repeat customers, returns and stock, checked against your own accounts before anyone relies on them.',
  },
  {
    key: 'predict',
    label: 'Ask',
    title: 'Ask a question. Get an answer, with receipts.',
    text: 'Plain-language answers drawn only from your data. Every reply shows the period, the definition and the source behind it.',
  },
]

export const SERVICES = [
  {
    id: 'data-engineering',
    title: 'Data Engineering',
    line: 'Pipelines that run on time. Warehouses that scale.',
    body: 'We design and build the foundations your reporting depends on, and move legacy systems without losing a day of history.',
    points: ['ETL / ELT pipelines', 'Warehouse & lakehouse design', 'Migration & modernisation', 'Data quality & governance'],
  },
  {
    id: 'analytics',
    title: 'Business Intelligence',
    line: 'Dashboards people actually open.',
    body: 'We agree the definitions first, model the data properly, then build reports that answer real questions and match your books.',
    points: ['Power BI & Tableau', 'Semantic models & KPIs', 'Metric definitions', 'Scheduled refresh & access control'],
  },
  {
    id: 'ai',
    title: 'AI & LLM Solutions',
    line: 'Ask your data anything. Safely.',
    body: 'Assistants that answer from your governed numbers, never from guesswork. Plus forecasting, churn signals and anomaly alerts.',
    points: ['Chat with your data', 'Agents & copilots', 'RAG applications', 'Forecasts & anomaly alerts'],
  },
  {
    id: 'cloud',
    title: 'Cloud Data Platforms',
    line: 'The right platform, not the priciest one.',
    body: 'Architecture, migration and cost tuning across Azure, AWS and Google Cloud. We add heavy tools only when your scale calls for them.',
    points: ['Azure, AWS & GCP', 'Snowflake & Databricks', 'Microsoft Fabric', 'Cost & performance tuning'],
  },
  {
    id: 'automation',
    title: 'Automation & Consulting',
    line: 'Less manual work. Clearer priorities.',
    body: 'We map where you are, design where you should be, and automate the repetitive work in between.',
    points: ['Data strategy & roadmap', 'Workflow automation', 'Quality monitoring', 'Ongoing platform support'],
  },
  {
    id: 'apps',
    title: 'Custom Apps & Integration',
    line: 'Software shaped around how you work.',
    body: 'Internal tools, client portals and system integrations that fit your process instead of fighting it.',
    points: ['Web apps & portals', 'API integrations', 'Internal tools', 'SaaS development'],
  },
]

export const PRINCIPLES = [
  { title: 'Traceable', text: 'Click any figure and see the rows and the formula behind it.' },
  { title: 'Honest', text: 'Every metric has a written definition. Pending money is shown as pending.' },
  { title: 'Private', text: 'Your data never meets anyone else’s. Enforced in the database, proven by tests.' },
  { title: 'Safe AI', text: 'Read-only. Approved metrics only. Always shows its sources.' },
]

export const MARKETS = [
  { name: 'India', tz: 'Asia/Kolkata', focus: 'D2C & e-commerce brands' },
  { name: 'United States', tz: 'America/New_York', focus: 'Retail, services & startups' },
  { name: 'United Kingdom', tz: 'Europe/London', focus: 'Online brands & agencies' },
  { name: 'UAE', tz: 'Asia/Dubai', focus: 'Sellers & trading groups' },
]

export const START = [
  { title: 'Free data audit', text: 'A short call and a look at your tools. You get a written list of gaps and quick wins.' },
  { title: 'Fixed-scope build', text: 'Scope and price agreed up front. Then we build.' },
  { title: 'Checked go-live', text: 'Dashboards are reconciled with your books before anyone relies on them.' },
  { title: 'Monthly improvement', text: 'New sources, new questions, new insight as you grow.' },
]

export const PROCESS = [
  { tag: 'Discover', text: 'Your goals, systems, constraints and what success looks like.' },
  { tag: 'Design', text: 'Architecture, approach and milestones, agreed before we build.' },
  { tag: 'Deliver', text: 'Built, tested and shipped, with regular, plain-English updates.' },
  { tag: 'Improve', text: 'Monitored, tuned and extended as your business changes.' },
]

// ── Commerce Intelligence ──
export const QUESTIONS = [
  'What did we sell?',
  'What was refunded?',
  'What did marketplaces actually pay us?',
  'What did advertising really cost?',
  'What is our true contribution profit?',
  'Which numbers are still pending?',
]

export const MODULES = [
  { title: 'Overview', text: 'Gross and net sales, orders, average order value, trend.' },
  { title: 'Marketing', text: 'Spend, attributed revenue, ROAS and CAC where the data allows.' },
  { title: 'Payments', text: 'Collected, refunded, fees and settlement reconciliation.' },
  { title: 'Returns', text: 'Return rate, RTO, delivery status and shipping cost.' },
  { title: 'Products', text: 'Units, discounting and contribution once costs are added.' },
  { title: 'Data health', text: 'Last sync, failed connections and missing periods, in plain view.' },
]

export const USE_CASES = [
  { title: 'Real profit by channel', text: 'After returns, marketplace fees, shipping and ads. Find the channel quietly losing money.' },
  { title: 'Payout reconciliation', text: 'Match every order to its settlement. See mismatches and money still in transit.' },
  { title: 'Marketing that pays back', text: 'Meta and Google spend side by side with real sales, not platform-reported conversions.' },
  { title: 'Returns before they hurt', text: 'Return and RTO rates by product, courier and region, early enough to act.' },
]

export const AI_EXAMPLES = [
  'Net sales and orders last month vs the month before?',
  'Which campaigns spent the most with the lowest ROAS?',
  'How many orders were returned or RTO this week?',
  'What was collected, refunded, settled, and what is still open?',
]

// ── Product (future SaaS) ──
export const JOURNEY = [
  { title: 'Create a workspace', text: 'Sign up, invite your team, set roles.' },
  { title: 'Connect sources', text: 'Authorise your store, ads, payments and logistics in a few clicks.' },
  { title: 'Sync automatically', text: 'Scheduled syncs with retries. Status always visible.' },
  { title: 'Confirm definitions', text: 'Agree exactly how “net revenue” is calculated for you.' },
  { title: 'Explore dashboards', text: 'Sales, spend, returns, settlements and margin.' },
  { title: 'Ask the analyst', text: 'Plain-language questions, sourced answers.' },
  { title: 'Get reports', text: 'Scheduled PDF or CSV, straight to your inbox.' },
]

export const INTEGRATIONS = [
  { name: 'Shopify', stage: 'First', domains: 'Orders, products, refunds, customers, discounts' },
  { name: 'Meta Ads', stage: 'First', domains: 'Campaigns, spend, impressions, clicks, conversions' },
  { name: 'Google Ads', stage: 'First', domains: 'Campaigns, spend, clicks, conversions' },
  { name: 'Razorpay', stage: 'First', domains: 'Payments, refunds, fees, settlements' },
  { name: 'Shiprocket', stage: 'Soon', domains: 'Shipments, delivery status, RTO, shipping cost' },
  { name: 'Amazon', stage: 'Next', domains: 'Orders, settlements, returns, fees (subject to API approval)' },
  { name: 'More marketplaces, ERP, CRM', stage: 'Later', domains: 'Prioritised by what customers ask for' },
]

export const SECURITY = [
  { title: 'Isolated workspaces', text: 'Database-level separation, tested on every API, query and export.' },
  { title: 'Encrypted credentials', text: 'Tokens in a secrets vault. Least-privilege access. Rotation built in.' },
  { title: 'Roles & audit trail', text: 'Owner, admin, analyst, viewer. Every sensitive action logged.' },
  { title: 'Read-only AI', text: 'The assistant can never write, delete, or see another customer.' },
]

export const ROADMAP = [
  { phase: 'Discovery', time: '~2 weeks', text: 'Seller interviews, API access, metric definitions.', now: true },
  { phase: 'Pilot', time: '~3–5 weeks', text: 'One client, two or three sources, a profit report they trust.' },
  { phase: 'Foundation', time: '~4–6 weeks', text: 'Sign-up, self-serve connections, isolation, billing.' },
  { phase: 'Paid beta', time: '~4–8 weeks', text: 'Three connectors, dashboards, the AI analyst.' },
]

export const ENQUIRY_TYPES = [
  'Free data audit',
  'Commerce Intelligence demo',
  'Data Engineering',
  'Business Intelligence',
  'AI & LLM Solutions',
  'Cloud Data Platforms',
  'Automation & Consulting',
  'Custom Apps & Integration',
  'Something else',
]
