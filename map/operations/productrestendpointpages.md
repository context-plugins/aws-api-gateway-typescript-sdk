<!-- Generated file — do not edit; regenerated with the SDK. -->

# Productrestendpointpages — operations

Accessor: `client.productrestendpointpages` · Source: `src/resources/productrestendpointpages.ts` · 5 operations · Request and error types: namespace `Productrestendpointpages`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createProductRestEndpointPage

- **Signature**: `createProductRestEndpointPage(request: Productrestendpointpages.CreateProductRestEndpointPageRequest, options?: RequestOptions): ApiPromise<CreateProductRestEndpointPageResponse, Productrestendpointpages.CreateProductRestEndpointPageError>`
- **Wire**: `POST /v2/portalproducts/{PortalProductId}/productrestendpointpages`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateProductRestEndpointPageResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Productrestendpointpages.CreateProductRestEndpointPageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Productrestendpointpages.CreateProductRestEndpointPageRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `portalProductId` | `path` | `PortalProductId` | `string` | yes |
| `body` | `body` | — | `V2PortalproductsProductrestendpointpagesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2PortalproductsProductrestendpointpagesRequest` | `v2PortalproductsProductrestendpointpagesRequestSchema` | `src/models/v2-portalproducts-productrestendpointpages-request.ts` |
| `CreateProductRestEndpointPageResponse` | `createProductRestEndpointPageResponseSchema` | `src/models/create-product-rest-endpoint-page-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### deleteProductRestEndpointPage

- **Signature**: `deleteProductRestEndpointPage(request: Productrestendpointpages.DeleteProductRestEndpointPageRequest, options?: RequestOptions): ApiPromise<string, Productrestendpointpages.DeleteProductRestEndpointPageError>`
- **Wire**: `DELETE /v2/portalproducts/{PortalProductId}/productrestendpointpages/{ProductRestEndpointPageId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Productrestendpointpages.DeleteProductRestEndpointPageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Productrestendpointpages.DeleteProductRestEndpointPageRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `portalProductId` | `path` | `PortalProductId` | `string` | yes |
| `productRestEndpointPageId` | `path` | `ProductRestEndpointPageId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getProductRestEndpointPage

- **Signature**: `getProductRestEndpointPage(request: Productrestendpointpages.GetProductRestEndpointPageRequest, options?: RequestOptions): ApiPromise<GetProductRestEndpointPageResponse, Productrestendpointpages.GetProductRestEndpointPageError>`
- **Wire**: `GET /v2/portalproducts/{PortalProductId}/productrestendpointpages/{ProductRestEndpointPageId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetProductRestEndpointPageResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Productrestendpointpages.GetProductRestEndpointPageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Productrestendpointpages.GetProductRestEndpointPageRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `portalProductId` | `path` | `PortalProductId` | `string` | yes |
| `productRestEndpointPageId` | `path` | `ProductRestEndpointPageId` | `string` | yes |
| `includeRawDisplayContent` | `query` | — | `string` | no |
| `resourceOwnerAccountId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetProductRestEndpointPageResponse` | `getProductRestEndpointPageResponseSchema` | `src/models/get-product-rest-endpoint-page-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### listProductRestEndpointPages

- **Signature**: `listProductRestEndpointPages(request: Productrestendpointpages.ListProductRestEndpointPagesRequest, options?: RequestOptions): ApiPromise<ListProductRestEndpointPagesResponse, Productrestendpointpages.ListProductRestEndpointPagesError>`
- **Wire**: `GET /v2/portalproducts/{PortalProductId}/productrestendpointpages`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListProductRestEndpointPagesResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Productrestendpointpages.ListProductRestEndpointPagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Productrestendpointpages.ListProductRestEndpointPagesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `portalProductId` | `path` | `PortalProductId` | `string` | yes |
| `maxResults` | `query` | — | `string` | no |
| `nextToken` | `query` | — | `string` | no |
| `resourceOwnerAccountId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListProductRestEndpointPagesResponse` | `listProductRestEndpointPagesResponseSchema` | `src/models/list-product-rest-endpoint-pages-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### updateProductRestEndpointPage

- **Signature**: `updateProductRestEndpointPage(request: Productrestendpointpages.UpdateProductRestEndpointPageRequest, options?: RequestOptions): ApiPromise<UpdateProductRestEndpointPageResponse, Productrestendpointpages.UpdateProductRestEndpointPageError>`
- **Wire**: `PATCH /v2/portalproducts/{PortalProductId}/productrestendpointpages/{ProductRestEndpointPageId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateProductRestEndpointPageResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Productrestendpointpages.UpdateProductRestEndpointPageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Productrestendpointpages.UpdateProductRestEndpointPageRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `portalProductId` | `path` | `PortalProductId` | `string` | yes |
| `productRestEndpointPageId` | `path` | `ProductRestEndpointPageId` | `string` | yes |
| `body` | `body` | — | `V2PortalproductsProductrestendpointpagesRequestUpdateProductRestEndpointPage` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2PortalproductsProductrestendpointpagesRequestUpdateProductRestEndpointPage` | `v2PortalproductsProductrestendpointpagesRequestUpdateProductRestEndpointPageSchema` | `src/models/v2-portalproducts-productrestendpointpages-request-update-product-rest-endpoint-page.ts` |
| `UpdateProductRestEndpointPageResponse` | `updateProductRestEndpointPageResponseSchema` | `src/models/update-product-rest-endpoint-page-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

