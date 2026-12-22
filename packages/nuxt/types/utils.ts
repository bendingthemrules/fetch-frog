import type { Ref } from 'vue';

/**
 * Allow refs in place of any value, at any depth. `NonNullable` makes this
 * work inside optional objects too, which are `{ ... } | undefined`.
 */
export type ComputedOptions<T extends Record<string, any>> = {
	[K in keyof T]: T[K] extends Function
		? T[K]
		: NonNullable<T[K]> extends Record<string, any>
			? ComputedOptions<NonNullable<T[K]>> | Ref<T[K]> | T[K]
			: Ref<T[K]> | T[K];
};

export type ComputedMethodOption<M, P> = 'get' extends keyof P
	? ComputedOptions<{ method?: M }>
	: ComputedOptions<{ method: M }>;
