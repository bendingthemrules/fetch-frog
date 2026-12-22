---
'fetch-frog': patch
---

`fetch-frog generate` and `fetch-frog convert` now stop with a clear message before doing any work if the output folder doesn't exist, instead of failing with `ENOENT`.
