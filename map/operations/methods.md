<!-- Generated file — do not edit; regenerated with the SDK. -->

# Methods — operations

Accessor: `client.methods` · Source: `src/resources/methods.ts` · 5 operations · Request and error types: namespace `Methods`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteMethod

- **Signature**: `deleteMethod(request: Methods.DeleteMethodRequest, options?: RequestOptions): ApiPromise<string, Methods.DeleteMethodError>`
- **Wire**: `DELETE /restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Methods.DeleteMethodError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Methods.DeleteMethodRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |
| `httpMethod` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getMethod

- **Signature**: `getMethod(request: Methods.GetMethodRequest, options?: RequestOptions): ApiPromise<Method, Methods.GetMethodError>`
- **Wire**: `GET /restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Method`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Methods.GetMethodError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Methods.GetMethodRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |
| `httpMethod` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Method` | `methodSchema` | `src/models/method.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### putMethod

- **Signature**: `putMethod(request: Methods.PutMethodRequest, options?: RequestOptions): ApiPromise<Method, Methods.PutMethodError>`
- **Wire**: `PUT /restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Method`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Methods.PutMethodError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Methods.PutMethodRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |
| `httpMethod` | `path` | `string` | yes |
| `body` | `body` | `RestapisResourcesMethodsHttpMethodRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisResourcesMethodsHttpMethodRequest` | `restapisResourcesMethodsHttpMethodRequestSchema` | `src/models/restapis-resources-methods-http-method-request.ts` |
| `Method` | `methodSchema` | `src/models/method.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### testInvokeMethod

- **Signature**: `testInvokeMethod(request: Methods.TestInvokeMethodRequest, options?: RequestOptions): ApiPromise<TestInvokeMethodResponse, Methods.TestInvokeMethodError>`
- **Wire**: `POST /restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TestInvokeMethodResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Methods.TestInvokeMethodError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Methods.TestInvokeMethodRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |
| `httpMethod` | `path` | `string` | yes |
| `body` | `body` | `RestapisResourcesMethodsHttpMethodRequestTestInvokeMethod` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisResourcesMethodsHttpMethodRequestTestInvokeMethod` | `restapisResourcesMethodsHttpMethodRequestTestInvokeMethodSchema` | `src/models/restapis-resources-methods-http-method-request-test-invoke-method.ts` |
| `TestInvokeMethodResponse` | `testInvokeMethodResponseSchema` | `src/models/test-invoke-method-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateMethod

- **Signature**: `updateMethod(request: Methods.UpdateMethodRequest, options?: RequestOptions): ApiPromise<Method, Methods.UpdateMethodError>`
- **Wire**: `PATCH /restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Method`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Methods.UpdateMethodError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Methods.UpdateMethodRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |
| `httpMethod` | `path` | `string` | yes |
| `body` | `body` | `RestapisResourcesMethodsHttpMethodRequestUpdateMethod` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisResourcesMethodsHttpMethodRequestUpdateMethod` | `restapisResourcesMethodsHttpMethodRequestUpdateMethodSchema` | `src/models/restapis-resources-methods-http-method-request-update-method.ts` |
| `Method` | `methodSchema` | `src/models/method.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

