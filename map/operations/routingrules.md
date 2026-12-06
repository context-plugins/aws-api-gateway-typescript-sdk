<!-- Generated file — do not edit; regenerated with the SDK. -->

# Routingrules — operations

Accessor: `client.routingrules` · Source: `src/resources/routingrules.ts` · 5 operations · Request and error types: namespace `Routingrules`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aws-api-gateway`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRoutingRule

- **Signature**: `createRoutingRule(request: Routingrules.CreateRoutingRuleRequest, options?: RequestOptions): ApiPromise<CreateRoutingRuleResponse, Routingrules.CreateRoutingRuleError>`
- **Wire**: `POST /v2/domainnames/{DomainName}/routingrules`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRoutingRuleResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Routingrules.CreateRoutingRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routingrules.CreateRoutingRuleRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `domainNameId` | `query` | — | `string` | no |
| `body` | `body` | — | `V2DomainnamesRoutingrulesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainnamesRoutingrulesRequest` | `v2DomainnamesRoutingrulesRequestSchema` | `src/models/v2-domainnames-routingrules-request.ts` |
| `CreateRoutingRuleResponse` | `createRoutingRuleResponseSchema` | `src/models/create-routing-rule-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### deleteRoutingRule

- **Signature**: `deleteRoutingRule(request: Routingrules.DeleteRoutingRuleRequest, options?: RequestOptions): ApiPromise<string, Routingrules.DeleteRoutingRuleError>`
- **Wire**: `DELETE /v2/domainnames/{DomainName}/routingrules/{RoutingRuleId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Routingrules.DeleteRoutingRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routingrules.DeleteRoutingRuleRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `routingRuleId` | `path` | `RoutingRuleId` | `string` | yes |
| `domainNameId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### getRoutingRule

- **Signature**: `getRoutingRule(request: Routingrules.GetRoutingRuleRequest, options?: RequestOptions): ApiPromise<GetRoutingRuleResponse, Routingrules.GetRoutingRuleError>`
- **Wire**: `GET /v2/domainnames/{DomainName}/routingrules/{RoutingRuleId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRoutingRuleResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Routingrules.GetRoutingRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routingrules.GetRoutingRuleRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `routingRuleId` | `path` | `RoutingRuleId` | `string` | yes |
| `domainNameId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRoutingRuleResponse` | `getRoutingRuleResponseSchema` | `src/models/get-routing-rule-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### listRoutingRules

- **Signature**: `listRoutingRules(request: Routingrules.ListRoutingRulesRequest, options?: RequestOptions): ApiPromise<ListRoutingRulesResponse, Routingrules.ListRoutingRulesError>`
- **Wire**: `GET /v2/domainnames/{DomainName}/routingrules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRoutingRulesResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Routingrules.ListRoutingRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routingrules.ListRoutingRulesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `domainNameId` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListRoutingRulesResponse` | `listRoutingRulesResponseSchema` | `src/models/list-routing-rules-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

### putRoutingRule

- **Signature**: `putRoutingRule(request: Routingrules.PutRoutingRuleRequest, options?: RequestOptions): ApiPromise<PutRoutingRuleResponse, Routingrules.PutRoutingRuleError>`
- **Wire**: `PUT /v2/domainnames/{DomainName}/routingrules/{RoutingRuleId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutRoutingRuleResponse`
- **Error**: `AwsApiGatewayError` with `kind: "api"`, an instance of `Routingrules.PutRoutingRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apigatewayBadRequestException"` [400] `ApigatewayBadRequestException` · `"apigatewayConflictException"` [409] `ApigatewayConflictException` · `"apigatewayNotFoundException"` [404] `ApigatewayNotFoundException` · `"apigatewayTooManyRequestsException"` [429] `ApigatewayTooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Routingrules.PutRoutingRuleRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `routingRuleId` | `path` | `RoutingRuleId` | `string` | yes |
| `domainNameId` | `query` | — | `string` | no |
| `body` | `body` | — | `V2DomainnamesRoutingrulesRequestPutRoutingRule` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2DomainnamesRoutingrulesRequestPutRoutingRule` | `v2DomainnamesRoutingrulesRequestPutRoutingRuleSchema` | `src/models/v2-domainnames-routingrules-request-put-routing-rule.ts` |
| `PutRoutingRuleResponse` | `putRoutingRuleResponseSchema` | `src/models/put-routing-rule-response.ts` |
| `ApigatewayBadRequestException` | `apigatewayBadRequestExceptionSchema` | `src/models/apigateway-bad-request-exception.ts` |
| `ApigatewayConflictException` | `apigatewayConflictExceptionSchema` | `src/models/apigateway-conflict-exception.ts` |
| `ApigatewayNotFoundException` | `apigatewayNotFoundExceptionSchema` | `src/models/apigateway-not-found-exception.ts` |
| `ApigatewayTooManyRequestsException` | `apigatewayTooManyRequestsExceptionSchema` | `src/models/apigateway-too-many-requests-exception.ts` |

