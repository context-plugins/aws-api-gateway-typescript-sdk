<!-- Generated file — do not edit; regenerated with the SDK. -->

# StagesApi — operations

Accessor: `client.stagesApi` · Source: `src/resources/stages-api.ts` · 10 operations · Request and error types: namespace `StagesApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createStage

- **Signature**: `createStage(request: StagesApi.CreateStageRequest, options?: RequestOptions): ApiPromise<Stage, StagesApi.CreateStageError>`
- **Wire**: `POST /restapis/{restApiId}/stages`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Stage`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `StagesApi.CreateStageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StagesApi.CreateStageRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `body` | `body` | `RestapisStagesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisStagesRequest` | `restapisStagesRequestSchema` | `src/models/restapis-stages-request.ts` |
| `Stage` | `stageSchema` | `src/models/stage.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### createStageAmazonApiGatewayStagesApi

- **Signature**: `createStageAmazonApiGatewayStagesApi(request: StagesApi.CreateStageAmazonApiGatewayStagesApiRequest, options?: RequestOptions): ApiPromise<CreateStageResponse, StagesApi.CreateStageAmazonApiGatewayStagesApiError>`
- **Wire**: `POST /v2/apis/{ApiId}/stages`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateStageResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `StagesApi.CreateStageAmazonApiGatewayStagesApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StagesApi.CreateStageAmazonApiGatewayStagesApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `body` | `body` | — | `V2ApisStagesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ApisStagesRequest` | `v2ApisStagesRequestSchema` | `src/models/v2-apis-stages-request.ts` |
| `CreateStageResponse` | `createStageResponseSchema` | `src/models/create-stage-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### deleteStage

- **Signature**: `deleteStage(request: StagesApi.DeleteStageRequest, options?: RequestOptions): ApiPromise<string, StagesApi.DeleteStageError>`
- **Wire**: `DELETE /restapis/{restApiId}/stages/{stageName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `StagesApi.DeleteStageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StagesApi.DeleteStageRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `stageName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteStageAmazonApiGatewayStagesApi

- **Signature**: `deleteStageAmazonApiGatewayStagesApi(request: StagesApi.DeleteStageAmazonApiGatewayStagesApiRequest, options?: RequestOptions): ApiPromise<string, StagesApi.DeleteStageAmazonApiGatewayStagesApiError>`
- **Wire**: `DELETE /v2/apis/{ApiId}/stages/{StageName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `StagesApi.DeleteStageAmazonApiGatewayStagesApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StagesApi.DeleteStageAmazonApiGatewayStagesApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `stageName` | `path` | `StageName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getStage

- **Signature**: `getStage(request: StagesApi.GetStageRequest, options?: RequestOptions): ApiPromise<Stage, StagesApi.GetStageError>`
- **Wire**: `GET /restapis/{restApiId}/stages/{stageName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Stage`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `StagesApi.GetStageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StagesApi.GetStageRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `stageName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Stage` | `stageSchema` | `src/models/stage.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getStageAmazonApiGatewayStagesApi

- **Signature**: `getStageAmazonApiGatewayStagesApi(request: StagesApi.GetStageAmazonApiGatewayStagesApiRequest, options?: RequestOptions): ApiPromise<GetStageResponse, StagesApi.GetStageAmazonApiGatewayStagesApiError>`
- **Wire**: `GET /v2/apis/{ApiId}/stages/{StageName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetStageResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `StagesApi.GetStageAmazonApiGatewayStagesApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StagesApi.GetStageAmazonApiGatewayStagesApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `stageName` | `path` | `StageName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetStageResponse` | `getStageResponseSchema` | `src/models/get-stage-response.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getStages

- **Signature**: `getStages(request: StagesApi.GetStagesRequest, options?: RequestOptions): ApiPromise<Stages, StagesApi.GetStagesError>`
- **Wire**: `GET /restapis/{restApiId}/stages`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Stages`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `StagesApi.GetStagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StagesApi.GetStagesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `deploymentId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Stages` | `stagesSchema` | `src/models/stages.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getStagesAmazonApiGatewayStagesApi

- **Signature**: `getStagesAmazonApiGatewayStagesApi(request: StagesApi.GetStagesAmazonApiGatewayStagesApiRequest, options?: RequestOptions): ApiPromise<GetStagesResponse, StagesApi.GetStagesAmazonApiGatewayStagesApiError>`
- **Wire**: `GET /v2/apis/{ApiId}/stages`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetStagesResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `StagesApi.GetStagesAmazonApiGatewayStagesApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StagesApi.GetStagesAmazonApiGatewayStagesApiRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `maxResults` | `query` | — | `string` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetStagesResponse` | `getStagesResponseSchema` | `src/models/get-stages-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### updateStage

- **Signature**: `updateStage(request: StagesApi.UpdateStageRequest, options?: RequestOptions): ApiPromise<Stage, StagesApi.UpdateStageError>`
- **Wire**: `PATCH /restapis/{restApiId}/stages/{stageName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Stage`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `StagesApi.UpdateStageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StagesApi.UpdateStageRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `stageName` | `path` | `string` | yes |
| `body` | `body` | `RestapisStagesRequestUpdateStage` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisStagesRequestUpdateStage` | `restapisStagesRequestUpdateStageSchema` | `src/models/restapis-stages-request-update-stage.ts` |
| `Stage` | `stageSchema` | `src/models/stage.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateStageAmazonApiGatewayStagesApi

- **Signature**: `updateStageAmazonApiGatewayStagesApi(request: StagesApi.UpdateStageAmazonApiGatewayStagesApiRequest, options?: RequestOptions): ApiPromise<UpdateStageResponse, StagesApi.UpdateStageAmazonApiGatewayStagesApiError>`
- **Wire**: `PATCH /v2/apis/{ApiId}/stages/{StageName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateStageResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `StagesApi.UpdateStageAmazonApiGatewayStagesApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StagesApi.UpdateStageAmazonApiGatewayStagesApiRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `stageName` | `path` | `StageName` | `string` | yes |
| `body` | `body` | — | `V2ApisStagesRequestUpdateStage` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ApisStagesRequestUpdateStage` | `v2ApisStagesRequestUpdateStageSchema` | `src/models/v2-apis-stages-request-update-stage.ts` |
| `UpdateStageResponse` | `updateStageResponseSchema` | `src/models/update-stage-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

