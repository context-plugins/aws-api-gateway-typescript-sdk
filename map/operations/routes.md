<!-- Generated file — do not edit; regenerated with the SDK. -->

# Routes — operations

Accessor: `client.routes` · Source: `src/resources/routes.ts` · 5 operations · Request and error types: namespace `Routes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRoute

- **Signature**: `createRoute(request: Routes.CreateRouteRequest, options?: RequestOptions): ApiPromise<CreateRouteResult, Routes.CreateRouteError>`
- **Wire**: `POST /v2/apis/{ApiId}/routes`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRouteResult`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Routes.CreateRouteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routes.CreateRouteRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `body` | `body` | — | `V2ApisRoutesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ApisRoutesRequest` | `v2ApisRoutesRequestSchema` | `src/models/v2-apis-routes-request.ts` |
| `CreateRouteResult` | `createRouteResultSchema` | `src/models/create-route-result.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### deleteRoute

- **Signature**: `deleteRoute(request: Routes.DeleteRouteRequest, options?: RequestOptions): ApiPromise<string, Routes.DeleteRouteError>`
- **Wire**: `DELETE /v2/apis/{ApiId}/routes/{RouteId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Routes.DeleteRouteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routes.DeleteRouteRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `routeId` | `path` | `RouteId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getRoute

- **Signature**: `getRoute(request: Routes.GetRouteRequest, options?: RequestOptions): ApiPromise<GetRouteResult, Routes.GetRouteError>`
- **Wire**: `GET /v2/apis/{ApiId}/routes/{RouteId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRouteResult`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Routes.GetRouteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routes.GetRouteRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `routeId` | `path` | `RouteId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRouteResult` | `getRouteResultSchema` | `src/models/get-route-result.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getRoutes

- **Signature**: `getRoutes(request: Routes.GetRoutesRequest, options?: RequestOptions): ApiPromise<GetRoutesResponse, Routes.GetRoutesError>`
- **Wire**: `GET /v2/apis/{ApiId}/routes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRoutesResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Routes.GetRoutesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routes.GetRoutesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `maxResults` | `query` | — | `string` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRoutesResponse` | `getRoutesResponseSchema` | `src/models/get-routes-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### updateRoute

- **Signature**: `updateRoute(request: Routes.UpdateRouteRequest, options?: RequestOptions): ApiPromise<UpdateRouteResult, Routes.UpdateRouteError>`
- **Wire**: `PATCH /v2/apis/{ApiId}/routes/{RouteId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateRouteResult`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Routes.UpdateRouteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routes.UpdateRouteRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiId` | `path` | `ApiId` | `string` | yes |
| `routeId` | `path` | `RouteId` | `string` | yes |
| `body` | `body` | — | `V2ApisRoutesRequestUpdateRoute` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ApisRoutesRequestUpdateRoute` | `v2ApisRoutesRequestUpdateRouteSchema` | `src/models/v2-apis-routes-request-update-route.ts` |
| `UpdateRouteResult` | `updateRouteResultSchema` | `src/models/update-route-result.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

