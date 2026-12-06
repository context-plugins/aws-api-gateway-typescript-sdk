<!-- Generated file — do not edit; regenerated with the SDK. -->

# Productpages — operations

Accessor: `client.productpages` · Source: `src/resources/productpages.ts` · 5 operations · Request and error types: namespace `Productpages`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createProductPage

- **Signature**: `createProductPage(request: Productpages.CreateProductPageRequest, options?: RequestOptions): ApiPromise<CreateProductPageResponse, Productpages.CreateProductPageError>`
- **Wire**: `POST /v2/portalproducts/{PortalProductId}/productpages`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateProductPageResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Productpages.CreateProductPageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Productpages.CreateProductPageRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `portalProductId` | `path` | `PortalProductId` | `string` | yes |
| `body` | `body` | — | `V2PortalproductsProductpagesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2PortalproductsProductpagesRequest` | `v2PortalproductsProductpagesRequestSchema` | `src/models/v2-portalproducts-productpages-request.ts` |
| `CreateProductPageResponse` | `createProductPageResponseSchema` | `src/models/create-product-page-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### deleteProductPage

- **Signature**: `deleteProductPage(request: Productpages.DeleteProductPageRequest, options?: RequestOptions): ApiPromise<string, Productpages.DeleteProductPageError>`
- **Wire**: `DELETE /v2/portalproducts/{PortalProductId}/productpages/{ProductPageId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Productpages.DeleteProductPageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Productpages.DeleteProductPageRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `portalProductId` | `path` | `PortalProductId` | `string` | yes |
| `productPageId` | `path` | `ProductPageId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getProductPage

- **Signature**: `getProductPage(request: Productpages.GetProductPageRequest, options?: RequestOptions): ApiPromise<GetProductPageResponse, Productpages.GetProductPageError>`
- **Wire**: `GET /v2/portalproducts/{PortalProductId}/productpages/{ProductPageId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetProductPageResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Productpages.GetProductPageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Productpages.GetProductPageRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `portalProductId` | `path` | `PortalProductId` | `string` | yes |
| `productPageId` | `path` | `ProductPageId` | `string` | yes |
| `resourceOwnerAccountId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetProductPageResponse` | `getProductPageResponseSchema` | `src/models/get-product-page-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### listProductPages

- **Signature**: `listProductPages(request: Productpages.ListProductPagesRequest, options?: RequestOptions): ApiPromise<ListProductPagesResponse, Productpages.ListProductPagesError>`
- **Wire**: `GET /v2/portalproducts/{PortalProductId}/productpages`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListProductPagesResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Productpages.ListProductPagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Productpages.ListProductPagesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `portalProductId` | `path` | `PortalProductId` | `string` | yes |
| `maxResults` | `query` | — | `string` | no |
| `nextToken` | `query` | — | `string` | no |
| `resourceOwnerAccountId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListProductPagesResponse` | `listProductPagesResponseSchema` | `src/models/list-product-pages-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### updateProductPage

- **Signature**: `updateProductPage(request: Productpages.UpdateProductPageRequest, options?: RequestOptions): ApiPromise<UpdateProductPageResponse, Productpages.UpdateProductPageError>`
- **Wire**: `PATCH /v2/portalproducts/{PortalProductId}/productpages/{ProductPageId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateProductPageResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Productpages.UpdateProductPageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Productpages.UpdateProductPageRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `portalProductId` | `path` | `PortalProductId` | `string` | yes |
| `productPageId` | `path` | `ProductPageId` | `string` | yes |
| `body` | `body` | — | `V2PortalproductsProductpagesRequestUpdateProductPage` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2PortalproductsProductpagesRequestUpdateProductPage` | `v2PortalproductsProductpagesRequestUpdateProductPageSchema` | `src/models/v2-portalproducts-productpages-request-update-product-page.ts` |
| `UpdateProductPageResponse` | `updateProductPageResponseSchema` | `src/models/update-product-page-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

