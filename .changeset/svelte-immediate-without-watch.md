---
'@fetch-frog/svelte': patch
---

`createReactiveApi` now fetches on creation with `watch: false`. Previously it stayed in `status: 'loading'` without sending a request until it was awaited or refreshed.
