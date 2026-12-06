<!-- Generated file — do not edit; regenerated with the SDK. -->

# Apis — operations

Accessor: `client.apis` · Source: `src/resources/apis.ts` · 7 operations · Request and error types: namespace `Apis`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createApi

- **Signature**: `createApi(request?: Apis.CreateApiRequest, options?: RequestOptions): ApiPromise<CreateApiResponse, Apis.CreateApiError>`
- **Wire**: `POST /v2/apis`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateApiResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Apis.CreateApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Apis.CreateApiRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V2ApisRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ApisRequest` | `v2ApisRequestSchema` | `src/models/v2-apis-request.ts` |
| `CreateApiResponse` | `createApiResponseSchema` | `src/models/create-api-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### deleteApi

- **Signature**: `deleteApi(request: Apis.DeleteApiRequest, options?: RequestOptions): ApiPromise<string, Apis.DeleteApiError>`
- **Wire**: `DELETE /v2/apis/{ApiId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Apis.DeleteApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Apis.DeleteApiRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getApi

- **Signature**: `getApi(request: Apis.GetApiRequest, options?: RequestOptions): ApiPromise<GetApiResponse, Apis.GetApiError>`
- **Wire**: `GET /v2/apis/{ApiId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetApiResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Apis.GetApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Apis.GetApiRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetApiResponse` | `getApiResponseSchema` | `src/models/get-api-response.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getApis

- **Signature**: `getApis(request?: Apis.GetApisRequest, options?: RequestOptions): ApiPromise<GetApisResponse, Apis.GetApisError>`
- **Wire**: `GET /v2/apis`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetApisResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Apis.GetApisError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Apis.GetApisRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `string` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetApisResponse` | `getApisResponseSchema` | `src/models/get-apis-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### importApi

- **Signature**: `importApi(request?: Apis.ImportApiRequest, options?: RequestOptions): ApiPromise<ImportApiResponse, Apis.ImportApiError>`
- **Wire**: `PUT /v2/apis`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ImportApiResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Apis.ImportApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Apis.ImportApiRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `basepath` | `query` | `string` | no |
| `failOnWarnings` | `query` | `boolean` | no |
| `body` | `body` | `V2ApisRequestWithBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ApisRequestWithBody` | `v2ApisRequestWithBodySchema` | `src/models/v2-apis-request-with-body.ts` |
| `ImportApiResponse` | `importApiResponseSchema` | `src/models/import-api-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### reimportApi

- **Signature**: `reimportApi(request: Apis.ReimportApiRequest, options?: RequestOptions): ApiPromise<ReimportApiResponse, Apis.ReimportApiError>`
- **Wire**: `PUT /v2/apis/{ApiId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ReimportApiResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Apis.ReimportApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Apis.ReimportApiRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `basepath` | `query` | — | `string` | no |
| `failOnWarnings` | `query` | — | `boolean` | no |
| `body` | `body` | — | `V2ApisRequestWithBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ApisRequestWithBody` | `v2ApisRequestWithBodySchema` | `src/models/v2-apis-request-with-body.ts` |
| `ReimportApiResponse` | `reimportApiResponseSchema` | `src/models/reimport-api-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### updateApi

- **Signature**: `updateApi(request: Apis.UpdateApiRequest, options?: RequestOptions): ApiPromise<UpdateApiResponse, Apis.UpdateApiError>`
- **Wire**: `PATCH /v2/apis/{ApiId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateApiResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Apis.UpdateApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Apis.UpdateApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `body` | `body` | — | `V2ApisRequestUpdateApi` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ApisRequestUpdateApi` | `v2ApisRequestUpdateApiSchema` | `src/models/v2-apis-request-update-api.ts` |
| `UpdateApiResponse` | `updateApiResponseSchema` | `src/models/update-api-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

