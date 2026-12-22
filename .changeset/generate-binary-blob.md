---
'fetch-frog': minor
---

`fetch-frog generate` now types binary fields (`format: binary`, or `contentMediaType: application/octet-stream` in OpenAPI 3.1) as `Blob` instead of `string`, so a `File` or `Blob` can be passed without casting. After regenerating, code that casts files to `string` needs to drop the cast.
