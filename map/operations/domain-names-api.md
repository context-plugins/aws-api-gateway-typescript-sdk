<!-- Generated file — do not edit; regenerated with the SDK. -->

# DomainNamesApi — operations

Accessor: `client.domainNamesApi` · Source: `src/resources/domain-names-api.ts` · 10 operations · Request and error types: namespace `DomainNamesApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDomainName

- **Signature**: `createDomainName(request?: DomainNamesApi.CreateDomainNameRequest, options?: RequestOptions): ApiPromise<DomainName, DomainNamesApi.CreateDomainNameError>`
- **Wire**: `POST /domainnames`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DomainName`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DomainNamesApi.CreateDomainNameError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainNamesApi.CreateDomainNameRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DomainnamesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainnamesRequest` | `domainnamesRequestSchema` | `src/models/domainnames-request.ts` |
| `DomainName` | `domainNameSchema` | `src/models/domain-name.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### createDomainName1

- **Signature**: `createDomainName1(request?: DomainNamesApi.CreateDomainName1Request, options?: RequestOptions): ApiPromise<CreateDomainNameResponse, DomainNamesApi.CreateDomainName1Error>`
- **Wire**: `POST /v2/domainnames`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDomainNameResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DomainNamesApi.CreateDomainName1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainNamesApi.CreateDomainName1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V2DomainnamesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainnamesRequest` | `v2DomainnamesRequestSchema` | `src/models/v2-domainnames-request.ts` |
| `CreateDomainNameResponse` | `createDomainNameResponseSchema` | `src/models/create-domain-name-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### deleteDomainName

- **Signature**: `deleteDomainName(request: DomainNamesApi.DeleteDomainNameRequest, options?: RequestOptions): ApiPromise<string, DomainNamesApi.DeleteDomainNameError>`
- **Wire**: `DELETE /domainnames/{domainName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DomainNamesApi.DeleteDomainNameError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainNamesApi.DeleteDomainNameRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainName` | `path` | `string` | yes |
| `domainNameId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteDomainNameAmazonApiGatewayDomainNamesApi

- **Signature**: `deleteDomainNameAmazonApiGatewayDomainNamesApi(request: DomainNamesApi.DeleteDomainNameAmazonApiGatewayDomainNamesApiRequest, options?: RequestOptions): ApiPromise<string, DomainNamesApi.DeleteDomainNameAmazonApiGatewayDomainNamesApiError>`
- **Wire**: `DELETE /v2/domainnames/{DomainName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DomainNamesApi.DeleteDomainNameAmazonApiGatewayDomainNamesApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainNamesApi.DeleteDomainNameAmazonApiGatewayDomainNamesApiRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getDomainName

- **Signature**: `getDomainName(request: DomainNamesApi.GetDomainNameRequest, options?: RequestOptions): ApiPromise<DomainName, DomainNamesApi.GetDomainNameError>`
- **Wire**: `GET /domainnames/{domainName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DomainName`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DomainNamesApi.GetDomainNameError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainNamesApi.GetDomainNameRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainName` | `path` | `string` | yes |
| `domainNameId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainName` | `domainNameSchema` | `src/models/domain-name.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getDomainNameAmazonApiGatewayDomainNamesApi

- **Signature**: `getDomainNameAmazonApiGatewayDomainNamesApi(request: DomainNamesApi.GetDomainNameAmazonApiGatewayDomainNamesApiRequest, options?: RequestOptions): ApiPromise<GetDomainNameResponse, DomainNamesApi.GetDomainNameAmazonApiGatewayDomainNamesApiError>`
- **Wire**: `GET /v2/domainnames/{DomainName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDomainNameResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DomainNamesApi.GetDomainNameAmazonApiGatewayDomainNamesApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainNamesApi.GetDomainNameAmazonApiGatewayDomainNamesApiRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDomainNameResponse` | `getDomainNameResponseSchema` | `src/models/get-domain-name-response.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getDomainNames

- **Signature**: `getDomainNames(request?: DomainNamesApi.GetDomainNamesRequest, options?: RequestOptions): ApiPromise<DomainNames, DomainNamesApi.GetDomainNamesError>`
- **Wire**: `GET /domainnames`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DomainNames`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DomainNamesApi.GetDomainNamesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainNamesApi.GetDomainNamesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `position` | `query` | `string` | no |
| `limit` | `query` | `number` | no |
| `resourceOwner` | `query` | `ResourceOwner` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceOwner` | `resourceOwnerSchema` | `src/models/resource-owner.ts` |
| `DomainNames` | `domainNamesSchema` | `src/models/domain-names.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getDomainNamesAmazonApiGatewayDomainNamesApi

- **Signature**: `getDomainNamesAmazonApiGatewayDomainNamesApi(request?: DomainNamesApi.GetDomainNamesAmazonApiGatewayDomainNamesApiRequest, options?: RequestOptions): ApiPromise<GetDomainNamesResponse, DomainNamesApi.GetDomainNamesAmazonApiGatewayDomainNamesApiError>`
- **Wire**: `GET /v2/domainnames`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDomainNamesResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DomainNamesApi.GetDomainNamesAmazonApiGatewayDomainNamesApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainNamesApi.GetDomainNamesAmazonApiGatewayDomainNamesApiRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `string` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDomainNamesResponse` | `getDomainNamesResponseSchema` | `src/models/get-domain-names-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### updateDomainName

- **Signature**: `updateDomainName(request: DomainNamesApi.UpdateDomainNameRequest, options?: RequestOptions): ApiPromise<DomainName, DomainNamesApi.UpdateDomainNameError>`
- **Wire**: `PATCH /domainnames/{domainName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DomainName`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DomainNamesApi.UpdateDomainNameError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainNamesApi.UpdateDomainNameRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainName` | `path` | `string` | yes |
| `domainNameId` | `query` | `string` | no |
| `body` | `body` | `DomainnamesRequestUpdateDomainName` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainnamesRequestUpdateDomainName` | `domainnamesRequestUpdateDomainNameSchema` | `src/models/domainnames-request-update-domain-name.ts` |
| `DomainName` | `domainNameSchema` | `src/models/domain-name.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateDomainNameAmazonApiGatewayDomainNamesApi

- **Signature**: `updateDomainNameAmazonApiGatewayDomainNamesApi(request: DomainNamesApi.UpdateDomainNameAmazonApiGatewayDomainNamesApiRequest, options?: RequestOptions): ApiPromise<UpdateDomainNameResponse, DomainNamesApi.UpdateDomainNameAmazonApiGatewayDomainNamesApiError>`
- **Wire**: `PATCH /v2/domainnames/{DomainName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDomainNameResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DomainNamesApi.UpdateDomainNameAmazonApiGatewayDomainNamesApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainNamesApi.UpdateDomainNameAmazonApiGatewayDomainNamesApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `V2DomainnamesRequestUpdateDomainName` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainnamesRequestUpdateDomainName` | `v2DomainnamesRequestUpdateDomainNameSchema` | `src/models/v2-domainnames-request-update-domain-name.ts` |
| `UpdateDomainNameResponse` | `updateDomainNameResponseSchema` | `src/models/update-domain-name-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

