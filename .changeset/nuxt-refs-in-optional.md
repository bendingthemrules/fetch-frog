---
'@fetch-frog/nuxt': patch
---

Refs are now accepted inside optional objects, such as an optional `query` or `body`. They already worked at runtime but were rejected by the types.
