<!-- Generated file — do not edit; regenerated with the SDK. -->

# DomainnameaccessassociationsApi — operations

Accessor: `client.domainnameaccessassociationsApi` · Source: `src/resources/domainnameaccessassociations-api.ts` · 3 operations · Request and error types: namespace `DomainnameaccessassociationsApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDomainNameAccessAssociation

- **Signature**: `createDomainNameAccessAssociation(request?: DomainnameaccessassociationsApi.CreateDomainNameAccessAssociationRequest, options?: RequestOptions): ApiPromise<DomainNameAccessAssociation, DomainnameaccessassociationsApi.CreateDomainNameAccessAssociationError>`
- **Wire**: `POST /domainnameaccessassociations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DomainNameAccessAssociation`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DomainnameaccessassociationsApi.CreateDomainNameAccessAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainnameaccessassociationsApi.CreateDomainNameAccessAssociationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DomainnameaccessassociationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainnameaccessassociationsRequest` | `domainnameaccessassociationsRequestSchema` | `src/models/domainnameaccessassociations-request.ts` |
| `DomainNameAccessAssociation` | `domainNameAccessAssociationSchema` | `src/models/domain-name-access-association.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteDomainNameAccessAssociation

- **Signature**: `deleteDomainNameAccessAssociation(request: DomainnameaccessassociationsApi.DeleteDomainNameAccessAssociationRequest, options?: RequestOptions): ApiPromise<string, DomainnameaccessassociationsApi.DeleteDomainNameAccessAssociationError>`
- **Wire**: `DELETE /domainnameaccessassociations/{domainNameAccessAssociationArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DomainnameaccessassociationsApi.DeleteDomainNameAccessAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainnameaccessassociationsApi.DeleteDomainNameAccessAssociationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainNameAccessAssociationArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getDomainNameAccessAssociations

- **Signature**: `getDomainNameAccessAssociations(request?: DomainnameaccessassociationsApi.GetDomainNameAccessAssociationsRequest, options?: RequestOptions): ApiPromise<DomainNameAccessAssociations, DomainnameaccessassociationsApi.GetDomainNameAccessAssociationsError>`
- **Wire**: `GET /domainnameaccessassociations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DomainNameAccessAssociations`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `DomainnameaccessassociationsApi.GetDomainNameAccessAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainnameaccessassociationsApi.GetDomainNameAccessAssociationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `position` | `query` | `string` | no |
| `limit` | `query` | `number` | no |
| `resourceOwner` | `query` | `ResourceOwner` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceOwner` | `resourceOwnerSchema` | `src/models/resource-owner.ts` |
| `DomainNameAccessAssociations` | `domainNameAccessAssociationsSchema` | `src/models/domain-name-access-associations.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

