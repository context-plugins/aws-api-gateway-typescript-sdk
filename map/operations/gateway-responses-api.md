<!-- Generated file — do not edit; regenerated with the SDK. -->

# GatewayResponsesApi — operations

Accessor: `client.gatewayResponsesApi` · Source: `src/resources/gateway-responses-api.ts` · 5 operations · Request and error types: namespace `GatewayResponsesApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteGatewayResponse

- **Signature**: `deleteGatewayResponse(request: GatewayResponsesApi.DeleteGatewayResponseRequest, options?: RequestOptions): ApiPromise<string, GatewayResponsesApi.DeleteGatewayResponseError>`
- **Wire**: `DELETE /restapis/{restApiId}/gatewayresponses/{responseType}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `GatewayResponsesApi.DeleteGatewayResponseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GatewayResponsesApi.DeleteGatewayResponseRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `responseType` | `path` | `ResponseTypeVariantUcpdqj` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResponseTypeVariantUcpdqj` | `responseTypeVariantUcpdqjSchema` | `src/models/response-type-variant-ucpdqj.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getGatewayResponse

- **Signature**: `getGatewayResponse(request: GatewayResponsesApi.GetGatewayResponseRequest, options?: RequestOptions): ApiPromise<GatewayResponse, GatewayResponsesApi.GetGatewayResponseError>`
- **Wire**: `GET /restapis/{restApiId}/gatewayresponses/{responseType}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GatewayResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `GatewayResponsesApi.GetGatewayResponseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GatewayResponsesApi.GetGatewayResponseRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `responseType` | `path` | `ResponseTypeVariantUcpdqj` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResponseTypeVariantUcpdqj` | `responseTypeVariantUcpdqjSchema` | `src/models/response-type-variant-ucpdqj.ts` |
| `GatewayResponse` | `gatewayResponseSchema` | `src/models/gateway-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getGatewayResponses

- **Signature**: `getGatewayResponses(request: GatewayResponsesApi.GetGatewayResponsesRequest, options?: RequestOptions): ApiPromise<GatewayResponses, GatewayResponsesApi.GetGatewayResponsesError>`
- **Wire**: `GET /restapis/{restApiId}/gatewayresponses`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GatewayResponses`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `GatewayResponsesApi.GetGatewayResponsesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GatewayResponsesApi.GetGatewayResponsesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `position` | `query` | `string` | no |
| `limit` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GatewayResponses` | `gatewayResponsesSchema` | `src/models/gateway-responses.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### putGatewayResponse

- **Signature**: `putGatewayResponse(request: GatewayResponsesApi.PutGatewayResponseRequest, options?: RequestOptions): ApiPromise<GatewayResponse, GatewayResponsesApi.PutGatewayResponseError>`
- **Wire**: `PUT /restapis/{restApiId}/gatewayresponses/{responseType}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GatewayResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `GatewayResponsesApi.PutGatewayResponseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GatewayResponsesApi.PutGatewayResponseRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `responseType` | `path` | `ResponseTypeVariantUcpdqj` | yes |
| `body` | `body` | `RestapisGatewayresponsesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResponseTypeVariantUcpdqj` | `responseTypeVariantUcpdqjSchema` | `src/models/response-type-variant-ucpdqj.ts` |
| `RestapisGatewayresponsesRequest` | `restapisGatewayresponsesRequestSchema` | `src/models/restapis-gatewayresponses-request.ts` |
| `GatewayResponse` | `gatewayResponseSchema` | `src/models/gateway-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateGatewayResponse

- **Signature**: `updateGatewayResponse(request: GatewayResponsesApi.UpdateGatewayResponseRequest, options?: RequestOptions): ApiPromise<GatewayResponse, GatewayResponsesApi.UpdateGatewayResponseError>`
- **Wire**: `PATCH /restapis/{restApiId}/gatewayresponses/{responseType}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GatewayResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `GatewayResponsesApi.UpdateGatewayResponseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GatewayResponsesApi.UpdateGatewayResponseRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `responseType` | `path` | `ResponseTypeVariantUcpdqj` | yes |
| `body` | `body` | `RestapisGatewayresponsesRequestUpdateGatewayResponse` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResponseTypeVariantUcpdqj` | `responseTypeVariantUcpdqjSchema` | `src/models/response-type-variant-ucpdqj.ts` |
| `RestapisGatewayresponsesRequestUpdateGatewayResponse` | `restapisGatewayresponsesRequestUpdateGatewayResponseSchema` | `src/models/restapis-gatewayresponses-request-update-gateway-response.ts` |
| `GatewayResponse` | `gatewayResponseSchema` | `src/models/gateway-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

