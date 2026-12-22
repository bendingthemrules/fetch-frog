# @fetch-frog/nuxt

## 0.3.0

### Minor Changes

- 1222d0d: Add a `bodySerializer` option, per request or as a client default, with built-in `formdataSerializer`, `urlencodedSerializer` and `jsonSerializer`. The body stays typed against the schema and is only serialized right before the request is sent. In Nuxt the body is serialized inside a `computed`, so refs inside it still trigger a refetch.

  The serializers skip `undefined`/`null` values (previously sent as the strings `"undefined"`/`"null"`), send dates as ISO strings (previously dropped), and key arrays of objects as `items[0].name` (previously sent as `"[object Object]"`). The deprecated `formdataBodySerializer` now uses the same rules.

  `containsFileOrBlob` is now exported from `fetch-frog` as documented, and `@fetch-frog/nuxt` re-exports the serializers and `containsFileOrBlob`. The core `FetchClient` type drops an unused `PickKeys` type parameter.

- 7dcd147: Re-export `createFetchClient`, the body serializers, `containsFileOrBlob` and the `Extract*` type helpers from `fetch-frog`, so it's no longer needed as a direct dependency.

### Patch Changes

- 7dcd147: Refs are now accepted inside optional objects, such as an optional `query` or `body`. They already worked at runtime but were rejected by the types.
- Updated dependencies [1222d0d]
- Updated dependencies [d85b732]
- Updated dependencies [ee7a362]
- Updated dependencies [97d0984]
- Updated dependencies [ee7a362]
  - fetch-frog@0.3.0

## 0.2.0

### Minor Changes

- 5523235: **Breaking:** the `nuxt` peer dependency is now `^4.6.1`. Nuxt 3 (end-of-life) and Nuxt 4.0–4.6.0 are no longer supported.

  `createUseFetchClient`'s types now use Nuxt's own `PickFrom` and `KeysOf` helpers (exported from `nuxt/app` since Nuxt 4.6.1), so the `data` type always matches what Nuxt's `useFetch` returns. This also fixes a type error with Nuxt 4.6+.

  **Breaking (types):** `data` and `error` from `createUseFetchClient` no longer include `null`, matching Nuxt 4, which uses `undefined` for unset values. `error` is now `ErrorT | undefined` and the default for `data` is `undefined`. Replace checks like `error.value === null` with `!error.value` or `=== undefined`.

### Patch Changes

- fd227ba: Let Nuxt generate `useFetch` cache keys instead of building them by hand. Fixes three bugs: a reactive path param changing one caller's data could overwrite another caller's data, requests with different bodies shared a key, and the caller's `options` object was mutated with a generated `key`. Explicit `key` options are unaffected; auto-generated keys now use Nuxt's format.
- Updated dependencies [17d60db]
- Updated dependencies [00847aa]
  - fetch-frog@0.2.0

## 0.2.0-beta.0

### Minor Changes

- 5523235: **Breaking:** the `nuxt` peer dependency is now `^4.6.1`. Nuxt 3 (end-of-life) and Nuxt 4.0–4.6.0 are no longer supported.

  `createUseFetchClient`'s types now use Nuxt's own `PickFrom` and `KeysOf` helpers (exported from `nuxt/app` since Nuxt 4.6.1), so the `data` type always matches what Nuxt's `useFetch` returns. This also fixes a type error with Nuxt 4.6+.

  **Breaking (types):** `data` and `error` from `createUseFetchClient` no longer include `null`, matching Nuxt 4, which uses `undefined` for unset values. `error` is now `ErrorT | undefined` and the default for `data` is `undefined`. Replace checks like `error.value === null` with `!error.value` or `=== undefined`.

### Patch Changes

- fd227ba: Let Nuxt generate `useFetch` cache keys instead of building them by hand. Fixes three bugs: a reactive path param changing one caller's data could overwrite another caller's data, requests with different bodies shared a key, and the caller's `options` object was mutated with a generated `key`. Explicit `key` options are unaffected; auto-generated keys now use Nuxt's format.
- Updated dependencies [17d60db]
- Updated dependencies [00847aa]
  - fetch-frog@0.2.0-beta.0

## 0.1.0

### Minor Changes

- 4e8abe1: - Fix path parameter replacement not replacing all occurrences
  - Support nested objects in formdata serializer
  - Improve cache key generation
  - Performance optimizations (early null checks, remove toValue calls)
  - Improve and test Svelte client
  - Add Nuxt functionality tests

### Patch Changes

- 059c4b4: Bump dependencies to address security advisories, including `defu` to fix a prototype-pollution issue.
- 5b029d7: Fix `in: header` parameters being surfaced under `header` instead of `headers`.
- 1f543b4: Fix Nuxt 4 type compatibility in `UseFetchClient`: widen the `AsyncData` error type to `ErrorT | null | undefined`. Nuxt 4's `useFetch` resolves the error as `ErrorT | undefined` (Nuxt 3 used `| null`), so the hand-declared `ErrorT | null` return no longer matched the implementation and broke type-checking. Keeps Nuxt 3 + 4 dual-support (`peerDependencies` already allow `^3 || ^4`).
- Updated dependencies [059c4b4]
- Updated dependencies [5b029d7]
- Updated dependencies [4e8abe1]
- Updated dependencies [b58e18d]
  - fetch-frog@0.1.0

## 0.1.0-beta.4

### Patch Changes

- 059c4b4: Bump dependencies to address security advisories, including `defu` to fix a prototype-pollution issue.
- Updated dependencies [059c4b4]
  - fetch-frog@0.1.0-beta.3

## 0.1.0-beta.3

### Patch Changes

- 5b029d7: Fix `in: header` parameters being surfaced under `header` instead of `headers`.
- Updated dependencies [5b029d7]
  - fetch-frog@0.1.0-beta.2

## 0.1.0-beta.2

### Patch Changes

- 1f543b4: Fix Nuxt 4 type compatibility in `UseFetchClient`: widen the `AsyncData` error type to `ErrorT | null | undefined`. Nuxt 4's `useFetch` resolves the error as `ErrorT | undefined` (Nuxt 3 used `| null`), so the hand-declared `ErrorT | null` return no longer matched the implementation and broke type-checking. Keeps Nuxt 3 + 4 dual-support (`peerDependencies` already allow `^3 || ^4`).

## 0.1.0-beta.1

### Patch Changes

- Updated dependencies [b58e18d]
  - fetch-frog@0.1.0-beta.1

## 0.1.0-beta.0

### Minor Changes

- 4e8abe1: - Fix path parameter replacement not replacing all occurrences
  - Support nested objects in formdata serializer
  - Improve cache key generation
  - Performance optimizations (early null checks, remove unnecessary toValue calls)
  - Add functionality tests

### Patch Changes

- Updated dependencies [4e8abe1]
  - fetch-frog@0.1.0-beta.0

## 0.0.2

### Patch Changes

- 04529bf: Initial release
- Updated dependencies [04529bf]
  - fetch-frog@0.0.2

## 0.0.2-beta.0

### Patch Changes

- 04529bf: Initial release
- Updated dependencies [04529bf]
  - fetch-frog@0.0.2-beta.0
