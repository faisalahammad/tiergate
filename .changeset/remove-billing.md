---
'tiergates': minor
---

Remove all billing. TierGates no longer has paid plans, Stripe integration, monthly request limits, billing emails or the Upgrade page, and every dashboard time range is available. The `STRIPE_*` and `PLAN_*` environment variables no longer change request limits or prices, and error `M204` is retired. Existing database tables and columns are kept.

**Before you upgrade an install that charged users:** Stripe keeps renewing subscriptions, and TierGates can no longer manage them or receive webhooks. Cancel or pause every active subscription in Stripe, then delete the webhook endpoint. Installs that never enabled billing need no action.
