<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 19 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAccessLogSettings

- **Signature**: `deleteAccessLogSettings(request: Operations.DeleteAccessLogSettingsRequest, options?: RequestOptions): ApiPromise<string, Operations.DeleteAccessLogSettingsError>`
- **Wire**: `DELETE /v2/apis/{ApiId}/stages/{StageName}/accesslogsettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Operations.DeleteAccessLogSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteAccessLogSettingsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `stageName` | `path` | `StageName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### deleteCorsConfiguration

- **Signature**: `deleteCorsConfiguration(request: Operations.DeleteCorsConfigurationRequest, options?: RequestOptions): ApiPromise<string, Operations.DeleteCorsConfigurationError>`
- **Wire**: `DELETE /v2/apis/{ApiId}/cors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Operations.DeleteCorsConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteCorsConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### deleteRouteRequestParameter

- **Signature**: `deleteRouteRequestParameter(request: Operations.DeleteRouteRequestParameterRequest, options?: RequestOptions): ApiPromise<string, Operations.DeleteRouteRequestParameterError>`
- **Wire**: `DELETE /v2/apis/{ApiId}/routes/{RouteId}/requestparameters/{RequestParameterKey}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Operations.DeleteRouteRequestParameterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteRouteRequestParameterRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `requestParameterKey` | `path` | `RequestParameterKey` | `string` | yes |
| `routeId` | `path` | `RouteId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### deleteRouteSettings

- **Signature**: `deleteRouteSettings(request: Operations.DeleteRouteSettingsRequest, options?: RequestOptions): ApiPromise<string, Operations.DeleteRouteSettingsError>`
- **Wire**: `DELETE /v2/apis/{ApiId}/stages/{StageName}/routesettings/{RouteKey}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Operations.DeleteRouteSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteRouteSettingsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `routeKey` | `path` | `RouteKey` | `string` | yes |
| `stageName` | `path` | `StageName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### disablePortal

- **Signature**: `disablePortal(request: Operations.DisablePortalRequest, options?: RequestOptions): ApiPromise<string, Operations.DisablePortalError>`
- **Wire**: `DELETE /v2/portals/{PortalId}/publish`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Operations.DisablePortalError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisablePortalRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `portalId` | `path` | `PortalId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### exportApi

- **Signature**: `exportApi(request: Operations.ExportApiRequest, options?: RequestOptions): ApiPromise<ExportApiResponse, Operations.ExportApiError>`
- **Wire**: `GET /v2/apis/{ApiId}/exports/{Specification}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ExportApiResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Operations.ExportApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ExportApiRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `specification` | `path` | `Specification` | `string` | yes |
| `outputType` | `query` | — | `string` | yes |
| `exportVersion` | `query` | — | `string` | no |
| `includeExtensions` | `query` | — | `boolean` | no |
| `stageName` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ExportApiResponse` | `exportApiResponseSchema` | `src/models/export-api-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getAccount

- **Signature**: `getAccount(options?: RequestOptions): ApiPromise<Account, Operations.GetAccountError>`
- **Wire**: `GET /account`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Account`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Operations.GetAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `Account` | `accountSchema` | `src/models/account.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getExport

- **Signature**: `getExport(request: Operations.GetExportRequest, options?: RequestOptions): ApiPromise<ExportResponse, Operations.GetExportError>`
- **Wire**: `GET /restapis/{restApiId}/stages/{stageName}/exports/{exportType}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ExportResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Operations.GetExportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetExportRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `restApiId` | `path` | — | `string` | yes |
| `stageName` | `path` | — | `string` | yes |
| `exportType` | `path` | — | `string` | yes |
| `accept` | `header` | `Accept` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ExportResponse` | `exportResponseSchema` | `src/models/export-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getModelTemplate

- **Signature**: `getModelTemplate(request: Operations.GetModelTemplateRequest, options?: RequestOptions): ApiPromise<Template, Operations.GetModelTemplateError>`
- **Wire**: `GET /restapis/{restApiId}/models/{modelName}/default_template`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Template`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Operations.GetModelTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetModelTemplateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `modelName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Template` | `templateSchema` | `src/models/template.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getModelTemplateAmazonApiGatewayOperationsApi

- **Signature**: `getModelTemplateAmazonApiGatewayOperationsApi(request: Operations.GetModelTemplateAmazonApiGatewayOperationsApiRequest, options?: RequestOptions): ApiPromise<GetModelTemplateResponse, Operations.GetModelTemplateAmazonApiGatewayOperationsApiError>`
- **Wire**: `GET /v2/apis/{ApiId}/models/{ModelId}/template`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetModelTemplateResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Operations.GetModelTemplateAmazonApiGatewayOperationsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetModelTemplateAmazonApiGatewayOperationsApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `modelId` | `path` | `ModelId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetModelTemplateResponse` | `getModelTemplateResponseSchema` | `src/models/get-model-template-response.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getSdk

- **Signature**: `getSdk(request: Operations.GetSdkRequest, options?: RequestOptions): ApiPromise<SdkResponse, Operations.GetSdkError>`
- **Wire**: `GET /restapis/{restApiId}/stages/{stageName}/sdks/{sdkType}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SdkResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Operations.GetSdkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSdkRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `stageName` | `path` | `string` | yes |
| `sdkType` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SdkResponse` | `sdkResponseSchema` | `src/models/sdk-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getSdkType

- **Signature**: `getSdkType(request: Operations.GetSdkTypeRequest, options?: RequestOptions): ApiPromise<SdkType, Operations.GetSdkTypeError>`
- **Wire**: `GET /sdktypes/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SdkType`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Operations.GetSdkTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSdkTypeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SdkType` | `sdkTypeSchema` | `src/models/sdk-type.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getSdkTypes

- **Signature**: `getSdkTypes(request?: Operations.GetSdkTypesRequest, options?: RequestOptions): ApiPromise<SdkTypes, Operations.GetSdkTypesError>`
- **Wire**: `GET /sdktypes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SdkTypes`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Operations.GetSdkTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSdkTypesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `position` | `query` | `string` | no |
| `limit` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SdkTypes` | `sdkTypesSchema` | `src/models/sdk-types.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getUsage

- **Signature**: `getUsage(request: Operations.GetUsageRequest, options?: RequestOptions): ApiPromise<Usage, Operations.GetUsageError>`
- **Wire**: `GET /usageplans/{usagePlanId}/usage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Usage`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Operations.GetUsageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetUsageRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `usagePlanId` | `path` | `string` | yes |
| `startDate` | `query` | `string` | yes |
| `endDate` | `query` | `string` | yes |
| `keyId` | `query` | `string` | no |
| `position` | `query` | `string` | no |
| `limit` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Usage` | `usageSchema` | `src/models/usage.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### previewPortal

- **Signature**: `previewPortal(request: Operations.PreviewPortalRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.PreviewPortalError>`
- **Wire**: `POST /v2/portals/{PortalId}/preview`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Operations.PreviewPortalError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PreviewPortalRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `portalId` | `path` | `PortalId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### publishPortal

- **Signature**: `publishPortal(request: Operations.PublishPortalRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.PublishPortalError>`
- **Wire**: `POST /v2/portals/{PortalId}/publish`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Operations.PublishPortalError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PublishPortalRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `portalId` | `path` | `PortalId` | `string` | yes |
| `body` | `body` | — | `V2PortalsPublishRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2PortalsPublishRequest` | `v2PortalsPublishRequestSchema` | `src/models/v2-portals-publish-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### rejectDomainNameAccessAssociation

- **Signature**: `rejectDomainNameAccessAssociation(request: Operations.RejectDomainNameAccessAssociationRequest, options?: RequestOptions): ApiPromise<string, Operations.RejectDomainNameAccessAssociationError>`
- **Wire**: `POST /rejectdomainnameaccessassociations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Operations.RejectDomainNameAccessAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RejectDomainNameAccessAssociationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainNameAccessAssociationArn` | `query` | `string` | yes |
| `domainNameArn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateAccount

- **Signature**: `updateAccount(request?: Operations.UpdateAccountRequest, options?: RequestOptions): ApiPromise<Account, Operations.UpdateAccountError>`
- **Wire**: `PATCH /account`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Account`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Operations.UpdateAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateAccountRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AccountRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountRequest` | `accountRequestSchema` | `src/models/account-request.ts` |
| `Account` | `accountSchema` | `src/models/account.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateUsage

- **Signature**: `updateUsage(request: Operations.UpdateUsageRequest, options?: RequestOptions): ApiPromise<Usage, Operations.UpdateUsageError>`
- **Wire**: `PATCH /usageplans/{usagePlanId}/keys/{keyId}/usage`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Usage`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Operations.UpdateUsageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateUsageRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `usagePlanId` | `path` | `string` | yes |
| `keyId` | `path` | `string` | yes |
| `body` | `body` | `UsageplansKeysUsageRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsageplansKeysUsageRequest` | `usageplansKeysUsageRequestSchema` | `src/models/usageplans-keys-usage-request.ts` |
| `Usage` | `usageSchema` | `src/models/usage.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

