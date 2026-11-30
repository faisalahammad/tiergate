---
'tiergates': minor
---

Show when a model you route to is deprecated or scheduled for shutdown by its provider. A small tag appears next to the model's name on the Routing page and in the model picker, and the notification bell lists the models a harness still routes to once the shutdown is close or has passed. This is off by default: set `MODEL_DEPRECATIONS_URL` to a catalogue to turn it on. The catalogue is read with a plain GET that sends nothing about your install.
