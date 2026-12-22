import { loadAsOpenApi3, writeOutput } from '../utils.js';

/** @type {import('../types').Command} */
export default async function ({ input, output }) {
	const openapi = await loadAsOpenApi3(input);

	writeOutput(output, JSON.stringify(openapi, null, 2));
}
