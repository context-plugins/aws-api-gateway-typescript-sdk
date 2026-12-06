<!-- Generated file — do not edit; regenerated with the SDK. -->

# ClientcertificatesApi — operations

Accessor: `client.clientcertificatesApi` · Source: `src/resources/clientcertificates-api.ts` · 5 operations · Request and error types: namespace `ClientcertificatesApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteClientCertificate

- **Signature**: `deleteClientCertificate(request: ClientcertificatesApi.DeleteClientCertificateRequest, options?: RequestOptions): ApiPromise<string, ClientcertificatesApi.DeleteClientCertificateError>`
- **Wire**: `DELETE /clientcertificates/{clientCertificateId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ClientcertificatesApi.DeleteClientCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClientcertificatesApi.DeleteClientCertificateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `clientCertificateId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### generateClientCertificate

- **Signature**: `generateClientCertificate(request?: ClientcertificatesApi.GenerateClientCertificateRequest, options?: RequestOptions): ApiPromise<ClientCertificate, ClientcertificatesApi.GenerateClientCertificateError>`
- **Wire**: `POST /clientcertificates`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ClientCertificate`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ClientcertificatesApi.GenerateClientCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClientcertificatesApi.GenerateClientCertificateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ClientcertificatesRequestGenerateClientCertificate` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClientcertificatesRequestGenerateClientCertificate` | `clientcertificatesRequestGenerateClientCertificateSchema` | `src/models/clientcertificates-request-generate-client-certificate.ts` |
| `ClientCertificate` | `clientCertificateSchema` | `src/models/client-certificate.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getClientCertificate

- **Signature**: `getClientCertificate(request: ClientcertificatesApi.GetClientCertificateRequest, options?: RequestOptions): ApiPromise<ClientCertificate, ClientcertificatesApi.GetClientCertificateError>`
- **Wire**: `GET /clientcertificates/{clientCertificateId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ClientCertificate`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ClientcertificatesApi.GetClientCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClientcertificatesApi.GetClientCertificateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `clientCertificateId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClientCertificate` | `clientCertificateSchema` | `src/models/client-certificate.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getClientCertificates

- **Signature**: `getClientCertificates(request?: ClientcertificatesApi.GetClientCertificatesRequest, options?: RequestOptions): ApiPromise<ClientCertificates, ClientcertificatesApi.GetClientCertificatesError>`
- **Wire**: `GET /clientcertificates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ClientCertificates`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ClientcertificatesApi.GetClientCertificatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"notFoundException"` [404] `NotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClientcertificatesApi.GetClientCertificatesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `position` | `query` | `string` | no |
| `limit` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClientCertificates` | `clientCertificatesSchema` | `src/models/client-certificates.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateClientCertificate

- **Signature**: `updateClientCertificate(request: ClientcertificatesApi.UpdateClientCertificateRequest, options?: RequestOptions): ApiPromise<ClientCertificate, ClientcertificatesApi.UpdateClientCertificateError>`
- **Wire**: `PATCH /clientcertificates/{clientCertificateId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ClientCertificate`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `ClientcertificatesApi.UpdateClientCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClientcertificatesApi.UpdateClientCertificateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `clientCertificateId` | `path` | `string` | yes |
| `body` | `body` | `ClientcertificatesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClientcertificatesRequest` | `clientcertificatesRequestSchema` | `src/models/clientcertificates-request.ts` |
| `ClientCertificate` | `clientCertificateSchema` | `src/models/client-certificate.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

