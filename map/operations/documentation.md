<!-- Generated file — do not edit; regenerated with the SDK. -->

# Documentation — operations

Accessor: `client.documentation` · Source: `src/resources/documentation.ts` · 11 operations · Request and error types: namespace `Documentation`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDocumentationPart

- **Signature**: `createDocumentationPart(request: Documentation.CreateDocumentationPartRequest, options?: RequestOptions): ApiPromise<DocumentationPart, Documentation.CreateDocumentationPartError>`
- **Wire**: `POST /restapis/{restApiId}/documentation/parts`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DocumentationPart`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Documentation.CreateDocumentationPartError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documentation.CreateDocumentationPartRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `body` | `body` | `RestapisDocumentationPartsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisDocumentationPartsRequest` | `restapisDocumentationPartsRequestSchema` | `src/models/restapis-documentation-parts-request.ts` |
| `DocumentationPart` | `documentationPartSchema` | `src/models/documentation-part.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### createDocumentationVersion

- **Signature**: `createDocumentationVersion(request: Documentation.CreateDocumentationVersionRequest, options?: RequestOptions): ApiPromise<DocumentationVersion, Documentation.CreateDocumentationVersionError>`
- **Wire**: `POST /restapis/{restApiId}/documentation/versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DocumentationVersion`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Documentation.CreateDocumentationVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documentation.CreateDocumentationVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `body` | `body` | `RestapisDocumentationVersionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisDocumentationVersionsRequest` | `restapisDocumentationVersionsRequestSchema` | `src/models/restapis-documentation-versions-request.ts` |
| `DocumentationVersion` | `documentationVersionSchema` | `src/models/documentation-version.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteDocumentationPart

- **Signature**: `deleteDocumentationPart(request: Documentation.DeleteDocumentationPartRequest, options?: RequestOptions): ApiPromise<string, Documentation.DeleteDocumentationPartError>`
- **Wire**: `DELETE /restapis/{restApiId}/documentation/parts/{documentationPartId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Documentation.DeleteDocumentationPartError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documentation.DeleteDocumentationPartRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `documentationPartId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteDocumentationVersion

- **Signature**: `deleteDocumentationVersion(request: Documentation.DeleteDocumentationVersionRequest, options?: RequestOptions): ApiPromise<string, Documentation.DeleteDocumentationVersionError>`
- **Wire**: `DELETE /restapis/{restApiId}/documentation/versions/{documentationVersion}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Documentation.DeleteDocumentationVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documentation.DeleteDocumentationVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `documentationVersion` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getDocumentationPart

- **Signature**: `getDocumentationPart(request: Documentation.GetDocumentationPartRequest, options?: RequestOptions): ApiPromise<DocumentationPart, Documentation.GetDocumentationPartError>`
- **Wire**: `GET /restapis/{restApiId}/documentation/parts/{documentationPartId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DocumentationPart`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Documentation.GetDocumentationPartError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documentation.GetDocumentationPartRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `documentationPartId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DocumentationPart` | `documentationPartSchema` | `src/models/documentation-part.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getDocumentationParts

- **Signature**: `getDocumentationParts(request: Documentation.GetDocumentationPartsRequest, options?: RequestOptions): ApiPromise<DocumentationParts, Documentation.GetDocumentationPartsError>`
- **Wire**: `GET /restapis/{restApiId}/documentation/parts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DocumentationParts`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Documentation.GetDocumentationPartsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documentation.GetDocumentationPartsRequest` (7):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `type` | `query` | `TypeGetDocumentationParts` | no |
| `name` | `query` | `string` | no |
| `path` | `query` | `string` | no |
| `position` | `query` | `string` | no |
| `limit` | `query` | `number` | no |
| `locationStatus` | `query` | `LocationStatus` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TypeGetDocumentationParts` | `typeGetDocumentationPartsSchema` | `src/models/type-get-documentation-parts.ts` |
| `LocationStatus` | `locationStatusSchema` | `src/models/location-status.ts` |
| `DocumentationParts` | `documentationPartsSchema` | `src/models/documentation-parts.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getDocumentationVersion

- **Signature**: `getDocumentationVersion(request: Documentation.GetDocumentationVersionRequest, options?: RequestOptions): ApiPromise<DocumentationVersion, Documentation.GetDocumentationVersionError>`
- **Wire**: `GET /restapis/{restApiId}/documentation/versions/{documentationVersion}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DocumentationVersion`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Documentation.GetDocumentationVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documentation.GetDocumentationVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `documentationVersion` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DocumentationVersion` | `documentationVersionSchema` | `src/models/documentation-version.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getDocumentationVersions

- **Signature**: `getDocumentationVersions(request: Documentation.GetDocumentationVersionsRequest, options?: RequestOptions): ApiPromise<DocumentationVersions, Documentation.GetDocumentationVersionsError>`
- **Wire**: `GET /restapis/{restApiId}/documentation/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DocumentationVersions`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Documentation.GetDocumentationVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documentation.GetDocumentationVersionsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `position` | `query` | `string` | no |
| `limit` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DocumentationVersions` | `documentationVersionsSchema` | `src/models/documentation-versions.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### importDocumentationParts

- **Signature**: `importDocumentationParts(request: Documentation.ImportDocumentationPartsRequest, options?: RequestOptions): ApiPromise<DocumentationPartIds, Documentation.ImportDocumentationPartsError>`
- **Wire**: `PUT /restapis/{restApiId}/documentation/parts`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON string. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DocumentationPartIds`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Documentation.ImportDocumentationPartsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documentation.ImportDocumentationPartsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `mode` | `query` | `Mode` | no |
| `failonwarnings` | `query` | `boolean` | no |
| `body` | `body` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Mode` | `modeSchema` | `src/models/mode.ts` |
| `DocumentationPartIds` | `documentationPartIdsSchema` | `src/models/documentation-part-ids.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateDocumentationPart

- **Signature**: `updateDocumentationPart(request: Documentation.UpdateDocumentationPartRequest, options?: RequestOptions): ApiPromise<DocumentationPart, Documentation.UpdateDocumentationPartError>`
- **Wire**: `PATCH /restapis/{restApiId}/documentation/parts/{documentationPartId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DocumentationPart`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Documentation.UpdateDocumentationPartError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documentation.UpdateDocumentationPartRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `documentationPartId` | `path` | `string` | yes |
| `body` | `body` | `RestapisDocumentationPartsRequestUpdateDocumentationPart` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisDocumentationPartsRequestUpdateDocumentationPart` | `restapisDocumentationPartsRequestUpdateDocumentationPartSchema` | `src/models/restapis-documentation-parts-request-update-documentation-part.ts` |
| `DocumentationPart` | `documentationPartSchema` | `src/models/documentation-part.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateDocumentationVersion

- **Signature**: `updateDocumentationVersion(request: Documentation.UpdateDocumentationVersionRequest, options?: RequestOptions): ApiPromise<DocumentationVersion, Documentation.UpdateDocumentationVersionError>`
- **Wire**: `PATCH /restapis/{restApiId}/documentation/versions/{documentationVersion}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DocumentationVersion`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Documentation.UpdateDocumentationVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documentation.UpdateDocumentationVersionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `restApiId` | `path` | `string` | yes |
| `documentationVersion` | `path` | `string` | yes |
| `body` | `body` | `RestapisDocumentationVersionsRequestUpdateDocumentationVersion` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestapisDocumentationVersionsRequestUpdateDocumentationVersion` | `restapisDocumentationVersionsRequestUpdateDocumentationVersionSchema` | `src/models/restapis-documentation-versions-request-update-documentation-version.ts` |
| `DocumentationVersion` | `documentationVersionSchema` | `src/models/documentation-version.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

