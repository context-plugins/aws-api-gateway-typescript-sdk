<!-- Generated file — do not edit; regenerated with the SDK. -->

# Connections — operations

Accessor: `client.connections` · Source: `src/resources/connections.ts` · 3 operations · Request and error types: namespace `Connections`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteConnection

- **Server**: `defaultAmazonApiGatewayConnectionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteConnection(request: Connections.DeleteConnectionRequest, options?: RequestOptions): ApiPromise<string, Connections.DeleteConnectionError>`
- **Wire**: `DELETE /@connections/{ConnectionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Connections.DeleteConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] `Record<string, unknown>` · `"error410"` [410] `Record<string, unknown>` · `"error429"` [429] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connections.DeleteConnectionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `connectionId` | `path` | `ConnectionId` | `string` | yes |

### getConnection

- **Server**: `defaultAmazonApiGatewayConnectionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getConnection(request: Connections.GetConnectionRequest, options?: RequestOptions): ApiPromise<GetConnectionResponse, Connections.GetConnectionError>`
- **Wire**: `GET /@connections/{ConnectionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetConnectionResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Connections.GetConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] `Record<string, unknown>` · `"error410"` [410] `Record<string, unknown>` · `"error429"` [429] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connections.GetConnectionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `connectionId` | `path` | `ConnectionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetConnectionResponse` | `getConnectionResponseSchema` | `src/models/get-connection-response.ts` |

### postToConnection

- **Server**: `defaultAmazonApiGatewayConnectionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `postToConnection(request: Connections.PostToConnectionRequest, options?: RequestOptions): ApiPromise<string, Connections.PostToConnectionError>`
- **Wire**: `POST /@connections/{ConnectionId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON string. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Connections.PostToConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] `Record<string, unknown>` · `"error410"` [410] `Record<string, unknown>` · `"error429"` [429] `Record<string, unknown>` · `"payloadTooLargeException"` [413] `PayloadTooLargeException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connections.PostToConnectionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `connectionId` | `path` | `ConnectionId` | `string` | yes |
| `body` | `body` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PayloadTooLargeException` | `payloadTooLargeExceptionSchema` | `src/models/payload-too-large-exception.ts` |

