<!-- Generated file — do not edit; regenerated with the SDK. -->

# VpclinksApi — operations

Accessor: `client.vpclinksApi` · Source: `src/resources/vpclinks-api.ts` · 10 operations · Request and error types: namespace `VpclinksApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createVpcLink

- **Signature**: `createVpcLink(request?: VpclinksApi.CreateVpcLinkRequest, options?: RequestOptions): ApiPromise<VpcLink, VpclinksApi.CreateVpcLinkError>`
- **Wire**: `POST /vpclinks`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `VpcLink`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `VpclinksApi.CreateVpcLinkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VpclinksApi.CreateVpcLinkRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `VpclinksRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `VpclinksRequest` | `vpclinksRequestSchema` | `src/models/vpclinks-request.ts` |
| `VpcLink` | `vpcLinkSchema` | `src/models/vpc-link.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### createVpcLink1

- **Signature**: `createVpcLink1(request?: VpclinksApi.CreateVpcLink1Request, options?: RequestOptions): ApiPromise<CreateVpcLinkResponse, VpclinksApi.CreateVpcLink1Error>`
- **Wire**: `POST /v2/vpclinks`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateVpcLinkResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `VpclinksApi.CreateVpcLink1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VpclinksApi.CreateVpcLink1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V2VpclinksRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2VpclinksRequest` | `v2VpclinksRequestSchema` | `src/models/v2-vpclinks-request.ts` |
| `CreateVpcLinkResponse` | `createVpcLinkResponseSchema` | `src/models/create-vpc-link-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### deleteVpcLink

- **Signature**: `deleteVpcLink(request: VpclinksApi.DeleteVpcLinkRequest, options?: RequestOptions): ApiPromise<string, VpclinksApi.DeleteVpcLinkError>`
- **Wire**: `DELETE /vpclinks/{vpcLinkId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `VpclinksApi.DeleteVpcLinkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VpclinksApi.DeleteVpcLinkRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `vpcLinkId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteVpcLink1

- **Signature**: `deleteVpcLink1(request: VpclinksApi.DeleteVpcLink1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, VpclinksApi.DeleteVpcLink1Error>`
- **Wire**: `DELETE /v2/vpclinks/{VpcLinkId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `VpclinksApi.DeleteVpcLink1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VpclinksApi.DeleteVpcLink1Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `vpcLinkId` | `path` | `VpcLinkId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getVpcLink

- **Signature**: `getVpcLink(request: VpclinksApi.GetVpcLinkRequest, options?: RequestOptions): ApiPromise<VpcLink, VpclinksApi.GetVpcLinkError>`
- **Wire**: `GET /vpclinks/{vpcLinkId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `VpcLink`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `VpclinksApi.GetVpcLinkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VpclinksApi.GetVpcLinkRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `vpcLinkId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `VpcLink` | `vpcLinkSchema` | `src/models/vpc-link.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getVpcLink1

- **Signature**: `getVpcLink1(request: VpclinksApi.GetVpcLink1Request, options?: RequestOptions): ApiPromise<GetVpcLinkResponse, VpclinksApi.GetVpcLink1Error>`
- **Wire**: `GET /v2/vpclinks/{VpcLinkId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetVpcLinkResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `VpclinksApi.GetVpcLink1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VpclinksApi.GetVpcLink1Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `vpcLinkId` | `path` | `VpcLinkId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetVpcLinkResponse` | `getVpcLinkResponseSchema` | `src/models/get-vpc-link-response.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getVpcLinks

- **Signature**: `getVpcLinks(request?: VpclinksApi.GetVpcLinksRequest, options?: RequestOptions): ApiPromise<VpcLinks, VpclinksApi.GetVpcLinksError>`
- **Wire**: `GET /vpclinks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `VpcLinks`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `VpclinksApi.GetVpcLinksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VpclinksApi.GetVpcLinksRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `position` | `query` | `string` | no |
| `limit` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `VpcLinks` | `vpcLinksSchema` | `src/models/vpc-links.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getVpcLinksAmazonApiGatewayVpclinksApi

- **Signature**: `getVpcLinksAmazonApiGatewayVpclinksApi(request?: VpclinksApi.GetVpcLinksAmazonApiGatewayVpclinksApiRequest, options?: RequestOptions): ApiPromise<GetVpcLinksResponse, VpclinksApi.GetVpcLinksAmazonApiGatewayVpclinksApiError>`
- **Wire**: `GET /v2/vpclinks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetVpcLinksResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `VpclinksApi.GetVpcLinksAmazonApiGatewayVpclinksApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VpclinksApi.GetVpcLinksAmazonApiGatewayVpclinksApiRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `string` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetVpcLinksResponse` | `getVpcLinksResponseSchema` | `src/models/get-vpc-links-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### updateVpcLink

- **Signature**: `updateVpcLink(request: VpclinksApi.UpdateVpcLinkRequest, options?: RequestOptions): ApiPromise<VpcLink, VpclinksApi.UpdateVpcLinkError>`
- **Wire**: `PATCH /vpclinks/{vpcLinkId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `VpcLink`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `VpclinksApi.UpdateVpcLinkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VpclinksApi.UpdateVpcLinkRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `vpcLinkId` | `path` | `string` | yes |
| `body` | `body` | `VpclinksRequestUpdateVpcLink` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `VpclinksRequestUpdateVpcLink` | `vpclinksRequestUpdateVpcLinkSchema` | `src/models/vpclinks-request-update-vpc-link.ts` |
| `VpcLink` | `vpcLinkSchema` | `src/models/vpc-link.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateVpcLink1

- **Signature**: `updateVpcLink1(request: VpclinksApi.UpdateVpcLink1Request, options?: RequestOptions): ApiPromise<UpdateVpcLinkResponse, VpclinksApi.UpdateVpcLink1Error>`
- **Wire**: `PATCH /v2/vpclinks/{VpcLinkId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateVpcLinkResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `VpclinksApi.UpdateVpcLink1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VpclinksApi.UpdateVpcLink1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `vpcLinkId` | `path` | `VpcLinkId` | `string` | yes |
| `body` | `body` | — | `V2VpclinksRequestUpdateVpcLink` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2VpclinksRequestUpdateVpcLink` | `v2VpclinksRequestUpdateVpcLinkSchema` | `src/models/v2-vpclinks-request-update-vpc-link.ts` |
| `UpdateVpcLinkResponse` | `updateVpcLinkResponseSchema` | `src/models/update-vpc-link-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

