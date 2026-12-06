<!-- Generated file — do not edit; regenerated with the SDK. -->

# UsagePlansApi — operations

Accessor: `client.usagePlansApi` · Source: `src/resources/usage-plans-api.ts` · 5 operations · Request and error types: namespace `UsagePlansApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createUsagePlan

- **Signature**: `createUsagePlan(request?: UsagePlansApi.CreateUsagePlanRequest, options?: RequestOptions): ApiPromise<UsagePlan, UsagePlansApi.CreateUsagePlanError>`
- **Wire**: `POST /usageplans`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UsagePlan`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `UsagePlansApi.CreateUsagePlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UsagePlansApi.CreateUsagePlanRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UsageplansRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsageplansRequest` | `usageplansRequestSchema` | `src/models/usageplans-request.ts` |
| `UsagePlan` | `usagePlanSchema` | `src/models/usage-plan.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteUsagePlan

- **Signature**: `deleteUsagePlan(request: UsagePlansApi.DeleteUsagePlanRequest, options?: RequestOptions): ApiPromise<string, UsagePlansApi.DeleteUsagePlanError>`
- **Wire**: `DELETE /usageplans/{usagePlanId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `UsagePlansApi.DeleteUsagePlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UsagePlansApi.DeleteUsagePlanRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `usagePlanId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getUsagePlan

- **Signature**: `getUsagePlan(request: UsagePlansApi.GetUsagePlanRequest, options?: RequestOptions): ApiPromise<UsagePlan, UsagePlansApi.GetUsagePlanError>`
- **Wire**: `GET /usageplans/{usagePlanId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsagePlan`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `UsagePlansApi.GetUsagePlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UsagePlansApi.GetUsagePlanRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `usagePlanId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsagePlan` | `usagePlanSchema` | `src/models/usage-plan.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getUsagePlans

- **Signature**: `getUsagePlans(request?: UsagePlansApi.GetUsagePlansRequest, options?: RequestOptions): ApiPromise<UsagePlans, UsagePlansApi.GetUsagePlansError>`
- **Wire**: `GET /usageplans`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsagePlans`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `UsagePlansApi.GetUsagePlansError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UsagePlansApi.GetUsagePlansRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `position` | `query` | `string` | no |
| `keyId` | `query` | `string` | no |
| `limit` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsagePlans` | `usagePlansSchema` | `src/models/usage-plans.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateUsagePlan

- **Signature**: `updateUsagePlan(request: UsagePlansApi.UpdateUsagePlanRequest, options?: RequestOptions): ApiPromise<UsagePlan, UsagePlansApi.UpdateUsagePlanError>`
- **Wire**: `PATCH /usageplans/{usagePlanId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UsagePlan`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `UsagePlansApi.UpdateUsagePlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UsagePlansApi.UpdateUsagePlanRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `usagePlanId` | `path` | `string` | yes |
| `body` | `body` | `UsageplansRequestUpdateUsagePlan` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsageplansRequestUpdateUsagePlan` | `usageplansRequestUpdateUsagePlanSchema` | `src/models/usageplans-request-update-usage-plan.ts` |
| `UsagePlan` | `usagePlanSchema` | `src/models/usage-plan.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

