<!-- Generated file — do not edit; regenerated with the SDK. -->

# RequestValidatorsApi — operations

Accessor: `client.requestValidatorsApi` · Source: `src/resources/request-validators-api.ts` · 5 operations · Request and error types: namespace `RequestValidatorsApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRequestValidator

- **Signature**: `createRequestValidator(request: RequestValidatorsApi.CreateRequestValidatorRequest, options?: RequestOptions): ApiPromise<RequestValidator, RequestValidatorsApi.CreateRequestValidatorError>`
- **Wire**: `POST /restapis/{restApiId}/requestvalidators`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RequestValidator`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `RequestValidatorsApi.CreateRequestValidatorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RequestValidatorsApi.CreateRequestValidatorRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `body` | `body` | `RestapisRequestvalidatorsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisRequestvalidatorsRequest` | `restapisRequestvalidatorsRequestSchema` | `src/models/restapis-requestvalidators-request.ts` |
| `RequestValidator` | `requestValidatorSchema` | `src/models/request-validator.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteRequestValidator

- **Signature**: `deleteRequestValidator(request: RequestValidatorsApi.DeleteRequestValidatorRequest, options?: RequestOptions): ApiPromise<string, RequestValidatorsApi.DeleteRequestValidatorError>`
- **Wire**: `DELETE /restapis/{restApiId}/requestvalidators/{requestValidatorId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `RequestValidatorsApi.DeleteRequestValidatorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RequestValidatorsApi.DeleteRequestValidatorRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `requestValidatorId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getRequestValidator

- **Signature**: `getRequestValidator(request: RequestValidatorsApi.GetRequestValidatorRequest, options?: RequestOptions): ApiPromise<RequestValidator, RequestValidatorsApi.GetRequestValidatorError>`
- **Wire**: `GET /restapis/{restApiId}/requestvalidators/{requestValidatorId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RequestValidator`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `RequestValidatorsApi.GetRequestValidatorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RequestValidatorsApi.GetRequestValidatorRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `requestValidatorId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RequestValidator` | `requestValidatorSchema` | `src/models/request-validator.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getRequestValidators

- **Signature**: `getRequestValidators(request: RequestValidatorsApi.GetRequestValidatorsRequest, options?: RequestOptions): ApiPromise<RequestValidators, RequestValidatorsApi.GetRequestValidatorsError>`
- **Wire**: `GET /restapis/{restApiId}/requestvalidators`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RequestValidators`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `RequestValidatorsApi.GetRequestValidatorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RequestValidatorsApi.GetRequestValidatorsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `position` | `query` | `string` | no |
| `limit` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RequestValidators` | `requestValidatorsSchema` | `src/models/request-validators.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateRequestValidator

- **Signature**: `updateRequestValidator(request: RequestValidatorsApi.UpdateRequestValidatorRequest, options?: RequestOptions): ApiPromise<RequestValidator, RequestValidatorsApi.UpdateRequestValidatorError>`
- **Wire**: `PATCH /restapis/{restApiId}/requestvalidators/{requestValidatorId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RequestValidator`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `RequestValidatorsApi.UpdateRequestValidatorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RequestValidatorsApi.UpdateRequestValidatorRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `requestValidatorId` | `path` | `string` | yes |
| `body` | `body` | `RestapisRequestvalidatorsRequestUpdateRequestValidator` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisRequestvalidatorsRequestUpdateRequestValidator` | `restapisRequestvalidatorsRequestUpdateRequestValidatorSchema` | `src/models/restapis-requestvalidators-request-update-request-validator.ts` |
| `RequestValidator` | `requestValidatorSchema` | `src/models/request-validator.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

