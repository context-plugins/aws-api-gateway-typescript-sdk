<!-- Generated file — do not edit; regenerated with the SDK. -->

# Integrationresponses — operations

Accessor: `client.integrationresponses` · Source: `src/resources/integrationresponses.ts` · 5 operations · Request and error types: namespace `Integrationresponses`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIntegrationResponse

- **Signature**: `createIntegrationResponse(request: Integrationresponses.CreateIntegrationResponseRequest, options?: RequestOptions): ApiPromise<CreateIntegrationResponseResponse, Integrationresponses.CreateIntegrationResponseError>`
- **Wire**: `POST /v2/apis/{ApiId}/integrations/{IntegrationId}/integrationresponses`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateIntegrationResponseResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Integrationresponses.CreateIntegrationResponseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrationresponses.CreateIntegrationResponseRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `integrationId` | `path` | `IntegrationId` | `string` | yes |
| `body` | `body` | — | `V2ApisIntegrationsIntegrationresponsesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ApisIntegrationsIntegrationresponsesRequest` | `v2ApisIntegrationsIntegrationresponsesRequestSchema` | `src/models/v2-apis-integrations-integrationresponses-request.ts` |
| `CreateIntegrationResponseResponse` | `createIntegrationResponseResponseSchema` | `src/models/create-integration-response-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### deleteIntegrationResponse

- **Signature**: `deleteIntegrationResponse(request: Integrationresponses.DeleteIntegrationResponseRequest, options?: RequestOptions): ApiPromise<string, Integrationresponses.DeleteIntegrationResponseError>`
- **Wire**: `DELETE /v2/apis/{ApiId}/integrations/{IntegrationId}/integrationresponses/{IntegrationResponseId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Integrationresponses.DeleteIntegrationResponseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrationresponses.DeleteIntegrationResponseRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `integrationId` | `path` | `IntegrationId` | `string` | yes |
| `integrationResponseId` | `path` | `IntegrationResponseId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getIntegrationResponse

- **Signature**: `getIntegrationResponse(request: Integrationresponses.GetIntegrationResponseRequest, options?: RequestOptions): ApiPromise<GetIntegrationResponseResponse, Integrationresponses.GetIntegrationResponseError>`
- **Wire**: `GET /v2/apis/{ApiId}/integrations/{IntegrationId}/integrationresponses/{IntegrationResponseId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetIntegrationResponseResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Integrationresponses.GetIntegrationResponseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrationresponses.GetIntegrationResponseRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `integrationId` | `path` | `IntegrationId` | `string` | yes |
| `integrationResponseId` | `path` | `IntegrationResponseId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetIntegrationResponseResponse` | `getIntegrationResponseResponseSchema` | `src/models/get-integration-response-response.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getIntegrationResponses

- **Signature**: `getIntegrationResponses(request: Integrationresponses.GetIntegrationResponsesRequest, options?: RequestOptions): ApiPromise<GetIntegrationResponsesResponse, Integrationresponses.GetIntegrationResponsesError>`
- **Wire**: `GET /v2/apis/{ApiId}/integrations/{IntegrationId}/integrationresponses`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetIntegrationResponsesResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Integrationresponses.GetIntegrationResponsesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrationresponses.GetIntegrationResponsesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `integrationId` | `path` | `IntegrationId` | `string` | yes |
| `maxResults` | `query` | — | `string` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetIntegrationResponsesResponse` | `getIntegrationResponsesResponseSchema` | `src/models/get-integration-responses-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### updateIntegrationResponse

- **Signature**: `updateIntegrationResponse(request: Integrationresponses.UpdateIntegrationResponseRequest, options?: RequestOptions): ApiPromise<UpdateIntegrationResponseResponse, Integrationresponses.UpdateIntegrationResponseError>`
- **Wire**: `PATCH /v2/apis/{ApiId}/integrations/{IntegrationId}/integrationresponses/{IntegrationResponseId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateIntegrationResponseResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Integrationresponses.UpdateIntegrationResponseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrationresponses.UpdateIntegrationResponseRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `integrationId` | `path` | `IntegrationId` | `string` | yes |
| `integrationResponseId` | `path` | `IntegrationResponseId` | `string` | yes |
| `body` | `body` | — | `V2ApisIntegrationsIntegrationresponsesIntegrationResponseIdRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ApisIntegrationsIntegrationresponsesIntegrationResponseIdRequest` | `v2ApisIntegrationsIntegrationresponsesIntegrationResponseIdRequestSchema` | `src/models/v2-apis-integrations-integrationresponses-integration-response-id-request.ts` |
| `UpdateIntegrationResponseResponse` | `updateIntegrationResponseResponseSchema` | `src/models/update-integration-response-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

