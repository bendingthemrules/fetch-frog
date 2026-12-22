# fetch-frog

## 0.3.0

### Minor Changes

- 1222d0d: Add a `bodySerializer` option, per request or as a client default, with built-in `formdataSerializer`, `urlencodedSerializer` and `jsonSerializer`. The body stays typed against the schema and is only serialized right before the request is sent. In Nuxt the body is serialized inside a `computed`, so refs inside it still trigger a refetch.

  The serializers skip `undefined`/`null` values (previously sent as the strings `"undefined"`/`"null"`), send dates as ISO strings (previously dropped), and key arrays of objects as `items[0].name` (previously sent as `"[object Object]"`). The deprecated `formdataBodySerializer` now uses the same rules.

  `containsFileOrBlob` is now exported from `fetch-frog` as documented, and `@fetch-frog/nuxt` re-exports the serializers and `containsFileOrBlob`. The core `FetchClient` type drops an unused `PickKeys` type parameter.

- d85b732: The CLI now has `--help` / `-h` / `help` (overall or per command), `--version`, and clearer errors that list the valid commands and point to the help. `-i, --input` now works as an alternative to passing the input as an argument; it was previously accepted but ignored. Progress messages now say which file is read and written, instead of always saying "Converting".
- ee7a362: `fetch-frog generate` now types binary fields (`format: binary`, or `contentMediaType: application/octet-stream` in OpenAPI 3.1) as `Blob` instead of `string`, so a `File` or `Blob` can be passed without casting. After regenerating, code that casts files to `string` needs to drop the cast.

### Patch Changes

- ee7a362: `fetch-frog generate` and `fetch-frog convert` now stop with a clear message before doing any work if the output folder doesn't exist, instead of failing with `ENOENT`.
- 97d0984: The CLI no longer treats Windows paths like `C:/schemas/api.yaml` as URLs; only `http://` and `https://` inputs are fetched. A wrong output extension is now reported before any work starts, with a pointer to the command's help.

## 0.2.0

### Minor Changes

- 17d60db: Replace `yargs-parser` with Node's built-in `util.parseArgs` in the CLI. Unknown flags now throw an error, and Node >= 20 is required.

### Patch Changes

- 00847aa: Declare `typescript` (`^5.0.0 || ^6.0.0`) as a peer dependency. The CLI's code generation (via `openapi-typescript`) uses the TypeScript compiler API, which TypeScript 7 no longer ships, so projects on TypeScript 7 now get a peer warning instead of a runtime crash.

## 0.2.0-beta.0

### Minor Changes

- 17d60db: Replace `yargs-parser` with Node's built-in `util.parseArgs` in the CLI. Unknown flags now throw an error, and Node >= 20 is required.

### Patch Changes

- 00847aa: Declare `typescript` (`^5.0.0 || ^6.0.0`) as a peer dependency. The CLI's code generation (via `openapi-typescript`) uses the TypeScript compiler API, which TypeScript 7 no longer ships, so projects on TypeScript 7 now get a peer warning instead of a runtime crash.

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
- b58e18d: Bump openapi-typescript to v7

## 0.1.0-beta.3

### Patch Changes

- 059c4b4: Bump dependencies to address security advisories, including `defu` to fix a prototype-pollution issue.

## 0.1.0-beta.2

### Patch Changes

- 5b029d7: Fix `in: header` parameters being surfaced under `header` instead of `headers`.

## 0.1.0-beta.1

### Patch Changes

- b58e18d: Bump openapi-typescript to v7

## 0.1.0-beta.0

### Minor Changes

- 4e8abe1: - Fix path parameter replacement not replacing all occurrences
  - Support nested objects in formdata serializer
  - Early null check performance optimization

## 0.0.2

### Patch Changes

- 04529bf: Initial release

## 0.0.2-beta.0

### Patch Changes

- 04529bf: Initial release
