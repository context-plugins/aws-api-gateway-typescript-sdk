<!-- Generated file — do not edit; regenerated with the SDK. -->

# Sharingpolicy — operations

Accessor: `client.sharingpolicy` · Source: `src/resources/sharingpolicy.ts` · 3 operations · Request and error types: namespace `Sharingpolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deletePortalProductSharingPolicy

- **Signature**: `deletePortalProductSharingPolicy(request: Sharingpolicy.DeletePortalProductSharingPolicyRequest, options?: RequestOptions): ApiPromise<string, Sharingpolicy.DeletePortalProductSharingPolicyError>`
- **Wire**: `DELETE /v2/portalproducts/{PortalProductId}/sharingpolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Sharingpolicy.DeletePortalProductSharingPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sharingpolicy.DeletePortalProductSharingPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `portalProductId` | `path` | `PortalProductId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getPortalProductSharingPolicy

- **Signature**: `getPortalProductSharingPolicy(request: Sharingpolicy.GetPortalProductSharingPolicyRequest, options?: RequestOptions): ApiPromise<GetPortalProductSharingPolicyResponse, Sharingpolicy.GetPortalProductSharingPolicyError>`
- **Wire**: `GET /v2/portalproducts/{PortalProductId}/sharingpolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPortalProductSharingPolicyResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Sharingpolicy.GetPortalProductSharingPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sharingpolicy.GetPortalProductSharingPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `portalProductId` | `path` | `PortalProductId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPortalProductSharingPolicyResponse` | `getPortalProductSharingPolicyResponseSchema` | `src/models/get-portal-product-sharing-policy-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### putPortalProductSharingPolicy

- **Signature**: `putPortalProductSharingPolicy(request: Sharingpolicy.PutPortalProductSharingPolicyRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Sharingpolicy.PutPortalProductSharingPolicyError>`
- **Wire**: `PUT /v2/portalproducts/{PortalProductId}/sharingpolicy`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Sharingpolicy.PutPortalProductSharingPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sharingpolicy.PutPortalProductSharingPolicyRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `portalProductId` | `path` | `PortalProductId` | `string` | yes |
| `body` | `body` | — | `V2PortalproductsSharingpolicyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2PortalproductsSharingpolicyRequest` | `v2PortalproductsSharingpolicyRequestSchema` | `src/models/v2-portalproducts-sharingpolicy-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

