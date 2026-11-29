export const SELF_HOSTING_GUIDE_URL =
  'https://github.com/faisalahammad/tiergates/blob/main/docs/self-hosting.md';

// `free` is the plan id of a tenant without a subscription. Since the Cloud Free
// plan ended on 2026-11-02 that row sells self-hosting, where the free gateway lives.
export const freeFeatures = [
  'Unlimited routed requests',
  'All providers, including local models',
  'Autofix, routing rules and fallbacks',
  'Your data stays on your machine',
  'Community support on GitHub',
];

export const proFeatures = [
  'Hosted for you, ready in a minute',
  'Updates land the same day we ship them',
  'Servers, database and uptime handled by us',
  'Unlimited routed requests',
  '365 days of dashboard history',
  'Support from the team (platform issues, billing)',
];

export const enterpriseFeatures = [
  'Multiple seats and team management',
  'SSO / SAML',
  'Audit logs',
  'Custom retention',
  'Uptime SLA',
  'SOC 2 Type II and ISO 27001',
  'HIPAA and custom BAAs',
  'Custom guardrails',
  'Dedicated support (Slack and email)',
];

/** Shown when Stripe returns no price, so the Cloud card never reads "Pro" alone. */
export const FALLBACK_PRO_PRICE = '$19';

export type PlanId = 'free' | 'pro' | 'enterprise';
