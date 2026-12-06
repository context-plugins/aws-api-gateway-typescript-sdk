<!-- Generated file — do not edit; regenerated with the SDK. -->

# ResourcesApi — operations

Accessor: `client.resourcesApi` · Source: `src/resources/resources-api.ts` · 5 operations · Request and error types: namespace `ResourcesApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createResource

- **Signature**: `createResource(request: ResourcesApi.CreateResourceRequest, options?: RequestOptions): ApiPromise<Resource, ResourcesApi.CreateResourceError>`
- **Wire**: `POST /restapis/{restApiId}/resources/{parentId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Resource`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ResourcesApi.CreateResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourcesApi.CreateResourceRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `parentId` | `path` | `string` | yes |
| `body` | `body` | `RestapisResourcesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisResourcesRequest` | `restapisResourcesRequestSchema` | `src/models/restapis-resources-request.ts` |
| `Resource` | `resourceSchema` | `src/models/resource.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteResource

- **Signature**: `deleteResource(request: ResourcesApi.DeleteResourceRequest, options?: RequestOptions): ApiPromise<string, ResourcesApi.DeleteResourceError>`
- **Wire**: `DELETE /restapis/{restApiId}/resources/{resourceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ResourcesApi.DeleteResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourcesApi.DeleteResourceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getResource

- **Signature**: `getResource(request: ResourcesApi.GetResourceRequest, options?: RequestOptions): ApiPromise<Resource, ResourcesApi.GetResourceError>`
- **Wire**: `GET /restapis/{restApiId}/resources/{resourceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Resource`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ResourcesApi.GetResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourcesApi.GetResourceRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |
| `embed` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Resource` | `resourceSchema` | `src/models/resource.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getResources

- **Signature**: `getResources(request: ResourcesApi.GetResourcesRequest, options?: RequestOptions): ApiPromise<Resources, ResourcesApi.GetResourcesError>`
- **Wire**: `GET /restapis/{restApiId}/resources`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Resources`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ResourcesApi.GetResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourcesApi.GetResourcesRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `position` | `query` | `string` | no |
| `limit` | `query` | `number` | no |
| `embed` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Resources` | `resourcesSchema` | `src/models/resources.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateResource

- **Signature**: `updateResource(request: ResourcesApi.UpdateResourceRequest, options?: RequestOptions): ApiPromise<Resource, ResourcesApi.UpdateResourceError>`
- **Wire**: `PATCH /restapis/{restApiId}/resources/{resourceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Resource`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ResourcesApi.UpdateResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourcesApi.UpdateResourceRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |
| `body` | `body` | `RestapisResourcesRequestUpdateResource` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisResourcesRequestUpdateResource` | `restapisResourcesRequestUpdateResourceSchema` | `src/models/restapis-resources-request-update-resource.ts` |
| `Resource` | `resourceSchema` | `src/models/resource.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

