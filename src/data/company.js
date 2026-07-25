import { FiCompass, FiBriefcase, FiShield, FiBookOpen, FiHeart, FiDollarSign } from 'react-icons/fi';

export const solutions = [
  {
    icon: FiCompass,
    industry: 'Startups',
    title: 'Move fast without breaking things',
    description: 'Ship your MVP in days, not months, with infrastructure that scales alongside your first thousand users — and your first million.',
    benefits: ['Free tier built for early-stage teams', 'Launch integrations in minutes', 'Scale automatically as you grow'],
  },
  {
    icon: FiBriefcase,
    industry: 'Agencies',
    title: 'Deliver client work, faster',
    description: 'Manage multiple client workspaces from a single dashboard, with white-label options and simple, predictable billing.',
    benefits: ['Unlimited client workspaces', 'White-label reporting', 'Bulk seat management'],
  },
  {
    icon: FiShield,
    industry: 'Enterprise',
    title: 'Security and control at scale',
    description: 'Meet the compliance requirements of the largest organizations without slowing your teams down.',
    benefits: ['SSO, SAML & SCIM', 'Dedicated infrastructure options', 'Custom SLAs and support'],
  },
  {
    icon: FiBookOpen,
    industry: 'Education',
    title: 'Built for classrooms and campuses',
    description: 'Give students and faculty the tools to collaborate, with the administrative controls institutions require.',
    benefits: ['Academic pricing', 'Bulk roster management', 'FERPA-aligned data handling'],
  },
  {
    icon: FiHeart,
    industry: 'Healthcare',
    title: 'Compliant by design',
    description: 'HIPAA-eligible infrastructure and audit-ready logging so your team can focus on patient outcomes.',
    benefits: ['HIPAA-eligible environment', 'Business Associate Agreements', 'Detailed access audit trails'],
  },
  {
    icon: FiDollarSign,
    industry: 'Finance',
    title: 'Built for regulated environments',
    description: 'Meet SOC 2 and PCI requirements with infrastructure your compliance team will actually approve.',
    benefits: ['SOC 2 Type II certified', 'PCI DSS compliant options', 'Immutable audit logs'],
  },
];

export const caseStudies = [
  {
    company: 'Northwind Labs',
    industry: 'Fintech',
    metric: '3.2x',
    metricLabel: 'faster deployment cycles',
    summary: 'Northwind Labs consolidated five internal tools into a single workflow, cutting release time from days to hours.',
  },
  {
    company: 'Lumen Health',
    industry: 'Healthcare',
    metric: '68%',
    metricLabel: 'reduction in manual ops work',
    summary: 'Lumen Health automated patient intake workflows while staying fully HIPAA-compliant across every region they operate in.',
  },
  {
    company: 'Vantage Point',
    industry: 'Logistics',
    metric: '99.99%',
    metricLabel: 'platform uptime maintained',
    summary: 'Vantage Point rebuilt its core billing pipeline on our infrastructure and has not had a single production incident since.',
  },
];

export const team = [
  { name: 'Alexandra Reyes', role: 'Co-founder & CEO' },
  { name: 'David Kim', role: 'Co-founder & CTO' },
  { name: 'Fatima Noor', role: 'VP of Engineering' },
  { name: 'Tom Bergström', role: 'VP of Product' },
  { name: 'Olivia Grant', role: 'Head of Design' },
  { name: 'Ravi Patel', role: 'Head of Customer Success' },
  { name: 'Naomi Clarke', role: 'Head of Marketing' },
  { name: 'Elias Novak', role: 'Head of Sales' },
];

export const timeline = [
  { year: '2019', title: 'Founded', description: 'Started in a small apartment with three engineers and one shared laptop.' },
  { year: '2020', title: 'First 100 customers', description: 'Reached our first hundred paying customers, entirely through word of mouth.' },
  { year: '2021', title: 'Series A', description: 'Raised $18M to build out the core platform and grow the founding team.' },
  { year: '2023', title: 'SOC 2 certified', description: 'Achieved SOC 2 Type II certification, unlocking enterprise adoption.' },
  { year: '2025', title: '12,000+ companies', description: 'Crossed twelve thousand companies running critical workflows on our platform.' },
];

export const openPositions = [
  { title: 'Senior Backend Engineer', department: 'Engineering', location: 'Remote' },
  { title: 'Product Designer', department: 'Design', location: 'San Francisco, CA' },
  { title: 'Developer Advocate', department: 'Marketing', location: 'Remote' },
  { title: 'Enterprise Account Executive', department: 'Sales', location: 'New York, NY' },
  { title: 'Customer Success Manager', department: 'Support', location: 'Remote' },
  { title: 'Site Reliability Engineer', department: 'Engineering', location: 'Remote' },
];

export const blogPosts = [
  {
    slug: 'building-reliable-automation',
    category: 'Engineering',
    title: 'Building automation you can trust in production',
    excerpt: 'How we designed retry logic and idempotency guarantees into every workflow trigger, and what it taught us about reliability.',
    date: 'June 12, 2026',
    readTime: '7 min read',
    featured: true,
  },
  {
    slug: 'scaling-to-12000-companies',
    category: 'Company',
    title: 'What we learned scaling to 12,000 companies',
    excerpt: 'Lessons from four years of growth, including the mistakes we made and the architecture decisions that paid off.',
    date: 'May 28, 2026',
    readTime: '9 min read',
  },
  {
    slug: 'designing-the-new-dashboard',
    category: 'Design',
    title: 'Designing the new analytics dashboard',
    excerpt: 'A behind-the-scenes look at how our design team approached information density and real-time data.',
    date: 'May 14, 2026',
    readTime: '5 min read',
  },
  {
    slug: 'soc2-type-ii-journey',
    category: 'Security',
    title: 'Our journey to SOC 2 Type II certification',
    excerpt: 'What the audit process actually looks like, and how we prepared our infrastructure and processes.',
    date: 'April 30, 2026',
    readTime: '6 min read',
  },
  {
    slug: 'api-v3-launch',
    category: 'Product',
    title: 'Announcing API v3: faster, typed, and simpler',
    excerpt: 'A complete rewrite of our public API with stronger typing, better pagination, and 40% lower latency.',
    date: 'April 9, 2026',
    readTime: '4 min read',
  },
  {
    slug: 'remote-team-playbook',
    category: 'Company',
    title: 'Our playbook for running a fully remote team',
    excerpt: 'The tools, rituals, and communication norms that keep a 90-person distributed team aligned.',
    date: 'March 22, 2026',
    readTime: '8 min read',
  },
];

export const blogCategories = ['All', 'Engineering', 'Product', 'Design', 'Security', 'Company'];
