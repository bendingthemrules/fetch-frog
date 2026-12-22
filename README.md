<div align="center">
    <center>
        <img width="120" height="120" src="./assets/FetchFrog.png" alt="fetch frog" align="center">
    </center>
</div>

<div align="center">
    <center>
        <h1 align="center"><b>Fetch Frog</b></h1>
    </center>
    <center>
        <p align="center">Type safe API clients from your OpenAPI schemas</p>
    </center>
</div>

Using a framework? Start with its README instead:

- **[Nuxt](./packages/nuxt/README.md)** - reactive, SSR-ready fetching built on `useFetch`
- **[Svelte](./packages/svelte/README.md)** - reactive fetching for Svelte 5 and SvelteKit

## Install

```bash
pnpm add fetch-frog
```

## Usage

Generate types from an OpenAPI 3 or Swagger 2.0 schema. The input can be a file or URL, in JSON or YAML:

```bash
npx fetch-frog generate schema.yaml -o schema.d.ts
```

Then create a client and make a request:

```ts
import { createFetchClient } from "fetch-frog";
import type { paths } from "./schema"; // generated types

const apiClient = createFetchClient<paths>("https://petstore3.swagger.io/api/v3", {});

const { data, error } = await apiClient("/pet/{petId}", {
	path: { petId: 1 },
});
```

Requests are sent with [ofetch](https://github.com/unjs/ofetch), so you can use its options too.

## Sending FormData and other formats

Bodies are sent as JSON by default. Pass a `bodySerializer` to send something else; the `body` stays typed against your schema.

```ts
import { formdataSerializer } from "fetch-frog";

await apiClient("/pet/{petId}/uploadImage", {
	method: "POST",
	path: { petId: 1 },
	body: { additionalMetadata: "frog", file },
	bodySerializer: formdataSerializer,
});
```

See [request body serializers](./packages/fetch-frog/README.md#request-body-serializers) for the other formats, client-wide defaults and custom serializers.

## More

- [CLI reference](./packages/fetch-frog/README.md#cli-tools)
- [Extracting body, response and parameter types](./example/README.md#type-extraction-helpers)
- Adding auth headers in [Nuxt](./packages/nuxt/README.md#composable-wrapper) or [Svelte](./packages/svelte/README.md#usage)

## Credits

- [openapi-ts](https://github.com/openapi-ts/openapi-typescript)
- [enkot/nuxt-open-fetch](https://github.com/enkot/nuxt-open-fetch)
