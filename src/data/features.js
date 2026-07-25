import {
  FiZap, FiShield, FiBarChart2, FiLayers, FiGitBranch, FiGlobe,
  FiLock, FiCpu, FiTrendingUp, FiUsers, FiClock, FiCode,
} from 'react-icons/fi';

export const features = [
  {
    icon: FiZap,
    title: 'Real-time automation',
    description: 'Trigger workflows the moment data changes, with zero polling and sub-second latency.',
  },
  {
    icon: FiShield,
    title: 'Enterprise-grade security',
    description: 'SOC 2 Type II certified infrastructure with end-to-end encryption on every request.',
  },
  {
    icon: FiBarChart2,
    title: 'Actionable analytics',
    description: 'Understand usage patterns with dashboards that update live, no exports required.',
  },
  {
    icon: FiLayers,
    title: 'Composable building blocks',
    description: 'Assemble complex flows from simple, reusable primitives that just work together.',
  },
  {
    icon: FiGitBranch,
    title: 'Version-controlled changes',
    description: 'Every deployment is tracked, reversible, and reviewable before it ships.',
  },
  {
    icon: FiGlobe,
    title: 'Global edge network',
    description: 'Serve every request from the nearest of 30+ regions, automatically.',
  },
];

export const detailedFeatures = [
  {
    icon: FiLock,
    eyebrow: 'Security',
    title: 'Security built into every layer',
    description:
      'From encrypted storage to granular access controls, security is not a checkbox — it is the foundation every feature is built on. Role-based permissions, audit logs, and SSO come standard.',
    bullets: ['SOC 2 Type II & ISO 27001', 'SSO with SAML and OIDC', 'Granular role-based access', 'Full audit trail on every action'],
  },
  {
    icon: FiCpu,
    eyebrow: 'Performance',
    title: 'Built for speed, at any scale',
    description:
      'A distributed architecture keeps response times low and throughput high, whether you are sending ten requests a day or ten million. No cold starts, no surprise limits.',
    bullets: ['Sub-100ms median response time', 'Auto-scaling infrastructure', '99.99% uptime SLA', 'Global CDN on every plan'],
  },
  {
    icon: FiTrendingUp,
    eyebrow: 'Automation',
    title: 'Workflows that run themselves',
    description:
      'Design multi-step automations visually, connect them to your existing tools, and let them run in the background while you focus on what matters.',
    bullets: ['Visual workflow builder', 'Conditional branching logic', 'Scheduled and event-based triggers', 'Built-in retry and error handling'],
  },
  {
    icon: FiUsers,
    eyebrow: 'Collaboration',
    title: 'Everyone stays in sync',
    description:
      'Shared workspaces, inline comments, and live presence mean your whole team works from the same source of truth, no matter where they sit.',
    bullets: ['Real-time multiplayer editing', 'Threaded comments and mentions', 'Shared team workspaces', 'Granular sharing permissions'],
  },
  {
    icon: FiClock,
    eyebrow: 'Reliability',
    title: 'Uptime you can build a business on',
    description:
      'Redundant infrastructure across multiple regions means a single failure never becomes your problem. Status is always one click away.',
    bullets: ['Multi-region redundancy', 'Automated failover', 'Public status page', '24/7 infrastructure monitoring'],
  },
  {
    icon: FiCode,
    eyebrow: 'Developer experience',
    title: 'An API your team will enjoy',
    description:
      'Typed SDKs, predictable resources, and thorough documentation make integration a matter of hours, not weeks.',
    bullets: ['REST and GraphQL APIs', 'SDKs for 8 languages', 'Sandboxed test environment', 'Webhooks for every event'],
  },
];
