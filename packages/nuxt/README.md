# Fetch Frog Nuxt

Reactive, SSR-ready [fetch-frog](https://github.com/bendingthemrules/fetch-frog) client built on Nuxt's `useFetch`. Requires Nuxt 4.6.1 or later.

## Install

```bash
pnpm add @fetch-frog/nuxt
```

Then generate types from your schema:

```bash
mkdir -p app/types/api
npx fetch-frog generate schema.yaml -o app/types/api/v1.d.ts
```

To run the CLI from a `package.json` script, also install it with `pnpm add -D fetch-frog`.

Everything you need can be imported from `@fetch-frog/nuxt`, including the helpers shown in the [fetch-frog README](https://github.com/bendingthemrules/fetch-frog/tree/main/packages/fetch-frog).

## Usage

```ts
// app/composables/apiClients.ts
import { createUseFetchClient } from '@fetch-frog/nuxt';
import type { paths } from '~/types/api/v1'; // generated types

export const reactiveApiClient = createUseFetchClient<paths>(
	'https://petstore3.swagger.io/api/v3',
	{}
);
```

```ts
// app/pages/index.vue
import { reactiveApiClient } from '~/composables/apiClients';

const { data } = await reactiveApiClient('/pet/{petId}', {
	path: { petId: 1 }
});
```

## One-off requests

For requests in event handlers, such as submitting a form, use the basic client. It returns plain data instead of refs:

```ts
import { createFetchClient } from '@fetch-frog/nuxt';
import type { paths } from '~/types/api/v1';

const apiClient = createFetchClient<paths>('https://petstore3.swagger.io/api/v3', {});

async function onSubmit() {
	const { data, error } = await apiClient('/pet', {
		method: 'POST',
		body: { name: 'frog', photoUrls: [] }
	});
}
```

## Sending FormData and other formats

Pass a `bodySerializer` to send something other than JSON. The body can contain refs; changing one sends the request again.

```ts
import { formdataSerializer } from '@fetch-frog/nuxt';

const name = ref('frog');

const { data } = await reactiveApiClient('/pet/{petId}/uploadImage', {
	method: 'POST',
	path: { petId: 1 },
	body: { additionalMetadata: name, file },
	bodySerializer: formdataSerializer
});
```

Set a default with `createUseFetchClient(baseUrl, { bodySerializer })`. See the [fetch-frog README](https://github.com/bendingthemrules/fetch-frog/tree/main/packages/fetch-frog#request-body-serializers) for the other serializers and key formats.

## Composable wrapper

To use runtime config, a store or a plugin in your defaults, create the client inside a composable, because those aren't available at module level.

```ts
// app/composables/apiClients.ts
import { createUseFetchClient } from '@fetch-frog/nuxt';
import type { paths } from '~/types/api/v1';

export function createApiClient() {
	const { user } = useNuxtApp().$auth;
	const baseUrl = `${useRuntimeConfig().public.apiUrl}/api/v1`;

	return createUseFetchClient<paths>(baseUrl, {
		onRequest: ({ options }) => {
			const headers = new Headers(options.headers);

			if (user.value) {
				headers.set('Authorization', `Bearer ${user.value.accessToken}`);
			}

			options.headers = headers;
		}
	});
}
```

```ts
// app/pages/index.vue
import { createApiClient } from '~/composables/apiClients';

const apiClient = createApiClient();
const { data } = await apiClient('/pet/{petId}', {
	path: { petId: 1 }
});
```

## Development

`pnpm test` runs the type-check, unit tests and end-to-end tests.
