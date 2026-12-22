import { expectTypeOf } from 'vitest';
import { computed, ref } from 'vue';
import { formdataSerializer } from './index';
import type { UseFetchClient } from './types/use-fetch';
import type { paths } from './test/petstore';

// Matches Nuxt 4: unset `data` and `error` are `undefined`, never `null`.
declare const client: UseFetchClient<paths>;

// GET with a path param.
const { data: getData, error: getError } = client('/pet/{petId}', { path: { petId: 1 } });

expectTypeOf(getError.value).extract<null>().toBeNever();
expectTypeOf(getError.value).extract<undefined>().toEqualTypeOf<undefined>();
expectTypeOf(getData).not.toBeAny();
expectTypeOf(getData.value).extract<null>().toBeNever();
expectTypeOf(getData.value).extract<undefined>().toEqualTypeOf<undefined>();

// POST with a request body.
const { data: postData, error: postError } = client('/pet', {
	method: 'POST',
	body: { name: 'doggie', photoUrls: ['https://example.com'] }
});

expectTypeOf(postError.value).extract<null>().toBeNever();
expectTypeOf(postError.value).extract<undefined>().toEqualTypeOf<undefined>();
expectTypeOf(postData).not.toBeAny();
expectTypeOf(postData.value).extract<null>().toBeNever();
expectTypeOf(postData.value).extract<undefined>().toEqualTypeOf<undefined>();

// A spec-defined `in: header` parameter is passed under `headers` (plural),
// and you can still add your own extra headers alongside the typed one.
client('/pet/{petId}', {
	method: 'DELETE',
	path: { petId: 1 },
	headers: { api_key: 'secret', authorization: 'Bearer token' }
});

// The singular `header` key is not a recognized spec parameter.
client('/pet/{petId}', {
	method: 'DELETE',
	path: { petId: 1 },
	// @ts-expect-error `header` is not a valid option; use `headers`
	header: { api_key: 'secret' }
});

// On an operation without any spec header params, arbitrary headers still work.
client('/pet/{petId}', { path: { petId: 1 }, headers: { 'x-trace-id': 'abc' } });

// bodySerializer: built-in serializers are accepted without casting...
client('/pet', {
	method: 'POST',
	body: { name: 'doggie', photoUrls: [] },
	bodySerializer: formdataSerializer
});

// ...a custom one receives the unwrapped body type, even if the body holds refs...
client('/pet', {
	method: 'POST',
	body: { name: ref('doggie'), photoUrls: [] },
	bodySerializer: (body) => {
		expectTypeOf(body.name).toEqualTypeOf<string>();
		return JSON.stringify(body);
	}
});

// ...and operations without a request body don't accept one.
client('/pet/{petId}', {
	path: { petId: 1 },
	// @ts-expect-error GET /pet/{petId} has no request body
	bodySerializer: formdataSerializer
});

// Refs are accepted inside required and optional objects alike.
type Ok = { responses: { 200: { content: { 'application/json': { ok: boolean } } } } };
type Upload = {
	name?: string;
	file?: Blob;
	tags?: string[];
	owner?: { id?: number };
	note?: { text: string } | null;
};
type Content = { content: { 'multipart/form-data': Upload } };
declare const optionalClient: UseFetchClient<{
	'/required': {
		post: Ok & { parameters: { query: { page?: number } }; requestBody: Content };
	};
	'/optional': {
		post: Ok & { parameters: { query?: { page?: number } }; requestBody?: Content };
	};
	'/no-body': { post: Ok & { parameters: { query?: never }; requestBody?: never } };
}>;
const file = new File([''], 'frog.png');

optionalClient('/required', {
	method: 'POST',
	query: { page: ref(1) },
	body: { name: ref('frog'), file, tags: ref(['a']), owner: { id: ref(1) } }
});
optionalClient('/optional', {
	method: 'POST',
	query: { page: ref(1) },
	body: { name: ref('frog'), file, tags: ['a'], owner: { id: ref(1) }, note: { text: ref('hi') } },
	bodySerializer: formdataSerializer
});

// The whole object can still be a ref, plain, null (where allowed) or left out.
optionalClient('/optional', {
	method: 'POST',
	query: ref({ page: 1 }),
	body: computed(() => ({ name: 'frog' }))
});
optionalClient('/optional', { method: 'POST', body: { file: ref(file), note: null } });
optionalClient('/optional', { method: 'POST' });

// Wrong types are still rejected, with or without a ref.
// @ts-expect-error `page` must be a number
optionalClient('/optional', { method: 'POST', query: { page: ref('1') } });
// @ts-expect-error `name` must be a string
optionalClient('/optional', { method: 'POST', body: { name: 1 } });
// @ts-expect-error `file` must be a Blob
optionalClient('/optional', { method: 'POST', body: { file: 'frog.png' } });
// @ts-expect-error unknown field
optionalClient('/optional', { method: 'POST', body: { nope: ref('frog') } });
// @ts-expect-error this operation has no request body
optionalClient('/no-body', { method: 'POST', body: { name: 'frog' } });
