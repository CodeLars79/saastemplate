export const testimonials = [
  {
    quote: 'We replaced four separate tools with this in a single quarter. Our engineering team ships twice as fast now that automation just works.',
    name: 'Sarah Chen',
    role: 'VP of Engineering',
    company: 'Northwind Labs',
    rating: 5,
  },
  {
    quote: 'The onboarding took an afternoon, not a month. Every integration we needed was already there, and the ones that weren\u2019t took minutes to build.',
    name: 'Marcus Owusu',
    role: 'Head of Product',
    company: 'Fieldstone',
    rating: 5,
  },
  {
    quote: 'Support response times are the fastest we\u2019ve seen from any vendor at this scale. It genuinely feels like an extension of our own team.',
    name: 'Priya Raman',
    role: 'CTO',
    company: 'Lumen Health',
    rating: 5,
  },
  {
    quote: 'We moved our entire billing pipeline over and haven\u2019t had a single incident in eight months. The reliability speaks for itself.',
    name: 'Diego Alvarez',
    role: 'Director of Platform',
    company: 'Vantage Point',
    rating: 5,
  },
  {
    quote: 'Analytics that used to take our data team a week to compile now update in real time. It changed how fast we can make decisions.',
    name: 'Emily Zhao',
    role: 'Head of Data',
    company: 'Circuit & Co.',
    rating: 5,
  },
  {
    quote: 'The API is the cleanest we have integrated with in years. Documentation matched the code on the first try, every time.',
    name: 'James Whitfield',
    role: 'Staff Engineer',
    company: 'Orbital',
    rating: 5,
  },
];

export const trustedByLogos = [
  'Northwind Labs', 'Fieldstone', 'Lumen Health', 'Vantage Point', 'Circuit & Co.', 'Orbital', 'Meridian', 'Anchorpoint',
];

export const integrations = [
  { name: 'Slack' }, { name: 'GitHub' }, { name: 'Google Workspace' }, { name: 'Notion' },
  { name: 'Figma' }, { name: 'Zapier' }, { name: 'Stripe' }, { name: 'Salesforce' },
  { name: 'HubSpot' }, { name: 'Linear' }, { name: 'Jira' }, { name: 'Zoom' },
];

export const stats = [
  { value: '99.99%', label: 'Uptime SLA' },
  { value: '12,000+', label: 'Companies onboard' },
  { value: '4.8M', label: 'Workflows run daily' },
  { value: '<100ms', label: 'Median response time' },
];

export const faqs = [
  {
    question: 'Can I try the product before committing to a paid plan?',
    answer: 'Yes. Every paid plan starts with a 14-day free trial, no credit card required. You can also stay on the Starter plan indefinitely at no cost.',
  },
  {
    question: 'What happens if I exceed my monthly API request limit?',
    answer: 'We\u2019ll notify you as you approach your limit. Requests beyond your plan\u2019s allowance are billed at a small per-request overage rate rather than being blocked outright.',
  },
  {
    question: 'Do you offer discounts for nonprofits or startups?',
    answer: 'Yes, qualifying nonprofits and early-stage startups can receive up to 50% off Professional plans. Reach out to our sales team with details about your organization.',
  },
  {
    question: 'Is my data encrypted?',
    answer: 'All data is encrypted in transit with TLS 1.3 and at rest with AES-256. Enterprise plans support customer-managed encryption keys.',
  },
  {
    question: 'Can I export my data if I decide to cancel?',
    answer: 'Absolutely. You can export all of your data at any time in standard formats (CSV, JSON), and we retain it for 30 days after cancellation before deletion.',
  },
  {
    question: 'Do you support single sign-on (SSO)?',
    answer: 'SSO via SAML and OIDC is available on Professional and Enterprise plans, along with SCIM provisioning for automated user management.',
  },
];
