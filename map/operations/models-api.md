<!-- Generated file — do not edit; regenerated with the SDK. -->

# ModelsApi — operations

Accessor: `client.modelsApi` · Source: `src/resources/models-api.ts` · 10 operations · Request and error types: namespace `ModelsApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createModel

- **Signature**: `createModel(request: ModelsApi.CreateModelRequest, options?: RequestOptions): ApiPromise<Model, ModelsApi.CreateModelError>`
- **Wire**: `POST /restapis/{restApiId}/models`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Model`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ModelsApi.CreateModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelsApi.CreateModelRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `body` | `body` | `RestapisModelsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisModelsRequest` | `restapisModelsRequestSchema` | `src/models/restapis-models-request.ts` |
| `Model` | `modelSchema` | `src/models/model.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### createModelAmazonApiGatewayModelsApi

- **Signature**: `createModelAmazonApiGatewayModelsApi(request: ModelsApi.CreateModelAmazonApiGatewayModelsApiRequest, options?: RequestOptions): ApiPromise<CreateModelResponse, ModelsApi.CreateModelAmazonApiGatewayModelsApiError>`
- **Wire**: `POST /v2/apis/{ApiId}/models`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateModelResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ModelsApi.CreateModelAmazonApiGatewayModelsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelsApi.CreateModelAmazonApiGatewayModelsApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `body` | `body` | — | `V2ApisModelsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ApisModelsRequest` | `v2ApisModelsRequestSchema` | `src/models/v2-apis-models-request.ts` |
| `CreateModelResponse` | `createModelResponseSchema` | `src/models/create-model-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### deleteModel

- **Signature**: `deleteModel(request: ModelsApi.DeleteModelRequest, options?: RequestOptions): ApiPromise<string, ModelsApi.DeleteModelError>`
- **Wire**: `DELETE /restapis/{restApiId}/models/{modelName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ModelsApi.DeleteModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelsApi.DeleteModelRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `modelName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteModelAmazonApiGatewayModelsApi

- **Signature**: `deleteModelAmazonApiGatewayModelsApi(request: ModelsApi.DeleteModelAmazonApiGatewayModelsApiRequest, options?: RequestOptions): ApiPromise<string, ModelsApi.DeleteModelAmazonApiGatewayModelsApiError>`
- **Wire**: `DELETE /v2/apis/{ApiId}/models/{ModelId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ModelsApi.DeleteModelAmazonApiGatewayModelsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelsApi.DeleteModelAmazonApiGatewayModelsApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `modelId` | `path` | `ModelId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getModel

- **Signature**: `getModel(request: ModelsApi.GetModelRequest, options?: RequestOptions): ApiPromise<Model, ModelsApi.GetModelError>`
- **Wire**: `GET /restapis/{restApiId}/models/{modelName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Model`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ModelsApi.GetModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelsApi.GetModelRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `modelName` | `path` | `string` | yes |
| `flatten` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Model` | `modelSchema` | `src/models/model.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getModelAmazonApiGatewayModelsApi

- **Signature**: `getModelAmazonApiGatewayModelsApi(request: ModelsApi.GetModelAmazonApiGatewayModelsApiRequest, options?: RequestOptions): ApiPromise<GetModelResponse, ModelsApi.GetModelAmazonApiGatewayModelsApiError>`
- **Wire**: `GET /v2/apis/{ApiId}/models/{ModelId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetModelResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ModelsApi.GetModelAmazonApiGatewayModelsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelsApi.GetModelAmazonApiGatewayModelsApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `modelId` | `path` | `ModelId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetModelResponse` | `getModelResponseSchema` | `src/models/get-model-response.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getModels

- **Signature**: `getModels(request: ModelsApi.GetModelsRequest, options?: RequestOptions): ApiPromise<Models, ModelsApi.GetModelsError>`
- **Wire**: `GET /restapis/{restApiId}/models`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Models`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ModelsApi.GetModelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelsApi.GetModelsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `position` | `query` | `string` | no |
| `limit` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Models` | `modelsSchema` | `src/models/models.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getModelsAmazonApiGatewayModelsApi

- **Signature**: `getModelsAmazonApiGatewayModelsApi(request: ModelsApi.GetModelsAmazonApiGatewayModelsApiRequest, options?: RequestOptions): ApiPromise<GetModelsResponse, ModelsApi.GetModelsAmazonApiGatewayModelsApiError>`
- **Wire**: `GET /v2/apis/{ApiId}/models`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetModelsResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ModelsApi.GetModelsAmazonApiGatewayModelsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelsApi.GetModelsAmazonApiGatewayModelsApiRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `maxResults` | `query` | — | `string` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetModelsResponse` | `getModelsResponseSchema` | `src/models/get-models-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### updateModel

- **Signature**: `updateModel(request: ModelsApi.UpdateModelRequest, options?: RequestOptions): ApiPromise<Model, ModelsApi.UpdateModelError>`
- **Wire**: `PATCH /restapis/{restApiId}/models/{modelName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Model`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ModelsApi.UpdateModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelsApi.UpdateModelRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `modelName` | `path` | `string` | yes |
| `body` | `body` | `RestapisModelsRequestUpdateModel` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisModelsRequestUpdateModel` | `restapisModelsRequestUpdateModelSchema` | `src/models/restapis-models-request-update-model.ts` |
| `Model` | `modelSchema` | `src/models/model.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateModelAmazonApiGatewayModelsApi

- **Signature**: `updateModelAmazonApiGatewayModelsApi(request: ModelsApi.UpdateModelAmazonApiGatewayModelsApiRequest, options?: RequestOptions): ApiPromise<UpdateModelResponse, ModelsApi.UpdateModelAmazonApiGatewayModelsApiError>`
- **Wire**: `PATCH /v2/apis/{ApiId}/models/{ModelId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateModelResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ModelsApi.UpdateModelAmazonApiGatewayModelsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelsApi.UpdateModelAmazonApiGatewayModelsApiRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `modelId` | `path` | `ModelId` | `string` | yes |
| `body` | `body` | — | `V2ApisModelsRequestUpdateModel` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ApisModelsRequestUpdateModel` | `v2ApisModelsRequestUpdateModelSchema` | `src/models/v2-apis-models-request-update-model.ts` |
| `UpdateModelResponse` | `updateModelResponseSchema` | `src/models/update-model-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

