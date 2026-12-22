# Example of generated files

Generated from the [Swagger Petstore](https://petstore.swagger.io/) schema. To regenerate them, run from this folder:

```bash
npx fetch-frog convert https://petstore.swagger.io/v2/swagger.yaml -o swagger.json
npx fetch-frog generate swagger.json -o petstore.d.ts
```

## Type extraction helpers

```ts
// POST /pet
type CreatePetBody = ExtractBody<paths, "/pet", "post">;
// type CreatePetBody = {
//     id?: number | undefined;
//     name: string;
//     ...
// }

// GET /pet/findByStatus?status=available
type PetQuery = ExtractQueryParams<paths, "/pet/findByStatus", "get">;
// type PetQuery = {
//     status: ("available" | "pending" | "sold")[];
// }

// GET /pet/67321
type PetParams = ExtractPathParams<paths, "/pet/{petId}", "get">;
// type PetParams = {
//     petId: number;
// }
```

`ExtractResponse` defaults to status 200 and `application/json`. Pass a status code and content type to pick another response:

```ts
// GET /pet/67321
type PetJson = ExtractResponse<paths, "/pet/{petId}", "get">;
type PetXml = ExtractResponse<paths, "/pet/{petId}", "get", 200, "application/xml">;
// type Pet = {
//     id?: number | undefined;
//     category?: {
//         id?: number | undefined;
//         name?: string | undefined;
//     } | undefined;
//     name: string;
//     photoUrls: string[];
//     tags?: {
//         id?: number | undefined;
//         name?: string | undefined;
//     }[] | undefined;
//     status?: "available" | ... 2 more ... | undefined;
// }
```
