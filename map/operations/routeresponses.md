<!-- Generated file — do not edit; regenerated with the SDK. -->

# Routeresponses — operations

Accessor: `client.routeresponses` · Source: `src/resources/routeresponses.ts` · 5 operations · Request and error types: namespace `Routeresponses`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRouteResponse

- **Signature**: `createRouteResponse(request: Routeresponses.CreateRouteResponseRequest, options?: RequestOptions): ApiPromise<CreateRouteResponseResponse, Routeresponses.CreateRouteResponseError>`
- **Wire**: `POST /v2/apis/{ApiId}/routes/{RouteId}/routeresponses`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRouteResponseResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Routeresponses.CreateRouteResponseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routeresponses.CreateRouteResponseRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `routeId` | `path` | `RouteId` | `string` | yes |
| `body` | `body` | — | `V2ApisRoutesRouteresponsesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ApisRoutesRouteresponsesRequest` | `v2ApisRoutesRouteresponsesRequestSchema` | `src/models/v2-apis-routes-routeresponses-request.ts` |
| `CreateRouteResponseResponse` | `createRouteResponseResponseSchema` | `src/models/create-route-response-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### deleteRouteResponse

- **Signature**: `deleteRouteResponse(request: Routeresponses.DeleteRouteResponseRequest, options?: RequestOptions): ApiPromise<string, Routeresponses.DeleteRouteResponseError>`
- **Wire**: `DELETE /v2/apis/{ApiId}/routes/{RouteId}/routeresponses/{RouteResponseId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Routeresponses.DeleteRouteResponseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routeresponses.DeleteRouteResponseRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `routeId` | `path` | `RouteId` | `string` | yes |
| `routeResponseId` | `path` | `RouteResponseId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getRouteResponse

- **Signature**: `getRouteResponse(request: Routeresponses.GetRouteResponseRequest, options?: RequestOptions): ApiPromise<GetRouteResponseResponse, Routeresponses.GetRouteResponseError>`
- **Wire**: `GET /v2/apis/{ApiId}/routes/{RouteId}/routeresponses/{RouteResponseId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRouteResponseResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Routeresponses.GetRouteResponseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routeresponses.GetRouteResponseRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `routeId` | `path` | `RouteId` | `string` | yes |
| `routeResponseId` | `path` | `RouteResponseId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRouteResponseResponse` | `getRouteResponseResponseSchema` | `src/models/get-route-response-response.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getRouteResponses

- **Signature**: `getRouteResponses(request: Routeresponses.GetRouteResponsesRequest, options?: RequestOptions): ApiPromise<GetRouteResponsesResponse, Routeresponses.GetRouteResponsesError>`
- **Wire**: `GET /v2/apis/{ApiId}/routes/{RouteId}/routeresponses`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRouteResponsesResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Routeresponses.GetRouteResponsesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routeresponses.GetRouteResponsesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `routeId` | `path` | `RouteId` | `string` | yes |
| `maxResults` | `query` | — | `string` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRouteResponsesResponse` | `getRouteResponsesResponseSchema` | `src/models/get-route-responses-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### updateRouteResponse

- **Signature**: `updateRouteResponse(request: Routeresponses.UpdateRouteResponseRequest, options?: RequestOptions): ApiPromise<UpdateRouteResponseResponse, Routeresponses.UpdateRouteResponseError>`
- **Wire**: `PATCH /v2/apis/{ApiId}/routes/{RouteId}/routeresponses/{RouteResponseId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateRouteResponseResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Routeresponses.UpdateRouteResponseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routeresponses.UpdateRouteResponseRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `routeId` | `path` | `RouteId` | `string` | yes |
| `routeResponseId` | `path` | `RouteResponseId` | `string` | yes |
| `body` | `body` | — | `V2ApisRoutesRouteresponsesRouteResponseIdRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ApisRoutesRouteresponsesRouteResponseIdRequest` | `v2ApisRoutesRouteresponsesRouteResponseIdRequestSchema` | `src/models/v2-apis-routes-routeresponses-route-response-id-request.ts` |
| `UpdateRouteResponseResponse` | `updateRouteResponseResponseSchema` | `src/models/update-route-response-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

