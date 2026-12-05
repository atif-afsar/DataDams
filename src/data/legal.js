// ─────────────────────────────────────────────────────────────
// Legal pages. Written for an India-based IT services company.
// Have them reviewed by a lawyer before relying on them, and add
// your registered company name, address and GSTIN in COMPANY_DETAILS
// once available (they are shown on every legal page when set).
// ─────────────────────────────────────────────────────────────
import { CONTACT_EMAIL } from './content.js'

export const LEGAL_UPDATED = '5 December 2026'

/* Fill these in when available. Empty values are simply not shown. */
export const COMPANY_DETAILS = {
  legalName: '', // e.g. 'DataDams Technologies Private Limited'
  address: '',
  gstin: '',
}

export const LEGAL = {
  privacy: {
    title: 'Privacy Policy',
    intro: `This Privacy Policy explains what personal data DataDams (“DataDams”, “we”, “us”) collects through this website and while providing our services, why we collect it, and the choices you have. It is written to meet India’s Digital Personal Data Protection Act, 2023 and is informed by the GDPR for visitors outside India.`,
    sections: [
      ['Information we collect', [
        'Details you give us: your name, work email, company, industry, phone number (if shared) and the message you send through our contact form or by email.',
        'Website usage data: basic technical information such as browser type, device, pages visited and approximate location, collected through essential cookies and, only with your consent, analytics cookies.',
        'Client data: when you use our services, we process the business data you authorise us to access (for example orders, invoices, ad spend or project records). We process this only on your instructions.',
      ]],
      ['How we use it', [
        'To reply to your enquiry, prepare proposals and provide the services you ask for.',
        'To build your reports, software and automations, and to support and improve them.',
        'To send service-related messages. We will only send marketing emails if you agree, and every email has a way to opt out.',
        'To keep our website and services secure, and to meet legal obligations.',
      ]],
      ['Client data and AI', [
        'Data from your connected tools is used only to deliver your services. It is never sold, never shared with other clients, and never used to train public AI models.',
        'Where we use third-party AI models to generate summaries or automations, we use providers whose business terms do not allow them to train on your data, and we send only the data needed for the task.',
      ]],
      ['Sharing', [
        'We do not sell personal data. We share it only with trusted service providers who help us run our business (such as hosting, email and cloud providers), under contracts that require them to protect it, or where the law requires us to.',
      ]],
      ['Storage and security', [
        'Data is stored on secure servers with encryption, access controls and regular backups. Access credentials for your tools are stored encrypted. Each client’s data is kept separate.',
        'No system is perfectly secure, but we take reasonable technical and organisational steps to protect your data and will tell you promptly if a breach affects you.',
      ]],
      ['How long we keep it', [
        'Enquiry details are kept for as long as needed to respond and follow up, and for up to 24 months afterwards unless you ask us to delete them.',
        'Client data is kept for the length of our engagement and deleted or returned within 30 days after it ends, unless the law requires us to keep it longer.',
      ]],
      ['Your rights', [
        'You can ask to access, correct, update or delete your personal data, withdraw your consent, or nominate someone to exercise these rights on your behalf. To do so, email us. We respond within 30 days.',
        'If you are not satisfied with our response, you may complain to the Data Protection Board of India or your local data protection authority.',
      ]],
      ['Children', ['Our website and services are meant for businesses and are not directed at children under 18.']],
      ['Changes', ['We may update this policy. The date at the top shows the latest version. Significant changes will be highlighted on this page.']],
      ['Grievance officer', [`For any privacy question or complaint, contact our Grievance Officer at ${CONTACT_EMAIL}.`]],
    ],
  },

  terms: {
    title: 'Terms & Conditions',
    intro: 'These Terms & Conditions apply to your use of the DataDams website and to the services DataDams provides. By using the website or engaging our services, you agree to these terms. A signed proposal, statement of work or service agreement for a specific project takes priority over these terms where they differ.',
    sections: [
      ['Our services', [
        'DataDams provides Data & GenAI Reports, Custom Software Development, AI Automation and IT Services. The exact scope, deliverables, timeline and fees for each engagement are set out in a written proposal or statement of work (“SOW”) accepted by both parties.',
      ]],
      ['Your responsibilities', [
        'You agree to give accurate information, timely feedback and the access (accounts, data, content) we reasonably need to deliver the work.',
        'You confirm you have the right to share any data, content or credentials you give us, and that your use of our services complies with applicable law.',
        'Delays caused by missing information, access or approvals may change the timeline and, where agreed in the SOW, the cost.',
      ]],
      ['Fees and payment', [
        'Fees, payment milestones and currency are stated in the proposal or SOW. Unless stated otherwise, invoices are payable within 15 days of issue. Taxes such as GST are added as applicable.',
        'Subscriptions (for example reports, hosting or maintenance) are billed in advance for each billing period.',
        'We may pause work or services if an invoice remains unpaid for more than 15 days after its due date, after giving you notice.',
      ]],
      ['Changes to scope', [
        'Requests outside the agreed scope are handled as change requests. We will tell you the effect on time and cost and proceed only after your written approval.',
      ]],
      ['Intellectual property', [
        'Once you have paid in full for a project, you own the custom code, designs and deliverables created specifically for you.',
        'DataDams keeps ownership of its pre-existing tools, libraries, frameworks, report templates and know-how, and grants you a non-exclusive, perpetual licence to use any of them included in your deliverables.',
        'Our hosted reporting platform remains the property of DataDams. You receive a right to use it for the duration of your subscription. Your data always remains yours.',
      ]],
      ['Confidentiality', [
        'Both parties will keep each other’s non-public business information confidential and use it only for the engagement. This obligation continues for three years after the engagement ends. We are happy to sign a separate non-disclosure agreement.',
      ]],
      ['Third-party platforms', [
        'Our services often connect to third-party platforms (such as Shopify, Amazon, Stripe, cloud providers or AI model providers). We are not responsible for their availability, changes to their APIs, or their terms, which you must also follow.',
      ]],
      ['AI-generated output', [
        'AI summaries, answers and automations are designed to help, not to replace professional judgement. Please review important outputs before acting on them, especially financial, legal or tax decisions.',
      ]],
      ['Warranty and support', [
        'We will perform our services with reasonable skill and care. Software deliverables include a warranty period (stated in the SOW, 30 days by default) during which we fix defects against the agreed scope at no extra cost.',
        'Except as stated above, services are provided “as is” without other warranties to the extent permitted by law.',
      ]],
      ['Limitation of liability', [
        'Neither party is liable for indirect or consequential losses, such as loss of profit, revenue or data. Our total liability for any claim relating to an engagement is limited to the fees you paid for that engagement in the 12 months before the claim.',
      ]],
      ['Termination', [
        'Either party may end an engagement with 30 days’ written notice, unless the SOW states otherwise. You pay for work completed and costs committed up to the end date. See our Refund & Cancellation Policy for details.',
      ]],
      ['Website use', [
        'You may not misuse this website, attempt to gain unauthorised access, or copy its content for commercial use without permission. Sample figures, dashboards and examples on this website are illustrations, not real client results.',
      ]],
      ['Governing law', [
        'These terms are governed by the laws of India. Both parties will first try to resolve any dispute through good-faith discussion. Any unresolved dispute will be subject to the jurisdiction of the competent courts in India.',
      ]],
      ['Contact', [`Questions about these terms: ${CONTACT_EMAIL}.`]],
    ],
  },

  cookies: {
    title: 'Cookie Policy',
    intro: 'This Cookie Policy explains how the DataDams website uses cookies and similar technologies.',
    sections: [
      ['What cookies are', ['Cookies are small text files stored in your browser. They help a website work and remember your preferences.']],
      ['Essential cookies', ['Needed for the website to work, for example to load pages securely and remember your cookie choice. These cannot be switched off.']],
      ['Analytics cookies', ['Used only with your consent, to understand how many people visit and which pages are useful. The data is aggregated and does not identify you personally.']],
      ['Marketing cookies', ['We do not currently use advertising or cross-site tracking cookies. If this changes, we will ask for your consent first and update this policy.']],
      ['Managing cookies', ['You can block or delete cookies in your browser settings at any time. Blocking essential cookies may stop parts of the website from working.']],
      ['Contact', [`Questions about cookies: ${CONTACT_EMAIL}.`]],
    ],
  },

  refund: {
    title: 'Refund & Cancellation Policy',
    intro: 'We want every client to be confident when they start working with us. This policy explains how cancellations and refunds work for each type of service. A signed proposal or SOW takes priority where it states different terms.',
    sections: [
      ['Free data check and consultations', ['Our free data check and first consultation are free of charge. Nothing is billed and nothing needs to be cancelled.']],
      ['Project-based work (fixed price)', [
        'Projects are billed in milestones. You may cancel a project at any time with written notice.',
        'Payments for milestones already delivered or in progress are non-refundable, because that work has been done. Any advance paid for milestones that have not started is refunded in full.',
        'If you cancel before any work starts, any advance paid is refunded, minus costs already committed on your behalf (such as third-party licences or domains), which we will show you.',
      ]],
      ['Monthly subscriptions (reports, hosting, maintenance)', [
        'You can cancel a subscription with 30 days’ notice by email. Service continues until the end of the notice period.',
        'Fees for the current billing period are not refunded, and no further charges are made after cancellation takes effect.',
      ]],
      ['Dedicated team', [
        'Dedicated team engagements can be ended with 30 days’ notice. You pay for the time worked up to the end of the notice period.',
      ]],
      ['If we cannot deliver', [
        'If we are unable to deliver an agreed milestone, we will refund the amount paid for that milestone in full.',
      ]],
      ['Third-party costs', [
        'Fees paid to third parties on your behalf (such as cloud hosting, software licences, domains, AI usage or app store fees) follow those providers’ own refund policies.',
      ]],
      ['How refunds are paid', [
        `To request a cancellation or refund, email ${CONTACT_EMAIL} with your invoice number. Approved refunds are paid to the original payment method within 7–10 working days.`,
      ]],
    ],
  },

  disclaimer: {
    title: 'Disclaimer',
    intro: 'Please read this disclaimer before relying on information on the DataDams website.',
    sections: [
      ['General information', ['Content on this website is for general information about our services. It is not financial, legal, tax or investment advice.']],
      ['Sample data', ['All dashboards, reports, figures and AI answers shown on this website use sample data created for illustration. They are not real client data or results, and do not promise any particular outcome.']],
      ['Third-party names', ['Names such as Shopify, Amazon, Flipkart, Myntra, Meta, Google, Stripe, HubSpot, Jira and others are trademarks of their respective owners. They are used only to describe tools we can connect to, and do not imply endorsement or partnership unless stated.']],
      ['External links', ['This website may link to other websites. We are not responsible for their content or privacy practices.']],
      ['Accuracy', ['We try to keep this website accurate and up to date, but we do not guarantee that all information is complete or current. Services and features may change.']],
      ['Contact', [`Questions about this disclaimer: ${CONTACT_EMAIL}.`]],
    ],
  },
}

export const LEGAL_LINKS = [
  { kind: 'privacy', to: '/privacy', label: 'Privacy Policy' },
  { kind: 'terms', to: '/terms', label: 'Terms & Conditions' },
  { kind: 'refund', to: '/refund-policy', label: 'Refund & Cancellation' },
  { kind: 'cookies', to: '/cookies', label: 'Cookie Policy' },
  { kind: 'disclaimer', to: '/disclaimer', label: 'Disclaimer' },
]
