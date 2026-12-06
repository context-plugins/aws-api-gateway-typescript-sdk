<!-- Generated file — do not edit; regenerated with the SDK. -->

# ApiKeysApi — operations

Accessor: `client.apiKeysApi` · Source: `src/resources/api-keys-api.ts` · 6 operations · Request and error types: namespace `ApiKeysApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createApiKey

- **Signature**: `createApiKey(request?: ApiKeysApi.CreateApiKeyRequest, options?: RequestOptions): ApiPromise<ApiKey, ApiKeysApi.CreateApiKeyError>`
- **Wire**: `POST /apikeys`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiKey`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ApiKeysApi.CreateApiKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiKeysApi.CreateApiKeyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApikeysRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApikeysRequest` | `apikeysRequestSchema` | `src/models/apikeys-request.ts` |
| `ApiKey` | `apiKeySchema` | `src/models/api-key.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteApiKey

- **Signature**: `deleteApiKey(request: ApiKeysApi.DeleteApiKeyRequest, options?: RequestOptions): ApiPromise<string, ApiKeysApi.DeleteApiKeyError>`
- **Wire**: `DELETE /apikeys/{apiKey}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ApiKeysApi.DeleteApiKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiKeysApi.DeleteApiKeyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `apiKey` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getApiKey

- **Signature**: `getApiKey(request: ApiKeysApi.GetApiKeyRequest, options?: RequestOptions): ApiPromise<ApiKey, ApiKeysApi.GetApiKeyError>`
- **Wire**: `GET /apikeys/{apiKey}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiKey`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ApiKeysApi.GetApiKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiKeysApi.GetApiKeyRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `apiKey` | `path` | `string` | yes |
| `includeValue` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiKey` | `apiKeySchema` | `src/models/api-key.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getApiKeys

- **Signature**: `getApiKeys(request?: ApiKeysApi.GetApiKeysRequest, options?: RequestOptions): ApiPromise<ApiKeys, ApiKeysApi.GetApiKeysError>`
- **Wire**: `GET /apikeys`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiKeys`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ApiKeysApi.GetApiKeysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiKeysApi.GetApiKeysRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `position` | `query` | `string` | no |
| `limit` | `query` | `number` | no |
| `name` | `query` | `string` | no |
| `customerId` | `query` | `string` | no |
| `includeValues` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiKeys` | `apiKeysSchema` | `src/models/api-keys.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### importApiKeys

- **Signature**: `importApiKeys(request: ApiKeysApi.ImportApiKeysRequest, options?: RequestOptions): ApiPromise<ApiKeyIds, ApiKeysApi.ImportApiKeysError>`
- **Wire**: `POST /apikeys?mode=import`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON string. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiKeyIds`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ApiKeysApi.ImportApiKeysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiKeysApi.ImportApiKeysRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `format` | `query` | `Format` | yes |
| `failonwarnings` | `query` | `boolean` | no |
| `body` | `body` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ApiKeyIds` | `apiKeyIdsSchema` | `src/models/api-key-ids.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateApiKey

- **Signature**: `updateApiKey(request: ApiKeysApi.UpdateApiKeyRequest, options?: RequestOptions): ApiPromise<ApiKey, ApiKeysApi.UpdateApiKeyError>`
- **Wire**: `PATCH /apikeys/{apiKey}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiKey`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ApiKeysApi.UpdateApiKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApiKeysApi.UpdateApiKeyRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `apiKey` | `path` | `string` | yes |
| `body` | `body` | `ApikeysRequestUpdateApiKey` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApikeysRequestUpdateApiKey` | `apikeysRequestUpdateApiKeySchema` | `src/models/apikeys-request-update-api-key.ts` |
| `ApiKey` | `apiKeySchema` | `src/models/api-key.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

