---
'tiergates': patch
---

Fix the default image tag in the AWS and GCP deploy templates. They now use `ghcr.io/faisalahammad/tiergates:1` instead of `:6`, which is never published.
