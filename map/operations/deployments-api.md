<!-- Generated file — do not edit; regenerated with the SDK. -->

# DeploymentsApi — operations

Accessor: `client.deploymentsApi` · Source: `src/resources/deployments-api.ts` · 10 operations · Request and error types: namespace `DeploymentsApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDeployment

- **Signature**: `createDeployment(request: DeploymentsApi.CreateDeploymentRequest, options?: RequestOptions): ApiPromise<Deployment, DeploymentsApi.CreateDeploymentError>`
- **Wire**: `POST /restapis/{restApiId}/deployments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Deployment`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DeploymentsApi.CreateDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeploymentsApi.CreateDeploymentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `body` | `body` | `RestapisDeploymentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisDeploymentsRequest` | `restapisDeploymentsRequestSchema` | `src/models/restapis-deployments-request.ts` |
| `Deployment` | `deploymentSchema` | `src/models/deployment.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### createDeploymentAmazonApiGatewayDeploymentsApi

- **Signature**: `createDeploymentAmazonApiGatewayDeploymentsApi(request: DeploymentsApi.CreateDeploymentAmazonApiGatewayDeploymentsApiRequest, options?: RequestOptions): ApiPromise<CreateDeploymentResponse, DeploymentsApi.CreateDeploymentAmazonApiGatewayDeploymentsApiError>`
- **Wire**: `POST /v2/apis/{ApiId}/deployments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDeploymentResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DeploymentsApi.CreateDeploymentAmazonApiGatewayDeploymentsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeploymentsApi.CreateDeploymentAmazonApiGatewayDeploymentsApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `body` | `body` | — | `V2ApisDeploymentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ApisDeploymentsRequest` | `v2ApisDeploymentsRequestSchema` | `src/models/v2-apis-deployments-request.ts` |
| `CreateDeploymentResponse` | `createDeploymentResponseSchema` | `src/models/create-deployment-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### deleteDeployment

- **Signature**: `deleteDeployment(request: DeploymentsApi.DeleteDeploymentRequest, options?: RequestOptions): ApiPromise<string, DeploymentsApi.DeleteDeploymentError>`
- **Wire**: `DELETE /restapis/{restApiId}/deployments/{deploymentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DeploymentsApi.DeleteDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeploymentsApi.DeleteDeploymentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `deploymentId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteDeploymentAmazonApiGatewayDeploymentsApi

- **Signature**: `deleteDeploymentAmazonApiGatewayDeploymentsApi(request: DeploymentsApi.DeleteDeploymentAmazonApiGatewayDeploymentsApiRequest, options?: RequestOptions): ApiPromise<string, DeploymentsApi.DeleteDeploymentAmazonApiGatewayDeploymentsApiError>`
- **Wire**: `DELETE /v2/apis/{ApiId}/deployments/{DeploymentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DeploymentsApi.DeleteDeploymentAmazonApiGatewayDeploymentsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeploymentsApi.DeleteDeploymentAmazonApiGatewayDeploymentsApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `deploymentId` | `path` | `DeploymentId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getDeployment

- **Signature**: `getDeployment(request: DeploymentsApi.GetDeploymentRequest, options?: RequestOptions): ApiPromise<Deployment, DeploymentsApi.GetDeploymentError>`
- **Wire**: `GET /restapis/{restApiId}/deployments/{deploymentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Deployment`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DeploymentsApi.GetDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeploymentsApi.GetDeploymentRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `deploymentId` | `path` | `string` | yes |
| `embed` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Deployment` | `deploymentSchema` | `src/models/deployment.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getDeploymentAmazonApiGatewayDeploymentsApi

- **Signature**: `getDeploymentAmazonApiGatewayDeploymentsApi(request: DeploymentsApi.GetDeploymentAmazonApiGatewayDeploymentsApiRequest, options?: RequestOptions): ApiPromise<GetDeploymentResponse, DeploymentsApi.GetDeploymentAmazonApiGatewayDeploymentsApiError>`
- **Wire**: `GET /v2/apis/{ApiId}/deployments/{DeploymentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDeploymentResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DeploymentsApi.GetDeploymentAmazonApiGatewayDeploymentsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeploymentsApi.GetDeploymentAmazonApiGatewayDeploymentsApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `deploymentId` | `path` | `DeploymentId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDeploymentResponse` | `getDeploymentResponseSchema` | `src/models/get-deployment-response.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getDeployments

- **Signature**: `getDeployments(request: DeploymentsApi.GetDeploymentsRequest, options?: RequestOptions): ApiPromise<Deployments, DeploymentsApi.GetDeploymentsError>`
- **Wire**: `GET /restapis/{restApiId}/deployments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Deployments`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DeploymentsApi.GetDeploymentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeploymentsApi.GetDeploymentsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `position` | `query` | `string` | no |
| `limit` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Deployments` | `deploymentsSchema` | `src/models/deployments.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getDeploymentsAmazonApiGatewayDeploymentsApi

- **Signature**: `getDeploymentsAmazonApiGatewayDeploymentsApi(request: DeploymentsApi.GetDeploymentsAmazonApiGatewayDeploymentsApiRequest, options?: RequestOptions): ApiPromise<GetDeploymentsResponse, DeploymentsApi.GetDeploymentsAmazonApiGatewayDeploymentsApiError>`
- **Wire**: `GET /v2/apis/{ApiId}/deployments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDeploymentsResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DeploymentsApi.GetDeploymentsAmazonApiGatewayDeploymentsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeploymentsApi.GetDeploymentsAmazonApiGatewayDeploymentsApiRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `maxResults` | `query` | — | `string` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDeploymentsResponse` | `getDeploymentsResponseSchema` | `src/models/get-deployments-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### updateDeployment

- **Signature**: `updateDeployment(request: DeploymentsApi.UpdateDeploymentRequest, options?: RequestOptions): ApiPromise<Deployment, DeploymentsApi.UpdateDeploymentError>`
- **Wire**: `PATCH /restapis/{restApiId}/deployments/{deploymentId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Deployment`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DeploymentsApi.UpdateDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeploymentsApi.UpdateDeploymentRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `deploymentId` | `path` | `string` | yes |
| `body` | `body` | `RestapisDeploymentsRequestUpdateDeployment` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisDeploymentsRequestUpdateDeployment` | `restapisDeploymentsRequestUpdateDeploymentSchema` | `src/models/restapis-deployments-request-update-deployment.ts` |
| `Deployment` | `deploymentSchema` | `src/models/deployment.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateDeploymentAmazonApiGatewayDeploymentsApi

- **Signature**: `updateDeploymentAmazonApiGatewayDeploymentsApi(request: DeploymentsApi.UpdateDeploymentAmazonApiGatewayDeploymentsApiRequest, options?: RequestOptions): ApiPromise<UpdateDeploymentResponse, DeploymentsApi.UpdateDeploymentAmazonApiGatewayDeploymentsApiError>`
- **Wire**: `PATCH /v2/apis/{ApiId}/deployments/{DeploymentId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDeploymentResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DeploymentsApi.UpdateDeploymentAmazonApiGatewayDeploymentsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeploymentsApi.UpdateDeploymentAmazonApiGatewayDeploymentsApiRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `deploymentId` | `path` | `DeploymentId` | `string` | yes |
| `body` | `body` | — | `V2ApisDeploymentsRequestUpdateDeployment` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ApisDeploymentsRequestUpdateDeployment` | `v2ApisDeploymentsRequestUpdateDeploymentSchema` | `src/models/v2-apis-deployments-request-update-deployment.ts` |
| `UpdateDeploymentResponse` | `updateDeploymentResponseSchema` | `src/models/update-deployment-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

