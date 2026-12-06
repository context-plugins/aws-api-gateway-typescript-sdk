<!-- Generated file — do not edit; regenerated with the SDK. -->

# BasePathMappingsApi — operations

Accessor: `client.basePathMappingsApi` · Source: `src/resources/base-path-mappings-api.ts` · 5 operations · Request and error types: namespace `BasePathMappingsApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createBasePathMapping

- **Signature**: `createBasePathMapping(request: BasePathMappingsApi.CreateBasePathMappingRequest, options?: RequestOptions): ApiPromise<BasePathMapping, BasePathMappingsApi.CreateBasePathMappingError>`
- **Wire**: `POST /domainnames/{domainName}/basepathmappings`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BasePathMapping`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `BasePathMappingsApi.CreateBasePathMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BasePathMappingsApi.CreateBasePathMappingRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainName` | `path` | `string` | yes |
| `domainNameId` | `query` | `string` | no |
| `body` | `body` | `DomainnamesBasepathmappingsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainnamesBasepathmappingsRequest` | `domainnamesBasepathmappingsRequestSchema` | `src/models/domainnames-basepathmappings-request.ts` |
| `BasePathMapping` | `basePathMappingSchema` | `src/models/base-path-mapping.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteBasePathMapping

- **Signature**: `deleteBasePathMapping(request: BasePathMappingsApi.DeleteBasePathMappingRequest, options?: RequestOptions): ApiPromise<string, BasePathMappingsApi.DeleteBasePathMappingError>`
- **Wire**: `DELETE /domainnames/{domainName}/basepathmappings/{basePath}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `BasePathMappingsApi.DeleteBasePathMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BasePathMappingsApi.DeleteBasePathMappingRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainName` | `path` | `string` | yes |
| `basePath` | `path` | `string` | yes |
| `domainNameId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getBasePathMapping

- **Signature**: `getBasePathMapping(request: BasePathMappingsApi.GetBasePathMappingRequest, options?: RequestOptions): ApiPromise<BasePathMapping, BasePathMappingsApi.GetBasePathMappingError>`
- **Wire**: `GET /domainnames/{domainName}/basepathmappings/{basePath}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BasePathMapping`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `BasePathMappingsApi.GetBasePathMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BasePathMappingsApi.GetBasePathMappingRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainName` | `path` | `string` | yes |
| `basePath` | `path` | `string` | yes |
| `domainNameId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BasePathMapping` | `basePathMappingSchema` | `src/models/base-path-mapping.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getBasePathMappings

- **Signature**: `getBasePathMappings(request: BasePathMappingsApi.GetBasePathMappingsRequest, options?: RequestOptions): ApiPromise<BasePathMappings, BasePathMappingsApi.GetBasePathMappingsError>`
- **Wire**: `GET /domainnames/{domainName}/basepathmappings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BasePathMappings`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `BasePathMappingsApi.GetBasePathMappingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BasePathMappingsApi.GetBasePathMappingsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainName` | `path` | `string` | yes |
| `domainNameId` | `query` | `string` | no |
| `position` | `query` | `string` | no |
| `limit` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BasePathMappings` | `basePathMappingsSchema` | `src/models/base-path-mappings.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateBasePathMapping

- **Signature**: `updateBasePathMapping(request: BasePathMappingsApi.UpdateBasePathMappingRequest, options?: RequestOptions): ApiPromise<BasePathMapping, BasePathMappingsApi.UpdateBasePathMappingError>`
- **Wire**: `PATCH /domainnames/{domainName}/basepathmappings/{basePath}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BasePathMapping`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `BasePathMappingsApi.UpdateBasePathMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BasePathMappingsApi.UpdateBasePathMappingRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainName` | `path` | `string` | yes |
| `basePath` | `path` | `string` | yes |
| `domainNameId` | `query` | `string` | no |
| `body` | `body` | `DomainnamesBasepathmappingsRequestUpdateBasePathMapping` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainnamesBasepathmappingsRequestUpdateBasePathMapping` | `domainnamesBasepathmappingsRequestUpdateBasePathMappingSchema` | `src/models/domainnames-basepathmappings-request-update-base-path-mapping.ts` |
| `BasePathMapping` | `basePathMappingSchema` | `src/models/base-path-mapping.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

