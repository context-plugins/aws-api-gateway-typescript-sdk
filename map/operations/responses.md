<!-- Generated file — do not edit; regenerated with the SDK. -->

# Responses — operations

Accessor: `client.responses` · Source: `src/resources/responses.ts` · 4 operations · Request and error types: namespace `Responses`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteMethodResponse

- **Signature**: `deleteMethodResponse(request: Responses.DeleteMethodResponseRequest, options?: RequestOptions): ApiPromise<string, Responses.DeleteMethodResponseError>`
- **Wire**: `DELETE /restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/responses/{statusCode}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Responses.DeleteMethodResponseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Responses.DeleteMethodResponseRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |
| `httpMethod` | `path` | `string` | yes |
| `statusCode` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getMethodResponse

- **Signature**: `getMethodResponse(request: Responses.GetMethodResponseRequest, options?: RequestOptions): ApiPromise<MethodResponse, Responses.GetMethodResponseError>`
- **Wire**: `GET /restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/responses/{statusCode}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `MethodResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Responses.GetMethodResponseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Responses.GetMethodResponseRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |
| `httpMethod` | `path` | `string` | yes |
| `statusCode` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `MethodResponse` | `methodResponseSchema` | `src/models/method-response.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### putMethodResponse

- **Signature**: `putMethodResponse(request: Responses.PutMethodResponseRequest, options?: RequestOptions): ApiPromise<MethodResponse, Responses.PutMethodResponseError>`
- **Wire**: `PUT /restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/responses/{statusCode}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MethodResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Responses.PutMethodResponseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Responses.PutMethodResponseRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |
| `httpMethod` | `path` | `string` | yes |
| `statusCode` | `path` | `string` | yes |
| `body` | `body` | `RestapisResourcesMethodsHttpMethodResponsesStatusCodeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisResourcesMethodsHttpMethodResponsesStatusCodeRequest` | `restapisResourcesMethodsHttpMethodResponsesStatusCodeRequestSchema` | `src/models/restapis-resources-methods-http-method-responses-status-code-request.ts` |
| `MethodResponse` | `methodResponseSchema` | `src/models/method-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateMethodResponse

- **Signature**: `updateMethodResponse(request: Responses.UpdateMethodResponseRequest, options?: RequestOptions): ApiPromise<MethodResponse, Responses.UpdateMethodResponseError>`
- **Wire**: `PATCH /restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/responses/{statusCode}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MethodResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Responses.UpdateMethodResponseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Responses.UpdateMethodResponseRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |
| `httpMethod` | `path` | `string` | yes |
| `statusCode` | `path` | `string` | yes |
| `body` | `body` | `RestapisResourcesMethodsHttpMethodResponsesStatusCodeRequestUpdateMethodResponse` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisResourcesMethodsHttpMethodResponsesStatusCodeRequestUpdateMethodResponse` | `restapisResourcesMethodsHttpMethodResponsesStatusCodeRequestUpdateMethodResponseSchema` | `src/models/restapis-resources-methods-http-method-responses-status-code-request-update-method-response.ts` |
| `MethodResponse` | `methodResponseSchema` | `src/models/method-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

