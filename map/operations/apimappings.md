<!-- Generated file — do not edit; regenerated with the SDK. -->

# Apimappings — operations

Accessor: `client.apimappings` · Source: `src/resources/apimappings.ts` · 5 operations · Request and error types: namespace `Apimappings`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createApiMapping

- **Signature**: `createApiMapping(request: Apimappings.CreateApiMappingRequest, options?: RequestOptions): ApiPromise<CreateApiMappingResponse, Apimappings.CreateApiMappingError>`
- **Wire**: `POST /v2/domainnames/{DomainName}/apimappings`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateApiMappingResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Apimappings.CreateApiMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Apimappings.CreateApiMappingRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `V2DomainnamesApimappingsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainnamesApimappingsRequest` | `v2DomainnamesApimappingsRequestSchema` | `src/models/v2-domainnames-apimappings-request.ts` |
| `CreateApiMappingResponse` | `createApiMappingResponseSchema` | `src/models/create-api-mapping-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### deleteApiMapping

- **Signature**: `deleteApiMapping(request: Apimappings.DeleteApiMappingRequest, options?: RequestOptions): ApiPromise<string, Apimappings.DeleteApiMappingError>`
- **Wire**: `DELETE /v2/domainnames/{DomainName}/apimappings/{ApiMappingId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Apimappings.DeleteApiMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Apimappings.DeleteApiMappingRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiMappingId` | `path` | `ApiMappingId` | `string` | yes |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getApiMapping

- **Signature**: `getApiMapping(request: Apimappings.GetApiMappingRequest, options?: RequestOptions): ApiPromise<GetApiMappingResponse, Apimappings.GetApiMappingError>`
- **Wire**: `GET /v2/domainnames/{DomainName}/apimappings/{ApiMappingId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetApiMappingResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Apimappings.GetApiMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Apimappings.GetApiMappingRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiMappingId` | `path` | `ApiMappingId` | `string` | yes |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetApiMappingResponse` | `getApiMappingResponseSchema` | `src/models/get-api-mapping-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getApiMappings

- **Signature**: `getApiMappings(request: Apimappings.GetApiMappingsRequest, options?: RequestOptions): ApiPromise<GetApiMappingsResponse, Apimappings.GetApiMappingsError>`
- **Wire**: `GET /v2/domainnames/{DomainName}/apimappings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetApiMappingsResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Apimappings.GetApiMappingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Apimappings.GetApiMappingsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `maxResults` | `query` | — | `string` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetApiMappingsResponse` | `getApiMappingsResponseSchema` | `src/models/get-api-mappings-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### updateApiMapping

- **Signature**: `updateApiMapping(request: Apimappings.UpdateApiMappingRequest, options?: RequestOptions): ApiPromise<UpdateApiMappingResponse, Apimappings.UpdateApiMappingError>`
- **Wire**: `PATCH /v2/domainnames/{DomainName}/apimappings/{ApiMappingId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateApiMappingResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Apimappings.UpdateApiMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Apimappings.UpdateApiMappingRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiMappingId` | `path` | `ApiMappingId` | `string` | yes |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `V2DomainnamesApimappingsRequestUpdateApiMapping` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainnamesApimappingsRequestUpdateApiMapping` | `v2DomainnamesApimappingsRequestUpdateApiMappingSchema` | `src/models/v2-domainnames-apimappings-request-update-api-mapping.ts` |
| `UpdateApiMappingResponse` | `updateApiMappingResponseSchema` | `src/models/update-api-mapping-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

