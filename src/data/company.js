// ─────────────────────────────────────────────────────────────
// Company-level content: what DataDams does (services), how we
// deliver (process), how clients can work with us (engagement),
// why choose us, and FAQs.
//
// WHAT DATADAMS IS, IN ONE LINE (keep every page consistent with it):
//   DataDams is a technology company that helps businesses grow
//   with data, software and AI.
//
// FOUR SERVICES:
//   1. Data & GenAI Reports      (our own reporting product)
//   2. Custom Software Development
//   3. AI Automation
//   4. IT Services
//
// THREE INDUSTRIES WE KNOW BEST (see INDUSTRIES in content.js):
//   E-commerce · SaaS · IT services firms
//
// Content rule: no invented clients, results, testimonials or
// numbers. Sample figures are always labelled as samples.
// ─────────────────────────────────────────────────────────────

export const COMPANY_LINE = 'DataDams is a technology company that helps businesses grow with data, software and AI.'

/* ── The four services ─────────────────────────────────────── */
export const SERVICES = [
  {
    slug: 'data-ai-reports',
    icon: 'chart',
    name: 'Data & GenAI Reports',
    short: 'See your real numbers in one place, with AI that explains them in plain language.',
    headline: 'All your business numbers, *finally in one clear report.*',
    what: 'Your sales, payments, ads, customers and projects are spread across many tools, and none of them agree. We connect those tools, clean and match the data, and give you simple reports for each platform plus one combined view. An AI summary on every report tells you what changed, why it changed, and what to look at next.',
    forWho: 'Online brands, SaaS companies and IT service firms who want trusted numbers without hiring a data team.',
    deliver: [
      { title: 'Platform connections', text: 'Secure, read-only links to your store, marketplaces, billing, CRM, project and ad tools.' },
      { title: 'Clean, matched data', text: 'Duplicates removed, products and customers matched, every cost counted once.' },
      { title: 'Ready-made reports', text: 'Profit, revenue, ad spend, returns, churn, utilisation and more, built for your industry.' },
      { title: 'AI summaries', text: 'A short plain-language note on every report: what moved, why, and what to do next.' },
      { title: 'Ask in plain English', text: 'Ask questions like “Which product lost money last month?” and get an answer from your own data.' },
      { title: 'Scheduled delivery', text: 'Reports refresh automatically and can be sent to your inbox every day, week or month.' },
    ],
    examples: [
      'An online brand sees real profit for Shopify, Amazon and Flipkart side by side, after returns, fees, shipping and ads.',
      'A SaaS founder gets one trusted MRR, churn and CAC number before every board meeting.',
      'An agency sees which projects and clients make money, and which hours were never billed.',
    ],
    outcomes: ['One set of numbers everyone trusts', 'Hours of spreadsheet work removed every week', 'Money leaks found early'],
    cta: 'Get a free data check',
  },
  {
    slug: 'custom-software',
    icon: 'code',
    name: 'Custom Software Development',
    short: 'Web apps, mobile apps, portals and internal tools built around how your business works.',
    headline: 'Software built around *the way you work.*',
    what: 'Off-the-shelf tools rarely fit perfectly. We design and build software made for your exact process: customer-facing web and mobile apps, SaaS products, admin panels, dashboards and the integrations that connect your existing tools. You own the code, and we stay on to support it.',
    forWho: 'Founders building a new product, and businesses that have outgrown spreadsheets or generic software.',
    deliver: [
      { title: 'Web applications', text: 'Fast, secure web apps, customer portals and booking or ordering systems.' },
      { title: 'Mobile apps', text: 'Android and iOS apps built from one codebase, so they cost less to build and maintain.' },
      { title: 'SaaS product development', text: 'From first version (MVP) to a scalable product with sign-up, billing and admin.' },
      { title: 'Internal tools & dashboards', text: 'Admin panels, CRMs, inventory and operations tools that replace messy spreadsheets.' },
      { title: 'E-commerce development', text: 'Custom Shopify apps, storefront features and integrations with marketplaces and logistics.' },
      { title: 'APIs & integrations', text: 'Connect payment gateways, ERPs, CRMs, WhatsApp and other tools so data flows on its own.' },
    ],
    examples: [
      'A D2C brand gets an internal order and returns tool that connects Shopify, its courier and its accounting software.',
      'A founder launches the first version of a SaaS product with sign-up, subscriptions and an admin panel.',
      'A services firm replaces five spreadsheets with one web app for projects, timesheets and invoices.',
    ],
    outcomes: ['Software that fits your process', 'Full ownership of your code', 'Launch in clear, fixed stages'],
    cta: 'Discuss your project',
  },
  {
    slug: 'ai-automation',
    icon: 'bot',
    name: 'AI Automation',
    short: 'AI assistants and automated workflows that take repetitive work off your team.',
    headline: 'Let AI handle the *repetitive work.*',
    what: 'A lot of every team’s day goes into copying data between tools, answering the same questions and preparing the same reports. We find those tasks and automate them with AI and workflow tools: chatbots that answer customers, assistants that read documents, and automations that move data between your systems. A person stays in control wherever a decision matters.',
    forWho: 'Teams spending hours on manual, repeatable work in support, sales, operations or finance.',
    deliver: [
      { title: 'AI chatbots & assistants', text: 'Answer customer and team questions on your website or WhatsApp, trained on your own content.' },
      { title: 'Document processing', text: 'Read invoices, purchase orders, resumes and forms, and put the data where it belongs.' },
      { title: 'Workflow automation', text: 'Connect your tools so orders, leads, tickets and updates move without copy-pasting.' },
      { title: 'AI-written reports', text: 'Daily or weekly summaries of sales, support or projects, written automatically.' },
      { title: 'Lead & email handling', text: 'Sort, qualify and reply to enquiries faster, with drafts your team approves.' },
      { title: 'Custom AI agents', text: 'Assistants that can look things up and take approved actions inside your systems.' },
    ],
    examples: [
      'A support chatbot answers order-status and return questions around the clock, and hands complex cases to a person.',
      'Supplier invoices arriving by email are read automatically and entered into the accounting system for approval.',
      'New leads from the website, ads and WhatsApp are sorted, scored and sent to the right salesperson.',
    ],
    outcomes: ['Faster replies to customers', 'Fewer manual errors', 'Your team freed for higher-value work'],
    cta: 'Find what to automate',
  },
  {
    slug: 'it-services',
    icon: 'server',
    name: 'IT Services',
    short: 'Cloud, hosting, data engineering, maintenance and dedicated developers when you need them.',
    headline: 'Reliable IT, *without the overhead.*',
    what: 'Every growing business needs its websites, servers, data and software to keep running smoothly. We set up and look after your cloud and hosting, build the pipelines that move your data, maintain and improve existing software, and provide dedicated developers who work as part of your team.',
    forWho: 'Businesses without a full in-house tech team, and tech teams that need extra hands.',
    deliver: [
      { title: 'Cloud & hosting', text: 'Set up, migrate and manage servers and cloud accounts on AWS, Google Cloud, Azure or VPS hosting.' },
      { title: 'Data engineering', text: 'Data pipelines and warehouses that collect data from all your tools into one place.' },
      { title: 'Maintenance & support', text: 'Updates, bug fixes, backups, monitoring and improvements for your existing software.' },
      { title: 'Dedicated developers', text: 'Developers, designers or data engineers who work with your team on a monthly basis.' },
      { title: 'Website management', text: 'Speed, security, SEO basics and uptime for your business website or store.' },
      { title: 'Security & access', text: 'Sensible security setup: backups, access control, SSL and safe handling of credentials.' },
    ],
    examples: [
      'A growing brand moves its website and tools to a faster, cheaper server setup with daily backups.',
      'A SaaS team adds two developers for six months to ship its roadmap sooner.',
      'A company gets one data warehouse that every report and dashboard reads from.',
    ],
    outcomes: ['Systems that stay up and stay safe', 'Scale your team up or down monthly', 'One partner for data, software and IT'],
    cta: 'Talk to us about IT',
  },
]

export const serviceBySlug = (slug) => SERVICES.find((s) => s.slug === slug)

/* ── How every project is delivered ───────────────────────── */
export const PROCESS = [
  { code: '01', title: 'Understand', text: 'A free call to understand your business, your tools and the problem you want solved.' },
  { code: '02', title: 'Plan', text: 'A written proposal with scope, timeline and cost, so you know exactly what you will get.' },
  { code: '03', title: 'Build', text: 'We build in short stages and show you working progress every week or two.' },
  { code: '04', title: 'Launch', text: 'We test everything, launch, and train your team to use it.' },
  { code: '05', title: 'Support', text: 'We stay on to fix, improve and grow what we built, as your business grows.' },
]

/* ── Ways to work with us ─────────────────────────────────── */
export const ENGAGEMENT = [
  { title: 'Fixed-price project', text: 'A clear scope, timeline and price agreed up front. Best for a defined app, automation or integration.' },
  { title: 'Monthly subscription', text: 'Your reports, hosting or maintenance delivered every month for a fixed fee. Cancel with notice.' },
  { title: 'Dedicated team', text: 'Developers or data engineers working with you full-time, billed monthly. Scale up or down as needed.' },
]

/* ── Why DataDams ─────────────────────────────────────────── */
export const WHY = [
  { title: 'Data at the core', text: 'Everything we build starts from your data, so software, automations and reports all work from the same numbers.' },
  { title: 'Plain language', text: 'No jargon. You always know what we are building, why, what it costs and when it will be ready.' },
  { title: 'You own it', text: 'Your code, your data and your accounts stay yours. No lock-in.' },
  { title: 'Private by default', text: 'Read-only access wherever possible, encrypted credentials and strict separation between clients.' },
  { title: 'Industry knowledge', text: 'We know how e-commerce, SaaS and IT services businesses measure success, and build for it.' },
  { title: 'Here after launch', text: 'Support and improvements continue after go-live, so nothing is left half-finished.' },
]

/* ── Frequently asked questions ───────────────────────────── */
export const FAQ = [
  { q: 'What does DataDams do?', a: 'We help businesses grow with data, software and AI. We offer four services: Data & GenAI Reports, Custom Software Development, AI Automation, and IT Services. You can use one or combine them.' },
  { q: 'Who do you work with?', a: 'Mostly online brands (e-commerce), SaaS companies and IT service firms, from early-stage startups to established teams. If your business runs on several tools and spreadsheets, we can usually help.' },
  { q: 'What is a “free data check”?', a: 'A short, free review where we look at the tools you use and show you which reports and insights your data can give you. There is no obligation to continue.' },
  { q: 'What is GenAI in your reports?', a: 'Generative AI reads your refined numbers and writes a short summary in plain language: what changed, why, and what to look at next. You can also ask questions about your data in everyday English.' },
  { q: 'Is my data safe with you?', a: 'Yes. We use read-only access wherever possible, store credentials encrypted, keep each client’s data separate, and never sell or share your data. You can disconnect any tool at any time.' },
  { q: 'Do I own the software you build?', a: 'Yes. Once the project is paid for, the source code and all project files belong to you.' },
  { q: 'How much does a project cost?', a: 'It depends on scope. After a free discovery call we send a written proposal with a fixed price or a monthly fee, so there are no surprises.' },
  { q: 'How long does a project take?', a: 'Small automations and reports can be ready in a few weeks. Larger apps are built in stages, with a working version shown every one to two weeks.' },
  { q: 'Do you provide support after launch?', a: 'Yes. Every project includes a support period, and we offer monthly maintenance plans after that.' },
  { q: 'How do I get started?', a: 'Fill in the contact form or email info@datadams.in. We reply within one working day to set up a short call.' },
]
