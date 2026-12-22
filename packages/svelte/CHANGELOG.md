# @fetch-frog/svelte

## 0.2.0

### Minor Changes

- 7dcd147: Re-export `createFetchClient`, the body serializers, `containsFileOrBlob` and the `Extract*` type helpers from `fetch-frog`, so it's no longer needed as a direct dependency.

### Patch Changes

- ec75cec: `createReactiveApi` no longer gets stuck in `status: 'loading'` when the request function throws or rejects: the error is now stored in `error` with `status: 'error'`, and awaiting the API resolves with that state instead of rejecting. A slow older response can no longer overwrite a newer one, and `refresh()` resolves once the newest request has settled. The published package no longer includes the demo petstore types and test helpers.
- 2e3f7b5: Treat responses with a falsy body (204 No Content, `0`, `false`, `''`) as successful. They were previously reported as `status: 'error'` with `error: null`.
- 7dcd147: `createReactiveApi` now fetches on creation with `watch: false`. Previously it stayed in `status: 'loading'` without sending a request until it was awaited or refreshed.
- Updated dependencies [1222d0d]
- Updated dependencies [d85b732]
- Updated dependencies [ee7a362]
- Updated dependencies [97d0984]
- Updated dependencies [ee7a362]
  - fetch-frog@0.3.0

## 0.1.0

### Patch Changes

- a0b3ea1: Bump `fetch-frog` dependency to the stable 0.1.0 release.
- Updated dependencies [17d60db]
- Updated dependencies [00847aa]
  - fetch-frog@0.2.0

## 0.1.0-beta.6

### Patch Changes

- Updated dependencies [17d60db]
- Updated dependencies [00847aa]
  - fetch-frog@0.2.0-beta.0

## 0.1.0-beta.5

### Patch Changes

- a0b3ea1: Bump `fetch-frog` dependency to the stable 0.1.0 release.

## 0.1.0-beta.4

### Patch Changes

- 059c4b4: Bump dependencies to address security advisories, including `defu` to fix a prototype-pollution issue.
- Updated dependencies [059c4b4]
  - fetch-frog@0.1.0-beta.3

## 0.1.0-beta.3

### Patch Changes

- Updated dependencies [5b029d7]
  - fetch-frog@0.1.0-beta.2

## 0.1.0-beta.2

### Patch Changes

- Updated dependencies [b58e18d]
  - fetch-frog@0.1.0-beta.1

## 0.1.0-beta.1

### Minor Changes

- 4e8abe1: - Improve and test Svelte client

### Patch Changes

- Updated dependencies [4e8abe1]
  - fetch-frog@0.1.0-beta.0

## 0.0.2-beta.0

### Patch Changes

- 04529bf: Initial release
- Updated dependencies [04529bf]
  - fetch-frog@0.0.2-beta.0
