import openapiTS, { astToString } from 'openapi-typescript';
import ts from 'typescript';
import { loadAsOpenApi3, writeOutput } from '../utils.js';

const BLOB = ts.factory.createTypeReferenceNode('Blob');
const NULL = ts.factory.createLiteralTypeNode(ts.factory.createNull());

/**
 * Type binary fields as `Blob` (which also accepts `File`) instead of `string`.
 * OpenAPI 3.0 marks them with `format`, 3.1 with `contentMediaType`.
 * @param {any} schema
 */
function transformBinary(schema) {
	const isBinary =
		schema.format === 'binary' ||
		(schema.contentMediaType === 'application/octet-stream' && !schema.contentEncoding);
	if (!isBinary) return undefined;

	const isNullable =
		schema.nullable || (Array.isArray(schema.type) && schema.type.includes('null'));
	return isNullable ? ts.factory.createUnionTypeNode([BLOB, NULL]) : BLOB;
}

/** @type {import('../types').Command} */
export default async function ({ input, output }) {
	const schema = await loadAsOpenApi3(input);
	const types = astToString(await openapiTS(schema, { transform: transformBinary }));

	writeOutput(output, types);
}
