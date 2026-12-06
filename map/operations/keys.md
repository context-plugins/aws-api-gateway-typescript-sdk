<!-- Generated file — do not edit; regenerated with the SDK. -->

# Keys — operations

Accessor: `client.keys` · Source: `src/resources/keys.ts` · 4 operations · Request and error types: namespace `Keys`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createUsagePlanKey

- **Signature**: `createUsagePlanKey(request: Keys.CreateUsagePlanKeyRequest, options?: RequestOptions): ApiPromise<UsagePlanKey, Keys.CreateUsagePlanKeyError>`
- **Wire**: `POST /usageplans/{usagePlanId}/keys`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UsagePlanKey`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Keys.CreateUsagePlanKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keys.CreateUsagePlanKeyRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `usagePlanId` | `path` | `string` | yes |
| `body` | `body` | `UsageplansKeysRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsageplansKeysRequest` | `usageplansKeysRequestSchema` | `src/models/usageplans-keys-request.ts` |
| `UsagePlanKey` | `usagePlanKeySchema` | `src/models/usage-plan-key.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteUsagePlanKey

- **Signature**: `deleteUsagePlanKey(request: Keys.DeleteUsagePlanKeyRequest, options?: RequestOptions): ApiPromise<string, Keys.DeleteUsagePlanKeyError>`
- **Wire**: `DELETE /usageplans/{usagePlanId}/keys/{keyId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Keys.DeleteUsagePlanKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keys.DeleteUsagePlanKeyRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `usagePlanId` | `path` | `string` | yes |
| `keyId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getUsagePlanKey

- **Signature**: `getUsagePlanKey(request: Keys.GetUsagePlanKeyRequest, options?: RequestOptions): ApiPromise<UsagePlanKey, Keys.GetUsagePlanKeyError>`
- **Wire**: `GET /usageplans/{usagePlanId}/keys/{keyId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsagePlanKey`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Keys.GetUsagePlanKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keys.GetUsagePlanKeyRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `usagePlanId` | `path` | `string` | yes |
| `keyId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsagePlanKey` | `usagePlanKeySchema` | `src/models/usage-plan-key.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getUsagePlanKeys

- **Signature**: `getUsagePlanKeys(request: Keys.GetUsagePlanKeysRequest, options?: RequestOptions): ApiPromise<UsagePlanKeys, Keys.GetUsagePlanKeysError>`
- **Wire**: `GET /usageplans/{usagePlanId}/keys`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsagePlanKeys`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Keys.GetUsagePlanKeysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Keys.GetUsagePlanKeysRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `usagePlanId` | `path` | `string` | yes |
| `position` | `query` | `string` | no |
| `limit` | `query` | `number` | no |
| `name` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsagePlanKeys` | `usagePlanKeysSchema` | `src/models/usage-plan-keys.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

