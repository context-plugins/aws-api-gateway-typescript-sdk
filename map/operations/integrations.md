<!-- Generated file — do not edit; regenerated with the SDK. -->

# Integrations — operations

Accessor: `client.integrations` · Source: `src/resources/integrations.ts` · 13 operations · Request and error types: namespace `Integrations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIntegration

- **Signature**: `createIntegration(request: Integrations.CreateIntegrationRequest, options?: RequestOptions): ApiPromise<CreateIntegrationResult, Integrations.CreateIntegrationError>`
- **Wire**: `POST /v2/apis/{ApiId}/integrations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateIntegrationResult`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Integrations.CreateIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrations.CreateIntegrationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `body` | `body` | — | `V2ApisIntegrationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ApisIntegrationsRequest` | `v2ApisIntegrationsRequestSchema` | `src/models/v2-apis-integrations-request.ts` |
| `CreateIntegrationResult` | `createIntegrationResultSchema` | `src/models/create-integration-result.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### deleteIntegration

- **Signature**: `deleteIntegration(request: Integrations.DeleteIntegrationRequest, options?: RequestOptions): ApiPromise<string, Integrations.DeleteIntegrationError>`
- **Wire**: `DELETE /restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/integration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Integrations.DeleteIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrations.DeleteIntegrationRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |
| `httpMethod` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteIntegrationResponse2

- **Signature**: `deleteIntegrationResponse2(request: Integrations.DeleteIntegrationResponse2Request, options?: RequestOptions): ApiPromise<string, Integrations.DeleteIntegrationResponse2Error>`
- **Wire**: `DELETE /restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/integration/responses/{statusCode}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Integrations.DeleteIntegrationResponse2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrations.DeleteIntegrationResponse2Request` (4):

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

### deleteIntegrationAmazonApiGatewayIntegrationsApi

- **Signature**: `deleteIntegrationAmazonApiGatewayIntegrationsApi(request: Integrations.DeleteIntegrationAmazonApiGatewayIntegrationsApiRequest, options?: RequestOptions): ApiPromise<string, Integrations.DeleteIntegrationAmazonApiGatewayIntegrationsApiError>`
- **Wire**: `DELETE /v2/apis/{ApiId}/integrations/{IntegrationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Integrations.DeleteIntegrationAmazonApiGatewayIntegrationsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrations.DeleteIntegrationAmazonApiGatewayIntegrationsApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `integrationId` | `path` | `IntegrationId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getIntegration

- **Signature**: `getIntegration(request: Integrations.GetIntegrationRequest, options?: RequestOptions): ApiPromise<Integration, Integrations.GetIntegrationError>`
- **Wire**: `GET /restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/integration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Integration`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Integrations.GetIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrations.GetIntegrationRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |
| `httpMethod` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Integration` | `integrationSchema` | `src/models/integration.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getIntegrationResponse2

- **Signature**: `getIntegrationResponse2(request: Integrations.GetIntegrationResponse2Request, options?: RequestOptions): ApiPromise<IntegrationResponse, Integrations.GetIntegrationResponse2Error>`
- **Wire**: `GET /restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/integration/responses/{statusCode}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `IntegrationResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Integrations.GetIntegrationResponse2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrations.GetIntegrationResponse2Request` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |
| `httpMethod` | `path` | `string` | yes |
| `statusCode` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `IntegrationResponse` | `integrationResponseSchema` | `src/models/integration-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getIntegrationAmazonApiGatewayIntegrationsApi

- **Signature**: `getIntegrationAmazonApiGatewayIntegrationsApi(request: Integrations.GetIntegrationAmazonApiGatewayIntegrationsApiRequest, options?: RequestOptions): ApiPromise<GetIntegrationResult, Integrations.GetIntegrationAmazonApiGatewayIntegrationsApiError>`
- **Wire**: `GET /v2/apis/{ApiId}/integrations/{IntegrationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetIntegrationResult`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Integrations.GetIntegrationAmazonApiGatewayIntegrationsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrations.GetIntegrationAmazonApiGatewayIntegrationsApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `integrationId` | `path` | `IntegrationId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetIntegrationResult` | `getIntegrationResultSchema` | `src/models/get-integration-result.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getIntegrations

- **Signature**: `getIntegrations(request: Integrations.GetIntegrationsRequest, options?: RequestOptions): ApiPromise<GetIntegrationsResponse, Integrations.GetIntegrationsError>`
- **Wire**: `GET /v2/apis/{ApiId}/integrations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetIntegrationsResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Integrations.GetIntegrationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrations.GetIntegrationsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `maxResults` | `query` | — | `string` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetIntegrationsResponse` | `getIntegrationsResponseSchema` | `src/models/get-integrations-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### putIntegration

- **Signature**: `putIntegration(request: Integrations.PutIntegrationRequest, options?: RequestOptions): ApiPromise<Integration, Integrations.PutIntegrationError>`
- **Wire**: `PUT /restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/integration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Integration`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Integrations.PutIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrations.PutIntegrationRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |
| `httpMethod` | `path` | `string` | yes |
| `body` | `body` | `RestapisResourcesMethodsHttpMethodIntegrationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisResourcesMethodsHttpMethodIntegrationRequest` | `restapisResourcesMethodsHttpMethodIntegrationRequestSchema` | `src/models/restapis-resources-methods-http-method-integration-request.ts` |
| `Integration` | `integrationSchema` | `src/models/integration.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### putIntegrationResponse

- **Signature**: `putIntegrationResponse(request: Integrations.PutIntegrationResponseRequest, options?: RequestOptions): ApiPromise<IntegrationResponse, Integrations.PutIntegrationResponseError>`
- **Wire**: `PUT /restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/integration/responses/{statusCode}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `IntegrationResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Integrations.PutIntegrationResponseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrations.PutIntegrationResponseRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |
| `httpMethod` | `path` | `string` | yes |
| `statusCode` | `path` | `string` | yes |
| `body` | `body` | `RestapisResourcesMethodsHttpMethodIntegrationResponsesStatusCodeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisResourcesMethodsHttpMethodIntegrationResponsesStatusCodeRequest` | `restapisResourcesMethodsHttpMethodIntegrationResponsesStatusCodeRequestSchema` | `src/models/restapis-resources-methods-http-method-integration-responses-status-code-request.ts` |
| `IntegrationResponse` | `integrationResponseSchema` | `src/models/integration-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateIntegration

- **Signature**: `updateIntegration(request: Integrations.UpdateIntegrationRequest, options?: RequestOptions): ApiPromise<Integration, Integrations.UpdateIntegrationError>`
- **Wire**: `PATCH /restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/integration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Integration`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Integrations.UpdateIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrations.UpdateIntegrationRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |
| `httpMethod` | `path` | `string` | yes |
| `body` | `body` | `RestapisResourcesMethodsHttpMethodIntegrationRequestUpdateIntegration` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisResourcesMethodsHttpMethodIntegrationRequestUpdateIntegration` | `restapisResourcesMethodsHttpMethodIntegrationRequestUpdateIntegrationSchema` | `src/models/restapis-resources-methods-http-method-integration-request-update-integration.ts` |
| `Integration` | `integrationSchema` | `src/models/integration.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateIntegrationResponse2

- **Signature**: `updateIntegrationResponse2(request: Integrations.UpdateIntegrationResponse2Request, options?: RequestOptions): ApiPromise<IntegrationResponse, Integrations.UpdateIntegrationResponse2Error>`
- **Wire**: `PATCH /restapis/{restApiId}/resources/{resourceId}/methods/{httpMethod}/integration/responses/{statusCode}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `IntegrationResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Integrations.UpdateIntegrationResponse2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrations.UpdateIntegrationResponse2Request` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |
| `httpMethod` | `path` | `string` | yes |
| `statusCode` | `path` | `string` | yes |
| `body` | `body` | `RestapisResourcesMethodsHttpMethodIntegrationResponsesStatusCodeRequestVariantSxpihd` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisResourcesMethodsHttpMethodIntegrationResponsesStatusCodeRequestVariantSxpihd` | `restapisResourcesMethodsHttpMethodIntegrationResponsesStatusCodeRequestVariantSxpihdSchema` | `src/models/restapis-resources-methods-http-method-integration-responses-status-code-request-variant-sxpihd.ts` |
| `IntegrationResponse` | `integrationResponseSchema` | `src/models/integration-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateIntegrationAmazonApiGatewayIntegrationsApi

- **Signature**: `updateIntegrationAmazonApiGatewayIntegrationsApi(request: Integrations.UpdateIntegrationAmazonApiGatewayIntegrationsApiRequest, options?: RequestOptions): ApiPromise<UpdateIntegrationResult, Integrations.UpdateIntegrationAmazonApiGatewayIntegrationsApiError>`
- **Wire**: `PATCH /v2/apis/{ApiId}/integrations/{IntegrationId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateIntegrationResult`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Integrations.UpdateIntegrationAmazonApiGatewayIntegrationsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrations.UpdateIntegrationAmazonApiGatewayIntegrationsApiRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `integrationId` | `path` | `IntegrationId` | `string` | yes |
| `body` | `body` | — | `V2ApisIntegrationsRequestUpdateIntegration` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ApisIntegrationsRequestUpdateIntegration` | `v2ApisIntegrationsRequestUpdateIntegrationSchema` | `src/models/v2-apis-integrations-request-update-integration.ts` |
| `UpdateIntegrationResult` | `updateIntegrationResultSchema` | `src/models/update-integration-result.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

