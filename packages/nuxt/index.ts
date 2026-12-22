import { createUseFetchClient } from './use-fetch';

export { createUseFetchClient };
export type { UseFetchClientDefaults } from './types/use-fetch';

// Re-exported so Nuxt users don't need fetch-frog as a direct dependency.
export {
	createFetchClient,
	formdataSerializer,
	urlencodedSerializer,
	jsonSerializer,
	containsFileOrBlob,
	type BodySerializer,
	type FetchClient,
	type FetchClientDefaults,
	type ExtractBody,
	type ExtractPathParams,
	type ExtractQueryParams,
	type ExtractResponse
} from 'fetch-frog';
