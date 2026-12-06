<!-- Generated file — do not edit; regenerated with the SDK. -->

# RestApisApi — operations

Accessor: `client.restApisApi` · Source: `src/resources/rest-apis-api.ts` · 7 operations · Request and error types: namespace `RestApisApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRestApi

- **Signature**: `createRestApi(request?: RestApisApi.CreateRestApiRequest, options?: RequestOptions): ApiPromise<RestApi, RestApisApi.CreateRestApiError>`
- **Wire**: `POST /restapis`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RestApi`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `RestApisApi.CreateRestApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RestApisApi.CreateRestApiRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RestapisRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisRequest` | `restapisRequestSchema` | `src/models/restapis-request.ts` |
| `RestApi` | `restApiSchema` | `src/models/rest-api.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteRestApi

- **Signature**: `deleteRestApi(request: RestApisApi.DeleteRestApiRequest, options?: RequestOptions): ApiPromise<string, RestApisApi.DeleteRestApiError>`
- **Wire**: `DELETE /restapis/{restApiId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `RestApisApi.DeleteRestApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RestApisApi.DeleteRestApiRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getRestApi

- **Signature**: `getRestApi(request: RestApisApi.GetRestApiRequest, options?: RequestOptions): ApiPromise<RestApi, RestApisApi.GetRestApiError>`
- **Wire**: `GET /restapis/{restApiId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RestApi`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `RestApisApi.GetRestApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RestApisApi.GetRestApiRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestApi` | `restApiSchema` | `src/models/rest-api.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getRestApis

- **Signature**: `getRestApis(request?: RestApisApi.GetRestApisRequest, options?: RequestOptions): ApiPromise<RestApis, RestApisApi.GetRestApisError>`
- **Wire**: `GET /restapis`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RestApis`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `RestApisApi.GetRestApisError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RestApisApi.GetRestApisRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `position` | `query` | `string` | no |
| `limit` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestApis` | `restApisSchema` | `src/models/rest-apis.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### importRestApi

- **Signature**: `importRestApi(request?: RestApisApi.ImportRestApiRequest, options?: RequestOptions): ApiPromise<RestApi, RestApisApi.ImportRestApiError>`
- **Wire**: `POST /restapis?mode=import`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON string. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RestApi`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `RestApisApi.ImportRestApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RestApisApi.ImportRestApiRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `failonwarnings` | `query` | `boolean` | no |
| `body` | `body` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestApi` | `restApiSchema` | `src/models/rest-api.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### putRestApi

- **Signature**: `putRestApi(request: RestApisApi.PutRestApiRequest, options?: RequestOptions): ApiPromise<RestApi, RestApisApi.PutRestApiError>`
- **Wire**: `PUT /restapis/{restApiId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON string. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RestApi`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `RestApisApi.PutRestApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RestApisApi.PutRestApiRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `mode` | `query` | `Mode` | no |
| `failonwarnings` | `query` | `boolean` | no |
| `body` | `body` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Mode` | `modeSchema` | `src/models/mode.ts` |
| `RestApi` | `restApiSchema` | `src/models/rest-api.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateRestApi

- **Signature**: `updateRestApi(request: RestApisApi.UpdateRestApiRequest, options?: RequestOptions): ApiPromise<RestApi, RestApisApi.UpdateRestApiError>`
- **Wire**: `PATCH /restapis/{restApiId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RestApi`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `RestApisApi.UpdateRestApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RestApisApi.UpdateRestApiRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `body` | `body` | `RestapisRequestUpdateRestApi` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisRequestUpdateRestApi` | `restapisRequestUpdateRestApiSchema` | `src/models/restapis-request-update-rest-api.ts` |
| `RestApi` | `restApiSchema` | `src/models/rest-api.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

