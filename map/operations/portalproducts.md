<!-- Generated file — do not edit; regenerated with the SDK. -->

# Portalproducts — operations

Accessor: `client.portalproducts` · Source: `src/resources/portalproducts.ts` · 5 operations · Request and error types: namespace `Portalproducts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPortalProduct

- **Signature**: `createPortalProduct(request?: Portalproducts.CreatePortalProductRequest, options?: RequestOptions): ApiPromise<CreatePortalProductResponse, Portalproducts.CreatePortalProductError>`
- **Wire**: `POST /v2/portalproducts`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePortalProductResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Portalproducts.CreatePortalProductError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Portalproducts.CreatePortalProductRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V2PortalproductsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2PortalproductsRequest` | `v2PortalproductsRequestSchema` | `src/models/v2-portalproducts-request.ts` |
| `CreatePortalProductResponse` | `createPortalProductResponseSchema` | `src/models/create-portal-product-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### deletePortalProduct

- **Signature**: `deletePortalProduct(request: Portalproducts.DeletePortalProductRequest, options?: RequestOptions): ApiPromise<string, Portalproducts.DeletePortalProductError>`
- **Wire**: `DELETE /v2/portalproducts/{PortalProductId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Portalproducts.DeletePortalProductError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Portalproducts.DeletePortalProductRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `portalProductId` | `path` | `PortalProductId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getPortalProduct

- **Signature**: `getPortalProduct(request: Portalproducts.GetPortalProductRequest, options?: RequestOptions): ApiPromise<GetPortalProductResponse, Portalproducts.GetPortalProductError>`
- **Wire**: `GET /v2/portalproducts/{PortalProductId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPortalProductResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Portalproducts.GetPortalProductError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Portalproducts.GetPortalProductRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `portalProductId` | `path` | `PortalProductId` | `string` | yes |
| `resourceOwnerAccountId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPortalProductResponse` | `getPortalProductResponseSchema` | `src/models/get-portal-product-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### listPortalProducts

- **Signature**: `listPortalProducts(request?: Portalproducts.ListPortalProductsRequest, options?: RequestOptions): ApiPromise<ListPortalProductsResponse, Portalproducts.ListPortalProductsError>`
- **Wire**: `GET /v2/portalproducts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPortalProductsResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Portalproducts.ListPortalProductsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Portalproducts.ListPortalProductsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `string` | no |
| `nextToken` | `query` | `string` | no |
| `resourceOwner` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPortalProductsResponse` | `listPortalProductsResponseSchema` | `src/models/list-portal-products-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### updatePortalProduct

- **Signature**: `updatePortalProduct(request: Portalproducts.UpdatePortalProductRequest, options?: RequestOptions): ApiPromise<UpdatePortalProductResponse, Portalproducts.UpdatePortalProductError>`
- **Wire**: `PATCH /v2/portalproducts/{PortalProductId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePortalProductResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Portalproducts.UpdatePortalProductError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Portalproducts.UpdatePortalProductRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `portalProductId` | `path` | `PortalProductId` | `string` | yes |
| `body` | `body` | — | `V2PortalproductsRequestUpdatePortalProduct` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2PortalproductsRequestUpdatePortalProduct` | `v2PortalproductsRequestUpdatePortalProductSchema` | `src/models/v2-portalproducts-request-update-portal-product.ts` |
| `UpdatePortalProductResponse` | `updatePortalProductResponseSchema` | `src/models/update-portal-product-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

