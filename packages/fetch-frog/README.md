<div align="center">

![fetch frog](./assets/FetchFrog.png)

</div>

<div align="center">
    <center>
        <h1 align="center"><b>Fetch Frog</b></h1>
    </center>
    <center>
        <p align="center">Type safe API clients from your OpenAPI schemas</p>
    </center>
</div>

## Install

```bash
pnpm add fetch-frog
```

## Usage

### Generating types

```bash
npx fetch-frog generate schema.yaml -o schema.d.ts
```

The input can be a file or URL, in JSON or YAML, using OpenAPI 3 or Swagger 2.0. See [CLI tools](#cli-tools) for details.

### Create a fetch client

```ts
import { createFetchClient } from 'fetch-frog';
import type { paths } from './schema'; // generated types

const apiClient = createFetchClient<paths>('https://petstore3.swagger.io/api/v3', {});

const { data, error } = await apiClient('/pet/{petId}', {
	path: { petId: 1 }
});
```

Requests are sent with [ofetch](https://github.com/unjs/ofetch), so you can use its options too.

## Request body serializers

Bodies are sent as JSON by default. Pass a `bodySerializer` to send something else, the `body` stays typed against your schema.

```ts
import { formdataSerializer } from 'fetch-frog';

const { data } = await apiClient('/pet/{petId}/uploadImage', {
	path: { petId: 1 },
	method: 'POST',
	body: { additionalMetadata: 'frog', file },
	bodySerializer: formdataSerializer
});
```

Set it on the client to apply it to every request with a body:

```ts
const apiClient = createFetchClient<paths>(baseUrl, { bodySerializer: formdataSerializer });
```

### Built-in serializers

| Serializer             | Sends             | Content-Type                                          |
| ---------------------- | ----------------- | ----------------------------------------------------- |
| `formdataSerializer`   | `FormData`        | `multipart/form-data` (set by `fetch`, with boundary) |
| `urlencodedSerializer` | `URLSearchParams` | `application/x-www-form-urlencoded`                   |
| `jsonSerializer`       | JSON string       | `application/json`                                    |

`jsonSerializer` is only needed to override a client-wide serializer for a single request.

`formdataSerializer` and `urlencodedSerializer` flatten objects the same way:

| Body                        | Keys                          |
| --------------------------- | ----------------------------- |
| `{ user: { name: 'a' } }`   | `user.name=a`                 |
| `{ tags: ['a', 'b'] }`      | `tags=a`, `tags=b`            |
| `{ items: [{ id: 1 }] }`    | `items[0].id=1`               |
| `{ at: new Date(0) }`       | `at=1970-01-01T00:00:00.000Z` |
| `undefined` / `null` values | skipped                       |

`formdataSerializer` sends Files and Blobs as is; `urlencodedSerializer` throws on them.

### Custom serializers

A serializer is any function that turns the typed body into something `fetch` can send:

```ts
await apiClient('/pet', {
	method: 'POST',
	body: { name: 'frog', photoUrls: [] },
	bodySerializer: (body) => new URLSearchParams({ name: body.name })
});
```

### Detecting files

`containsFileOrBlob` checks whether a body contains a `File` or `Blob`, for example to pick a serializer:

```ts
import { containsFileOrBlob, formdataSerializer, jsonSerializer } from 'fetch-frog';

await apiClient('/user/avatar', {
	method: 'POST',
	body,
	bodySerializer: containsFileOrBlob(body) ? formdataSerializer : jsonSerializer
});
```

> `formdataBodySerializer(body)` is deprecated. Use `bodySerializer: formdataSerializer` instead.

## Type helpers

Use `ExtractBody`, `ExtractResponse`, `ExtractQueryParams` and `ExtractPathParams` to get types from your generated schema:

```ts
import type { ExtractBody } from 'fetch-frog';

type CreatePetBody = ExtractBody<paths, '/pet', 'post'>;
```

See the [type helper examples](https://github.com/bendingthemrules/fetch-frog/tree/main/example#type-extraction-helpers) for the others.

## CLI tools

```bash
fetch-frog <command> <input> -o <output>
```

- `<input>`: file or `http(s)` URL of a JSON or YAML schema
- `-o, --output` (required): output file, relative to the current directory
- `-i, --input`: alternative to passing `<input>` as an argument
- `-h, --help`: show help, also per command (`fetch-frog generate --help`)
- `-v, --version`: show the version number

### `generate`

Generates TypeScript types (`.ts`) with [openapi-typescript](https://openapi-ts.pages.dev). Swagger 2.0 is converted automatically, and binary fields are typed as `Blob`, so you can pass a `File`.

```bash
fetch-frog generate schema.yaml -o schema.d.ts
fetch-frog generate http://127.0.0.1:8000/openapi.json -o schema.d.ts
```

### `convert`

Converts a Swagger 2.0 schema to OpenAPI 3.0.1 (`.json`) with [swagger2openapi](https://github.com/Mermade/oas-kit).

```bash
fetch-frog convert swagger.yaml -o openapi.json
```

### Running from a script

`npm run fetch-frog` doesn't work, because `npm run` only runs scripts from your `package.json`. Add one:

```json
{
	"scripts": {
		"generate:api": "fetch-frog generate schema.yaml -o schema.d.ts"
	}
}
```

Put extra arguments after `--` (`npm run generate:api -- …`), otherwise npm takes flags like `-o` for itself.

## Framework integrations

- **[Nuxt](https://github.com/bendingthemrules/fetch-frog/tree/main/packages/nuxt)** - reactive, SSR-ready fetching built on `useFetch`
- **[Svelte](https://github.com/bendingthemrules/fetch-frog/tree/main/packages/svelte)** - reactive fetching for Svelte 5 and SvelteKit

## Credits

- [openapi-ts](https://github.com/openapi-ts/openapi-typescript)
- [enkot/nuxt-open-fetch](https://github.com/enkot/nuxt-open-fetch)
