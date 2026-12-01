---
"tiergates": patch
---

Raise the default gateway limits so several coding agents can share one install: 100 in-flight requests per tenant (M203, was 10), 1000 requests per minute per tenant (M201, was 200) and 2000 per IP (M202, was 500). The super admin can now change these three limits from Instance settings, without a restart, and the page explains what higher limits cost.
