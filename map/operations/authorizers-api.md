<!-- Generated file — do not edit; regenerated with the SDK. -->

# AuthorizersApi — operations

Accessor: `client.authorizersApi` · Source: `src/resources/authorizers-api.ts` · 11 operations · Request and error types: namespace `AuthorizersApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAuthorizer

- **Signature**: `createAuthorizer(request: AuthorizersApi.CreateAuthorizerRequest, options?: RequestOptions): ApiPromise<Authorizer, AuthorizersApi.CreateAuthorizerError>`
- **Wire**: `POST /restapis/{restApiId}/authorizers`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Authorizer`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `AuthorizersApi.CreateAuthorizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AuthorizersApi.CreateAuthorizerRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `body` | `body` | `RestapisAuthorizersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisAuthorizersRequest` | `restapisAuthorizersRequestSchema` | `src/models/restapis-authorizers-request.ts` |
| `Authorizer` | `authorizerSchema` | `src/models/authorizer.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### createAuthorizerAmazonApiGatewayAuthorizersApi

- **Signature**: `createAuthorizerAmazonApiGatewayAuthorizersApi(request: AuthorizersApi.CreateAuthorizerAmazonApiGatewayAuthorizersApiRequest, options?: RequestOptions): ApiPromise<CreateAuthorizerResponse, AuthorizersApi.CreateAuthorizerAmazonApiGatewayAuthorizersApiError>`
- **Wire**: `POST /v2/apis/{ApiId}/authorizers`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAuthorizerResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `AuthorizersApi.CreateAuthorizerAmazonApiGatewayAuthorizersApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AuthorizersApi.CreateAuthorizerAmazonApiGatewayAuthorizersApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `body` | `body` | — | `V2ApisAuthorizersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ApisAuthorizersRequest` | `v2ApisAuthorizersRequestSchema` | `src/models/v2-apis-authorizers-request.ts` |
| `CreateAuthorizerResponse` | `createAuthorizerResponseSchema` | `src/models/create-authorizer-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### deleteAuthorizer

- **Signature**: `deleteAuthorizer(request: AuthorizersApi.DeleteAuthorizerRequest, options?: RequestOptions): ApiPromise<string, AuthorizersApi.DeleteAuthorizerError>`
- **Wire**: `DELETE /restapis/{restApiId}/authorizers/{authorizerId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `AuthorizersApi.DeleteAuthorizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AuthorizersApi.DeleteAuthorizerRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `authorizerId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteAuthorizerAmazonApiGatewayAuthorizersApi

- **Signature**: `deleteAuthorizerAmazonApiGatewayAuthorizersApi(request: AuthorizersApi.DeleteAuthorizerAmazonApiGatewayAuthorizersApiRequest, options?: RequestOptions): ApiPromise<string, AuthorizersApi.DeleteAuthorizerAmazonApiGatewayAuthorizersApiError>`
- **Wire**: `DELETE /v2/apis/{ApiId}/authorizers/{AuthorizerId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `AuthorizersApi.DeleteAuthorizerAmazonApiGatewayAuthorizersApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AuthorizersApi.DeleteAuthorizerAmazonApiGatewayAuthorizersApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `authorizerId` | `path` | `AuthorizerId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getAuthorizer

- **Signature**: `getAuthorizer(request: AuthorizersApi.GetAuthorizerRequest, options?: RequestOptions): ApiPromise<Authorizer, AuthorizersApi.GetAuthorizerError>`
- **Wire**: `GET /restapis/{restApiId}/authorizers/{authorizerId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Authorizer`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `AuthorizersApi.GetAuthorizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AuthorizersApi.GetAuthorizerRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `authorizerId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Authorizer` | `authorizerSchema` | `src/models/authorizer.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getAuthorizerAmazonApiGatewayAuthorizersApi

- **Signature**: `getAuthorizerAmazonApiGatewayAuthorizersApi(request: AuthorizersApi.GetAuthorizerAmazonApiGatewayAuthorizersApiRequest, options?: RequestOptions): ApiPromise<GetAuthorizerResponse, AuthorizersApi.GetAuthorizerAmazonApiGatewayAuthorizersApiError>`
- **Wire**: `GET /v2/apis/{ApiId}/authorizers/{AuthorizerId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAuthorizerResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `AuthorizersApi.GetAuthorizerAmazonApiGatewayAuthorizersApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AuthorizersApi.GetAuthorizerAmazonApiGatewayAuthorizersApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `authorizerId` | `path` | `AuthorizerId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAuthorizerResponse` | `getAuthorizerResponseSchema` | `src/models/get-authorizer-response.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getAuthorizers

- **Signature**: `getAuthorizers(request: AuthorizersApi.GetAuthorizersRequest, options?: RequestOptions): ApiPromise<Authorizers, AuthorizersApi.GetAuthorizersError>`
- **Wire**: `GET /restapis/{restApiId}/authorizers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Authorizers`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `AuthorizersApi.GetAuthorizersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AuthorizersApi.GetAuthorizersRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `position` | `query` | `string` | no |
| `limit` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Authorizers` | `authorizersSchema` | `src/models/authorizers.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getAuthorizersAmazonApiGatewayAuthorizersApi

- **Signature**: `getAuthorizersAmazonApiGatewayAuthorizersApi(request: AuthorizersApi.GetAuthorizersAmazonApiGatewayAuthorizersApiRequest, options?: RequestOptions): ApiPromise<GetAuthorizersResponse, AuthorizersApi.GetAuthorizersAmazonApiGatewayAuthorizersApiError>`
- **Wire**: `GET /v2/apis/{ApiId}/authorizers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAuthorizersResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `AuthorizersApi.GetAuthorizersAmazonApiGatewayAuthorizersApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AuthorizersApi.GetAuthorizersAmazonApiGatewayAuthorizersApiRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `maxResults` | `query` | — | `string` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAuthorizersResponse` | `getAuthorizersResponseSchema` | `src/models/get-authorizers-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### testInvokeAuthorizer

- **Signature**: `testInvokeAuthorizer(request: AuthorizersApi.TestInvokeAuthorizerRequest, options?: RequestOptions): ApiPromise<TestInvokeAuthorizerResponse, AuthorizersApi.TestInvokeAuthorizerError>`
- **Wire**: `POST /restapis/{restApiId}/authorizers/{authorizerId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TestInvokeAuthorizerResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `AuthorizersApi.TestInvokeAuthorizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AuthorizersApi.TestInvokeAuthorizerRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `authorizerId` | `path` | `string` | yes |
| `body` | `body` | `RestapisAuthorizersRequestTestInvokeAuthorizer` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisAuthorizersRequestTestInvokeAuthorizer` | `restapisAuthorizersRequestTestInvokeAuthorizerSchema` | `src/models/restapis-authorizers-request-test-invoke-authorizer.ts` |
| `TestInvokeAuthorizerResponse` | `testInvokeAuthorizerResponseSchema` | `src/models/test-invoke-authorizer-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateAuthorizer

- **Signature**: `updateAuthorizer(request: AuthorizersApi.UpdateAuthorizerRequest, options?: RequestOptions): ApiPromise<Authorizer, AuthorizersApi.UpdateAuthorizerError>`
- **Wire**: `PATCH /restapis/{restApiId}/authorizers/{authorizerId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Authorizer`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `AuthorizersApi.UpdateAuthorizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AuthorizersApi.UpdateAuthorizerRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `authorizerId` | `path` | `string` | yes |
| `body` | `body` | `RestapisAuthorizersRequestUpdateAuthorizer` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisAuthorizersRequestUpdateAuthorizer` | `restapisAuthorizersRequestUpdateAuthorizerSchema` | `src/models/restapis-authorizers-request-update-authorizer.ts` |
| `Authorizer` | `authorizerSchema` | `src/models/authorizer.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateAuthorizerAmazonApiGatewayAuthorizersApi

- **Signature**: `updateAuthorizerAmazonApiGatewayAuthorizersApi(request: AuthorizersApi.UpdateAuthorizerAmazonApiGatewayAuthorizersApiRequest, options?: RequestOptions): ApiPromise<UpdateAuthorizerResponse, AuthorizersApi.UpdateAuthorizerAmazonApiGatewayAuthorizersApiError>`
- **Wire**: `PATCH /v2/apis/{ApiId}/authorizers/{AuthorizerId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAuthorizerResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `AuthorizersApi.UpdateAuthorizerAmazonApiGatewayAuthorizersApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AuthorizersApi.UpdateAuthorizerAmazonApiGatewayAuthorizersApiRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `authorizerId` | `path` | `AuthorizerId` | `string` | yes |
| `body` | `body` | — | `V2ApisAuthorizersRequestUpdateAuthorizer` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ApisAuthorizersRequestUpdateAuthorizer` | `v2ApisAuthorizersRequestUpdateAuthorizerSchema` | `src/models/v2-apis-authorizers-request-update-authorizer.ts` |
| `UpdateAuthorizerResponse` | `updateAuthorizerResponseSchema` | `src/models/update-authorizer-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

