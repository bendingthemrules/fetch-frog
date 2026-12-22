# Fetch Frog Svelte

Reactive [fetch-frog](https://github.com/bendingthemrules/fetch-frog) client for Svelte 5 and SvelteKit.

## Install

```bash
pnpm add @fetch-frog/svelte
```

Then generate types from your schema:

```bash
mkdir -p src/lib/generated
npx fetch-frog generate schema.yaml -o src/lib/generated/schema.d.ts
```

To run the CLI from a `package.json` script, also install it with `pnpm add -D fetch-frog`.

Everything you need can be imported from `@fetch-frog/svelte`, including the helpers shown in the [fetch-frog README](https://github.com/bendingthemrules/fetch-frog/tree/main/packages/fetch-frog).

## Usage

Create a client:

```ts
// src/lib/apiClient.ts
import { createFetchClient } from '@fetch-frog/svelte';
import type { paths } from '$lib/generated/schema';
import { env } from '$env/dynamic/public';
import { auth } from './auth.svelte';

export const apiClient = createFetchClient<paths>(env.PUBLIC_API_URL, {
	onRequest: ({ options }) => {
		const headers = new Headers(options.headers);

		if (auth.accessToken) {
			headers.set('Authorization', `Bearer ${auth.accessToken}`);
		}

		options.headers = headers;
	}
});
```

Call `apiClient` directly for one-off requests, or wrap it in `createReactiveApi` to refetch when your component's state changes:

```svelte
<script lang="ts">
	import { createReactiveApi } from '@fetch-frog/svelte';
	import { apiClient } from '$lib/apiClient';

	let petId = $state(1);

	const pet = createReactiveApi(() => apiClient('/pet/{petId}', { path: { petId } }));
</script>

{#if pet.status === 'loading'}
	<p>Loading…</p>
{:else if pet.status === 'error'}
	<p>Something went wrong</p>
{:else}
	<p>{pet.data?.name}</p>
{/if}

<button onclick={() => petId++}>Next</button>
```

## `createReactiveApi`

Call it while a component is initializing. State is only tracked if the function reads it before its first `await`.

Pass options as the second argument:

| Option      | Default | Description                                                                        |
| ----------- | ------- | ---------------------------------------------------------------------------------- |
| `immediate` | `true`  | Fetch on creation. If `false`, wait until you call `refresh()` or await the result |
| `watch`     | `true`  | Refetch when state used by the request changes, once the first fetch has run       |

It returns:

- `data`: the last successful response, or `null`; kept while refetching and after an error
- `error`: the error of the last request, or `null`
- `status`: `'idle'`, `'loading'`, `'success'` or `'error'`
- `refresh()`: fetch again; resolves once the newest request has settled

To destructure these, use `$derived`, otherwise they won't update:

```ts
const { data, error, status } = $derived(pet);
```
