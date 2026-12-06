# Reference

> Source: [AwsApiGatewayClient](src/client.ts)

## ApiKeysApi

> Source: [ApiKeysApi](src/resources/api-keys-api.ts)

<details>
<summary><code>createApiKey(request?: ApiKeysApi.CreateApiKeyRequest, options?: RequestOptions): ApiPromise&lt;ApiKey, ApiKeysApi.CreateApiKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create an ApiKey resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apiKeysApi.createApiKey();
  // TODO: Handle 'response' of type ApiKey
} catch (err) {
  // TODO: Handle 'err' of type ApiKeysApi.CreateApiKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apiKeysApi.createApiKey().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiKey
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ApikeysRequest](src/models/apikeys-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apiKeysApi.createApiKey(request)`

- **OnSuccess**: <code>[ApiKey](src/models/api-key.ts)</code>
- **OnError**: throws <code>[ApiKeysApi.CreateApiKeyError](src/resources/api-keys-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apiKeysApi.createApiKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiKey, ApiKeysApi.CreateApiKeyError&gt;</code>, with `result.value` of type <code>[ApiKey](src/models/api-key.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteApiKey(request: ApiKeysApi.DeleteApiKeyRequest, options?: RequestOptions): ApiPromise&lt;string, ApiKeysApi.DeleteApiKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the ApiKey resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apiKeysApi.deleteApiKey({ apiKey: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type ApiKeysApi.DeleteApiKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apiKeysApi.deleteApiKey({ apiKey: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiKey</code> | <code>string</code> | The identifier of the ApiKey resource to be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apiKeysApi.deleteApiKey(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[ApiKeysApi.DeleteApiKeyError](src/resources/api-keys-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apiKeysApi.deleteApiKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, ApiKeysApi.DeleteApiKeyError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiKey(request: ApiKeysApi.GetApiKeyRequest, options?: RequestOptions): ApiPromise&lt;ApiKey, ApiKeysApi.GetApiKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the current ApiKey resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apiKeysApi.getApiKey({ apiKey: "some example string" });
  // TODO: Handle 'response' of type ApiKey
} catch (err) {
  // TODO: Handle 'err' of type ApiKeysApi.GetApiKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apiKeysApi.getApiKey({ apiKey: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiKey
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiKey</code> | <code>string</code> | The identifier of the ApiKey resource. |
| <code>includeValue?</code> | <code>boolean</code> | A boolean flag to specify whether (true) or not (false) the result contains the key value. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apiKeysApi.getApiKey(request)`

- **OnSuccess**: <code>[ApiKey](src/models/api-key.ts)</code>
- **OnError**: throws <code>[ApiKeysApi.GetApiKeyError](src/resources/api-keys-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apiKeysApi.getApiKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiKey, ApiKeysApi.GetApiKeyError&gt;</code>, with `result.value` of type <code>[ApiKey](src/models/api-key.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiKeys(request?: ApiKeysApi.GetApiKeysRequest, options?: RequestOptions): ApiPromise&lt;ApiKeys, ApiKeysApi.GetApiKeysError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the current ApiKeys resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apiKeysApi.getApiKeys();
  // TODO: Handle 'response' of type ApiKeys
} catch (err) {
  // TODO: Handle 'err' of type ApiKeysApi.GetApiKeysError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apiKeysApi.getApiKeys().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiKeys
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>position?</code> | <code>string</code> | The current pagination position in the paged result set. |
| <code>limit?</code> | <code>number</code> | The maximum number of returned results per page. The default value is 25 and the maximum value is 500. |
| <code>name?</code> | <code>string</code> | The name of queried API keys. |
| <code>customerId?</code> | <code>string</code> | The identifier of a customer in Amazon Web Services Marketplace or an external system, such as a developer portal. |
| <code>includeValues?</code> | <code>boolean</code> | A boolean flag to specify whether (true) or not (false) the result contains key values. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apiKeysApi.getApiKeys(request)`

- **OnSuccess**: <code>[ApiKeys](src/models/api-keys.ts)</code>
- **OnError**: throws <code>[ApiKeysApi.GetApiKeysError](src/resources/api-keys-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apiKeysApi.getApiKeys(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiKeys, ApiKeysApi.GetApiKeysError&gt;</code>, with `result.value` of type <code>[ApiKeys](src/models/api-keys.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>importApiKeys(request: ApiKeysApi.ImportApiKeysRequest, options?: RequestOptions): ApiPromise&lt;ApiKeyIds, ApiKeysApi.ImportApiKeysError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Import API keys from an external source, such as a CSV-formatted file.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apiKeysApi.importApiKeys({ format: Format.Csv });
  // TODO: Handle 'response' of type ApiKeyIds
} catch (err) {
  // TODO: Handle 'err' of type ApiKeysApi.ImportApiKeysError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apiKeysApi.importApiKeys({ format: Format.Csv }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiKeyIds
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>format</code> | <code>[Format](src/models/format.ts)</code> | A query parameter to specify the input format to imported API keys. Currently, only the csv format is supported. |
| <code>failonwarnings?</code> | <code>boolean</code> | A query parameter to indicate whether to rollback ApiKey importation (true) or not (false) when error is encountered. |
| <code>body?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apiKeysApi.importApiKeys(request)`

- **OnSuccess**: <code>[ApiKeyIds](src/models/api-key-ids.ts)</code>
- **OnError**: throws <code>[ApiKeysApi.ImportApiKeysError](src/resources/api-keys-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apiKeysApi.importApiKeys(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiKeyIds, ApiKeysApi.ImportApiKeysError&gt;</code>, with `result.value` of type <code>[ApiKeyIds](src/models/api-key-ids.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateApiKey(request: ApiKeysApi.UpdateApiKeyRequest, options?: RequestOptions): ApiPromise&lt;ApiKey, ApiKeysApi.UpdateApiKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes information about an ApiKey resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apiKeysApi.updateApiKey({ apiKey: "some example string" });
  // TODO: Handle 'response' of type ApiKey
} catch (err) {
  // TODO: Handle 'err' of type ApiKeysApi.UpdateApiKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apiKeysApi.updateApiKey({ apiKey: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiKey
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiKey</code> | <code>string</code> | The identifier of the ApiKey resource to be updated. |
| <code>body?</code> | <code>[ApikeysRequestUpdateApiKey](src/models/apikeys-request-update-api-key.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apiKeysApi.updateApiKey(request)`

- **OnSuccess**: <code>[ApiKey](src/models/api-key.ts)</code>
- **OnError**: throws <code>[ApiKeysApi.UpdateApiKeyError](src/resources/api-keys-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apiKeysApi.updateApiKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiKey, ApiKeysApi.UpdateApiKeyError&gt;</code>, with `result.value` of type <code>[ApiKey](src/models/api-key.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Apimappings

> Source: [Apimappings](src/resources/apimappings.ts)

<details>
<summary><code>createApiMapping(request: Apimappings.CreateApiMappingRequest, options?: RequestOptions): ApiPromise&lt;CreateApiMappingResponse, Apimappings.CreateApiMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an API mapping.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apimappings.createApiMapping({ domainName: "some example string" });
  // TODO: Handle 'response' of type CreateApiMappingResponse
} catch (err) {
  // TODO: Handle 'err' of type Apimappings.CreateApiMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apimappings.createApiMapping({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateApiMappingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The domain name. |
| <code>body?</code> | <code>[V2DomainnamesApimappingsRequest](src/models/v2-domainnames-apimappings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apimappings.createApiMapping(request)`

- **OnSuccess**: <code>[CreateApiMappingResponse](src/models/create-api-mapping-response.ts)</code>
- **OnError**: throws <code>[Apimappings.CreateApiMappingError](src/resources/apimappings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apimappings.createApiMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateApiMappingResponse, Apimappings.CreateApiMappingError&gt;</code>, with `result.value` of type <code>[CreateApiMappingResponse](src/models/create-api-mapping-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteApiMapping(request: Apimappings.DeleteApiMappingRequest, options?: RequestOptions): ApiPromise&lt;string, Apimappings.DeleteApiMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an API mapping.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apimappings.deleteApiMapping({
    apiMappingId: "some example string",
    domainName: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Apimappings.DeleteApiMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apimappings
  .deleteApiMapping({ apiMappingId: "some example string", domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiMappingId</code> | <code>string</code> | The API mapping identifier. |
| <code>domainName</code> | <code>string</code> | The domain name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apimappings.deleteApiMapping(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Apimappings.DeleteApiMappingError](src/resources/apimappings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apimappings.deleteApiMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Apimappings.DeleteApiMappingError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiMapping(request: Apimappings.GetApiMappingRequest, options?: RequestOptions): ApiPromise&lt;GetApiMappingResponse, Apimappings.GetApiMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets an API mapping.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apimappings.getApiMapping({
    apiMappingId: "some example string",
    domainName: "some example string",
  });
  // TODO: Handle 'response' of type GetApiMappingResponse
} catch (err) {
  // TODO: Handle 'err' of type Apimappings.GetApiMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apimappings
  .getApiMapping({ apiMappingId: "some example string", domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetApiMappingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiMappingId</code> | <code>string</code> | The API mapping identifier. |
| <code>domainName</code> | <code>string</code> | The domain name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apimappings.getApiMapping(request)`

- **OnSuccess**: <code>[GetApiMappingResponse](src/models/get-api-mapping-response.ts)</code>
- **OnError**: throws <code>[Apimappings.GetApiMappingError](src/resources/apimappings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apimappings.getApiMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetApiMappingResponse, Apimappings.GetApiMappingError&gt;</code>, with `result.value` of type <code>[GetApiMappingResponse](src/models/get-api-mapping-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiMappings(request: Apimappings.GetApiMappingsRequest, options?: RequestOptions): ApiPromise&lt;GetApiMappingsResponse, Apimappings.GetApiMappingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets API mappings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apimappings.getApiMappings({ domainName: "some example string" });
  // TODO: Handle 'response' of type GetApiMappingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Apimappings.GetApiMappingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apimappings.getApiMappings({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetApiMappingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The domain name. |
| <code>maxResults?</code> | <code>string</code> | The maximum number of elements to be returned for this resource. |
| <code>nextToken?</code> | <code>string</code> | The next page of elements from this collection. Not valid for the last element of the collection. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apimappings.getApiMappings(request)`

- **OnSuccess**: <code>[GetApiMappingsResponse](src/models/get-api-mappings-response.ts)</code>
- **OnError**: throws <code>[Apimappings.GetApiMappingsError](src/resources/apimappings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apimappings.getApiMappings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetApiMappingsResponse, Apimappings.GetApiMappingsError&gt;</code>, with `result.value` of type <code>[GetApiMappingsResponse](src/models/get-api-mappings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateApiMapping(request: Apimappings.UpdateApiMappingRequest, options?: RequestOptions): ApiPromise&lt;UpdateApiMappingResponse, Apimappings.UpdateApiMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The API mapping.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apimappings.updateApiMapping({
    apiMappingId: "some example string",
    domainName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateApiMappingResponse
} catch (err) {
  // TODO: Handle 'err' of type Apimappings.UpdateApiMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apimappings
  .updateApiMapping({ apiMappingId: "some example string", domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateApiMappingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiMappingId</code> | <code>string</code> | The API mapping identifier. |
| <code>domainName</code> | <code>string</code> | The domain name. |
| <code>body?</code> | <code>[V2DomainnamesApimappingsRequestUpdateApiMapping](src/models/v2-domainnames-apimappings-request-update-api-mapping.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apimappings.updateApiMapping(request)`

- **OnSuccess**: <code>[UpdateApiMappingResponse](src/models/update-api-mapping-response.ts)</code>
- **OnError**: throws <code>[Apimappings.UpdateApiMappingError](src/resources/apimappings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apimappings.updateApiMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateApiMappingResponse, Apimappings.UpdateApiMappingError&gt;</code>, with `result.value` of type <code>[UpdateApiMappingResponse](src/models/update-api-mapping-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Apis

> Source: [Apis](src/resources/apis.ts)

<details>
<summary><code>createApi(request?: Apis.CreateApiRequest, options?: RequestOptions): ApiPromise&lt;CreateApiResponse, Apis.CreateApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Api resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apis.createApi();
  // TODO: Handle 'response' of type CreateApiResponse
} catch (err) {
  // TODO: Handle 'err' of type Apis.CreateApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apis.createApi().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateApiResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[V2ApisRequest](src/models/v2-apis-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apis.createApi(request)`

- **OnSuccess**: <code>[CreateApiResponse](src/models/create-api-response.ts)</code>
- **OnError**: throws <code>[Apis.CreateApiError](src/resources/apis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apis.createApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateApiResponse, Apis.CreateApiError&gt;</code>, with `result.value` of type <code>[CreateApiResponse](src/models/create-api-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteApi(request: Apis.DeleteApiRequest, options?: RequestOptions): ApiPromise&lt;string, Apis.DeleteApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an Api resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apis.deleteApi({ apiId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Apis.DeleteApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apis.deleteApi({ apiId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apis.deleteApi(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Apis.DeleteApiError](src/resources/apis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apis.deleteApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Apis.DeleteApiError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApi(request: Apis.GetApiRequest, options?: RequestOptions): ApiPromise&lt;GetApiResponse, Apis.GetApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets an Api resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apis.getApi({ apiId: "some example string" });
  // TODO: Handle 'response' of type GetApiResponse
} catch (err) {
  // TODO: Handle 'err' of type Apis.GetApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apis.getApi({ apiId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetApiResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apis.getApi(request)`

- **OnSuccess**: <code>[GetApiResponse](src/models/get-api-response.ts)</code>
- **OnError**: throws <code>[Apis.GetApiError](src/resources/apis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apis.getApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetApiResponse, Apis.GetApiError&gt;</code>, with `result.value` of type <code>[GetApiResponse](src/models/get-api-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApis(request?: Apis.GetApisRequest, options?: RequestOptions): ApiPromise&lt;GetApisResponse, Apis.GetApisError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a collection of Api resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apis.getApis();
  // TODO: Handle 'response' of type GetApisResponse
} catch (err) {
  // TODO: Handle 'err' of type Apis.GetApisError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apis.getApis().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetApisResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>string</code> | The maximum number of elements to be returned for this resource. |
| <code>nextToken?</code> | <code>string</code> | The next page of elements from this collection. Not valid for the last element of the collection. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apis.getApis(request)`

- **OnSuccess**: <code>[GetApisResponse](src/models/get-apis-response.ts)</code>
- **OnError**: throws <code>[Apis.GetApisError](src/resources/apis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apis.getApis(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetApisResponse, Apis.GetApisError&gt;</code>, with `result.value` of type <code>[GetApisResponse](src/models/get-apis-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>importApi(request?: Apis.ImportApiRequest, options?: RequestOptions): ApiPromise&lt;ImportApiResponse, Apis.ImportApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Imports an API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apis.importApi();
  // TODO: Handle 'response' of type ImportApiResponse
} catch (err) {
  // TODO: Handle 'err' of type Apis.ImportApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apis.importApi().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ImportApiResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>basepath?</code> | <code>string</code> | Specifies how to interpret the base path of the API during import. Valid values are ignore, prepend, and split. The default value is ignore. To learn more, see Set the OpenAPI basePath Property. Supported only for HTTP APIs. |
| <code>failOnWarnings?</code> | <code>boolean</code> | Specifies whether to rollback the API creation when a warning is encountered. By default, API creation continues if a warning is encountered. |
| <code>body?</code> | <code>[V2ApisRequestWithBody](src/models/v2-apis-request-with-body.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apis.importApi(request)`

- **OnSuccess**: <code>[ImportApiResponse](src/models/import-api-response.ts)</code>
- **OnError**: throws <code>[Apis.ImportApiError](src/resources/apis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apis.importApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ImportApiResponse, Apis.ImportApiError&gt;</code>, with `result.value` of type <code>[ImportApiResponse](src/models/import-api-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>reimportApi(request: Apis.ReimportApiRequest, options?: RequestOptions): ApiPromise&lt;ReimportApiResponse, Apis.ReimportApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Puts an Api resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apis.reimportApi({ apiId: "some example string" });
  // TODO: Handle 'response' of type ReimportApiResponse
} catch (err) {
  // TODO: Handle 'err' of type Apis.ReimportApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apis.reimportApi({ apiId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ReimportApiResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>basepath?</code> | <code>string</code> | Specifies how to interpret the base path of the API during import. Valid values are ignore, prepend, and split. The default value is ignore. To learn more, see Set the OpenAPI basePath Property. Supported only for HTTP APIs. |
| <code>failOnWarnings?</code> | <code>boolean</code> | Specifies whether to rollback the API creation when a warning is encountered. By default, API creation continues if a warning is encountered. |
| <code>body?</code> | <code>[V2ApisRequestWithBody](src/models/v2-apis-request-with-body.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apis.reimportApi(request)`

- **OnSuccess**: <code>[ReimportApiResponse](src/models/reimport-api-response.ts)</code>
- **OnError**: throws <code>[Apis.ReimportApiError](src/resources/apis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apis.reimportApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ReimportApiResponse, Apis.ReimportApiError&gt;</code>, with `result.value` of type <code>[ReimportApiResponse](src/models/reimport-api-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateApi(request: Apis.UpdateApiRequest, options?: RequestOptions): ApiPromise&lt;UpdateApiResponse, Apis.UpdateApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an Api resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apis.updateApi({ apiId: "some example string" });
  // TODO: Handle 'response' of type UpdateApiResponse
} catch (err) {
  // TODO: Handle 'err' of type Apis.UpdateApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apis.updateApi({ apiId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateApiResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>body?</code> | <code>[V2ApisRequestUpdateApi](src/models/v2-apis-request-update-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apis.updateApi(request)`

- **OnSuccess**: <code>[UpdateApiResponse](src/models/update-api-response.ts)</code>
- **OnError**: throws <code>[Apis.UpdateApiError](src/resources/apis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apis.updateApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateApiResponse, Apis.UpdateApiError&gt;</code>, with `result.value` of type <code>[UpdateApiResponse](src/models/update-api-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AuthorizersApi

> Source: [AuthorizersApi](src/resources/authorizers-api.ts)

<details>
<summary><code>createAuthorizer(request: AuthorizersApi.CreateAuthorizerRequest, options?: RequestOptions): ApiPromise&lt;Authorizer, AuthorizersApi.CreateAuthorizerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a new Authorizer resource to an existing RestApi resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.authorizersApi.createAuthorizer({ restApiId: "some example string" });
  // TODO: Handle 'response' of type Authorizer
} catch (err) {
  // TODO: Handle 'err' of type AuthorizersApi.CreateAuthorizerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.authorizersApi
  .createAuthorizer({ restApiId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Authorizer
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>body?</code> | <code>[RestapisAuthorizersRequest](src/models/restapis-authorizers-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.authorizersApi.createAuthorizer(request)`

- **OnSuccess**: <code>[Authorizer](src/models/authorizer.ts)</code>
- **OnError**: throws <code>[AuthorizersApi.CreateAuthorizerError](src/resources/authorizers-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.authorizersApi.createAuthorizer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Authorizer, AuthorizersApi.CreateAuthorizerError&gt;</code>, with `result.value` of type <code>[Authorizer](src/models/authorizer.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createAuthorizerAmazonApiGatewayAuthorizersApi(request: AuthorizersApi.CreateAuthorizerAmazonApiGatewayAuthorizersApiRequest, options?: RequestOptions): ApiPromise&lt;CreateAuthorizerResponse, AuthorizersApi.CreateAuthorizerAmazonApiGatewayAuthorizersApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Authorizer for an API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.authorizersApi.createAuthorizerAmazonApiGatewayAuthorizersApi({
    apiId: "some example string",
  });
  // TODO: Handle 'response' of type CreateAuthorizerResponse
} catch (err) {
  // TODO: Handle 'err' of type AuthorizersApi.CreateAuthorizerAmazonApiGatewayAuthorizersApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.authorizersApi
  .createAuthorizerAmazonApiGatewayAuthorizersApi({ apiId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAuthorizerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>body?</code> | <code>[V2ApisAuthorizersRequest](src/models/v2-apis-authorizers-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.authorizersApi.createAuthorizerAmazonApiGatewayAuthorizersApi(request)`

- **OnSuccess**: <code>[CreateAuthorizerResponse](src/models/create-authorizer-response.ts)</code>
- **OnError**: throws <code>[AuthorizersApi.CreateAuthorizerAmazonApiGatewayAuthorizersApiError](src/resources/authorizers-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.authorizersApi.createAuthorizerAmazonApiGatewayAuthorizersApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAuthorizerResponse, AuthorizersApi.CreateAuthorizerAmazonApiGatewayAuthorizersApiError&gt;</code>, with `result.value` of type <code>[CreateAuthorizerResponse](src/models/create-authorizer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAuthorizer(request: AuthorizersApi.DeleteAuthorizerRequest, options?: RequestOptions): ApiPromise&lt;string, AuthorizersApi.DeleteAuthorizerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an existing Authorizer resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.authorizersApi.deleteAuthorizer({
    restApiId: "some example string",
    authorizerId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type AuthorizersApi.DeleteAuthorizerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.authorizersApi
  .deleteAuthorizer({ restApiId: "some example string", authorizerId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>authorizerId</code> | <code>string</code> | The identifier of the Authorizer resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.authorizersApi.deleteAuthorizer(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[AuthorizersApi.DeleteAuthorizerError](src/resources/authorizers-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.authorizersApi.deleteAuthorizer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, AuthorizersApi.DeleteAuthorizerError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAuthorizerAmazonApiGatewayAuthorizersApi(request: AuthorizersApi.DeleteAuthorizerAmazonApiGatewayAuthorizersApiRequest, options?: RequestOptions): ApiPromise&lt;string, AuthorizersApi.DeleteAuthorizerAmazonApiGatewayAuthorizersApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an Authorizer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.authorizersApi.deleteAuthorizerAmazonApiGatewayAuthorizersApi({
    apiId: "some example string",
    authorizerId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type AuthorizersApi.DeleteAuthorizerAmazonApiGatewayAuthorizersApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.authorizersApi
  .deleteAuthorizerAmazonApiGatewayAuthorizersApi({
    apiId: "some example string",
    authorizerId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>authorizerId</code> | <code>string</code> | The authorizer identifier. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.authorizersApi.deleteAuthorizerAmazonApiGatewayAuthorizersApi(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[AuthorizersApi.DeleteAuthorizerAmazonApiGatewayAuthorizersApiError](src/resources/authorizers-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.authorizersApi.deleteAuthorizerAmazonApiGatewayAuthorizersApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, AuthorizersApi.DeleteAuthorizerAmazonApiGatewayAuthorizersApiError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAuthorizer(request: AuthorizersApi.GetAuthorizerRequest, options?: RequestOptions): ApiPromise&lt;Authorizer, AuthorizersApi.GetAuthorizerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describe an existing Authorizer resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.authorizersApi.getAuthorizer({
    restApiId: "some example string",
    authorizerId: "some example string",
  });
  // TODO: Handle 'response' of type Authorizer
} catch (err) {
  // TODO: Handle 'err' of type AuthorizersApi.GetAuthorizerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.authorizersApi
  .getAuthorizer({ restApiId: "some example string", authorizerId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Authorizer
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>authorizerId</code> | <code>string</code> | The identifier of the Authorizer resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.authorizersApi.getAuthorizer(request)`

- **OnSuccess**: <code>[Authorizer](src/models/authorizer.ts)</code>
- **OnError**: throws <code>[AuthorizersApi.GetAuthorizerError](src/resources/authorizers-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.authorizersApi.getAuthorizer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Authorizer, AuthorizersApi.GetAuthorizerError&gt;</code>, with `result.value` of type <code>[Authorizer](src/models/authorizer.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAuthorizerAmazonApiGatewayAuthorizersApi(request: AuthorizersApi.GetAuthorizerAmazonApiGatewayAuthorizersApiRequest, options?: RequestOptions): ApiPromise&lt;GetAuthorizerResponse, AuthorizersApi.GetAuthorizerAmazonApiGatewayAuthorizersApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets an Authorizer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.authorizersApi.getAuthorizerAmazonApiGatewayAuthorizersApi({
    apiId: "some example string",
    authorizerId: "some example string",
  });
  // TODO: Handle 'response' of type GetAuthorizerResponse
} catch (err) {
  // TODO: Handle 'err' of type AuthorizersApi.GetAuthorizerAmazonApiGatewayAuthorizersApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.authorizersApi
  .getAuthorizerAmazonApiGatewayAuthorizersApi({
    apiId: "some example string",
    authorizerId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAuthorizerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>authorizerId</code> | <code>string</code> | The authorizer identifier. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.authorizersApi.getAuthorizerAmazonApiGatewayAuthorizersApi(request)`

- **OnSuccess**: <code>[GetAuthorizerResponse](src/models/get-authorizer-response.ts)</code>
- **OnError**: throws <code>[AuthorizersApi.GetAuthorizerAmazonApiGatewayAuthorizersApiError](src/resources/authorizers-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.authorizersApi.getAuthorizerAmazonApiGatewayAuthorizersApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAuthorizerResponse, AuthorizersApi.GetAuthorizerAmazonApiGatewayAuthorizersApiError&gt;</code>, with `result.value` of type <code>[GetAuthorizerResponse](src/models/get-authorizer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAuthorizers(request: AuthorizersApi.GetAuthorizersRequest, options?: RequestOptions): ApiPromise&lt;Authorizers, AuthorizersApi.GetAuthorizersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describe an existing Authorizers resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.authorizersApi.getAuthorizers({ restApiId: "some example string" });
  // TODO: Handle 'response' of type Authorizers
} catch (err) {
  // TODO: Handle 'err' of type AuthorizersApi.GetAuthorizersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.authorizersApi.getAuthorizers({ restApiId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Authorizers
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>position?</code> | <code>string</code> | The current pagination position in the paged result set. |
| <code>limit?</code> | <code>number</code> | The maximum number of returned results per page. The default value is 25 and the maximum value is 500. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.authorizersApi.getAuthorizers(request)`

- **OnSuccess**: <code>[Authorizers](src/models/authorizers.ts)</code>
- **OnError**: throws <code>[AuthorizersApi.GetAuthorizersError](src/resources/authorizers-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.authorizersApi.getAuthorizers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Authorizers, AuthorizersApi.GetAuthorizersError&gt;</code>, with `result.value` of type <code>[Authorizers](src/models/authorizers.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAuthorizersAmazonApiGatewayAuthorizersApi(request: AuthorizersApi.GetAuthorizersAmazonApiGatewayAuthorizersApiRequest, options?: RequestOptions): ApiPromise&lt;GetAuthorizersResponse, AuthorizersApi.GetAuthorizersAmazonApiGatewayAuthorizersApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the Authorizers for an API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.authorizersApi.getAuthorizersAmazonApiGatewayAuthorizersApi({
    apiId: "some example string",
  });
  // TODO: Handle 'response' of type GetAuthorizersResponse
} catch (err) {
  // TODO: Handle 'err' of type AuthorizersApi.GetAuthorizersAmazonApiGatewayAuthorizersApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.authorizersApi
  .getAuthorizersAmazonApiGatewayAuthorizersApi({ apiId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAuthorizersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>maxResults?</code> | <code>string</code> | The maximum number of elements to be returned for this resource. |
| <code>nextToken?</code> | <code>string</code> | The next page of elements from this collection. Not valid for the last element of the collection. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.authorizersApi.getAuthorizersAmazonApiGatewayAuthorizersApi(request)`

- **OnSuccess**: <code>[GetAuthorizersResponse](src/models/get-authorizers-response.ts)</code>
- **OnError**: throws <code>[AuthorizersApi.GetAuthorizersAmazonApiGatewayAuthorizersApiError](src/resources/authorizers-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.authorizersApi.getAuthorizersAmazonApiGatewayAuthorizersApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAuthorizersResponse, AuthorizersApi.GetAuthorizersAmazonApiGatewayAuthorizersApiError&gt;</code>, with `result.value` of type <code>[GetAuthorizersResponse](src/models/get-authorizers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>testInvokeAuthorizer(request: AuthorizersApi.TestInvokeAuthorizerRequest, options?: RequestOptions): ApiPromise&lt;TestInvokeAuthorizerResponse, AuthorizersApi.TestInvokeAuthorizerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Simulate the execution of an Authorizer in your RestApi with headers, parameters, and an incoming request body.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.authorizersApi.testInvokeAuthorizer({
    restApiId: "some example string",
    authorizerId: "some example string",
  });
  // TODO: Handle 'response' of type TestInvokeAuthorizerResponse
} catch (err) {
  // TODO: Handle 'err' of type AuthorizersApi.TestInvokeAuthorizerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.authorizersApi
  .testInvokeAuthorizer({ restApiId: "some example string", authorizerId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TestInvokeAuthorizerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>authorizerId</code> | <code>string</code> | Specifies a test invoke authorizer request's Authorizer ID. |
| <code>body?</code> | <code>[RestapisAuthorizersRequestTestInvokeAuthorizer](src/models/restapis-authorizers-request-test-invoke-authorizer.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.authorizersApi.testInvokeAuthorizer(request)`

- **OnSuccess**: <code>[TestInvokeAuthorizerResponse](src/models/test-invoke-authorizer-response.ts)</code>
- **OnError**: throws <code>[AuthorizersApi.TestInvokeAuthorizerError](src/resources/authorizers-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.authorizersApi.testInvokeAuthorizer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TestInvokeAuthorizerResponse, AuthorizersApi.TestInvokeAuthorizerError&gt;</code>, with `result.value` of type <code>[TestInvokeAuthorizerResponse](src/models/test-invoke-authorizer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAuthorizer(request: AuthorizersApi.UpdateAuthorizerRequest, options?: RequestOptions): ApiPromise&lt;Authorizer, AuthorizersApi.UpdateAuthorizerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing Authorizer resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.authorizersApi.updateAuthorizer({
    restApiId: "some example string",
    authorizerId: "some example string",
  });
  // TODO: Handle 'response' of type Authorizer
} catch (err) {
  // TODO: Handle 'err' of type AuthorizersApi.UpdateAuthorizerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.authorizersApi
  .updateAuthorizer({ restApiId: "some example string", authorizerId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Authorizer
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>authorizerId</code> | <code>string</code> | The identifier of the Authorizer resource. |
| <code>body?</code> | <code>[RestapisAuthorizersRequestUpdateAuthorizer](src/models/restapis-authorizers-request-update-authorizer.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.authorizersApi.updateAuthorizer(request)`

- **OnSuccess**: <code>[Authorizer](src/models/authorizer.ts)</code>
- **OnError**: throws <code>[AuthorizersApi.UpdateAuthorizerError](src/resources/authorizers-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.authorizersApi.updateAuthorizer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Authorizer, AuthorizersApi.UpdateAuthorizerError&gt;</code>, with `result.value` of type <code>[Authorizer](src/models/authorizer.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAuthorizerAmazonApiGatewayAuthorizersApi(request: AuthorizersApi.UpdateAuthorizerAmazonApiGatewayAuthorizersApiRequest, options?: RequestOptions): ApiPromise&lt;UpdateAuthorizerResponse, AuthorizersApi.UpdateAuthorizerAmazonApiGatewayAuthorizersApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an Authorizer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.authorizersApi.updateAuthorizerAmazonApiGatewayAuthorizersApi({
    apiId: "some example string",
    authorizerId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateAuthorizerResponse
} catch (err) {
  // TODO: Handle 'err' of type AuthorizersApi.UpdateAuthorizerAmazonApiGatewayAuthorizersApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.authorizersApi
  .updateAuthorizerAmazonApiGatewayAuthorizersApi({
    apiId: "some example string",
    authorizerId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAuthorizerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>authorizerId</code> | <code>string</code> | The authorizer identifier. |
| <code>body?</code> | <code>[V2ApisAuthorizersRequestUpdateAuthorizer](src/models/v2-apis-authorizers-request-update-authorizer.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.authorizersApi.updateAuthorizerAmazonApiGatewayAuthorizersApi(request)`

- **OnSuccess**: <code>[UpdateAuthorizerResponse](src/models/update-authorizer-response.ts)</code>
- **OnError**: throws <code>[AuthorizersApi.UpdateAuthorizerAmazonApiGatewayAuthorizersApiError](src/resources/authorizers-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.authorizersApi.updateAuthorizerAmazonApiGatewayAuthorizersApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAuthorizerResponse, AuthorizersApi.UpdateAuthorizerAmazonApiGatewayAuthorizersApiError&gt;</code>, with `result.value` of type <code>[UpdateAuthorizerResponse](src/models/update-authorizer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## BasePathMappingsApi

> Source: [BasePathMappingsApi](src/resources/base-path-mappings-api.ts)

<details>
<summary><code>createBasePathMapping(request: BasePathMappingsApi.CreateBasePathMappingRequest, options?: RequestOptions): ApiPromise&lt;BasePathMapping, BasePathMappingsApi.CreateBasePathMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new BasePathMapping resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.basePathMappingsApi.createBasePathMapping({
    domainName: "some example string",
  });
  // TODO: Handle 'response' of type BasePathMapping
} catch (err) {
  // TODO: Handle 'err' of type BasePathMappingsApi.CreateBasePathMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.basePathMappingsApi
  .createBasePathMapping({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BasePathMapping
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The domain name of the BasePathMapping resource to create. |
| <code>domainNameId?</code> | <code>string</code> | The identifier for the domain name resource. Required for private custom domain names. |
| <code>body?</code> | <code>[DomainnamesBasepathmappingsRequest](src/models/domainnames-basepathmappings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.basePathMappingsApi.createBasePathMapping(request)`

- **OnSuccess**: <code>[BasePathMapping](src/models/base-path-mapping.ts)</code>
- **OnError**: throws <code>[BasePathMappingsApi.CreateBasePathMappingError](src/resources/base-path-mappings-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.basePathMappingsApi.createBasePathMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BasePathMapping, BasePathMappingsApi.CreateBasePathMappingError&gt;</code>, with `result.value` of type <code>[BasePathMapping](src/models/base-path-mapping.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBasePathMapping(request: BasePathMappingsApi.DeleteBasePathMappingRequest, options?: RequestOptions): ApiPromise&lt;string, BasePathMappingsApi.DeleteBasePathMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the BasePathMapping resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.basePathMappingsApi.deleteBasePathMapping({
    domainName: "some example string",
    basePath: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type BasePathMappingsApi.DeleteBasePathMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.basePathMappingsApi
  .deleteBasePathMapping({ domainName: "some example string", basePath: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The domain name of the BasePathMapping resource to delete. |
| <code>basePath</code> | <code>string</code> | The base path name of the BasePathMapping resource to delete. To specify an empty base path, set this parameter to '(none)'. |
| <code>domainNameId?</code> | <code>string</code> | The identifier for the domain name resource. Supported only for private custom domain names. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.basePathMappingsApi.deleteBasePathMapping(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[BasePathMappingsApi.DeleteBasePathMappingError](src/resources/base-path-mappings-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.basePathMappingsApi.deleteBasePathMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, BasePathMappingsApi.DeleteBasePathMappingError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBasePathMapping(request: BasePathMappingsApi.GetBasePathMappingRequest, options?: RequestOptions): ApiPromise&lt;BasePathMapping, BasePathMappingsApi.GetBasePathMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describe a BasePathMapping resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.basePathMappingsApi.getBasePathMapping({
    domainName: "some example string",
    basePath: "some example string",
  });
  // TODO: Handle 'response' of type BasePathMapping
} catch (err) {
  // TODO: Handle 'err' of type BasePathMappingsApi.GetBasePathMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.basePathMappingsApi
  .getBasePathMapping({ domainName: "some example string", basePath: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BasePathMapping
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The domain name of the BasePathMapping resource to be described. |
| <code>basePath</code> | <code>string</code> | The base path name that callers of the API must provide as part of the URL after the domain name. This value must be unique for all of the mappings across a single API. Specify '(none)' if you do not want callers to specify any base path name after the domain name. |
| <code>domainNameId?</code> | <code>string</code> | The identifier for the domain name resource. Supported only for private custom domain names. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.basePathMappingsApi.getBasePathMapping(request)`

- **OnSuccess**: <code>[BasePathMapping](src/models/base-path-mapping.ts)</code>
- **OnError**: throws <code>[BasePathMappingsApi.GetBasePathMappingError](src/resources/base-path-mappings-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.basePathMappingsApi.getBasePathMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BasePathMapping, BasePathMappingsApi.GetBasePathMappingError&gt;</code>, with `result.value` of type <code>[BasePathMapping](src/models/base-path-mapping.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBasePathMappings(request: BasePathMappingsApi.GetBasePathMappingsRequest, options?: RequestOptions): ApiPromise&lt;BasePathMappings, BasePathMappingsApi.GetBasePathMappingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Represents a collection of BasePathMapping resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.basePathMappingsApi.getBasePathMappings({
    domainName: "some example string",
  });
  // TODO: Handle 'response' of type BasePathMappings
} catch (err) {
  // TODO: Handle 'err' of type BasePathMappingsApi.GetBasePathMappingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.basePathMappingsApi
  .getBasePathMappings({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BasePathMappings
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The domain name of a BasePathMapping resource. |
| <code>domainNameId?</code> | <code>string</code> | The identifier for the domain name resource. Supported only for private custom domain names. |
| <code>position?</code> | <code>string</code> | The current pagination position in the paged result set. |
| <code>limit?</code> | <code>number</code> | The maximum number of returned results per page. The default value is 25 and the maximum value is 500. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.basePathMappingsApi.getBasePathMappings(request)`

- **OnSuccess**: <code>[BasePathMappings](src/models/base-path-mappings.ts)</code>
- **OnError**: throws <code>[BasePathMappingsApi.GetBasePathMappingsError](src/resources/base-path-mappings-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.basePathMappingsApi.getBasePathMappings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BasePathMappings, BasePathMappingsApi.GetBasePathMappingsError&gt;</code>, with `result.value` of type <code>[BasePathMappings](src/models/base-path-mappings.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBasePathMapping(request: BasePathMappingsApi.UpdateBasePathMappingRequest, options?: RequestOptions): ApiPromise&lt;BasePathMapping, BasePathMappingsApi.UpdateBasePathMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes information about the BasePathMapping resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.basePathMappingsApi.updateBasePathMapping({
    domainName: "some example string",
    basePath: "some example string",
  });
  // TODO: Handle 'response' of type BasePathMapping
} catch (err) {
  // TODO: Handle 'err' of type BasePathMappingsApi.UpdateBasePathMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.basePathMappingsApi
  .updateBasePathMapping({ domainName: "some example string", basePath: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BasePathMapping
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The domain name of the BasePathMapping resource to change. |
| <code>basePath</code> | <code>string</code> | The base path of the BasePathMapping resource to change. To specify an empty base path, set this parameter to '(none)'. |
| <code>domainNameId?</code> | <code>string</code> | The identifier for the domain name resource. Supported only for private custom domain names. |
| <code>body?</code> | <code>[DomainnamesBasepathmappingsRequestUpdateBasePathMapping](src/models/domainnames-basepathmappings-request-update-base-path-mapping.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.basePathMappingsApi.updateBasePathMapping(request)`

- **OnSuccess**: <code>[BasePathMapping](src/models/base-path-mapping.ts)</code>
- **OnError**: throws <code>[BasePathMappingsApi.UpdateBasePathMappingError](src/resources/base-path-mappings-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.basePathMappingsApi.updateBasePathMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BasePathMapping, BasePathMappingsApi.UpdateBasePathMappingError&gt;</code>, with `result.value` of type <code>[BasePathMapping](src/models/base-path-mapping.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Cache

> Source: [Cache](src/resources/cache.ts)

<details>
<summary><code>flushStageAuthorizersCache(request: Cache.FlushStageAuthorizersCacheRequest, options?: RequestOptions): ApiPromise&lt;string, Cache.FlushStageAuthorizersCacheError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Flushes all authorizer cache entries on a stage.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cache.flushStageAuthorizersCache({
    restApiId: "some example string",
    stageName: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Cache.FlushStageAuthorizersCacheError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cache
  .flushStageAuthorizersCache({ restApiId: "some example string", stageName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>stageName</code> | <code>string</code> | The name of the stage to flush. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cache.flushStageAuthorizersCache(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Cache.FlushStageAuthorizersCacheError](src/resources/cache.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cache.flushStageAuthorizersCache(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Cache.FlushStageAuthorizersCacheError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>flushStageCache(request: Cache.FlushStageCacheRequest, options?: RequestOptions): ApiPromise&lt;string, Cache.FlushStageCacheError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Flushes a stage's cache.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cache.flushStageCache({
    restApiId: "some example string",
    stageName: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Cache.FlushStageCacheError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cache
  .flushStageCache({ restApiId: "some example string", stageName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>stageName</code> | <code>string</code> | The name of the stage to flush its cache. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cache.flushStageCache(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Cache.FlushStageCacheError](src/resources/cache.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cache.flushStageCache(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Cache.FlushStageCacheError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resetAuthorizersCache(request: Cache.ResetAuthorizersCacheRequest, options?: RequestOptions): ApiPromise&lt;string, Cache.ResetAuthorizersCacheError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Resets all authorizer cache entries on a stage. Supported only for HTTP APIs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cache.resetAuthorizersCache({
    apiId: "some example string",
    stageName: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Cache.ResetAuthorizersCacheError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cache
  .resetAuthorizersCache({ apiId: "some example string", stageName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>stageName</code> | <code>string</code> | The stage name. Stage names can contain only alphanumeric characters, hyphens, and underscores, or be $default. Maximum length is 128 characters. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cache.resetAuthorizersCache(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Cache.ResetAuthorizersCacheError](src/resources/cache.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cache.resetAuthorizersCache(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Cache.ResetAuthorizersCacheError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ClientcertificatesApi

> Source: [ClientcertificatesApi](src/resources/clientcertificates-api.ts)

<details>
<summary><code>deleteClientCertificate(request: ClientcertificatesApi.DeleteClientCertificateRequest, options?: RequestOptions): ApiPromise&lt;string, ClientcertificatesApi.DeleteClientCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the ClientCertificate resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clientcertificatesApi.deleteClientCertificate({
    clientCertificateId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type ClientcertificatesApi.DeleteClientCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clientcertificatesApi
  .deleteClientCertificate({ clientCertificateId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clientCertificateId</code> | <code>string</code> | The identifier of the ClientCertificate resource to be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clientcertificatesApi.deleteClientCertificate(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[ClientcertificatesApi.DeleteClientCertificateError](src/resources/clientcertificates-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clientcertificatesApi.deleteClientCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, ClientcertificatesApi.DeleteClientCertificateError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>generateClientCertificate(request?: ClientcertificatesApi.GenerateClientCertificateRequest, options?: RequestOptions): ApiPromise&lt;ClientCertificate, ClientcertificatesApi.GenerateClientCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Generates a ClientCertificate resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clientcertificatesApi.generateClientCertificate();
  // TODO: Handle 'response' of type ClientCertificate
} catch (err) {
  // TODO: Handle 'err' of type ClientcertificatesApi.GenerateClientCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clientcertificatesApi.generateClientCertificate().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ClientCertificate
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ClientcertificatesRequestGenerateClientCertificate](src/models/clientcertificates-request-generate-client-certificate.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clientcertificatesApi.generateClientCertificate(request)`

- **OnSuccess**: <code>[ClientCertificate](src/models/client-certificate.ts)</code>
- **OnError**: throws <code>[ClientcertificatesApi.GenerateClientCertificateError](src/resources/clientcertificates-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clientcertificatesApi.generateClientCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ClientCertificate, ClientcertificatesApi.GenerateClientCertificateError&gt;</code>, with `result.value` of type <code>[ClientCertificate](src/models/client-certificate.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getClientCertificate(request: ClientcertificatesApi.GetClientCertificateRequest, options?: RequestOptions): ApiPromise&lt;ClientCertificate, ClientcertificatesApi.GetClientCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the current ClientCertificate resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clientcertificatesApi.getClientCertificate({
    clientCertificateId: "some example string",
  });
  // TODO: Handle 'response' of type ClientCertificate
} catch (err) {
  // TODO: Handle 'err' of type ClientcertificatesApi.GetClientCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clientcertificatesApi
  .getClientCertificate({ clientCertificateId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ClientCertificate
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clientCertificateId</code> | <code>string</code> | The identifier of the ClientCertificate resource to be described. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clientcertificatesApi.getClientCertificate(request)`

- **OnSuccess**: <code>[ClientCertificate](src/models/client-certificate.ts)</code>
- **OnError**: throws <code>[ClientcertificatesApi.GetClientCertificateError](src/resources/clientcertificates-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clientcertificatesApi.getClientCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ClientCertificate, ClientcertificatesApi.GetClientCertificateError&gt;</code>, with `result.value` of type <code>[ClientCertificate](src/models/client-certificate.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getClientCertificates(request?: ClientcertificatesApi.GetClientCertificatesRequest, options?: RequestOptions): ApiPromise&lt;ClientCertificates, ClientcertificatesApi.GetClientCertificatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a collection of ClientCertificate resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clientcertificatesApi.getClientCertificates();
  // TODO: Handle 'response' of type ClientCertificates
} catch (err) {
  // TODO: Handle 'err' of type ClientcertificatesApi.GetClientCertificatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clientcertificatesApi.getClientCertificates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ClientCertificates
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>position?</code> | <code>string</code> | The current pagination position in the paged result set. |
| <code>limit?</code> | <code>number</code> | The maximum number of returned results per page. The default value is 25 and the maximum value is 500. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clientcertificatesApi.getClientCertificates(request)`

- **OnSuccess**: <code>[ClientCertificates](src/models/client-certificates.ts)</code>
- **OnError**: throws <code>[ClientcertificatesApi.GetClientCertificatesError](src/resources/clientcertificates-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clientcertificatesApi.getClientCertificates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ClientCertificates, ClientcertificatesApi.GetClientCertificatesError&gt;</code>, with `result.value` of type <code>[ClientCertificates](src/models/client-certificates.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateClientCertificate(request: ClientcertificatesApi.UpdateClientCertificateRequest, options?: RequestOptions): ApiPromise&lt;ClientCertificate, ClientcertificatesApi.UpdateClientCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes information about an ClientCertificate resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.clientcertificatesApi.updateClientCertificate({
    clientCertificateId: "some example string",
  });
  // TODO: Handle 'response' of type ClientCertificate
} catch (err) {
  // TODO: Handle 'err' of type ClientcertificatesApi.UpdateClientCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clientcertificatesApi
  .updateClientCertificate({ clientCertificateId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ClientCertificate
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clientCertificateId</code> | <code>string</code> | The identifier of the ClientCertificate resource to be updated. |
| <code>body?</code> | <code>[ClientcertificatesRequest](src/models/clientcertificates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clientcertificatesApi.updateClientCertificate(request)`

- **OnSuccess**: <code>[ClientCertificate](src/models/client-certificate.ts)</code>
- **OnError**: throws <code>[ClientcertificatesApi.UpdateClientCertificateError](src/resources/clientcertificates-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clientcertificatesApi.updateClientCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ClientCertificate, ClientcertificatesApi.UpdateClientCertificateError&gt;</code>, with `result.value` of type <code>[ClientCertificate](src/models/client-certificate.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Connections

> Source: [Connections](src/resources/connections.ts)

<details>
<summary><code>deleteConnection(request: Connections.DeleteConnectionRequest, options?: RequestOptions): ApiPromise&lt;string, Connections.DeleteConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete the connection with the provided id.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connections.deleteConnection({ connectionId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Connections.DeleteConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connections
  .deleteConnection({ connectionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>connectionId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connections.deleteConnection(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Connections.DeleteConnectionError](src/resources/connections.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connections.deleteConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Connections.DeleteConnectionError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getConnection(request: Connections.GetConnectionRequest, options?: RequestOptions): ApiPromise&lt;GetConnectionResponse, Connections.GetConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get information about the connection with the provided id.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connections.getConnection({ connectionId: "some example string" });
  // TODO: Handle 'response' of type GetConnectionResponse
} catch (err) {
  // TODO: Handle 'err' of type Connections.GetConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connections.getConnection({ connectionId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetConnectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>connectionId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connections.getConnection(request)`

- **OnSuccess**: <code>[GetConnectionResponse](src/models/get-connection-response.ts)</code>
- **OnError**: throws <code>[Connections.GetConnectionError](src/resources/connections.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connections.getConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetConnectionResponse, Connections.GetConnectionError&gt;</code>, with `result.value` of type <code>[GetConnectionResponse](src/models/get-connection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postToConnection(request: Connections.PostToConnectionRequest, options?: RequestOptions): ApiPromise&lt;string, Connections.PostToConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends the provided data to the specified connection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connections.postToConnection({ connectionId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Connections.PostToConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connections
  .postToConnection({ connectionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>connectionId</code> | <code>string</code> | The identifier of the connection that a specific client is using. |
| <code>body?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connections.postToConnection(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Connections.PostToConnectionError](src/resources/connections.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connections.postToConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Connections.PostToConnectionError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DeploymentsApi

> Source: [DeploymentsApi](src/resources/deployments-api.ts)

<details>
<summary><code>createDeployment(request: DeploymentsApi.CreateDeploymentRequest, options?: RequestOptions): ApiPromise&lt;Deployment, DeploymentsApi.CreateDeploymentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Deployment resource, which makes a specified RestApi callable over the internet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deploymentsApi.createDeployment({ restApiId: "some example string" });
  // TODO: Handle 'response' of type Deployment
} catch (err) {
  // TODO: Handle 'err' of type DeploymentsApi.CreateDeploymentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deploymentsApi
  .createDeployment({ restApiId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Deployment
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>body?</code> | <code>[RestapisDeploymentsRequest](src/models/restapis-deployments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deploymentsApi.createDeployment(request)`

- **OnSuccess**: <code>[Deployment](src/models/deployment.ts)</code>
- **OnError**: throws <code>[DeploymentsApi.CreateDeploymentError](src/resources/deployments-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deploymentsApi.createDeployment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Deployment, DeploymentsApi.CreateDeploymentError&gt;</code>, with `result.value` of type <code>[Deployment](src/models/deployment.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDeploymentAmazonApiGatewayDeploymentsApi(request: DeploymentsApi.CreateDeploymentAmazonApiGatewayDeploymentsApiRequest, options?: RequestOptions): ApiPromise&lt;CreateDeploymentResponse, DeploymentsApi.CreateDeploymentAmazonApiGatewayDeploymentsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Deployment for an API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deploymentsApi.createDeploymentAmazonApiGatewayDeploymentsApi({
    apiId: "some example string",
  });
  // TODO: Handle 'response' of type CreateDeploymentResponse
} catch (err) {
  // TODO: Handle 'err' of type DeploymentsApi.CreateDeploymentAmazonApiGatewayDeploymentsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deploymentsApi
  .createDeploymentAmazonApiGatewayDeploymentsApi({ apiId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDeploymentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>body?</code> | <code>[V2ApisDeploymentsRequest](src/models/v2-apis-deployments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deploymentsApi.createDeploymentAmazonApiGatewayDeploymentsApi(request)`

- **OnSuccess**: <code>[CreateDeploymentResponse](src/models/create-deployment-response.ts)</code>
- **OnError**: throws <code>[DeploymentsApi.CreateDeploymentAmazonApiGatewayDeploymentsApiError](src/resources/deployments-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deploymentsApi.createDeploymentAmazonApiGatewayDeploymentsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDeploymentResponse, DeploymentsApi.CreateDeploymentAmazonApiGatewayDeploymentsApiError&gt;</code>, with `result.value` of type <code>[CreateDeploymentResponse](src/models/create-deployment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDeployment(request: DeploymentsApi.DeleteDeploymentRequest, options?: RequestOptions): ApiPromise&lt;string, DeploymentsApi.DeleteDeploymentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Deployment resource. Deleting a deployment will only succeed if there are no Stage resources associated with it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deploymentsApi.deleteDeployment({
    restApiId: "some example string",
    deploymentId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type DeploymentsApi.DeleteDeploymentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deploymentsApi
  .deleteDeployment({ restApiId: "some example string", deploymentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>deploymentId</code> | <code>string</code> | The identifier of the Deployment resource to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deploymentsApi.deleteDeployment(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[DeploymentsApi.DeleteDeploymentError](src/resources/deployments-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deploymentsApi.deleteDeployment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, DeploymentsApi.DeleteDeploymentError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDeploymentAmazonApiGatewayDeploymentsApi(request: DeploymentsApi.DeleteDeploymentAmazonApiGatewayDeploymentsApiRequest, options?: RequestOptions): ApiPromise&lt;string, DeploymentsApi.DeleteDeploymentAmazonApiGatewayDeploymentsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Deployment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deploymentsApi.deleteDeploymentAmazonApiGatewayDeploymentsApi({
    apiId: "some example string",
    deploymentId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type DeploymentsApi.DeleteDeploymentAmazonApiGatewayDeploymentsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deploymentsApi
  .deleteDeploymentAmazonApiGatewayDeploymentsApi({
    apiId: "some example string",
    deploymentId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>deploymentId</code> | <code>string</code> | The deployment ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deploymentsApi.deleteDeploymentAmazonApiGatewayDeploymentsApi(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[DeploymentsApi.DeleteDeploymentAmazonApiGatewayDeploymentsApiError](src/resources/deployments-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deploymentsApi.deleteDeploymentAmazonApiGatewayDeploymentsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, DeploymentsApi.DeleteDeploymentAmazonApiGatewayDeploymentsApiError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDeployment(request: DeploymentsApi.GetDeploymentRequest, options?: RequestOptions): ApiPromise&lt;Deployment, DeploymentsApi.GetDeploymentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a Deployment resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deploymentsApi.getDeployment({
    restApiId: "some example string",
    deploymentId: "some example string",
  });
  // TODO: Handle 'response' of type Deployment
} catch (err) {
  // TODO: Handle 'err' of type DeploymentsApi.GetDeploymentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deploymentsApi
  .getDeployment({ restApiId: "some example string", deploymentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Deployment
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>deploymentId</code> | <code>string</code> | The identifier of the Deployment resource to get information about. |
| <code>embed?</code> | <code>string[]</code> | A query parameter to retrieve the specified embedded resources of the returned Deployment resource in the response. In a REST API call, this embed parameter value is a list of comma-separated strings, as in GET /restapis/{restapi_id}/deployments/{deployment_id}?embed=var1,var2. The SDK and other platform-dependent libraries might use a different format for the list. Currently, this request supports only retrieval of the embedded API summary this way. Hence, the parameter value must be a single-valued list containing only the "apisummary" string. For example, GET /restapis/{restapi_id}/deployme |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deploymentsApi.getDeployment(request)`

- **OnSuccess**: <code>[Deployment](src/models/deployment.ts)</code>
- **OnError**: throws <code>[DeploymentsApi.GetDeploymentError](src/resources/deployments-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deploymentsApi.getDeployment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Deployment, DeploymentsApi.GetDeploymentError&gt;</code>, with `result.value` of type <code>[Deployment](src/models/deployment.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDeploymentAmazonApiGatewayDeploymentsApi(request: DeploymentsApi.GetDeploymentAmazonApiGatewayDeploymentsApiRequest, options?: RequestOptions): ApiPromise&lt;GetDeploymentResponse, DeploymentsApi.GetDeploymentAmazonApiGatewayDeploymentsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a Deployment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deploymentsApi.getDeploymentAmazonApiGatewayDeploymentsApi({
    apiId: "some example string",
    deploymentId: "some example string",
  });
  // TODO: Handle 'response' of type GetDeploymentResponse
} catch (err) {
  // TODO: Handle 'err' of type DeploymentsApi.GetDeploymentAmazonApiGatewayDeploymentsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deploymentsApi
  .getDeploymentAmazonApiGatewayDeploymentsApi({
    apiId: "some example string",
    deploymentId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDeploymentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>deploymentId</code> | <code>string</code> | The deployment ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deploymentsApi.getDeploymentAmazonApiGatewayDeploymentsApi(request)`

- **OnSuccess**: <code>[GetDeploymentResponse](src/models/get-deployment-response.ts)</code>
- **OnError**: throws <code>[DeploymentsApi.GetDeploymentAmazonApiGatewayDeploymentsApiError](src/resources/deployments-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deploymentsApi.getDeploymentAmazonApiGatewayDeploymentsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDeploymentResponse, DeploymentsApi.GetDeploymentAmazonApiGatewayDeploymentsApiError&gt;</code>, with `result.value` of type <code>[GetDeploymentResponse](src/models/get-deployment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDeployments(request: DeploymentsApi.GetDeploymentsRequest, options?: RequestOptions): ApiPromise&lt;Deployments, DeploymentsApi.GetDeploymentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a Deployments collection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deploymentsApi.getDeployments({ restApiId: "some example string" });
  // TODO: Handle 'response' of type Deployments
} catch (err) {
  // TODO: Handle 'err' of type DeploymentsApi.GetDeploymentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deploymentsApi.getDeployments({ restApiId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Deployments
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>position?</code> | <code>string</code> | The current pagination position in the paged result set. |
| <code>limit?</code> | <code>number</code> | The maximum number of returned results per page. The default value is 25 and the maximum value is 500. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deploymentsApi.getDeployments(request)`

- **OnSuccess**: <code>[Deployments](src/models/deployments.ts)</code>
- **OnError**: throws <code>[DeploymentsApi.GetDeploymentsError](src/resources/deployments-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deploymentsApi.getDeployments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Deployments, DeploymentsApi.GetDeploymentsError&gt;</code>, with `result.value` of type <code>[Deployments](src/models/deployments.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDeploymentsAmazonApiGatewayDeploymentsApi(request: DeploymentsApi.GetDeploymentsAmazonApiGatewayDeploymentsApiRequest, options?: RequestOptions): ApiPromise&lt;GetDeploymentsResponse, DeploymentsApi.GetDeploymentsAmazonApiGatewayDeploymentsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the Deployments for an API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deploymentsApi.getDeploymentsAmazonApiGatewayDeploymentsApi({
    apiId: "some example string",
  });
  // TODO: Handle 'response' of type GetDeploymentsResponse
} catch (err) {
  // TODO: Handle 'err' of type DeploymentsApi.GetDeploymentsAmazonApiGatewayDeploymentsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deploymentsApi
  .getDeploymentsAmazonApiGatewayDeploymentsApi({ apiId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDeploymentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>maxResults?</code> | <code>string</code> | The maximum number of elements to be returned for this resource. |
| <code>nextToken?</code> | <code>string</code> | The next page of elements from this collection. Not valid for the last element of the collection. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deploymentsApi.getDeploymentsAmazonApiGatewayDeploymentsApi(request)`

- **OnSuccess**: <code>[GetDeploymentsResponse](src/models/get-deployments-response.ts)</code>
- **OnError**: throws <code>[DeploymentsApi.GetDeploymentsAmazonApiGatewayDeploymentsApiError](src/resources/deployments-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deploymentsApi.getDeploymentsAmazonApiGatewayDeploymentsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDeploymentsResponse, DeploymentsApi.GetDeploymentsAmazonApiGatewayDeploymentsApiError&gt;</code>, with `result.value` of type <code>[GetDeploymentsResponse](src/models/get-deployments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDeployment(request: DeploymentsApi.UpdateDeploymentRequest, options?: RequestOptions): ApiPromise&lt;Deployment, DeploymentsApi.UpdateDeploymentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes information about a Deployment resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deploymentsApi.updateDeployment({
    restApiId: "some example string",
    deploymentId: "some example string",
  });
  // TODO: Handle 'response' of type Deployment
} catch (err) {
  // TODO: Handle 'err' of type DeploymentsApi.UpdateDeploymentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deploymentsApi
  .updateDeployment({ restApiId: "some example string", deploymentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Deployment
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>deploymentId</code> | <code>string</code> | The replacement identifier for the Deployment resource to change information about. |
| <code>body?</code> | <code>[RestapisDeploymentsRequestUpdateDeployment](src/models/restapis-deployments-request-update-deployment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deploymentsApi.updateDeployment(request)`

- **OnSuccess**: <code>[Deployment](src/models/deployment.ts)</code>
- **OnError**: throws <code>[DeploymentsApi.UpdateDeploymentError](src/resources/deployments-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deploymentsApi.updateDeployment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Deployment, DeploymentsApi.UpdateDeploymentError&gt;</code>, with `result.value` of type <code>[Deployment](src/models/deployment.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDeploymentAmazonApiGatewayDeploymentsApi(request: DeploymentsApi.UpdateDeploymentAmazonApiGatewayDeploymentsApiRequest, options?: RequestOptions): ApiPromise&lt;UpdateDeploymentResponse, DeploymentsApi.UpdateDeploymentAmazonApiGatewayDeploymentsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a Deployment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deploymentsApi.updateDeploymentAmazonApiGatewayDeploymentsApi({
    apiId: "some example string",
    deploymentId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateDeploymentResponse
} catch (err) {
  // TODO: Handle 'err' of type DeploymentsApi.UpdateDeploymentAmazonApiGatewayDeploymentsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deploymentsApi
  .updateDeploymentAmazonApiGatewayDeploymentsApi({
    apiId: "some example string",
    deploymentId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateDeploymentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>deploymentId</code> | <code>string</code> | The deployment ID. |
| <code>body?</code> | <code>[V2ApisDeploymentsRequestUpdateDeployment](src/models/v2-apis-deployments-request-update-deployment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deploymentsApi.updateDeploymentAmazonApiGatewayDeploymentsApi(request)`

- **OnSuccess**: <code>[UpdateDeploymentResponse](src/models/update-deployment-response.ts)</code>
- **OnError**: throws <code>[DeploymentsApi.UpdateDeploymentAmazonApiGatewayDeploymentsApiError](src/resources/deployments-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deploymentsApi.updateDeploymentAmazonApiGatewayDeploymentsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateDeploymentResponse, DeploymentsApi.UpdateDeploymentAmazonApiGatewayDeploymentsApiError&gt;</code>, with `result.value` of type <code>[UpdateDeploymentResponse](src/models/update-deployment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Documentation

> Source: [Documentation](src/resources/documentation.ts)

<details>
<summary><code>createDocumentationPart(request: Documentation.CreateDocumentationPartRequest, options?: RequestOptions): ApiPromise&lt;DocumentationPart, Documentation.CreateDocumentationPartError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a documentation part.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.documentation.createDocumentationPart({ restApiId: "some example string" });
  // TODO: Handle 'response' of type DocumentationPart
} catch (err) {
  // TODO: Handle 'err' of type Documentation.CreateDocumentationPartError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.documentation
  .createDocumentationPart({ restApiId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DocumentationPart
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>body?</code> | <code>[RestapisDocumentationPartsRequest](src/models/restapis-documentation-parts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.documentation.createDocumentationPart(request)`

- **OnSuccess**: <code>[DocumentationPart](src/models/documentation-part.ts)</code>
- **OnError**: throws <code>[Documentation.CreateDocumentationPartError](src/resources/documentation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.documentation.createDocumentationPart(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DocumentationPart, Documentation.CreateDocumentationPartError&gt;</code>, with `result.value` of type <code>[DocumentationPart](src/models/documentation-part.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDocumentationVersion(request: Documentation.CreateDocumentationVersionRequest, options?: RequestOptions): ApiPromise&lt;DocumentationVersion, Documentation.CreateDocumentationVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a documentation version

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.documentation.createDocumentationVersion({
    restApiId: "some example string",
  });
  // TODO: Handle 'response' of type DocumentationVersion
} catch (err) {
  // TODO: Handle 'err' of type Documentation.CreateDocumentationVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.documentation
  .createDocumentationVersion({ restApiId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DocumentationVersion
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>body?</code> | <code>[RestapisDocumentationVersionsRequest](src/models/restapis-documentation-versions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.documentation.createDocumentationVersion(request)`

- **OnSuccess**: <code>[DocumentationVersion](src/models/documentation-version.ts)</code>
- **OnError**: throws <code>[Documentation.CreateDocumentationVersionError](src/resources/documentation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.documentation.createDocumentationVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DocumentationVersion, Documentation.CreateDocumentationVersionError&gt;</code>, with `result.value` of type <code>[DocumentationVersion](src/models/documentation-version.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDocumentationPart(request: Documentation.DeleteDocumentationPartRequest, options?: RequestOptions): ApiPromise&lt;string, Documentation.DeleteDocumentationPartError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a documentation part

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.documentation.deleteDocumentationPart({
    restApiId: "some example string",
    documentationPartId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Documentation.DeleteDocumentationPartError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.documentation
  .deleteDocumentationPart({ restApiId: "some example string", documentationPartId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>documentationPartId</code> | <code>string</code> | The identifier of the to-be-deleted documentation part. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.documentation.deleteDocumentationPart(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Documentation.DeleteDocumentationPartError](src/resources/documentation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.documentation.deleteDocumentationPart(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Documentation.DeleteDocumentationPartError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDocumentationVersion(request: Documentation.DeleteDocumentationVersionRequest, options?: RequestOptions): ApiPromise&lt;string, Documentation.DeleteDocumentationVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a documentation version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.documentation.deleteDocumentationVersion({
    restApiId: "some example string",
    documentationVersion: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Documentation.DeleteDocumentationVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.documentation
  .deleteDocumentationVersion({
    restApiId: "some example string",
    documentationVersion: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>documentationVersion</code> | <code>string</code> | The version identifier of a to-be-deleted documentation snapshot. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.documentation.deleteDocumentationVersion(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Documentation.DeleteDocumentationVersionError](src/resources/documentation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.documentation.deleteDocumentationVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Documentation.DeleteDocumentationVersionError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDocumentationPart(request: Documentation.GetDocumentationPartRequest, options?: RequestOptions): ApiPromise&lt;DocumentationPart, Documentation.GetDocumentationPartError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a documentation part.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.documentation.getDocumentationPart({
    restApiId: "some example string",
    documentationPartId: "some example string",
  });
  // TODO: Handle 'response' of type DocumentationPart
} catch (err) {
  // TODO: Handle 'err' of type Documentation.GetDocumentationPartError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.documentation
  .getDocumentationPart({ restApiId: "some example string", documentationPartId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DocumentationPart
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>documentationPartId</code> | <code>string</code> | The string identifier of the associated RestApi. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.documentation.getDocumentationPart(request)`

- **OnSuccess**: <code>[DocumentationPart](src/models/documentation-part.ts)</code>
- **OnError**: throws <code>[Documentation.GetDocumentationPartError](src/resources/documentation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.documentation.getDocumentationPart(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DocumentationPart, Documentation.GetDocumentationPartError&gt;</code>, with `result.value` of type <code>[DocumentationPart](src/models/documentation-part.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDocumentationParts(request: Documentation.GetDocumentationPartsRequest, options?: RequestOptions): ApiPromise&lt;DocumentationParts, Documentation.GetDocumentationPartsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets documentation parts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.documentation.getDocumentationParts({ restApiId: "some example string" });
  // TODO: Handle 'response' of type DocumentationParts
} catch (err) {
  // TODO: Handle 'err' of type Documentation.GetDocumentationPartsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.documentation
  .getDocumentationParts({ restApiId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DocumentationParts
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>type?</code> | <code>[TypeGetDocumentationParts](src/models/type-get-documentation-parts.ts)</code> | The type of API entities of the to-be-retrieved documentation parts. |
| <code>name?</code> | <code>string</code> | The name of API entities of the to-be-retrieved documentation parts. |
| <code>path?</code> | <code>string</code> | The path of API entities of the to-be-retrieved documentation parts. |
| <code>position?</code> | <code>string</code> | The current pagination position in the paged result set. |
| <code>limit?</code> | <code>number</code> | The maximum number of returned results per page. The default value is 25 and the maximum value is 500. |
| <code>locationStatus?</code> | <code>[LocationStatus](src/models/location-status.ts)</code> | The status of the API documentation parts to retrieve. Valid values are DOCUMENTED for retrieving DocumentationPart resources with content and UNDOCUMENTED for DocumentationPart resources without content. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.documentation.getDocumentationParts(request)`

- **OnSuccess**: <code>[DocumentationParts](src/models/documentation-parts.ts)</code>
- **OnError**: throws <code>[Documentation.GetDocumentationPartsError](src/resources/documentation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.documentation.getDocumentationParts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DocumentationParts, Documentation.GetDocumentationPartsError&gt;</code>, with `result.value` of type <code>[DocumentationParts](src/models/documentation-parts.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDocumentationVersion(request: Documentation.GetDocumentationVersionRequest, options?: RequestOptions): ApiPromise&lt;DocumentationVersion, Documentation.GetDocumentationVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a documentation version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.documentation.getDocumentationVersion({
    restApiId: "some example string",
    documentationVersion: "some example string",
  });
  // TODO: Handle 'response' of type DocumentationVersion
} catch (err) {
  // TODO: Handle 'err' of type Documentation.GetDocumentationVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.documentation
  .getDocumentationVersion({ restApiId: "some example string", documentationVersion: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DocumentationVersion
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>documentationVersion</code> | <code>string</code> | The version identifier of the to-be-retrieved documentation snapshot. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.documentation.getDocumentationVersion(request)`

- **OnSuccess**: <code>[DocumentationVersion](src/models/documentation-version.ts)</code>
- **OnError**: throws <code>[Documentation.GetDocumentationVersionError](src/resources/documentation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.documentation.getDocumentationVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DocumentationVersion, Documentation.GetDocumentationVersionError&gt;</code>, with `result.value` of type <code>[DocumentationVersion](src/models/documentation-version.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDocumentationVersions(request: Documentation.GetDocumentationVersionsRequest, options?: RequestOptions): ApiPromise&lt;DocumentationVersions, Documentation.GetDocumentationVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets documentation versions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.documentation.getDocumentationVersions({ restApiId: "some example string" });
  // TODO: Handle 'response' of type DocumentationVersions
} catch (err) {
  // TODO: Handle 'err' of type Documentation.GetDocumentationVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.documentation
  .getDocumentationVersions({ restApiId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DocumentationVersions
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>position?</code> | <code>string</code> | The current pagination position in the paged result set. |
| <code>limit?</code> | <code>number</code> | The maximum number of returned results per page. The default value is 25 and the maximum value is 500. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.documentation.getDocumentationVersions(request)`

- **OnSuccess**: <code>[DocumentationVersions](src/models/documentation-versions.ts)</code>
- **OnError**: throws <code>[Documentation.GetDocumentationVersionsError](src/resources/documentation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.documentation.getDocumentationVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DocumentationVersions, Documentation.GetDocumentationVersionsError&gt;</code>, with `result.value` of type <code>[DocumentationVersions](src/models/documentation-versions.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>importDocumentationParts(request: Documentation.ImportDocumentationPartsRequest, options?: RequestOptions): ApiPromise&lt;DocumentationPartIds, Documentation.ImportDocumentationPartsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Imports documentation parts

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.documentation.importDocumentationParts({ restApiId: "some example string" });
  // TODO: Handle 'response' of type DocumentationPartIds
} catch (err) {
  // TODO: Handle 'err' of type Documentation.ImportDocumentationPartsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.documentation
  .importDocumentationParts({ restApiId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DocumentationPartIds
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>mode?</code> | <code>[Mode](src/models/mode.ts)</code> | A query parameter to indicate whether to overwrite (overwrite) any existing DocumentationParts definition or to merge (merge) the new definition into the existing one. The default value is merge. |
| <code>failonwarnings?</code> | <code>boolean</code> | A query parameter to specify whether to rollback the documentation importation (true) or not (false) when a warning is encountered. The default value is false. |
| <code>body?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.documentation.importDocumentationParts(request)`

- **OnSuccess**: <code>[DocumentationPartIds](src/models/documentation-part-ids.ts)</code>
- **OnError**: throws <code>[Documentation.ImportDocumentationPartsError](src/resources/documentation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.documentation.importDocumentationParts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DocumentationPartIds, Documentation.ImportDocumentationPartsError&gt;</code>, with `result.value` of type <code>[DocumentationPartIds](src/models/documentation-part-ids.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDocumentationPart(request: Documentation.UpdateDocumentationPartRequest, options?: RequestOptions): ApiPromise&lt;DocumentationPart, Documentation.UpdateDocumentationPartError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a documentation part.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.documentation.updateDocumentationPart({
    restApiId: "some example string",
    documentationPartId: "some example string",
  });
  // TODO: Handle 'response' of type DocumentationPart
} catch (err) {
  // TODO: Handle 'err' of type Documentation.UpdateDocumentationPartError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.documentation
  .updateDocumentationPart({ restApiId: "some example string", documentationPartId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DocumentationPart
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>documentationPartId</code> | <code>string</code> | The identifier of the to-be-updated documentation part. |
| <code>body?</code> | <code>[RestapisDocumentationPartsRequestUpdateDocumentationPart](src/models/restapis-documentation-parts-request-update-documentation-part.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.documentation.updateDocumentationPart(request)`

- **OnSuccess**: <code>[DocumentationPart](src/models/documentation-part.ts)</code>
- **OnError**: throws <code>[Documentation.UpdateDocumentationPartError](src/resources/documentation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.documentation.updateDocumentationPart(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DocumentationPart, Documentation.UpdateDocumentationPartError&gt;</code>, with `result.value` of type <code>[DocumentationPart](src/models/documentation-part.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDocumentationVersion(request: Documentation.UpdateDocumentationVersionRequest, options?: RequestOptions): ApiPromise&lt;DocumentationVersion, Documentation.UpdateDocumentationVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a documentation version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.documentation.updateDocumentationVersion({
    restApiId: "some example string",
    documentationVersion: "some example string",
  });
  // TODO: Handle 'response' of type DocumentationVersion
} catch (err) {
  // TODO: Handle 'err' of type Documentation.UpdateDocumentationVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.documentation
  .updateDocumentationVersion({
    restApiId: "some example string",
    documentationVersion: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DocumentationVersion
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>documentationVersion</code> | <code>string</code> | The version identifier of the to-be-updated documentation version. |
| <code>body?</code> | <code>[RestapisDocumentationVersionsRequestUpdateDocumentationVersion](src/models/restapis-documentation-versions-request-update-documentation-version.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.documentation.updateDocumentationVersion(request)`

- **OnSuccess**: <code>[DocumentationVersion](src/models/documentation-version.ts)</code>
- **OnError**: throws <code>[Documentation.UpdateDocumentationVersionError](src/resources/documentation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.documentation.updateDocumentationVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DocumentationVersion, Documentation.UpdateDocumentationVersionError&gt;</code>, with `result.value` of type <code>[DocumentationVersion](src/models/documentation-version.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DomainNamesApi

> Source: [DomainNamesApi](src/resources/domain-names-api.ts)

<details>
<summary><code>createDomainName(request?: DomainNamesApi.CreateDomainNameRequest, options?: RequestOptions): ApiPromise&lt;DomainName, DomainNamesApi.CreateDomainNameError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new domain name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainNamesApi.createDomainName();
  // TODO: Handle 'response' of type DomainName
} catch (err) {
  // TODO: Handle 'err' of type DomainNamesApi.CreateDomainNameError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainNamesApi.createDomainName().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DomainName
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DomainnamesRequest](src/models/domainnames-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainNamesApi.createDomainName(request)`

- **OnSuccess**: <code>[DomainName](src/models/domain-name.ts)</code>
- **OnError**: throws <code>[DomainNamesApi.CreateDomainNameError](src/resources/domain-names-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainNamesApi.createDomainName(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DomainName, DomainNamesApi.CreateDomainNameError&gt;</code>, with `result.value` of type <code>[DomainName](src/models/domain-name.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDomainName1(request?: DomainNamesApi.CreateDomainName1Request, options?: RequestOptions): ApiPromise&lt;CreateDomainNameResponse, DomainNamesApi.CreateDomainName1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a domain name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainNamesApi.createDomainName1();
  // TODO: Handle 'response' of type CreateDomainNameResponse
} catch (err) {
  // TODO: Handle 'err' of type DomainNamesApi.CreateDomainName1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainNamesApi.createDomainName1().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDomainNameResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[V2DomainnamesRequest](src/models/v2-domainnames-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainNamesApi.createDomainName1(request)`

- **OnSuccess**: <code>[CreateDomainNameResponse](src/models/create-domain-name-response.ts)</code>
- **OnError**: throws <code>[DomainNamesApi.CreateDomainName1Error](src/resources/domain-names-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainNamesApi.createDomainName1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDomainNameResponse, DomainNamesApi.CreateDomainName1Error&gt;</code>, with `result.value` of type <code>[CreateDomainNameResponse](src/models/create-domain-name-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDomainName(request: DomainNamesApi.DeleteDomainNameRequest, options?: RequestOptions): ApiPromise&lt;string, DomainNamesApi.DeleteDomainNameError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the DomainName resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainNamesApi.deleteDomainName({ domainName: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type DomainNamesApi.DeleteDomainNameError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainNamesApi
  .deleteDomainName({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the DomainName resource to be deleted. |
| <code>domainNameId?</code> | <code>string</code> | The identifier for the domain name resource. Supported only for private custom domain names. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainNamesApi.deleteDomainName(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[DomainNamesApi.DeleteDomainNameError](src/resources/domain-names-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainNamesApi.deleteDomainName(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, DomainNamesApi.DeleteDomainNameError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDomainNameAmazonApiGatewayDomainNamesApi(request: DomainNamesApi.DeleteDomainNameAmazonApiGatewayDomainNamesApiRequest, options?: RequestOptions): ApiPromise&lt;string, DomainNamesApi.DeleteDomainNameAmazonApiGatewayDomainNamesApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a domain name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainNamesApi.deleteDomainNameAmazonApiGatewayDomainNamesApi({
    domainName: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type DomainNamesApi.DeleteDomainNameAmazonApiGatewayDomainNamesApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainNamesApi
  .deleteDomainNameAmazonApiGatewayDomainNamesApi({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The domain name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainNamesApi.deleteDomainNameAmazonApiGatewayDomainNamesApi(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[DomainNamesApi.DeleteDomainNameAmazonApiGatewayDomainNamesApiError](src/resources/domain-names-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainNamesApi.deleteDomainNameAmazonApiGatewayDomainNamesApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, DomainNamesApi.DeleteDomainNameAmazonApiGatewayDomainNamesApiError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDomainName(request: DomainNamesApi.GetDomainNameRequest, options?: RequestOptions): ApiPromise&lt;DomainName, DomainNamesApi.GetDomainNameError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Represents a domain name that is contained in a simpler, more intuitive URL that can be called.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainNamesApi.getDomainName({ domainName: "some example string" });
  // TODO: Handle 'response' of type DomainName
} catch (err) {
  // TODO: Handle 'err' of type DomainNamesApi.GetDomainNameError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainNamesApi.getDomainName({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DomainName
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the DomainName resource. |
| <code>domainNameId?</code> | <code>string</code> | The identifier for the domain name resource. Required for private custom domain names. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainNamesApi.getDomainName(request)`

- **OnSuccess**: <code>[DomainName](src/models/domain-name.ts)</code>
- **OnError**: throws <code>[DomainNamesApi.GetDomainNameError](src/resources/domain-names-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainNamesApi.getDomainName(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DomainName, DomainNamesApi.GetDomainNameError&gt;</code>, with `result.value` of type <code>[DomainName](src/models/domain-name.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDomainNameAmazonApiGatewayDomainNamesApi(request: DomainNamesApi.GetDomainNameAmazonApiGatewayDomainNamesApiRequest, options?: RequestOptions): ApiPromise&lt;GetDomainNameResponse, DomainNamesApi.GetDomainNameAmazonApiGatewayDomainNamesApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a domain name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainNamesApi.getDomainNameAmazonApiGatewayDomainNamesApi({
    domainName: "some example string",
  });
  // TODO: Handle 'response' of type GetDomainNameResponse
} catch (err) {
  // TODO: Handle 'err' of type DomainNamesApi.GetDomainNameAmazonApiGatewayDomainNamesApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainNamesApi
  .getDomainNameAmazonApiGatewayDomainNamesApi({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDomainNameResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The domain name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainNamesApi.getDomainNameAmazonApiGatewayDomainNamesApi(request)`

- **OnSuccess**: <code>[GetDomainNameResponse](src/models/get-domain-name-response.ts)</code>
- **OnError**: throws <code>[DomainNamesApi.GetDomainNameAmazonApiGatewayDomainNamesApiError](src/resources/domain-names-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainNamesApi.getDomainNameAmazonApiGatewayDomainNamesApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDomainNameResponse, DomainNamesApi.GetDomainNameAmazonApiGatewayDomainNamesApiError&gt;</code>, with `result.value` of type <code>[GetDomainNameResponse](src/models/get-domain-name-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDomainNames(request?: DomainNamesApi.GetDomainNamesRequest, options?: RequestOptions): ApiPromise&lt;DomainNames, DomainNamesApi.GetDomainNamesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Represents a collection of DomainName resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainNamesApi.getDomainNames();
  // TODO: Handle 'response' of type DomainNames
} catch (err) {
  // TODO: Handle 'err' of type DomainNamesApi.GetDomainNamesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainNamesApi.getDomainNames().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DomainNames
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>position?</code> | <code>string</code> | The current pagination position in the paged result set. |
| <code>limit?</code> | <code>number</code> | The maximum number of returned results per page. The default value is 25 and the maximum value is 500. |
| <code>resourceOwner?</code> | <code>[ResourceOwner](src/models/resource-owner.ts)</code> | The owner of the domain name access association. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainNamesApi.getDomainNames(request)`

- **OnSuccess**: <code>[DomainNames](src/models/domain-names.ts)</code>
- **OnError**: throws <code>[DomainNamesApi.GetDomainNamesError](src/resources/domain-names-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainNamesApi.getDomainNames(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DomainNames, DomainNamesApi.GetDomainNamesError&gt;</code>, with `result.value` of type <code>[DomainNames](src/models/domain-names.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDomainNamesAmazonApiGatewayDomainNamesApi(request?: DomainNamesApi.GetDomainNamesAmazonApiGatewayDomainNamesApiRequest, options?: RequestOptions): ApiPromise&lt;GetDomainNamesResponse, DomainNamesApi.GetDomainNamesAmazonApiGatewayDomainNamesApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the domain names for an AWS account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainNamesApi.getDomainNamesAmazonApiGatewayDomainNamesApi();
  // TODO: Handle 'response' of type GetDomainNamesResponse
} catch (err) {
  // TODO: Handle 'err' of type DomainNamesApi.GetDomainNamesAmazonApiGatewayDomainNamesApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainNamesApi.getDomainNamesAmazonApiGatewayDomainNamesApi().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDomainNamesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>string</code> | The maximum number of elements to be returned for this resource. |
| <code>nextToken?</code> | <code>string</code> | The next page of elements from this collection. Not valid for the last element of the collection. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainNamesApi.getDomainNamesAmazonApiGatewayDomainNamesApi(request)`

- **OnSuccess**: <code>[GetDomainNamesResponse](src/models/get-domain-names-response.ts)</code>
- **OnError**: throws <code>[DomainNamesApi.GetDomainNamesAmazonApiGatewayDomainNamesApiError](src/resources/domain-names-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainNamesApi.getDomainNamesAmazonApiGatewayDomainNamesApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDomainNamesResponse, DomainNamesApi.GetDomainNamesAmazonApiGatewayDomainNamesApiError&gt;</code>, with `result.value` of type <code>[GetDomainNamesResponse](src/models/get-domain-names-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDomainName(request: DomainNamesApi.UpdateDomainNameRequest, options?: RequestOptions): ApiPromise&lt;DomainName, DomainNamesApi.UpdateDomainNameError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes information about the DomainName resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainNamesApi.updateDomainName({ domainName: "some example string" });
  // TODO: Handle 'response' of type DomainName
} catch (err) {
  // TODO: Handle 'err' of type DomainNamesApi.UpdateDomainNameError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainNamesApi
  .updateDomainName({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DomainName
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the DomainName resource to be changed. |
| <code>domainNameId?</code> | <code>string</code> | The identifier for the domain name resource. Supported only for private custom domain names. |
| <code>body?</code> | <code>[DomainnamesRequestUpdateDomainName](src/models/domainnames-request-update-domain-name.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainNamesApi.updateDomainName(request)`

- **OnSuccess**: <code>[DomainName](src/models/domain-name.ts)</code>
- **OnError**: throws <code>[DomainNamesApi.UpdateDomainNameError](src/resources/domain-names-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainNamesApi.updateDomainName(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DomainName, DomainNamesApi.UpdateDomainNameError&gt;</code>, with `result.value` of type <code>[DomainName](src/models/domain-name.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDomainNameAmazonApiGatewayDomainNamesApi(request: DomainNamesApi.UpdateDomainNameAmazonApiGatewayDomainNamesApiRequest, options?: RequestOptions): ApiPromise&lt;UpdateDomainNameResponse, DomainNamesApi.UpdateDomainNameAmazonApiGatewayDomainNamesApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a domain name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainNamesApi.updateDomainNameAmazonApiGatewayDomainNamesApi({
    domainName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateDomainNameResponse
} catch (err) {
  // TODO: Handle 'err' of type DomainNamesApi.UpdateDomainNameAmazonApiGatewayDomainNamesApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainNamesApi
  .updateDomainNameAmazonApiGatewayDomainNamesApi({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateDomainNameResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The domain name. |
| <code>body?</code> | <code>[V2DomainnamesRequestUpdateDomainName](src/models/v2-domainnames-request-update-domain-name.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainNamesApi.updateDomainNameAmazonApiGatewayDomainNamesApi(request)`

- **OnSuccess**: <code>[UpdateDomainNameResponse](src/models/update-domain-name-response.ts)</code>
- **OnError**: throws <code>[DomainNamesApi.UpdateDomainNameAmazonApiGatewayDomainNamesApiError](src/resources/domain-names-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainNamesApi.updateDomainNameAmazonApiGatewayDomainNamesApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateDomainNameResponse, DomainNamesApi.UpdateDomainNameAmazonApiGatewayDomainNamesApiError&gt;</code>, with `result.value` of type <code>[UpdateDomainNameResponse](src/models/update-domain-name-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DomainnameaccessassociationsApi

> Source: [DomainnameaccessassociationsApi](src/resources/domainnameaccessassociations-api.ts)

<details>
<summary><code>createDomainNameAccessAssociation(request?: DomainnameaccessassociationsApi.CreateDomainNameAccessAssociationRequest, options?: RequestOptions): ApiPromise&lt;DomainNameAccessAssociation, DomainnameaccessassociationsApi.CreateDomainNameAccessAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a domain name access association resource between an access association source and a private custom domain name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainnameaccessassociationsApi.createDomainNameAccessAssociation();
  // TODO: Handle 'response' of type DomainNameAccessAssociation
} catch (err) {
  // TODO: Handle 'err' of type DomainnameaccessassociationsApi.CreateDomainNameAccessAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainnameaccessassociationsApi.createDomainNameAccessAssociation().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DomainNameAccessAssociation
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DomainnameaccessassociationsRequest](src/models/domainnameaccessassociations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainnameaccessassociationsApi.createDomainNameAccessAssociation(request)`

- **OnSuccess**: <code>[DomainNameAccessAssociation](src/models/domain-name-access-association.ts)</code>
- **OnError**: throws <code>[DomainnameaccessassociationsApi.CreateDomainNameAccessAssociationError](src/resources/domainnameaccessassociations-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainnameaccessassociationsApi.createDomainNameAccessAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DomainNameAccessAssociation, DomainnameaccessassociationsApi.CreateDomainNameAccessAssociationError&gt;</code>, with `result.value` of type <code>[DomainNameAccessAssociation](src/models/domain-name-access-association.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDomainNameAccessAssociation(request: DomainnameaccessassociationsApi.DeleteDomainNameAccessAssociationRequest, options?: RequestOptions): ApiPromise&lt;string, DomainnameaccessassociationsApi.DeleteDomainNameAccessAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the DomainNameAccessAssociation resource. Only the AWS account that created the DomainNameAccessAssociation resource can delete it. To stop an access association source in another AWS account from accessing your private custom domain name, use the RejectDomainNameAccessAssociation operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainnameaccessassociationsApi.deleteDomainNameAccessAssociation({
    domainNameAccessAssociationArn: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type DomainnameaccessassociationsApi.DeleteDomainNameAccessAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainnameaccessassociationsApi
  .deleteDomainNameAccessAssociation({ domainNameAccessAssociationArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainNameAccessAssociationArn</code> | <code>string</code> | The ARN of the domain name access association resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainnameaccessassociationsApi.deleteDomainNameAccessAssociation(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[DomainnameaccessassociationsApi.DeleteDomainNameAccessAssociationError](src/resources/domainnameaccessassociations-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainnameaccessassociationsApi.deleteDomainNameAccessAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, DomainnameaccessassociationsApi.DeleteDomainNameAccessAssociationError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDomainNameAccessAssociations(request?: DomainnameaccessassociationsApi.GetDomainNameAccessAssociationsRequest, options?: RequestOptions): ApiPromise&lt;DomainNameAccessAssociations, DomainnameaccessassociationsApi.GetDomainNameAccessAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Represents a collection on DomainNameAccessAssociations resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainnameaccessassociationsApi.getDomainNameAccessAssociations();
  // TODO: Handle 'response' of type DomainNameAccessAssociations
} catch (err) {
  // TODO: Handle 'err' of type DomainnameaccessassociationsApi.GetDomainNameAccessAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainnameaccessassociationsApi.getDomainNameAccessAssociations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DomainNameAccessAssociations
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>position?</code> | <code>string</code> | The current pagination position in the paged result set. |
| <code>limit?</code> | <code>number</code> | The maximum number of returned results per page. The default value is 25 and the maximum value is 500. |
| <code>resourceOwner?</code> | <code>[ResourceOwner](src/models/resource-owner.ts)</code> | The owner of the domain name access association. Use SELF to only list the domain name access associations owned by your own account. Use OTHER_ACCOUNTS to list the domain name access associations with your private custom domain names that are owned by other AWS accounts. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainnameaccessassociationsApi.getDomainNameAccessAssociations(request)`

- **OnSuccess**: <code>[DomainNameAccessAssociations](src/models/domain-name-access-associations.ts)</code>
- **OnError**: throws <code>[DomainnameaccessassociationsApi.GetDomainNameAccessAssociationsError](src/resources/domainnameaccessassociations-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainnameaccessassociationsApi.getDomainNameAccessAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DomainNameAccessAssociations, DomainnameaccessassociationsApi.GetDomainNameAccessAssociationsError&gt;</code>, with `result.value` of type <code>[DomainNameAccessAssociations](src/models/domain-name-access-associations.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## GatewayResponsesApi

> Source: [GatewayResponsesApi](src/resources/gateway-responses-api.ts)

<details>
<summary><code>deleteGatewayResponse(request: GatewayResponsesApi.DeleteGatewayResponseRequest, options?: RequestOptions): ApiPromise&lt;string, GatewayResponsesApi.DeleteGatewayResponseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Clears any customization of a GatewayResponse of a specified response type on the given RestApi and resets it with the default settings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.gatewayResponsesApi.deleteGatewayResponse({
    restApiId: "some example string",
    responseType: ResponseTypeVariantUcpdqj.Default4Xx,
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type GatewayResponsesApi.DeleteGatewayResponseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gatewayResponsesApi
  .deleteGatewayResponse({
    restApiId: "some example string",
    responseType: ResponseTypeVariantUcpdqj.Default4Xx,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>responseType</code> | <code>[ResponseTypeVariantUcpdqj](src/models/response-type-variant-ucpdqj.ts)</code> | The response type of the associated GatewayResponse. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gatewayResponsesApi.deleteGatewayResponse(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[GatewayResponsesApi.DeleteGatewayResponseError](src/resources/gateway-responses-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gatewayResponsesApi.deleteGatewayResponse(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, GatewayResponsesApi.DeleteGatewayResponseError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getGatewayResponse(request: GatewayResponsesApi.GetGatewayResponseRequest, options?: RequestOptions): ApiPromise&lt;GatewayResponse, GatewayResponsesApi.GetGatewayResponseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a GatewayResponse of a specified response type on the given RestApi.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.gatewayResponsesApi.getGatewayResponse({
    restApiId: "some example string",
    responseType: ResponseTypeVariantUcpdqj.Default4Xx,
  });
  // TODO: Handle 'response' of type GatewayResponse
} catch (err) {
  // TODO: Handle 'err' of type GatewayResponsesApi.GetGatewayResponseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gatewayResponsesApi
  .getGatewayResponse({
    restApiId: "some example string",
    responseType: ResponseTypeVariantUcpdqj.Default4Xx,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GatewayResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>responseType</code> | <code>[ResponseTypeVariantUcpdqj](src/models/response-type-variant-ucpdqj.ts)</code> | The response type of the associated GatewayResponse. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gatewayResponsesApi.getGatewayResponse(request)`

- **OnSuccess**: <code>[GatewayResponse](src/models/gateway-response.ts)</code>
- **OnError**: throws <code>[GatewayResponsesApi.GetGatewayResponseError](src/resources/gateway-responses-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gatewayResponsesApi.getGatewayResponse(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GatewayResponse, GatewayResponsesApi.GetGatewayResponseError&gt;</code>, with `result.value` of type <code>[GatewayResponse](src/models/gateway-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getGatewayResponses(request: GatewayResponsesApi.GetGatewayResponsesRequest, options?: RequestOptions): ApiPromise&lt;GatewayResponses, GatewayResponsesApi.GetGatewayResponsesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the GatewayResponses collection on the given RestApi. If an API developer has not added any definitions for gateway responses, the result will be the API Gateway-generated default GatewayResponses collection for the supported response types.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.gatewayResponsesApi.getGatewayResponses({ restApiId: "some example string" });
  // TODO: Handle 'response' of type GatewayResponses
} catch (err) {
  // TODO: Handle 'err' of type GatewayResponsesApi.GetGatewayResponsesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gatewayResponsesApi
  .getGatewayResponses({ restApiId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GatewayResponses
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>position?</code> | <code>string</code> | The current pagination position in the paged result set. The GatewayResponse collection does not support pagination and the position does not apply here. |
| <code>limit?</code> | <code>number</code> | The maximum number of returned results per page. The default value is 25 and the maximum value is 500. The GatewayResponses collection does not support pagination and the limit does not apply here. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gatewayResponsesApi.getGatewayResponses(request)`

- **OnSuccess**: <code>[GatewayResponses](src/models/gateway-responses.ts)</code>
- **OnError**: throws <code>[GatewayResponsesApi.GetGatewayResponsesError](src/resources/gateway-responses-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gatewayResponsesApi.getGatewayResponses(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GatewayResponses, GatewayResponsesApi.GetGatewayResponsesError&gt;</code>, with `result.value` of type <code>[GatewayResponses](src/models/gateway-responses.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putGatewayResponse(request: GatewayResponsesApi.PutGatewayResponseRequest, options?: RequestOptions): ApiPromise&lt;GatewayResponse, GatewayResponsesApi.PutGatewayResponseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a customization of a GatewayResponse of a specified response type and status code on the given RestApi.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.gatewayResponsesApi.putGatewayResponse({
    restApiId: "some example string",
    responseType: ResponseTypeVariantUcpdqj.Default4Xx,
  });
  // TODO: Handle 'response' of type GatewayResponse
} catch (err) {
  // TODO: Handle 'err' of type GatewayResponsesApi.PutGatewayResponseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gatewayResponsesApi
  .putGatewayResponse({
    restApiId: "some example string",
    responseType: ResponseTypeVariantUcpdqj.Default4Xx,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GatewayResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>responseType</code> | <code>[ResponseTypeVariantUcpdqj](src/models/response-type-variant-ucpdqj.ts)</code> | The response type of the associated GatewayResponse |
| <code>body?</code> | <code>[RestapisGatewayresponsesRequest](src/models/restapis-gatewayresponses-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gatewayResponsesApi.putGatewayResponse(request)`

- **OnSuccess**: <code>[GatewayResponse](src/models/gateway-response.ts)</code>
- **OnError**: throws <code>[GatewayResponsesApi.PutGatewayResponseError](src/resources/gateway-responses-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gatewayResponsesApi.putGatewayResponse(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GatewayResponse, GatewayResponsesApi.PutGatewayResponseError&gt;</code>, with `result.value` of type <code>[GatewayResponse](src/models/gateway-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateGatewayResponse(request: GatewayResponsesApi.UpdateGatewayResponseRequest, options?: RequestOptions): ApiPromise&lt;GatewayResponse, GatewayResponsesApi.UpdateGatewayResponseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a GatewayResponse of a specified response type on the given RestApi.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.gatewayResponsesApi.updateGatewayResponse({
    restApiId: "some example string",
    responseType: ResponseTypeVariantUcpdqj.Default4Xx,
  });
  // TODO: Handle 'response' of type GatewayResponse
} catch (err) {
  // TODO: Handle 'err' of type GatewayResponsesApi.UpdateGatewayResponseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gatewayResponsesApi
  .updateGatewayResponse({
    restApiId: "some example string",
    responseType: ResponseTypeVariantUcpdqj.Default4Xx,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GatewayResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>responseType</code> | <code>[ResponseTypeVariantUcpdqj](src/models/response-type-variant-ucpdqj.ts)</code> | The response type of the associated GatewayResponse. |
| <code>body?</code> | <code>[RestapisGatewayresponsesRequestUpdateGatewayResponse](src/models/restapis-gatewayresponses-request-update-gateway-response.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gatewayResponsesApi.updateGatewayResponse(request)`

- **OnSuccess**: <code>[GatewayResponse](src/models/gateway-response.ts)</code>
- **OnError**: throws <code>[GatewayResponsesApi.UpdateGatewayResponseError](src/resources/gateway-responses-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gatewayResponsesApi.updateGatewayResponse(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GatewayResponse, GatewayResponsesApi.UpdateGatewayResponseError&gt;</code>, with `result.value` of type <code>[GatewayResponse](src/models/gateway-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Integrationresponses

> Source: [Integrationresponses](src/resources/integrationresponses.ts)

<details>
<summary><code>createIntegrationResponse(request: Integrationresponses.CreateIntegrationResponseRequest, options?: RequestOptions): ApiPromise&lt;CreateIntegrationResponseResponse, Integrationresponses.CreateIntegrationResponseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an IntegrationResponses.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrationresponses.createIntegrationResponse({
    apiId: "some example string",
    integrationId: "some example string",
  });
  // TODO: Handle 'response' of type CreateIntegrationResponseResponse
} catch (err) {
  // TODO: Handle 'err' of type Integrationresponses.CreateIntegrationResponseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrationresponses
  .createIntegrationResponse({ apiId: "some example string", integrationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateIntegrationResponseResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>integrationId</code> | <code>string</code> | The integration ID. |
| <code>body?</code> | <code>[V2ApisIntegrationsIntegrationresponsesRequest](src/models/v2-apis-integrations-integrationresponses-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrationresponses.createIntegrationResponse(request)`

- **OnSuccess**: <code>[CreateIntegrationResponseResponse](src/models/create-integration-response-response.ts)</code>
- **OnError**: throws <code>[Integrationresponses.CreateIntegrationResponseError](src/resources/integrationresponses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrationresponses.createIntegrationResponse(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateIntegrationResponseResponse, Integrationresponses.CreateIntegrationResponseError&gt;</code>, with `result.value` of type <code>[CreateIntegrationResponseResponse](src/models/create-integration-response-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteIntegrationResponse(request: Integrationresponses.DeleteIntegrationResponseRequest, options?: RequestOptions): ApiPromise&lt;string, Integrationresponses.DeleteIntegrationResponseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an IntegrationResponses.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrationresponses.deleteIntegrationResponse({
    apiId: "some example string",
    integrationId: "some example string",
    integrationResponseId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Integrationresponses.DeleteIntegrationResponseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrationresponses
  .deleteIntegrationResponse({
    apiId: "some example string",
    integrationId: "some example string",
    integrationResponseId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>integrationId</code> | <code>string</code> | The integration ID. |
| <code>integrationResponseId</code> | <code>string</code> | The integration response ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrationresponses.deleteIntegrationResponse(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Integrationresponses.DeleteIntegrationResponseError](src/resources/integrationresponses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrationresponses.deleteIntegrationResponse(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Integrationresponses.DeleteIntegrationResponseError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIntegrationResponse(request: Integrationresponses.GetIntegrationResponseRequest, options?: RequestOptions): ApiPromise&lt;GetIntegrationResponseResponse, Integrationresponses.GetIntegrationResponseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets an IntegrationResponses.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrationresponses.getIntegrationResponse({
    apiId: "some example string",
    integrationId: "some example string",
    integrationResponseId: "some example string",
  });
  // TODO: Handle 'response' of type GetIntegrationResponseResponse
} catch (err) {
  // TODO: Handle 'err' of type Integrationresponses.GetIntegrationResponseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrationresponses
  .getIntegrationResponse({
    apiId: "some example string",
    integrationId: "some example string",
    integrationResponseId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetIntegrationResponseResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>integrationId</code> | <code>string</code> | The integration ID. |
| <code>integrationResponseId</code> | <code>string</code> | The integration response ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrationresponses.getIntegrationResponse(request)`

- **OnSuccess**: <code>[GetIntegrationResponseResponse](src/models/get-integration-response-response.ts)</code>
- **OnError**: throws <code>[Integrationresponses.GetIntegrationResponseError](src/resources/integrationresponses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrationresponses.getIntegrationResponse(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetIntegrationResponseResponse, Integrationresponses.GetIntegrationResponseError&gt;</code>, with `result.value` of type <code>[GetIntegrationResponseResponse](src/models/get-integration-response-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIntegrationResponses(request: Integrationresponses.GetIntegrationResponsesRequest, options?: RequestOptions): ApiPromise&lt;GetIntegrationResponsesResponse, Integrationresponses.GetIntegrationResponsesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the IntegrationResponses for an Integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrationresponses.getIntegrationResponses({
    apiId: "some example string",
    integrationId: "some example string",
  });
  // TODO: Handle 'response' of type GetIntegrationResponsesResponse
} catch (err) {
  // TODO: Handle 'err' of type Integrationresponses.GetIntegrationResponsesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrationresponses
  .getIntegrationResponses({ apiId: "some example string", integrationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetIntegrationResponsesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>integrationId</code> | <code>string</code> | The integration ID. |
| <code>maxResults?</code> | <code>string</code> | The maximum number of elements to be returned for this resource. |
| <code>nextToken?</code> | <code>string</code> | The next page of elements from this collection. Not valid for the last element of the collection. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrationresponses.getIntegrationResponses(request)`

- **OnSuccess**: <code>[GetIntegrationResponsesResponse](src/models/get-integration-responses-response.ts)</code>
- **OnError**: throws <code>[Integrationresponses.GetIntegrationResponsesError](src/resources/integrationresponses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrationresponses.getIntegrationResponses(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetIntegrationResponsesResponse, Integrationresponses.GetIntegrationResponsesError&gt;</code>, with `result.value` of type <code>[GetIntegrationResponsesResponse](src/models/get-integration-responses-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateIntegrationResponse(request: Integrationresponses.UpdateIntegrationResponseRequest, options?: RequestOptions): ApiPromise&lt;UpdateIntegrationResponseResponse, Integrationresponses.UpdateIntegrationResponseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an IntegrationResponses.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrationresponses.updateIntegrationResponse({
    apiId: "some example string",
    integrationId: "some example string",
    integrationResponseId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateIntegrationResponseResponse
} catch (err) {
  // TODO: Handle 'err' of type Integrationresponses.UpdateIntegrationResponseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrationresponses
  .updateIntegrationResponse({
    apiId: "some example string",
    integrationId: "some example string",
    integrationResponseId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateIntegrationResponseResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>integrationId</code> | <code>string</code> | The integration ID. |
| <code>integrationResponseId</code> | <code>string</code> | The integration response ID. |
| <code>body?</code> | <code>[V2ApisIntegrationsIntegrationresponsesIntegrationResponseIdRequest](src/models/v2-apis-integrations-integrationresponses-integration-response-id-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrationresponses.updateIntegrationResponse(request)`

- **OnSuccess**: <code>[UpdateIntegrationResponseResponse](src/models/update-integration-response-response.ts)</code>
- **OnError**: throws <code>[Integrationresponses.UpdateIntegrationResponseError](src/resources/integrationresponses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrationresponses.updateIntegrationResponse(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateIntegrationResponseResponse, Integrationresponses.UpdateIntegrationResponseError&gt;</code>, with `result.value` of type <code>[UpdateIntegrationResponseResponse](src/models/update-integration-response-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Integrations

> Source: [Integrations](src/resources/integrations.ts)

<details>
<summary><code>createIntegration(request: Integrations.CreateIntegrationRequest, options?: RequestOptions): ApiPromise&lt;CreateIntegrationResult, Integrations.CreateIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrations.createIntegration({ apiId: "some example string" });
  // TODO: Handle 'response' of type CreateIntegrationResult
} catch (err) {
  // TODO: Handle 'err' of type Integrations.CreateIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrations.createIntegration({ apiId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateIntegrationResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>body?</code> | <code>[V2ApisIntegrationsRequest](src/models/v2-apis-integrations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrations.createIntegration(request)`

- **OnSuccess**: <code>[CreateIntegrationResult](src/models/create-integration-result.ts)</code>
- **OnError**: throws <code>[Integrations.CreateIntegrationError](src/resources/integrations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrations.createIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateIntegrationResult, Integrations.CreateIntegrationError&gt;</code>, with `result.value` of type <code>[CreateIntegrationResult](src/models/create-integration-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteIntegration(request: Integrations.DeleteIntegrationRequest, options?: RequestOptions): ApiPromise&lt;string, Integrations.DeleteIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Represents a delete integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrations.deleteIntegration({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Integrations.DeleteIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrations
  .deleteIntegration({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>resourceId</code> | <code>string</code> | Specifies a delete integration request's resource identifier. |
| <code>httpMethod</code> | <code>string</code> | Specifies a delete integration request's HTTP method. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrations.deleteIntegration(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Integrations.DeleteIntegrationError](src/resources/integrations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrations.deleteIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Integrations.DeleteIntegrationError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteIntegrationResponse2(request: Integrations.DeleteIntegrationResponse2Request, options?: RequestOptions): ApiPromise&lt;string, Integrations.DeleteIntegrationResponse2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Represents a delete integration response.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrations.deleteIntegrationResponse2({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
    statusCode: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Integrations.DeleteIntegrationResponse2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrations
  .deleteIntegrationResponse2({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
    statusCode: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>resourceId</code> | <code>string</code> | Specifies a delete integration response request's resource identifier. |
| <code>httpMethod</code> | <code>string</code> | Specifies a delete integration response request's HTTP method. |
| <code>statusCode</code> | <code>string</code> | Specifies a delete integration response request's status code. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrations.deleteIntegrationResponse2(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Integrations.DeleteIntegrationResponse2Error](src/resources/integrations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrations.deleteIntegrationResponse2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Integrations.DeleteIntegrationResponse2Error&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteIntegrationAmazonApiGatewayIntegrationsApi(request: Integrations.DeleteIntegrationAmazonApiGatewayIntegrationsApiRequest, options?: RequestOptions): ApiPromise&lt;string, Integrations.DeleteIntegrationAmazonApiGatewayIntegrationsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an Integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrations.deleteIntegrationAmazonApiGatewayIntegrationsApi({
    apiId: "some example string",
    integrationId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Integrations.DeleteIntegrationAmazonApiGatewayIntegrationsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrations
  .deleteIntegrationAmazonApiGatewayIntegrationsApi({
    apiId: "some example string",
    integrationId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>integrationId</code> | <code>string</code> | The integration ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrations.deleteIntegrationAmazonApiGatewayIntegrationsApi(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Integrations.DeleteIntegrationAmazonApiGatewayIntegrationsApiError](src/resources/integrations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrations.deleteIntegrationAmazonApiGatewayIntegrationsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Integrations.DeleteIntegrationAmazonApiGatewayIntegrationsApiError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIntegration(request: Integrations.GetIntegrationRequest, options?: RequestOptions): ApiPromise&lt;Integration, Integrations.GetIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the integration settings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrations.getIntegration({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
  });
  // TODO: Handle 'response' of type Integration
} catch (err) {
  // TODO: Handle 'err' of type Integrations.GetIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrations
  .getIntegration({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Integration
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>resourceId</code> | <code>string</code> | Specifies a get integration request's resource identifier |
| <code>httpMethod</code> | <code>string</code> | Specifies a get integration request's HTTP method. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrations.getIntegration(request)`

- **OnSuccess**: <code>[Integration](src/models/integration.ts)</code>
- **OnError**: throws <code>[Integrations.GetIntegrationError](src/resources/integrations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrations.getIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Integration, Integrations.GetIntegrationError&gt;</code>, with `result.value` of type <code>[Integration](src/models/integration.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIntegrationResponse2(request: Integrations.GetIntegrationResponse2Request, options?: RequestOptions): ApiPromise&lt;IntegrationResponse, Integrations.GetIntegrationResponse2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Represents a get integration response.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrations.getIntegrationResponse2({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
    statusCode: "some example string",
  });
  // TODO: Handle 'response' of type IntegrationResponse
} catch (err) {
  // TODO: Handle 'err' of type Integrations.GetIntegrationResponse2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrations
  .getIntegrationResponse2({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
    statusCode: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type IntegrationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>resourceId</code> | <code>string</code> | Specifies a get integration response request's resource identifier. |
| <code>httpMethod</code> | <code>string</code> | Specifies a get integration response request's HTTP method. |
| <code>statusCode</code> | <code>string</code> | Specifies a get integration response request's status code. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrations.getIntegrationResponse2(request)`

- **OnSuccess**: <code>[IntegrationResponse](src/models/integration-response.ts)</code>
- **OnError**: throws <code>[Integrations.GetIntegrationResponse2Error](src/resources/integrations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrations.getIntegrationResponse2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;IntegrationResponse, Integrations.GetIntegrationResponse2Error&gt;</code>, with `result.value` of type <code>[IntegrationResponse](src/models/integration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIntegrationAmazonApiGatewayIntegrationsApi(request: Integrations.GetIntegrationAmazonApiGatewayIntegrationsApiRequest, options?: RequestOptions): ApiPromise&lt;GetIntegrationResult, Integrations.GetIntegrationAmazonApiGatewayIntegrationsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets an Integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrations.getIntegrationAmazonApiGatewayIntegrationsApi({
    apiId: "some example string",
    integrationId: "some example string",
  });
  // TODO: Handle 'response' of type GetIntegrationResult
} catch (err) {
  // TODO: Handle 'err' of type Integrations.GetIntegrationAmazonApiGatewayIntegrationsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrations
  .getIntegrationAmazonApiGatewayIntegrationsApi({
    apiId: "some example string",
    integrationId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetIntegrationResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>integrationId</code> | <code>string</code> | The integration ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrations.getIntegrationAmazonApiGatewayIntegrationsApi(request)`

- **OnSuccess**: <code>[GetIntegrationResult](src/models/get-integration-result.ts)</code>
- **OnError**: throws <code>[Integrations.GetIntegrationAmazonApiGatewayIntegrationsApiError](src/resources/integrations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrations.getIntegrationAmazonApiGatewayIntegrationsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetIntegrationResult, Integrations.GetIntegrationAmazonApiGatewayIntegrationsApiError&gt;</code>, with `result.value` of type <code>[GetIntegrationResult](src/models/get-integration-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIntegrations(request: Integrations.GetIntegrationsRequest, options?: RequestOptions): ApiPromise&lt;GetIntegrationsResponse, Integrations.GetIntegrationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the Integrations for an API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrations.getIntegrations({ apiId: "some example string" });
  // TODO: Handle 'response' of type GetIntegrationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Integrations.GetIntegrationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrations.getIntegrations({ apiId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetIntegrationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>maxResults?</code> | <code>string</code> | The maximum number of elements to be returned for this resource. |
| <code>nextToken?</code> | <code>string</code> | The next page of elements from this collection. Not valid for the last element of the collection. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrations.getIntegrations(request)`

- **OnSuccess**: <code>[GetIntegrationsResponse](src/models/get-integrations-response.ts)</code>
- **OnError**: throws <code>[Integrations.GetIntegrationsError](src/resources/integrations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrations.getIntegrations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetIntegrationsResponse, Integrations.GetIntegrationsError&gt;</code>, with `result.value` of type <code>[GetIntegrationsResponse](src/models/get-integrations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putIntegration(request: Integrations.PutIntegrationRequest, options?: RequestOptions): ApiPromise&lt;Integration, Integrations.PutIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets up a method's integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrations.putIntegration({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
  });
  // TODO: Handle 'response' of type Integration
} catch (err) {
  // TODO: Handle 'err' of type Integrations.PutIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrations
  .putIntegration({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Integration
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>resourceId</code> | <code>string</code> | Specifies a put integration request's resource ID. |
| <code>httpMethod</code> | <code>string</code> | Specifies the HTTP method for the integration. |
| <code>body?</code> | <code>[RestapisResourcesMethodsHttpMethodIntegrationRequest](src/models/restapis-resources-methods-http-method-integration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrations.putIntegration(request)`

- **OnSuccess**: <code>[Integration](src/models/integration.ts)</code>
- **OnError**: throws <code>[Integrations.PutIntegrationError](src/resources/integrations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrations.putIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Integration, Integrations.PutIntegrationError&gt;</code>, with `result.value` of type <code>[Integration](src/models/integration.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putIntegrationResponse(request: Integrations.PutIntegrationResponseRequest, options?: RequestOptions): ApiPromise&lt;IntegrationResponse, Integrations.PutIntegrationResponseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Represents a put integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrations.putIntegrationResponse({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
    statusCode: "some example string",
  });
  // TODO: Handle 'response' of type IntegrationResponse
} catch (err) {
  // TODO: Handle 'err' of type Integrations.PutIntegrationResponseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrations
  .putIntegrationResponse({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
    statusCode: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type IntegrationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>resourceId</code> | <code>string</code> | Specifies a put integration response request's resource identifier. |
| <code>httpMethod</code> | <code>string</code> | Specifies a put integration response request's HTTP method. |
| <code>statusCode</code> | <code>string</code> | Specifies the status code that is used to map the integration response to an existing MethodResponse. |
| <code>body?</code> | <code>[RestapisResourcesMethodsHttpMethodIntegrationResponsesStatusCodeRequest](src/models/restapis-resources-methods-http-method-integration-responses-status-code-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrations.putIntegrationResponse(request)`

- **OnSuccess**: <code>[IntegrationResponse](src/models/integration-response.ts)</code>
- **OnError**: throws <code>[Integrations.PutIntegrationResponseError](src/resources/integrations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrations.putIntegrationResponse(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;IntegrationResponse, Integrations.PutIntegrationResponseError&gt;</code>, with `result.value` of type <code>[IntegrationResponse](src/models/integration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateIntegration(request: Integrations.UpdateIntegrationRequest, options?: RequestOptions): ApiPromise&lt;Integration, Integrations.UpdateIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Represents an update integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrations.updateIntegration({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
  });
  // TODO: Handle 'response' of type Integration
} catch (err) {
  // TODO: Handle 'err' of type Integrations.UpdateIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrations
  .updateIntegration({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Integration
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>resourceId</code> | <code>string</code> | Represents an update integration request's resource identifier. |
| <code>httpMethod</code> | <code>string</code> | Represents an update integration request's HTTP method. |
| <code>body?</code> | <code>[RestapisResourcesMethodsHttpMethodIntegrationRequestUpdateIntegration](src/models/restapis-resources-methods-http-method-integration-request-update-integration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrations.updateIntegration(request)`

- **OnSuccess**: <code>[Integration](src/models/integration.ts)</code>
- **OnError**: throws <code>[Integrations.UpdateIntegrationError](src/resources/integrations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrations.updateIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Integration, Integrations.UpdateIntegrationError&gt;</code>, with `result.value` of type <code>[Integration](src/models/integration.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateIntegrationResponse2(request: Integrations.UpdateIntegrationResponse2Request, options?: RequestOptions): ApiPromise&lt;IntegrationResponse, Integrations.UpdateIntegrationResponse2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Represents an update integration response.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrations.updateIntegrationResponse2({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
    statusCode: "some example string",
  });
  // TODO: Handle 'response' of type IntegrationResponse
} catch (err) {
  // TODO: Handle 'err' of type Integrations.UpdateIntegrationResponse2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrations
  .updateIntegrationResponse2({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
    statusCode: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type IntegrationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>resourceId</code> | <code>string</code> | Specifies an update integration response request's resource identifier. |
| <code>httpMethod</code> | <code>string</code> | Specifies an update integration response request's HTTP method. |
| <code>statusCode</code> | <code>string</code> | Specifies an update integration response request's status code. |
| <code>body?</code> | <code>[RestapisResourcesMethodsHttpMethodIntegrationResponsesStatusCodeRequestVariantSxpihd](src/models/restapis-resources-methods-http-method-integration-responses-status-code-request-variant-sxpihd.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrations.updateIntegrationResponse2(request)`

- **OnSuccess**: <code>[IntegrationResponse](src/models/integration-response.ts)</code>
- **OnError**: throws <code>[Integrations.UpdateIntegrationResponse2Error](src/resources/integrations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrations.updateIntegrationResponse2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;IntegrationResponse, Integrations.UpdateIntegrationResponse2Error&gt;</code>, with `result.value` of type <code>[IntegrationResponse](src/models/integration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateIntegrationAmazonApiGatewayIntegrationsApi(request: Integrations.UpdateIntegrationAmazonApiGatewayIntegrationsApiRequest, options?: RequestOptions): ApiPromise&lt;UpdateIntegrationResult, Integrations.UpdateIntegrationAmazonApiGatewayIntegrationsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an Integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.integrations.updateIntegrationAmazonApiGatewayIntegrationsApi({
    apiId: "some example string",
    integrationId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateIntegrationResult
} catch (err) {
  // TODO: Handle 'err' of type Integrations.UpdateIntegrationAmazonApiGatewayIntegrationsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integrations
  .updateIntegrationAmazonApiGatewayIntegrationsApi({
    apiId: "some example string",
    integrationId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateIntegrationResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>integrationId</code> | <code>string</code> | The integration ID. |
| <code>body?</code> | <code>[V2ApisIntegrationsRequestUpdateIntegration](src/models/v2-apis-integrations-request-update-integration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integrations.updateIntegrationAmazonApiGatewayIntegrationsApi(request)`

- **OnSuccess**: <code>[UpdateIntegrationResult](src/models/update-integration-result.ts)</code>
- **OnError**: throws <code>[Integrations.UpdateIntegrationAmazonApiGatewayIntegrationsApiError](src/resources/integrations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integrations.updateIntegrationAmazonApiGatewayIntegrationsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateIntegrationResult, Integrations.UpdateIntegrationAmazonApiGatewayIntegrationsApiError&gt;</code>, with `result.value` of type <code>[UpdateIntegrationResult](src/models/update-integration-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Keys

> Source: [Keys](src/resources/keys.ts)

<details>
<summary><code>createUsagePlanKey(request: Keys.CreateUsagePlanKeyRequest, options?: RequestOptions): ApiPromise&lt;UsagePlanKey, Keys.CreateUsagePlanKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a usage plan key for adding an existing API key to a usage plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.keys.createUsagePlanKey({ usagePlanId: "some example string" });
  // TODO: Handle 'response' of type UsagePlanKey
} catch (err) {
  // TODO: Handle 'err' of type Keys.CreateUsagePlanKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keys.createUsagePlanKey({ usagePlanId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UsagePlanKey
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>usagePlanId</code> | <code>string</code> | The Id of the UsagePlan resource representing the usage plan containing the to-be-created UsagePlanKey resource representing a plan customer. |
| <code>body?</code> | <code>[UsageplansKeysRequest](src/models/usageplans-keys-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keys.createUsagePlanKey(request)`

- **OnSuccess**: <code>[UsagePlanKey](src/models/usage-plan-key.ts)</code>
- **OnError**: throws <code>[Keys.CreateUsagePlanKeyError](src/resources/keys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keys.createUsagePlanKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UsagePlanKey, Keys.CreateUsagePlanKeyError&gt;</code>, with `result.value` of type <code>[UsagePlanKey](src/models/usage-plan-key.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteUsagePlanKey(request: Keys.DeleteUsagePlanKeyRequest, options?: RequestOptions): ApiPromise&lt;string, Keys.DeleteUsagePlanKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a usage plan key and remove the underlying API key from the associated usage plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.keys.deleteUsagePlanKey({
    usagePlanId: "some example string",
    keyId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Keys.DeleteUsagePlanKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keys
  .deleteUsagePlanKey({ usagePlanId: "some example string", keyId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>usagePlanId</code> | <code>string</code> | The Id of the UsagePlan resource representing the usage plan containing the to-be-deleted UsagePlanKey resource representing a plan customer. |
| <code>keyId</code> | <code>string</code> | The Id of the UsagePlanKey resource to be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keys.deleteUsagePlanKey(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Keys.DeleteUsagePlanKeyError](src/resources/keys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keys.deleteUsagePlanKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Keys.DeleteUsagePlanKeyError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUsagePlanKey(request: Keys.GetUsagePlanKeyRequest, options?: RequestOptions): ApiPromise&lt;UsagePlanKey, Keys.GetUsagePlanKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a usage plan key of a given key identifier.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.keys.getUsagePlanKey({
    usagePlanId: "some example string",
    keyId: "some example string",
  });
  // TODO: Handle 'response' of type UsagePlanKey
} catch (err) {
  // TODO: Handle 'err' of type Keys.GetUsagePlanKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keys
  .getUsagePlanKey({ usagePlanId: "some example string", keyId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UsagePlanKey
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>usagePlanId</code> | <code>string</code> | The Id of the UsagePlan resource representing the usage plan containing the to-be-retrieved UsagePlanKey resource representing a plan customer. |
| <code>keyId</code> | <code>string</code> | The key Id of the to-be-retrieved UsagePlanKey resource representing a plan customer. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keys.getUsagePlanKey(request)`

- **OnSuccess**: <code>[UsagePlanKey](src/models/usage-plan-key.ts)</code>
- **OnError**: throws <code>[Keys.GetUsagePlanKeyError](src/resources/keys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keys.getUsagePlanKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UsagePlanKey, Keys.GetUsagePlanKeyError&gt;</code>, with `result.value` of type <code>[UsagePlanKey](src/models/usage-plan-key.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUsagePlanKeys(request: Keys.GetUsagePlanKeysRequest, options?: RequestOptions): ApiPromise&lt;UsagePlanKeys, Keys.GetUsagePlanKeysError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets all the usage plan keys representing the API keys added to a specified usage plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.keys.getUsagePlanKeys({ usagePlanId: "some example string" });
  // TODO: Handle 'response' of type UsagePlanKeys
} catch (err) {
  // TODO: Handle 'err' of type Keys.GetUsagePlanKeysError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keys.getUsagePlanKeys({ usagePlanId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UsagePlanKeys
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>usagePlanId</code> | <code>string</code> | The Id of the UsagePlan resource representing the usage plan containing the to-be-retrieved UsagePlanKey resource representing a plan customer. |
| <code>position?</code> | <code>string</code> | The current pagination position in the paged result set. |
| <code>limit?</code> | <code>number</code> | The maximum number of returned results per page. The default value is 25 and the maximum value is 500. |
| <code>name?</code> | <code>string</code> | A query parameter specifying the name of the to-be-returned usage plan keys. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keys.getUsagePlanKeys(request)`

- **OnSuccess**: <code>[UsagePlanKeys](src/models/usage-plan-keys.ts)</code>
- **OnError**: throws <code>[Keys.GetUsagePlanKeysError](src/resources/keys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keys.getUsagePlanKeys(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UsagePlanKeys, Keys.GetUsagePlanKeysError&gt;</code>, with `result.value` of type <code>[UsagePlanKeys](src/models/usage-plan-keys.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Methods

> Source: [Methods](src/resources/methods.ts)

<details>
<summary><code>deleteMethod(request: Methods.DeleteMethodRequest, options?: RequestOptions): ApiPromise&lt;string, Methods.DeleteMethodError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an existing Method resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.methods.deleteMethod({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Methods.DeleteMethodError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.methods
  .deleteMethod({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>resourceId</code> | <code>string</code> | The Resource identifier for the Method resource. |
| <code>httpMethod</code> | <code>string</code> | The HTTP verb of the Method resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.methods.deleteMethod(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Methods.DeleteMethodError](src/resources/methods.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.methods.deleteMethod(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Methods.DeleteMethodError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMethod(request: Methods.GetMethodRequest, options?: RequestOptions): ApiPromise&lt;Method, Methods.GetMethodError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describe an existing Method resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.methods.getMethod({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
  });
  // TODO: Handle 'response' of type Method
} catch (err) {
  // TODO: Handle 'err' of type Methods.GetMethodError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.methods
  .getMethod({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Method
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>resourceId</code> | <code>string</code> | The Resource identifier for the Method resource. |
| <code>httpMethod</code> | <code>string</code> | Specifies the method request's HTTP method type. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.methods.getMethod(request)`

- **OnSuccess**: <code>[Method](src/models/method.ts)</code>
- **OnError**: throws <code>[Methods.GetMethodError](src/resources/methods.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.methods.getMethod(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Method, Methods.GetMethodError&gt;</code>, with `result.value` of type <code>[Method](src/models/method.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putMethod(request: Methods.PutMethodRequest, options?: RequestOptions): ApiPromise&lt;Method, Methods.PutMethodError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add a method to an existing Resource resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.methods.putMethod({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
  });
  // TODO: Handle 'response' of type Method
} catch (err) {
  // TODO: Handle 'err' of type Methods.PutMethodError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.methods
  .putMethod({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Method
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>resourceId</code> | <code>string</code> | The Resource identifier for the new Method resource. |
| <code>httpMethod</code> | <code>string</code> | Specifies the method request's HTTP method type. |
| <code>body?</code> | <code>[RestapisResourcesMethodsHttpMethodRequest](src/models/restapis-resources-methods-http-method-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.methods.putMethod(request)`

- **OnSuccess**: <code>[Method](src/models/method.ts)</code>
- **OnError**: throws <code>[Methods.PutMethodError](src/resources/methods.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.methods.putMethod(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Method, Methods.PutMethodError&gt;</code>, with `result.value` of type <code>[Method](src/models/method.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>testInvokeMethod(request: Methods.TestInvokeMethodRequest, options?: RequestOptions): ApiPromise&lt;TestInvokeMethodResponse, Methods.TestInvokeMethodError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Simulate the invocation of a Method in your RestApi with headers, parameters, and an incoming request body.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.methods.testInvokeMethod({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
  });
  // TODO: Handle 'response' of type TestInvokeMethodResponse
} catch (err) {
  // TODO: Handle 'err' of type Methods.TestInvokeMethodError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.methods
  .testInvokeMethod({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TestInvokeMethodResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>resourceId</code> | <code>string</code> | Specifies a test invoke method request's resource ID. |
| <code>httpMethod</code> | <code>string</code> | Specifies a test invoke method request's HTTP method. |
| <code>body?</code> | <code>[RestapisResourcesMethodsHttpMethodRequestTestInvokeMethod](src/models/restapis-resources-methods-http-method-request-test-invoke-method.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.methods.testInvokeMethod(request)`

- **OnSuccess**: <code>[TestInvokeMethodResponse](src/models/test-invoke-method-response.ts)</code>
- **OnError**: throws <code>[Methods.TestInvokeMethodError](src/resources/methods.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.methods.testInvokeMethod(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TestInvokeMethodResponse, Methods.TestInvokeMethodError&gt;</code>, with `result.value` of type <code>[TestInvokeMethodResponse](src/models/test-invoke-method-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMethod(request: Methods.UpdateMethodRequest, options?: RequestOptions): ApiPromise&lt;Method, Methods.UpdateMethodError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing Method resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.methods.updateMethod({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
  });
  // TODO: Handle 'response' of type Method
} catch (err) {
  // TODO: Handle 'err' of type Methods.UpdateMethodError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.methods
  .updateMethod({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Method
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>resourceId</code> | <code>string</code> | The Resource identifier for the Method resource. |
| <code>httpMethod</code> | <code>string</code> | The HTTP verb of the Method resource. |
| <code>body?</code> | <code>[RestapisResourcesMethodsHttpMethodRequestUpdateMethod](src/models/restapis-resources-methods-http-method-request-update-method.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.methods.updateMethod(request)`

- **OnSuccess**: <code>[Method](src/models/method.ts)</code>
- **OnError**: throws <code>[Methods.UpdateMethodError](src/resources/methods.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.methods.updateMethod(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Method, Methods.UpdateMethodError&gt;</code>, with `result.value` of type <code>[Method](src/models/method.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ModelsApi

> Source: [ModelsApi](src/resources/models-api.ts)

<details>
<summary><code>createModel(request: ModelsApi.CreateModelRequest, options?: RequestOptions): ApiPromise&lt;Model, ModelsApi.CreateModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a new Model resource to an existing RestApi resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.modelsApi.createModel({ restApiId: "some example string" });
  // TODO: Handle 'response' of type Model
} catch (err) {
  // TODO: Handle 'err' of type ModelsApi.CreateModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.modelsApi.createModel({ restApiId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Model
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The RestApi identifier under which the Model will be created. |
| <code>body?</code> | <code>[RestapisModelsRequest](src/models/restapis-models-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.modelsApi.createModel(request)`

- **OnSuccess**: <code>[Model](src/models/model.ts)</code>
- **OnError**: throws <code>[ModelsApi.CreateModelError](src/resources/models-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.modelsApi.createModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Model, ModelsApi.CreateModelError&gt;</code>, with `result.value` of type <code>[Model](src/models/model.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createModelAmazonApiGatewayModelsApi(request: ModelsApi.CreateModelAmazonApiGatewayModelsApiRequest, options?: RequestOptions): ApiPromise&lt;CreateModelResponse, ModelsApi.CreateModelAmazonApiGatewayModelsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Model for an API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.modelsApi.createModelAmazonApiGatewayModelsApi({
    apiId: "some example string",
  });
  // TODO: Handle 'response' of type CreateModelResponse
} catch (err) {
  // TODO: Handle 'err' of type ModelsApi.CreateModelAmazonApiGatewayModelsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.modelsApi
  .createModelAmazonApiGatewayModelsApi({ apiId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateModelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>body?</code> | <code>[V2ApisModelsRequest](src/models/v2-apis-models-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.modelsApi.createModelAmazonApiGatewayModelsApi(request)`

- **OnSuccess**: <code>[CreateModelResponse](src/models/create-model-response.ts)</code>
- **OnError**: throws <code>[ModelsApi.CreateModelAmazonApiGatewayModelsApiError](src/resources/models-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.modelsApi.createModelAmazonApiGatewayModelsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateModelResponse, ModelsApi.CreateModelAmazonApiGatewayModelsApiError&gt;</code>, with `result.value` of type <code>[CreateModelResponse](src/models/create-model-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteModel(request: ModelsApi.DeleteModelRequest, options?: RequestOptions): ApiPromise&lt;string, ModelsApi.DeleteModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a model.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.modelsApi.deleteModel({
    restApiId: "some example string",
    modelName: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type ModelsApi.DeleteModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.modelsApi
  .deleteModel({ restApiId: "some example string", modelName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>modelName</code> | <code>string</code> | The name of the model to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.modelsApi.deleteModel(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[ModelsApi.DeleteModelError](src/resources/models-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.modelsApi.deleteModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, ModelsApi.DeleteModelError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteModelAmazonApiGatewayModelsApi(request: ModelsApi.DeleteModelAmazonApiGatewayModelsApiRequest, options?: RequestOptions): ApiPromise&lt;string, ModelsApi.DeleteModelAmazonApiGatewayModelsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Model.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.modelsApi.deleteModelAmazonApiGatewayModelsApi({
    apiId: "some example string",
    modelId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type ModelsApi.DeleteModelAmazonApiGatewayModelsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.modelsApi
  .deleteModelAmazonApiGatewayModelsApi({ apiId: "some example string", modelId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>modelId</code> | <code>string</code> | The model ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.modelsApi.deleteModelAmazonApiGatewayModelsApi(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[ModelsApi.DeleteModelAmazonApiGatewayModelsApiError](src/resources/models-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.modelsApi.deleteModelAmazonApiGatewayModelsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, ModelsApi.DeleteModelAmazonApiGatewayModelsApiError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getModel(request: ModelsApi.GetModelRequest, options?: RequestOptions): ApiPromise&lt;Model, ModelsApi.GetModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes an existing model defined for a RestApi resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.modelsApi.getModel({
    restApiId: "some example string",
    modelName: "some example string",
  });
  // TODO: Handle 'response' of type Model
} catch (err) {
  // TODO: Handle 'err' of type ModelsApi.GetModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.modelsApi
  .getModel({ restApiId: "some example string", modelName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Model
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The RestApi identifier under which the Model exists. |
| <code>modelName</code> | <code>string</code> | The name of the model as an identifier. |
| <code>flatten?</code> | <code>boolean</code> | A query parameter of a Boolean value to resolve (true) all external model references and returns a flattened model schema or not (false) The default is false. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.modelsApi.getModel(request)`

- **OnSuccess**: <code>[Model](src/models/model.ts)</code>
- **OnError**: throws <code>[ModelsApi.GetModelError](src/resources/models-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.modelsApi.getModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Model, ModelsApi.GetModelError&gt;</code>, with `result.value` of type <code>[Model](src/models/model.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getModelAmazonApiGatewayModelsApi(request: ModelsApi.GetModelAmazonApiGatewayModelsApiRequest, options?: RequestOptions): ApiPromise&lt;GetModelResponse, ModelsApi.GetModelAmazonApiGatewayModelsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a Model.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.modelsApi.getModelAmazonApiGatewayModelsApi({
    apiId: "some example string",
    modelId: "some example string",
  });
  // TODO: Handle 'response' of type GetModelResponse
} catch (err) {
  // TODO: Handle 'err' of type ModelsApi.GetModelAmazonApiGatewayModelsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.modelsApi
  .getModelAmazonApiGatewayModelsApi({ apiId: "some example string", modelId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetModelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>modelId</code> | <code>string</code> | The model ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.modelsApi.getModelAmazonApiGatewayModelsApi(request)`

- **OnSuccess**: <code>[GetModelResponse](src/models/get-model-response.ts)</code>
- **OnError**: throws <code>[ModelsApi.GetModelAmazonApiGatewayModelsApiError](src/resources/models-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.modelsApi.getModelAmazonApiGatewayModelsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetModelResponse, ModelsApi.GetModelAmazonApiGatewayModelsApiError&gt;</code>, with `result.value` of type <code>[GetModelResponse](src/models/get-model-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getModels(request: ModelsApi.GetModelsRequest, options?: RequestOptions): ApiPromise&lt;Models, ModelsApi.GetModelsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes existing Models defined for a RestApi resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.modelsApi.getModels({ restApiId: "some example string" });
  // TODO: Handle 'response' of type Models
} catch (err) {
  // TODO: Handle 'err' of type ModelsApi.GetModelsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.modelsApi.getModels({ restApiId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Models
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>position?</code> | <code>string</code> | The current pagination position in the paged result set. |
| <code>limit?</code> | <code>number</code> | The maximum number of returned results per page. The default value is 25 and the maximum value is 500. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.modelsApi.getModels(request)`

- **OnSuccess**: <code>[Models](src/models/models.ts)</code>
- **OnError**: throws <code>[ModelsApi.GetModelsError](src/resources/models-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.modelsApi.getModels(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Models, ModelsApi.GetModelsError&gt;</code>, with `result.value` of type <code>[Models](src/models/models.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getModelsAmazonApiGatewayModelsApi(request: ModelsApi.GetModelsAmazonApiGatewayModelsApiRequest, options?: RequestOptions): ApiPromise&lt;GetModelsResponse, ModelsApi.GetModelsAmazonApiGatewayModelsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the Models for an API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.modelsApi.getModelsAmazonApiGatewayModelsApi({
    apiId: "some example string",
  });
  // TODO: Handle 'response' of type GetModelsResponse
} catch (err) {
  // TODO: Handle 'err' of type ModelsApi.GetModelsAmazonApiGatewayModelsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.modelsApi
  .getModelsAmazonApiGatewayModelsApi({ apiId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetModelsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>maxResults?</code> | <code>string</code> | The maximum number of elements to be returned for this resource. |
| <code>nextToken?</code> | <code>string</code> | The next page of elements from this collection. Not valid for the last element of the collection. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.modelsApi.getModelsAmazonApiGatewayModelsApi(request)`

- **OnSuccess**: <code>[GetModelsResponse](src/models/get-models-response.ts)</code>
- **OnError**: throws <code>[ModelsApi.GetModelsAmazonApiGatewayModelsApiError](src/resources/models-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.modelsApi.getModelsAmazonApiGatewayModelsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetModelsResponse, ModelsApi.GetModelsAmazonApiGatewayModelsApiError&gt;</code>, with `result.value` of type <code>[GetModelsResponse](src/models/get-models-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateModel(request: ModelsApi.UpdateModelRequest, options?: RequestOptions): ApiPromise&lt;Model, ModelsApi.UpdateModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes information about a model. The maximum size of the model is 400 KB.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.modelsApi.updateModel({
    restApiId: "some example string",
    modelName: "some example string",
  });
  // TODO: Handle 'response' of type Model
} catch (err) {
  // TODO: Handle 'err' of type ModelsApi.UpdateModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.modelsApi
  .updateModel({ restApiId: "some example string", modelName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Model
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>modelName</code> | <code>string</code> | The name of the model to update. |
| <code>body?</code> | <code>[RestapisModelsRequestUpdateModel](src/models/restapis-models-request-update-model.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.modelsApi.updateModel(request)`

- **OnSuccess**: <code>[Model](src/models/model.ts)</code>
- **OnError**: throws <code>[ModelsApi.UpdateModelError](src/resources/models-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.modelsApi.updateModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Model, ModelsApi.UpdateModelError&gt;</code>, with `result.value` of type <code>[Model](src/models/model.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateModelAmazonApiGatewayModelsApi(request: ModelsApi.UpdateModelAmazonApiGatewayModelsApiRequest, options?: RequestOptions): ApiPromise&lt;UpdateModelResponse, ModelsApi.UpdateModelAmazonApiGatewayModelsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a Model.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.modelsApi.updateModelAmazonApiGatewayModelsApi({
    apiId: "some example string",
    modelId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateModelResponse
} catch (err) {
  // TODO: Handle 'err' of type ModelsApi.UpdateModelAmazonApiGatewayModelsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.modelsApi
  .updateModelAmazonApiGatewayModelsApi({ apiId: "some example string", modelId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateModelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>modelId</code> | <code>string</code> | The model ID. |
| <code>body?</code> | <code>[V2ApisModelsRequestUpdateModel](src/models/v2-apis-models-request-update-model.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.modelsApi.updateModelAmazonApiGatewayModelsApi(request)`

- **OnSuccess**: <code>[UpdateModelResponse](src/models/update-model-response.ts)</code>
- **OnError**: throws <code>[ModelsApi.UpdateModelAmazonApiGatewayModelsApiError](src/resources/models-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.modelsApi.updateModelAmazonApiGatewayModelsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateModelResponse, ModelsApi.UpdateModelAmazonApiGatewayModelsApiError&gt;</code>, with `result.value` of type <code>[UpdateModelResponse](src/models/update-model-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>deleteAccessLogSettings(request: Operations.DeleteAccessLogSettingsRequest, options?: RequestOptions): ApiPromise&lt;string, Operations.DeleteAccessLogSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the AccessLogSettings for a Stage. To disable access logging for a Stage, delete its AccessLogSettings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteAccessLogSettings({
    apiId: "some example string",
    stageName: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteAccessLogSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteAccessLogSettings({ apiId: "some example string", stageName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>stageName</code> | <code>string</code> | The stage name. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteAccessLogSettings(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.DeleteAccessLogSettingsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteAccessLogSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.DeleteAccessLogSettingsError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCorsConfiguration(request: Operations.DeleteCorsConfigurationRequest, options?: RequestOptions): ApiPromise&lt;string, Operations.DeleteCorsConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a CORS configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteCorsConfiguration({ apiId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteCorsConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteCorsConfiguration({ apiId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteCorsConfiguration(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.DeleteCorsConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteCorsConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.DeleteCorsConfigurationError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRouteRequestParameter(request: Operations.DeleteRouteRequestParameterRequest, options?: RequestOptions): ApiPromise&lt;string, Operations.DeleteRouteRequestParameterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a route request parameter. Supported only for WebSocket APIs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteRouteRequestParameter({
    apiId: "some example string",
    requestParameterKey: "some example string",
    routeId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteRouteRequestParameterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteRouteRequestParameter({
    apiId: "some example string",
    requestParameterKey: "some example string",
    routeId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>requestParameterKey</code> | <code>string</code> | The route request parameter key. |
| <code>routeId</code> | <code>string</code> | The route ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteRouteRequestParameter(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.DeleteRouteRequestParameterError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteRouteRequestParameter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.DeleteRouteRequestParameterError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRouteSettings(request: Operations.DeleteRouteSettingsRequest, options?: RequestOptions): ApiPromise&lt;string, Operations.DeleteRouteSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the RouteSettings for a stage.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteRouteSettings({
    apiId: "some example string",
    routeKey: "some example string",
    stageName: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteRouteSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteRouteSettings({
    apiId: "some example string",
    routeKey: "some example string",
    stageName: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>routeKey</code> | <code>string</code> | The route key. |
| <code>stageName</code> | <code>string</code> | The stage name. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteRouteSettings(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.DeleteRouteSettingsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteRouteSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.DeleteRouteSettingsError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disablePortal(request: Operations.DisablePortalRequest, options?: RequestOptions): ApiPromise&lt;string, Operations.DisablePortalError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the publication of a portal portal.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.disablePortal({ portalId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisablePortalError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.disablePortal({ portalId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalId</code> | <code>string</code> | The portal identifier. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disablePortal(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.DisablePortalError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disablePortal(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.DisablePortalError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>exportApi(request: Operations.ExportApiRequest, options?: RequestOptions): ApiPromise&lt;ExportApiResponse, Operations.ExportApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.exportApi({
    apiId: "some example string",
    specification: "some example string",
    outputType: "some example string",
  });
  // TODO: Handle 'response' of type ExportApiResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ExportApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .exportApi({
    apiId: "some example string",
    specification: "some example string",
    outputType: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ExportApiResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>specification</code> | <code>string</code> | The version of the API specification to use. OAS30, for OpenAPI 3.0, is the only supported value. |
| <code>outputType</code> | <code>string</code> | The output type of the exported definition file. Valid values are JSON and YAML. |
| <code>exportVersion?</code> | <code>string</code> | The version of the API Gateway export algorithm. API Gateway uses the latest version by default. Currently, the only supported version is 1.0. |
| <code>includeExtensions?</code> | <code>boolean</code> | Specifies whether to include API Gateway extensions in the exported API definition. API Gateway extensions are included by default. |
| <code>stageName?</code> | <code>string</code> | The name of the API stage to export. If you don't specify this property, a representation of the latest API configuration is exported. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.exportApi(request)`

- **OnSuccess**: <code>[ExportApiResponse](src/models/export-api-response.ts)</code>
- **OnError**: throws <code>[Operations.ExportApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.exportApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ExportApiResponse, Operations.ExportApiError&gt;</code>, with `result.value` of type <code>[ExportApiResponse](src/models/export-api-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccount(options?: RequestOptions): ApiPromise&lt;Account, Operations.GetAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the current Account resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getAccount();
  // TODO: Handle 'response' of type Account
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Account
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getAccount()`

- **OnSuccess**: <code>[Account](src/models/account.ts)</code>
- **OnError**: throws <code>[Operations.GetAccountError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getAccount().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Account, Operations.GetAccountError&gt;</code>, with `result.value` of type <code>[Account](src/models/account.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getExport(request: Operations.GetExportRequest, options?: RequestOptions): ApiPromise&lt;ExportResponse, Operations.GetExportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Exports a deployed version of a RestApi in a specified format.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getExport({
    restApiId: "some example string",
    stageName: "some example string",
    exportType: "some example string",
  });
  // TODO: Handle 'response' of type ExportResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetExportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getExport({
    restApiId: "some example string",
    stageName: "some example string",
    exportType: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ExportResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>stageName</code> | <code>string</code> | The name of the Stage that will be exported. |
| <code>exportType</code> | <code>string</code> | The type of export. Acceptable values are 'oas30' for OpenAPI 3.0.x and 'swagger' for Swagger/OpenAPI 2.0. |
| <code>accept?</code> | <code>string</code> | The content-type of the export, for example application/json. Currently application/json and application/yaml are supported for exportType ofoas30 and swagger. This should be specified in the Accept header for direct API requests. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getExport(request)`

- **OnSuccess**: <code>[ExportResponse](src/models/export-response.ts)</code>
- **OnError**: throws <code>[Operations.GetExportError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getExport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ExportResponse, Operations.GetExportError&gt;</code>, with `result.value` of type <code>[ExportResponse](src/models/export-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getModelTemplate(request: Operations.GetModelTemplateRequest, options?: RequestOptions): ApiPromise&lt;Template, Operations.GetModelTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Generates a sample mapping template that can be used to transform a payload into the structure of a model.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getModelTemplate({
    restApiId: "some example string",
    modelName: "some example string",
  });
  // TODO: Handle 'response' of type Template
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetModelTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getModelTemplate({ restApiId: "some example string", modelName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Template
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>modelName</code> | <code>string</code> | The name of the model for which to generate a template. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getModelTemplate(request)`

- **OnSuccess**: <code>[Template](src/models/template.ts)</code>
- **OnError**: throws <code>[Operations.GetModelTemplateError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getModelTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Template, Operations.GetModelTemplateError&gt;</code>, with `result.value` of type <code>[Template](src/models/template.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getModelTemplateAmazonApiGatewayOperationsApi(request: Operations.GetModelTemplateAmazonApiGatewayOperationsApiRequest, options?: RequestOptions): ApiPromise&lt;GetModelTemplateResponse, Operations.GetModelTemplateAmazonApiGatewayOperationsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a model template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getModelTemplateAmazonApiGatewayOperationsApi({
    apiId: "some example string",
    modelId: "some example string",
  });
  // TODO: Handle 'response' of type GetModelTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetModelTemplateAmazonApiGatewayOperationsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getModelTemplateAmazonApiGatewayOperationsApi({
    apiId: "some example string",
    modelId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetModelTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>modelId</code> | <code>string</code> | The model ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getModelTemplateAmazonApiGatewayOperationsApi(request)`

- **OnSuccess**: <code>[GetModelTemplateResponse](src/models/get-model-template-response.ts)</code>
- **OnError**: throws <code>[Operations.GetModelTemplateAmazonApiGatewayOperationsApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getModelTemplateAmazonApiGatewayOperationsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetModelTemplateResponse, Operations.GetModelTemplateAmazonApiGatewayOperationsApiError&gt;</code>, with `result.value` of type <code>[GetModelTemplateResponse](src/models/get-model-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSdk(request: Operations.GetSdkRequest, options?: RequestOptions): ApiPromise&lt;SdkResponse, Operations.GetSdkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Generates a client SDK for a RestApi and Stage.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getSdk({
    restApiId: "some example string",
    stageName: "some example string",
    sdkType: "some example string",
  });
  // TODO: Handle 'response' of type SdkResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetSdkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getSdk({
    restApiId: "some example string",
    stageName: "some example string",
    sdkType: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SdkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>stageName</code> | <code>string</code> | The name of the Stage that the SDK will use. |
| <code>sdkType</code> | <code>string</code> | The language for the generated SDK. Currently java, javascript, android, objectivec (for iOS), swift (for iOS), and ruby are supported. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getSdk(request)`

- **OnSuccess**: <code>[SdkResponse](src/models/sdk-response.ts)</code>
- **OnError**: throws <code>[Operations.GetSdkError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getSdk(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SdkResponse, Operations.GetSdkError&gt;</code>, with `result.value` of type <code>[SdkResponse](src/models/sdk-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSdkType(request: Operations.GetSdkTypeRequest, options?: RequestOptions): ApiPromise&lt;SdkType, Operations.GetSdkTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets an SDK type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getSdkType({ id: "some example string" });
  // TODO: Handle 'response' of type SdkType
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetSdkTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getSdkType({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SdkType
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The identifier of the queried SdkType instance. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getSdkType(request)`

- **OnSuccess**: <code>[SdkType](src/models/sdk-type.ts)</code>
- **OnError**: throws <code>[Operations.GetSdkTypeError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getSdkType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SdkType, Operations.GetSdkTypeError&gt;</code>, with `result.value` of type <code>[SdkType](src/models/sdk-type.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSdkTypes(request?: Operations.GetSdkTypesRequest, options?: RequestOptions): ApiPromise&lt;SdkTypes, Operations.GetSdkTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets SDK types

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getSdkTypes();
  // TODO: Handle 'response' of type SdkTypes
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetSdkTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getSdkTypes().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SdkTypes
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>position?</code> | <code>string</code> | The current pagination position in the paged result set. |
| <code>limit?</code> | <code>number</code> | The maximum number of returned results per page. The default value is 25 and the maximum value is 500. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getSdkTypes(request)`

- **OnSuccess**: <code>[SdkTypes](src/models/sdk-types.ts)</code>
- **OnError**: throws <code>[Operations.GetSdkTypesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getSdkTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SdkTypes, Operations.GetSdkTypesError&gt;</code>, with `result.value` of type <code>[SdkTypes](src/models/sdk-types.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUsage(request: Operations.GetUsageRequest, options?: RequestOptions): ApiPromise&lt;Usage, Operations.GetUsageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the usage data of a usage plan in a specified time interval.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getUsage({
    usagePlanId: "some example string",
    startDate: "some example string",
    endDate: "some example string",
  });
  // TODO: Handle 'response' of type Usage
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetUsageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getUsage({
    usagePlanId: "some example string",
    startDate: "some example string",
    endDate: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Usage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>usagePlanId</code> | <code>string</code> | The Id of the usage plan associated with the usage data. |
| <code>startDate</code> | <code>string</code> | The starting date (e.g., 2016-01-01) of the usage data. |
| <code>endDate</code> | <code>string</code> | The ending date (e.g., 2016-12-31) of the usage data. |
| <code>keyId?</code> | <code>string</code> | The Id of the API key associated with the resultant usage data. |
| <code>position?</code> | <code>string</code> | The current pagination position in the paged result set. |
| <code>limit?</code> | <code>number</code> | The maximum number of returned results per page. The default value is 25 and the maximum value is 500. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getUsage(request)`

- **OnSuccess**: <code>[Usage](src/models/usage.ts)</code>
- **OnError**: throws <code>[Operations.GetUsageError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getUsage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Usage, Operations.GetUsageError&gt;</code>, with `result.value` of type <code>[Usage](src/models/usage.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>previewPortal(request: Operations.PreviewPortalRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.PreviewPortalError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a portal preview.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.previewPortal({ portalId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.PreviewPortalError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.previewPortal({ portalId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalId</code> | <code>string</code> | The portal identifier. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.previewPortal(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.PreviewPortalError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.previewPortal(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.PreviewPortalError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>publishPortal(request: Operations.PublishPortalRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.PublishPortalError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Publishes a portal.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.publishPortal({ portalId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.PublishPortalError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.publishPortal({ portalId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalId</code> | <code>string</code> | The portal identifier. |
| <code>body?</code> | <code>[V2PortalsPublishRequest](src/models/v2-portals-publish-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.publishPortal(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.PublishPortalError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.publishPortal(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.PublishPortalError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rejectDomainNameAccessAssociation(request: Operations.RejectDomainNameAccessAssociationRequest, options?: RequestOptions): ApiPromise&lt;string, Operations.RejectDomainNameAccessAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Rejects a domain name access association with a private custom domain name. To reject a domain name access association with an access association source in another AWS account, use this operation. To remove a domain name access association with an access association source in your own account, use the DeleteDomainNameAccessAssociation operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.rejectDomainNameAccessAssociation({
    domainNameAccessAssociationArn: "some example string",
    domainNameArn: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.RejectDomainNameAccessAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .rejectDomainNameAccessAssociation({
    domainNameAccessAssociationArn: "some example string",
    domainNameArn: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainNameAccessAssociationArn</code> | <code>string</code> | The ARN of the domain name access association resource. |
| <code>domainNameArn</code> | <code>string</code> | The ARN of the domain name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.rejectDomainNameAccessAssociation(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.RejectDomainNameAccessAssociationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.rejectDomainNameAccessAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.RejectDomainNameAccessAssociationError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAccount(request?: Operations.UpdateAccountRequest, options?: RequestOptions): ApiPromise&lt;Account, Operations.UpdateAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes information about the current Account resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateAccount();
  // TODO: Handle 'response' of type Account
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.updateAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Account
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AccountRequest](src/models/account-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateAccount(request)`

- **OnSuccess**: <code>[Account](src/models/account.ts)</code>
- **OnError**: throws <code>[Operations.UpdateAccountError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Account, Operations.UpdateAccountError&gt;</code>, with `result.value` of type <code>[Account](src/models/account.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateUsage(request: Operations.UpdateUsageRequest, options?: RequestOptions): ApiPromise&lt;Usage, Operations.UpdateUsageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Grants a temporary extension to the remaining quota of a usage plan associated with a specified API key.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateUsage({
    usagePlanId: "some example string",
    keyId: "some example string",
  });
  // TODO: Handle 'response' of type Usage
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateUsageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateUsage({ usagePlanId: "some example string", keyId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Usage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>usagePlanId</code> | <code>string</code> | The Id of the usage plan associated with the usage data. |
| <code>keyId</code> | <code>string</code> | The identifier of the API key associated with the usage plan in which a temporary extension is granted to the remaining quota. |
| <code>body?</code> | <code>[UsageplansKeysUsageRequest](src/models/usageplans-keys-usage-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateUsage(request)`

- **OnSuccess**: <code>[Usage](src/models/usage.ts)</code>
- **OnError**: throws <code>[Operations.UpdateUsageError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateUsage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Usage, Operations.UpdateUsageError&gt;</code>, with `result.value` of type <code>[Usage](src/models/usage.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Portalproducts

> Source: [Portalproducts](src/resources/portalproducts.ts)

<details>
<summary><code>createPortalProduct(request?: Portalproducts.CreatePortalProductRequest, options?: RequestOptions): ApiPromise&lt;CreatePortalProductResponse, Portalproducts.CreatePortalProductError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new portal product.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.portalproducts.createPortalProduct();
  // TODO: Handle 'response' of type CreatePortalProductResponse
} catch (err) {
  // TODO: Handle 'err' of type Portalproducts.CreatePortalProductError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.portalproducts.createPortalProduct().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePortalProductResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[V2PortalproductsRequest](src/models/v2-portalproducts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.portalproducts.createPortalProduct(request)`

- **OnSuccess**: <code>[CreatePortalProductResponse](src/models/create-portal-product-response.ts)</code>
- **OnError**: throws <code>[Portalproducts.CreatePortalProductError](src/resources/portalproducts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.portalproducts.createPortalProduct(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePortalProductResponse, Portalproducts.CreatePortalProductError&gt;</code>, with `result.value` of type <code>[CreatePortalProductResponse](src/models/create-portal-product-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePortalProduct(request: Portalproducts.DeletePortalProductRequest, options?: RequestOptions): ApiPromise&lt;string, Portalproducts.DeletePortalProductError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a portal product.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.portalproducts.deletePortalProduct({
    portalProductId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Portalproducts.DeletePortalProductError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.portalproducts
  .deletePortalProduct({ portalProductId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalProductId</code> | <code>string</code> | The portal product identifier. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.portalproducts.deletePortalProduct(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Portalproducts.DeletePortalProductError](src/resources/portalproducts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.portalproducts.deletePortalProduct(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Portalproducts.DeletePortalProductError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPortalProduct(request: Portalproducts.GetPortalProductRequest, options?: RequestOptions): ApiPromise&lt;GetPortalProductResponse, Portalproducts.GetPortalProductError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a portal product.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.portalproducts.getPortalProduct({ portalProductId: "some example string" });
  // TODO: Handle 'response' of type GetPortalProductResponse
} catch (err) {
  // TODO: Handle 'err' of type Portalproducts.GetPortalProductError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.portalproducts
  .getPortalProduct({ portalProductId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPortalProductResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalProductId</code> | <code>string</code> | The portal product identifier. |
| <code>resourceOwnerAccountId?</code> | <code>string</code> | The account ID of the resource owner of the portal product. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.portalproducts.getPortalProduct(request)`

- **OnSuccess**: <code>[GetPortalProductResponse](src/models/get-portal-product-response.ts)</code>
- **OnError**: throws <code>[Portalproducts.GetPortalProductError](src/resources/portalproducts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.portalproducts.getPortalProduct(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPortalProductResponse, Portalproducts.GetPortalProductError&gt;</code>, with `result.value` of type <code>[GetPortalProductResponse](src/models/get-portal-product-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPortalProducts(request?: Portalproducts.ListPortalProductsRequest, options?: RequestOptions): ApiPromise&lt;ListPortalProductsResponse, Portalproducts.ListPortalProductsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists portal products.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.portalproducts.listPortalProducts();
  // TODO: Handle 'response' of type ListPortalProductsResponse
} catch (err) {
  // TODO: Handle 'err' of type Portalproducts.ListPortalProductsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.portalproducts.listPortalProducts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPortalProductsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>string</code> | The maximum number of elements to be returned for this resource. |
| <code>nextToken?</code> | <code>string</code> | The next page of elements from this collection. Not valid for the last element of the collection. |
| <code>resourceOwner?</code> | <code>string</code> | The resource owner of the portal product. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.portalproducts.listPortalProducts(request)`

- **OnSuccess**: <code>[ListPortalProductsResponse](src/models/list-portal-products-response.ts)</code>
- **OnError**: throws <code>[Portalproducts.ListPortalProductsError](src/resources/portalproducts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.portalproducts.listPortalProducts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPortalProductsResponse, Portalproducts.ListPortalProductsError&gt;</code>, with `result.value` of type <code>[ListPortalProductsResponse](src/models/list-portal-products-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePortalProduct(request: Portalproducts.UpdatePortalProductRequest, options?: RequestOptions): ApiPromise&lt;UpdatePortalProductResponse, Portalproducts.UpdatePortalProductError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the portal product.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.portalproducts.updatePortalProduct({
    portalProductId: "some example string",
  });
  // TODO: Handle 'response' of type UpdatePortalProductResponse
} catch (err) {
  // TODO: Handle 'err' of type Portalproducts.UpdatePortalProductError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.portalproducts
  .updatePortalProduct({ portalProductId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdatePortalProductResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalProductId</code> | <code>string</code> | The portal product identifier. |
| <code>body?</code> | <code>[V2PortalproductsRequestUpdatePortalProduct](src/models/v2-portalproducts-request-update-portal-product.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.portalproducts.updatePortalProduct(request)`

- **OnSuccess**: <code>[UpdatePortalProductResponse](src/models/update-portal-product-response.ts)</code>
- **OnError**: throws <code>[Portalproducts.UpdatePortalProductError](src/resources/portalproducts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.portalproducts.updatePortalProduct(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdatePortalProductResponse, Portalproducts.UpdatePortalProductError&gt;</code>, with `result.value` of type <code>[UpdatePortalProductResponse](src/models/update-portal-product-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Portals

> Source: [Portals](src/resources/portals.ts)

<details>
<summary><code>createPortal(request?: Portals.CreatePortalRequest, options?: RequestOptions): ApiPromise&lt;CreatePortalResponse, Portals.CreatePortalError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a portal.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.portals.createPortal();
  // TODO: Handle 'response' of type CreatePortalResponse
} catch (err) {
  // TODO: Handle 'err' of type Portals.CreatePortalError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.portals.createPortal().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePortalResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[V2PortalsRequest](src/models/v2-portals-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.portals.createPortal(request)`

- **OnSuccess**: <code>[CreatePortalResponse](src/models/create-portal-response.ts)</code>
- **OnError**: throws <code>[Portals.CreatePortalError](src/resources/portals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.portals.createPortal(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePortalResponse, Portals.CreatePortalError&gt;</code>, with `result.value` of type <code>[CreatePortalResponse](src/models/create-portal-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePortal(request: Portals.DeletePortalRequest, options?: RequestOptions): ApiPromise&lt;string, Portals.DeletePortalError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a portal.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.portals.deletePortal({ portalId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Portals.DeletePortalError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.portals.deletePortal({ portalId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalId</code> | <code>string</code> | The portal identifier. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.portals.deletePortal(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Portals.DeletePortalError](src/resources/portals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.portals.deletePortal(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Portals.DeletePortalError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPortal(request: Portals.GetPortalRequest, options?: RequestOptions): ApiPromise&lt;GetPortalResponse, Portals.GetPortalError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a portal.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.portals.getPortal({ portalId: "some example string" });
  // TODO: Handle 'response' of type GetPortalResponse
} catch (err) {
  // TODO: Handle 'err' of type Portals.GetPortalError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.portals.getPortal({ portalId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPortalResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalId</code> | <code>string</code> | The portal identifier. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.portals.getPortal(request)`

- **OnSuccess**: <code>[GetPortalResponse](src/models/get-portal-response.ts)</code>
- **OnError**: throws <code>[Portals.GetPortalError](src/resources/portals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.portals.getPortal(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPortalResponse, Portals.GetPortalError&gt;</code>, with `result.value` of type <code>[GetPortalResponse](src/models/get-portal-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPortals(request?: Portals.ListPortalsRequest, options?: RequestOptions): ApiPromise&lt;ListPortalsResponse, Portals.ListPortalsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists portals.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.portals.listPortals();
  // TODO: Handle 'response' of type ListPortalsResponse
} catch (err) {
  // TODO: Handle 'err' of type Portals.ListPortalsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.portals.listPortals().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPortalsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>string</code> | The maximum number of elements to be returned for this resource. |
| <code>nextToken?</code> | <code>string</code> | The next page of elements from this collection. Not valid for the last element of the collection. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.portals.listPortals(request)`

- **OnSuccess**: <code>[ListPortalsResponse](src/models/list-portals-response.ts)</code>
- **OnError**: throws <code>[Portals.ListPortalsError](src/resources/portals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.portals.listPortals(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPortalsResponse, Portals.ListPortalsError&gt;</code>, with `result.value` of type <code>[ListPortalsResponse](src/models/list-portals-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePortal(request: Portals.UpdatePortalRequest, options?: RequestOptions): ApiPromise&lt;UpdatePortalResponse, Portals.UpdatePortalError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a portal.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.portals.updatePortal({ portalId: "some example string" });
  // TODO: Handle 'response' of type UpdatePortalResponse
} catch (err) {
  // TODO: Handle 'err' of type Portals.UpdatePortalError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.portals.updatePortal({ portalId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdatePortalResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalId</code> | <code>string</code> | The portal identifier. |
| <code>body?</code> | <code>[V2PortalsRequestUpdatePortal](src/models/v2-portals-request-update-portal.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.portals.updatePortal(request)`

- **OnSuccess**: <code>[UpdatePortalResponse](src/models/update-portal-response.ts)</code>
- **OnError**: throws <code>[Portals.UpdatePortalError](src/resources/portals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.portals.updatePortal(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdatePortalResponse, Portals.UpdatePortalError&gt;</code>, with `result.value` of type <code>[UpdatePortalResponse](src/models/update-portal-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Productpages

> Source: [Productpages](src/resources/productpages.ts)

<details>
<summary><code>createProductPage(request: Productpages.CreateProductPageRequest, options?: RequestOptions): ApiPromise&lt;CreateProductPageResponse, Productpages.CreateProductPageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new product page for a portal product.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productpages.createProductPage({ portalProductId: "some example string" });
  // TODO: Handle 'response' of type CreateProductPageResponse
} catch (err) {
  // TODO: Handle 'err' of type Productpages.CreateProductPageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productpages
  .createProductPage({ portalProductId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateProductPageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalProductId</code> | <code>string</code> | The portal product identifier. |
| <code>body?</code> | <code>[V2PortalproductsProductpagesRequest](src/models/v2-portalproducts-productpages-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productpages.createProductPage(request)`

- **OnSuccess**: <code>[CreateProductPageResponse](src/models/create-product-page-response.ts)</code>
- **OnError**: throws <code>[Productpages.CreateProductPageError](src/resources/productpages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productpages.createProductPage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateProductPageResponse, Productpages.CreateProductPageError&gt;</code>, with `result.value` of type <code>[CreateProductPageResponse](src/models/create-product-page-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteProductPage(request: Productpages.DeleteProductPageRequest, options?: RequestOptions): ApiPromise&lt;string, Productpages.DeleteProductPageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a product page of a portal product.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productpages.deleteProductPage({
    portalProductId: "some example string",
    productPageId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Productpages.DeleteProductPageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productpages
  .deleteProductPage({ portalProductId: "some example string", productPageId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalProductId</code> | <code>string</code> | The portal product identifier. |
| <code>productPageId</code> | <code>string</code> | The portal product identifier. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productpages.deleteProductPage(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Productpages.DeleteProductPageError](src/resources/productpages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productpages.deleteProductPage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Productpages.DeleteProductPageError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getProductPage(request: Productpages.GetProductPageRequest, options?: RequestOptions): ApiPromise&lt;GetProductPageResponse, Productpages.GetProductPageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a product page of a portal product.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productpages.getProductPage({
    portalProductId: "some example string",
    productPageId: "some example string",
  });
  // TODO: Handle 'response' of type GetProductPageResponse
} catch (err) {
  // TODO: Handle 'err' of type Productpages.GetProductPageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productpages
  .getProductPage({ portalProductId: "some example string", productPageId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetProductPageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalProductId</code> | <code>string</code> | The portal product identifier. |
| <code>productPageId</code> | <code>string</code> | The portal product identifier. |
| <code>resourceOwnerAccountId?</code> | <code>string</code> | The account ID of the resource owner of the portal product. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productpages.getProductPage(request)`

- **OnSuccess**: <code>[GetProductPageResponse](src/models/get-product-page-response.ts)</code>
- **OnError**: throws <code>[Productpages.GetProductPageError](src/resources/productpages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productpages.getProductPage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetProductPageResponse, Productpages.GetProductPageError&gt;</code>, with `result.value` of type <code>[GetProductPageResponse](src/models/get-product-page-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProductPages(request: Productpages.ListProductPagesRequest, options?: RequestOptions): ApiPromise&lt;ListProductPagesResponse, Productpages.ListProductPagesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the product pages for a portal product.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productpages.listProductPages({ portalProductId: "some example string" });
  // TODO: Handle 'response' of type ListProductPagesResponse
} catch (err) {
  // TODO: Handle 'err' of type Productpages.ListProductPagesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productpages
  .listProductPages({ portalProductId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListProductPagesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalProductId</code> | <code>string</code> | The portal product identifier. |
| <code>maxResults?</code> | <code>string</code> | The maximum number of elements to be returned for this resource. |
| <code>nextToken?</code> | <code>string</code> | The next page of elements from this collection. Not valid for the last element of the collection. |
| <code>resourceOwnerAccountId?</code> | <code>string</code> | The account ID of the resource owner of the portal product. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productpages.listProductPages(request)`

- **OnSuccess**: <code>[ListProductPagesResponse](src/models/list-product-pages-response.ts)</code>
- **OnError**: throws <code>[Productpages.ListProductPagesError](src/resources/productpages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productpages.listProductPages(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListProductPagesResponse, Productpages.ListProductPagesError&gt;</code>, with `result.value` of type <code>[ListProductPagesResponse](src/models/list-product-pages-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProductPage(request: Productpages.UpdateProductPageRequest, options?: RequestOptions): ApiPromise&lt;UpdateProductPageResponse, Productpages.UpdateProductPageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a product page of a portal product.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productpages.updateProductPage({
    portalProductId: "some example string",
    productPageId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateProductPageResponse
} catch (err) {
  // TODO: Handle 'err' of type Productpages.UpdateProductPageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productpages
  .updateProductPage({ portalProductId: "some example string", productPageId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateProductPageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalProductId</code> | <code>string</code> | The portal product identifier. |
| <code>productPageId</code> | <code>string</code> | The portal product identifier. |
| <code>body?</code> | <code>[V2PortalproductsProductpagesRequestUpdateProductPage](src/models/v2-portalproducts-productpages-request-update-product-page.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productpages.updateProductPage(request)`

- **OnSuccess**: <code>[UpdateProductPageResponse](src/models/update-product-page-response.ts)</code>
- **OnError**: throws <code>[Productpages.UpdateProductPageError](src/resources/productpages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productpages.updateProductPage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateProductPageResponse, Productpages.UpdateProductPageError&gt;</code>, with `result.value` of type <code>[UpdateProductPageResponse](src/models/update-product-page-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Productrestendpointpages

> Source: [Productrestendpointpages](src/resources/productrestendpointpages.ts)

<details>
<summary><code>createProductRestEndpointPage(request: Productrestendpointpages.CreateProductRestEndpointPageRequest, options?: RequestOptions): ApiPromise&lt;CreateProductRestEndpointPageResponse, Productrestendpointpages.CreateProductRestEndpointPageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a product REST endpoint page for a portal product.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productrestendpointpages.createProductRestEndpointPage({
    portalProductId: "some example string",
  });
  // TODO: Handle 'response' of type CreateProductRestEndpointPageResponse
} catch (err) {
  // TODO: Handle 'err' of type Productrestendpointpages.CreateProductRestEndpointPageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productrestendpointpages
  .createProductRestEndpointPage({ portalProductId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateProductRestEndpointPageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalProductId</code> | <code>string</code> | The portal product identifier. |
| <code>body?</code> | <code>[V2PortalproductsProductrestendpointpagesRequest](src/models/v2-portalproducts-productrestendpointpages-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productrestendpointpages.createProductRestEndpointPage(request)`

- **OnSuccess**: <code>[CreateProductRestEndpointPageResponse](src/models/create-product-rest-endpoint-page-response.ts)</code>
- **OnError**: throws <code>[Productrestendpointpages.CreateProductRestEndpointPageError](src/resources/productrestendpointpages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productrestendpointpages.createProductRestEndpointPage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateProductRestEndpointPageResponse, Productrestendpointpages.CreateProductRestEndpointPageError&gt;</code>, with `result.value` of type <code>[CreateProductRestEndpointPageResponse](src/models/create-product-rest-endpoint-page-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteProductRestEndpointPage(request: Productrestendpointpages.DeleteProductRestEndpointPageRequest, options?: RequestOptions): ApiPromise&lt;string, Productrestendpointpages.DeleteProductRestEndpointPageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a product REST endpoint page.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productrestendpointpages.deleteProductRestEndpointPage({
    portalProductId: "some example string",
    productRestEndpointPageId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Productrestendpointpages.DeleteProductRestEndpointPageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productrestendpointpages
  .deleteProductRestEndpointPage({
    portalProductId: "some example string",
    productRestEndpointPageId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalProductId</code> | <code>string</code> | The portal product identifier. |
| <code>productRestEndpointPageId</code> | <code>string</code> | The product REST endpoint identifier. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productrestendpointpages.deleteProductRestEndpointPage(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Productrestendpointpages.DeleteProductRestEndpointPageError](src/resources/productrestendpointpages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productrestendpointpages.deleteProductRestEndpointPage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Productrestendpointpages.DeleteProductRestEndpointPageError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getProductRestEndpointPage(request: Productrestendpointpages.GetProductRestEndpointPageRequest, options?: RequestOptions): ApiPromise&lt;GetProductRestEndpointPageResponse, Productrestendpointpages.GetProductRestEndpointPageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a product REST endpoint page.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productrestendpointpages.getProductRestEndpointPage({
    portalProductId: "some example string",
    productRestEndpointPageId: "some example string",
  });
  // TODO: Handle 'response' of type GetProductRestEndpointPageResponse
} catch (err) {
  // TODO: Handle 'err' of type Productrestendpointpages.GetProductRestEndpointPageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productrestendpointpages
  .getProductRestEndpointPage({
    portalProductId: "some example string",
    productRestEndpointPageId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetProductRestEndpointPageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalProductId</code> | <code>string</code> | The portal product identifier. |
| <code>productRestEndpointPageId</code> | <code>string</code> | The product REST endpoint identifier. |
| <code>includeRawDisplayContent?</code> | <code>string</code> | The query parameter to include raw display content. |
| <code>resourceOwnerAccountId?</code> | <code>string</code> | The account ID of the resource owner of the portal product. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productrestendpointpages.getProductRestEndpointPage(request)`

- **OnSuccess**: <code>[GetProductRestEndpointPageResponse](src/models/get-product-rest-endpoint-page-response.ts)</code>
- **OnError**: throws <code>[Productrestendpointpages.GetProductRestEndpointPageError](src/resources/productrestendpointpages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productrestendpointpages.getProductRestEndpointPage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetProductRestEndpointPageResponse, Productrestendpointpages.GetProductRestEndpointPageError&gt;</code>, with `result.value` of type <code>[GetProductRestEndpointPageResponse](src/models/get-product-rest-endpoint-page-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProductRestEndpointPages(request: Productrestendpointpages.ListProductRestEndpointPagesRequest, options?: RequestOptions): ApiPromise&lt;ListProductRestEndpointPagesResponse, Productrestendpointpages.ListProductRestEndpointPagesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the product REST endpoint pages of a portal product.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productrestendpointpages.listProductRestEndpointPages({
    portalProductId: "some example string",
  });
  // TODO: Handle 'response' of type ListProductRestEndpointPagesResponse
} catch (err) {
  // TODO: Handle 'err' of type Productrestendpointpages.ListProductRestEndpointPagesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productrestendpointpages
  .listProductRestEndpointPages({ portalProductId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListProductRestEndpointPagesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalProductId</code> | <code>string</code> | The portal product identifier. |
| <code>maxResults?</code> | <code>string</code> | The maximum number of elements to be returned for this resource. |
| <code>nextToken?</code> | <code>string</code> | The next page of elements from this collection. Not valid for the last element of the collection. |
| <code>resourceOwnerAccountId?</code> | <code>string</code> | The account ID of the resource owner of the portal product. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productrestendpointpages.listProductRestEndpointPages(request)`

- **OnSuccess**: <code>[ListProductRestEndpointPagesResponse](src/models/list-product-rest-endpoint-pages-response.ts)</code>
- **OnError**: throws <code>[Productrestendpointpages.ListProductRestEndpointPagesError](src/resources/productrestendpointpages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productrestendpointpages.listProductRestEndpointPages(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListProductRestEndpointPagesResponse, Productrestendpointpages.ListProductRestEndpointPagesError&gt;</code>, with `result.value` of type <code>[ListProductRestEndpointPagesResponse](src/models/list-product-rest-endpoint-pages-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProductRestEndpointPage(request: Productrestendpointpages.UpdateProductRestEndpointPageRequest, options?: RequestOptions): ApiPromise&lt;UpdateProductRestEndpointPageResponse, Productrestendpointpages.UpdateProductRestEndpointPageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a product REST endpoint page.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productrestendpointpages.updateProductRestEndpointPage({
    portalProductId: "some example string",
    productRestEndpointPageId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateProductRestEndpointPageResponse
} catch (err) {
  // TODO: Handle 'err' of type Productrestendpointpages.UpdateProductRestEndpointPageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productrestendpointpages
  .updateProductRestEndpointPage({
    portalProductId: "some example string",
    productRestEndpointPageId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateProductRestEndpointPageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalProductId</code> | <code>string</code> | The portal product identifier. |
| <code>productRestEndpointPageId</code> | <code>string</code> | The product REST endpoint identifier. |
| <code>body?</code> | <code>[V2PortalproductsProductrestendpointpagesRequestUpdateProductRestEndpointPage](src/models/v2-portalproducts-productrestendpointpages-request-update-product-rest-endpoint-page.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productrestendpointpages.updateProductRestEndpointPage(request)`

- **OnSuccess**: <code>[UpdateProductRestEndpointPageResponse](src/models/update-product-rest-endpoint-page-response.ts)</code>
- **OnError**: throws <code>[Productrestendpointpages.UpdateProductRestEndpointPageError](src/resources/productrestendpointpages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productrestendpointpages.updateProductRestEndpointPage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateProductRestEndpointPageResponse, Productrestendpointpages.UpdateProductRestEndpointPageError&gt;</code>, with `result.value` of type <code>[UpdateProductRestEndpointPageResponse](src/models/update-product-rest-endpoint-page-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RequestValidatorsApi

> Source: [RequestValidatorsApi](src/resources/request-validators-api.ts)

<details>
<summary><code>createRequestValidator(request: RequestValidatorsApi.CreateRequestValidatorRequest, options?: RequestOptions): ApiPromise&lt;RequestValidator, RequestValidatorsApi.CreateRequestValidatorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a RequestValidator of a given RestApi.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.requestValidatorsApi.createRequestValidator({
    restApiId: "some example string",
  });
  // TODO: Handle 'response' of type RequestValidator
} catch (err) {
  // TODO: Handle 'err' of type RequestValidatorsApi.CreateRequestValidatorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.requestValidatorsApi
  .createRequestValidator({ restApiId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RequestValidator
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>body?</code> | <code>[RestapisRequestvalidatorsRequest](src/models/restapis-requestvalidators-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.requestValidatorsApi.createRequestValidator(request)`

- **OnSuccess**: <code>[RequestValidator](src/models/request-validator.ts)</code>
- **OnError**: throws <code>[RequestValidatorsApi.CreateRequestValidatorError](src/resources/request-validators-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.requestValidatorsApi.createRequestValidator(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RequestValidator, RequestValidatorsApi.CreateRequestValidatorError&gt;</code>, with `result.value` of type <code>[RequestValidator](src/models/request-validator.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRequestValidator(request: RequestValidatorsApi.DeleteRequestValidatorRequest, options?: RequestOptions): ApiPromise&lt;string, RequestValidatorsApi.DeleteRequestValidatorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a RequestValidator of a given RestApi.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.requestValidatorsApi.deleteRequestValidator({
    restApiId: "some example string",
    requestValidatorId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type RequestValidatorsApi.DeleteRequestValidatorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.requestValidatorsApi
  .deleteRequestValidator({ restApiId: "some example string", requestValidatorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>requestValidatorId</code> | <code>string</code> | The identifier of the RequestValidator to be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.requestValidatorsApi.deleteRequestValidator(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[RequestValidatorsApi.DeleteRequestValidatorError](src/resources/request-validators-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.requestValidatorsApi.deleteRequestValidator(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, RequestValidatorsApi.DeleteRequestValidatorError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRequestValidator(request: RequestValidatorsApi.GetRequestValidatorRequest, options?: RequestOptions): ApiPromise&lt;RequestValidator, RequestValidatorsApi.GetRequestValidatorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a RequestValidator of a given RestApi.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.requestValidatorsApi.getRequestValidator({
    restApiId: "some example string",
    requestValidatorId: "some example string",
  });
  // TODO: Handle 'response' of type RequestValidator
} catch (err) {
  // TODO: Handle 'err' of type RequestValidatorsApi.GetRequestValidatorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.requestValidatorsApi
  .getRequestValidator({ restApiId: "some example string", requestValidatorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RequestValidator
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>requestValidatorId</code> | <code>string</code> | The identifier of the RequestValidator to be retrieved. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.requestValidatorsApi.getRequestValidator(request)`

- **OnSuccess**: <code>[RequestValidator](src/models/request-validator.ts)</code>
- **OnError**: throws <code>[RequestValidatorsApi.GetRequestValidatorError](src/resources/request-validators-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.requestValidatorsApi.getRequestValidator(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RequestValidator, RequestValidatorsApi.GetRequestValidatorError&gt;</code>, with `result.value` of type <code>[RequestValidator](src/models/request-validator.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRequestValidators(request: RequestValidatorsApi.GetRequestValidatorsRequest, options?: RequestOptions): ApiPromise&lt;RequestValidators, RequestValidatorsApi.GetRequestValidatorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the RequestValidators collection of a given RestApi.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.requestValidatorsApi.getRequestValidators({
    restApiId: "some example string",
  });
  // TODO: Handle 'response' of type RequestValidators
} catch (err) {
  // TODO: Handle 'err' of type RequestValidatorsApi.GetRequestValidatorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.requestValidatorsApi
  .getRequestValidators({ restApiId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RequestValidators
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>position?</code> | <code>string</code> | The current pagination position in the paged result set. |
| <code>limit?</code> | <code>number</code> | The maximum number of returned results per page. The default value is 25 and the maximum value is 500. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.requestValidatorsApi.getRequestValidators(request)`

- **OnSuccess**: <code>[RequestValidators](src/models/request-validators.ts)</code>
- **OnError**: throws <code>[RequestValidatorsApi.GetRequestValidatorsError](src/resources/request-validators-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.requestValidatorsApi.getRequestValidators(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RequestValidators, RequestValidatorsApi.GetRequestValidatorsError&gt;</code>, with `result.value` of type <code>[RequestValidators](src/models/request-validators.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRequestValidator(request: RequestValidatorsApi.UpdateRequestValidatorRequest, options?: RequestOptions): ApiPromise&lt;RequestValidator, RequestValidatorsApi.UpdateRequestValidatorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a RequestValidator of a given RestApi.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.requestValidatorsApi.updateRequestValidator({
    restApiId: "some example string",
    requestValidatorId: "some example string",
  });
  // TODO: Handle 'response' of type RequestValidator
} catch (err) {
  // TODO: Handle 'err' of type RequestValidatorsApi.UpdateRequestValidatorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.requestValidatorsApi
  .updateRequestValidator({ restApiId: "some example string", requestValidatorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RequestValidator
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>requestValidatorId</code> | <code>string</code> | The identifier of RequestValidator to be updated. |
| <code>body?</code> | <code>[RestapisRequestvalidatorsRequestUpdateRequestValidator](src/models/restapis-requestvalidators-request-update-request-validator.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.requestValidatorsApi.updateRequestValidator(request)`

- **OnSuccess**: <code>[RequestValidator](src/models/request-validator.ts)</code>
- **OnError**: throws <code>[RequestValidatorsApi.UpdateRequestValidatorError](src/resources/request-validators-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.requestValidatorsApi.updateRequestValidator(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RequestValidator, RequestValidatorsApi.UpdateRequestValidatorError&gt;</code>, with `result.value` of type <code>[RequestValidator](src/models/request-validator.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ResourcesApi

> Source: [ResourcesApi](src/resources/resources-api.ts)

<details>
<summary><code>createResource(request: ResourcesApi.CreateResourceRequest, options?: RequestOptions): ApiPromise&lt;Resource, ResourcesApi.CreateResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Resource resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resourcesApi.createResource({
    restApiId: "some example string",
    parentId: "some example string",
  });
  // TODO: Handle 'response' of type Resource
} catch (err) {
  // TODO: Handle 'err' of type ResourcesApi.CreateResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourcesApi
  .createResource({ restApiId: "some example string", parentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Resource
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>parentId</code> | <code>string</code> | The parent resource's identifier. |
| <code>body?</code> | <code>[RestapisResourcesRequest](src/models/restapis-resources-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourcesApi.createResource(request)`

- **OnSuccess**: <code>[Resource](src/models/resource.ts)</code>
- **OnError**: throws <code>[ResourcesApi.CreateResourceError](src/resources/resources-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourcesApi.createResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Resource, ResourcesApi.CreateResourceError&gt;</code>, with `result.value` of type <code>[Resource](src/models/resource.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteResource(request: ResourcesApi.DeleteResourceRequest, options?: RequestOptions): ApiPromise&lt;string, ResourcesApi.DeleteResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Resource resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resourcesApi.deleteResource({
    restApiId: "some example string",
    resourceId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type ResourcesApi.DeleteResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourcesApi
  .deleteResource({ restApiId: "some example string", resourceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>resourceId</code> | <code>string</code> | The identifier of the Resource resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourcesApi.deleteResource(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[ResourcesApi.DeleteResourceError](src/resources/resources-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourcesApi.deleteResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, ResourcesApi.DeleteResourceError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getResource(request: ResourcesApi.GetResourceRequest, options?: RequestOptions): ApiPromise&lt;Resource, ResourcesApi.GetResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists information about a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resourcesApi.getResource({
    restApiId: "some example string",
    resourceId: "some example string",
  });
  // TODO: Handle 'response' of type Resource
} catch (err) {
  // TODO: Handle 'err' of type ResourcesApi.GetResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourcesApi
  .getResource({ restApiId: "some example string", resourceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Resource
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>resourceId</code> | <code>string</code> | The identifier for the Resource resource. |
| <code>embed?</code> | <code>string[]</code> | A query parameter to retrieve the specified resources embedded in the returned Resource representation in the response. This embed parameter value is a list of comma-separated strings. Currently, the request supports only retrieval of the embedded Method resources this way. The query parameter value must be a single-valued list and contain the "methods" string. For example, GET /restapis/{restapi_id}/resources/{resource_id}?embed=methods. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourcesApi.getResource(request)`

- **OnSuccess**: <code>[Resource](src/models/resource.ts)</code>
- **OnError**: throws <code>[ResourcesApi.GetResourceError](src/resources/resources-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourcesApi.getResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Resource, ResourcesApi.GetResourceError&gt;</code>, with `result.value` of type <code>[Resource](src/models/resource.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getResources(request: ResourcesApi.GetResourcesRequest, options?: RequestOptions): ApiPromise&lt;Resources, ResourcesApi.GetResourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists information about a collection of Resource resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resourcesApi.getResources({ restApiId: "some example string" });
  // TODO: Handle 'response' of type Resources
} catch (err) {
  // TODO: Handle 'err' of type ResourcesApi.GetResourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourcesApi.getResources({ restApiId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Resources
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>position?</code> | <code>string</code> | The current pagination position in the paged result set. |
| <code>limit?</code> | <code>number</code> | The maximum number of returned results per page. The default value is 25 and the maximum value is 500. |
| <code>embed?</code> | <code>string[]</code> | A query parameter used to retrieve the specified resources embedded in the returned Resources resource in the response. This embed parameter value is a list of comma-separated strings. Currently, the request supports only retrieval of the embedded Method resources this way. The query parameter value must be a single-valued list and contain the "methods" string. For example, GET /restapis/{restapi_id}/resources?embed=methods. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourcesApi.getResources(request)`

- **OnSuccess**: <code>[Resources](src/models/resources.ts)</code>
- **OnError**: throws <code>[ResourcesApi.GetResourcesError](src/resources/resources-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourcesApi.getResources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Resources, ResourcesApi.GetResourcesError&gt;</code>, with `result.value` of type <code>[Resources](src/models/resources.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateResource(request: ResourcesApi.UpdateResourceRequest, options?: RequestOptions): ApiPromise&lt;Resource, ResourcesApi.UpdateResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes information about a Resource resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resourcesApi.updateResource({
    restApiId: "some example string",
    resourceId: "some example string",
  });
  // TODO: Handle 'response' of type Resource
} catch (err) {
  // TODO: Handle 'err' of type ResourcesApi.UpdateResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourcesApi
  .updateResource({ restApiId: "some example string", resourceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Resource
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>resourceId</code> | <code>string</code> | The identifier of the Resource resource. |
| <code>body?</code> | <code>[RestapisResourcesRequestUpdateResource](src/models/restapis-resources-request-update-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourcesApi.updateResource(request)`

- **OnSuccess**: <code>[Resource](src/models/resource.ts)</code>
- **OnError**: throws <code>[ResourcesApi.UpdateResourceError](src/resources/resources-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourcesApi.updateResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Resource, ResourcesApi.UpdateResourceError&gt;</code>, with `result.value` of type <code>[Resource](src/models/resource.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Responses

> Source: [Responses](src/resources/responses.ts)

<details>
<summary><code>deleteMethodResponse(request: Responses.DeleteMethodResponseRequest, options?: RequestOptions): ApiPromise&lt;string, Responses.DeleteMethodResponseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an existing MethodResponse resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.responses.deleteMethodResponse({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
    statusCode: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Responses.DeleteMethodResponseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.responses
  .deleteMethodResponse({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
    statusCode: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>resourceId</code> | <code>string</code> | The Resource identifier for the MethodResponse resource. |
| <code>httpMethod</code> | <code>string</code> | The HTTP verb of the Method resource. |
| <code>statusCode</code> | <code>string</code> | The status code identifier for the MethodResponse resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.responses.deleteMethodResponse(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Responses.DeleteMethodResponseError](src/resources/responses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.responses.deleteMethodResponse(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Responses.DeleteMethodResponseError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMethodResponse(request: Responses.GetMethodResponseRequest, options?: RequestOptions): ApiPromise&lt;MethodResponse, Responses.GetMethodResponseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a MethodResponse resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.responses.getMethodResponse({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
    statusCode: "some example string",
  });
  // TODO: Handle 'response' of type MethodResponse
} catch (err) {
  // TODO: Handle 'err' of type Responses.GetMethodResponseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.responses
  .getMethodResponse({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
    statusCode: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MethodResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>resourceId</code> | <code>string</code> | The Resource identifier for the MethodResponse resource. |
| <code>httpMethod</code> | <code>string</code> | The HTTP verb of the Method resource. |
| <code>statusCode</code> | <code>string</code> | The status code for the MethodResponse resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.responses.getMethodResponse(request)`

- **OnSuccess**: <code>[MethodResponse](src/models/method-response.ts)</code>
- **OnError**: throws <code>[Responses.GetMethodResponseError](src/resources/responses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.responses.getMethodResponse(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MethodResponse, Responses.GetMethodResponseError&gt;</code>, with `result.value` of type <code>[MethodResponse](src/models/method-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putMethodResponse(request: Responses.PutMethodResponseRequest, options?: RequestOptions): ApiPromise&lt;MethodResponse, Responses.PutMethodResponseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a MethodResponse to an existing Method resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.responses.putMethodResponse({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
    statusCode: "some example string",
  });
  // TODO: Handle 'response' of type MethodResponse
} catch (err) {
  // TODO: Handle 'err' of type Responses.PutMethodResponseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.responses
  .putMethodResponse({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
    statusCode: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MethodResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>resourceId</code> | <code>string</code> | The Resource identifier for the Method resource. |
| <code>httpMethod</code> | <code>string</code> | The HTTP verb of the Method resource. |
| <code>statusCode</code> | <code>string</code> | The method response's status code. |
| <code>body?</code> | <code>[RestapisResourcesMethodsHttpMethodResponsesStatusCodeRequest](src/models/restapis-resources-methods-http-method-responses-status-code-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.responses.putMethodResponse(request)`

- **OnSuccess**: <code>[MethodResponse](src/models/method-response.ts)</code>
- **OnError**: throws <code>[Responses.PutMethodResponseError](src/resources/responses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.responses.putMethodResponse(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MethodResponse, Responses.PutMethodResponseError&gt;</code>, with `result.value` of type <code>[MethodResponse](src/models/method-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMethodResponse(request: Responses.UpdateMethodResponseRequest, options?: RequestOptions): ApiPromise&lt;MethodResponse, Responses.UpdateMethodResponseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing MethodResponse resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.responses.updateMethodResponse({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
    statusCode: "some example string",
  });
  // TODO: Handle 'response' of type MethodResponse
} catch (err) {
  // TODO: Handle 'err' of type Responses.UpdateMethodResponseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.responses
  .updateMethodResponse({
    restApiId: "some example string",
    resourceId: "some example string",
    httpMethod: "some example string",
    statusCode: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MethodResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>resourceId</code> | <code>string</code> | The Resource identifier for the MethodResponse resource. |
| <code>httpMethod</code> | <code>string</code> | The HTTP verb of the Method resource. |
| <code>statusCode</code> | <code>string</code> | The status code for the MethodResponse resource. |
| <code>body?</code> | <code>[RestapisResourcesMethodsHttpMethodResponsesStatusCodeRequestUpdateMethodResponse](src/models/restapis-resources-methods-http-method-responses-status-code-request-update-method-response.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.responses.updateMethodResponse(request)`

- **OnSuccess**: <code>[MethodResponse](src/models/method-response.ts)</code>
- **OnError**: throws <code>[Responses.UpdateMethodResponseError](src/resources/responses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.responses.updateMethodResponse(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MethodResponse, Responses.UpdateMethodResponseError&gt;</code>, with `result.value` of type <code>[MethodResponse](src/models/method-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RestApisApi

> Source: [RestApisApi](src/resources/rest-apis-api.ts)

<details>
<summary><code>createRestApi(request?: RestApisApi.CreateRestApiRequest, options?: RequestOptions): ApiPromise&lt;RestApi, RestApisApi.CreateRestApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new RestApi resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.restApisApi.createRestApi();
  // TODO: Handle 'response' of type RestApi
} catch (err) {
  // TODO: Handle 'err' of type RestApisApi.CreateRestApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.restApisApi.createRestApi().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RestApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RestapisRequest](src/models/restapis-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.restApisApi.createRestApi(request)`

- **OnSuccess**: <code>[RestApi](src/models/rest-api.ts)</code>
- **OnError**: throws <code>[RestApisApi.CreateRestApiError](src/resources/rest-apis-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.restApisApi.createRestApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RestApi, RestApisApi.CreateRestApiError&gt;</code>, with `result.value` of type <code>[RestApi](src/models/rest-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRestApi(request: RestApisApi.DeleteRestApiRequest, options?: RequestOptions): ApiPromise&lt;string, RestApisApi.DeleteRestApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.restApisApi.deleteRestApi({ restApiId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type RestApisApi.DeleteRestApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.restApisApi.deleteRestApi({ restApiId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.restApisApi.deleteRestApi(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[RestApisApi.DeleteRestApiError](src/resources/rest-apis-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.restApisApi.deleteRestApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, RestApisApi.DeleteRestApiError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRestApi(request: RestApisApi.GetRestApiRequest, options?: RequestOptions): ApiPromise&lt;RestApi, RestApisApi.GetRestApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the RestApi resource in the collection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.restApisApi.getRestApi({ restApiId: "some example string" });
  // TODO: Handle 'response' of type RestApi
} catch (err) {
  // TODO: Handle 'err' of type RestApisApi.GetRestApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.restApisApi.getRestApi({ restApiId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RestApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.restApisApi.getRestApi(request)`

- **OnSuccess**: <code>[RestApi](src/models/rest-api.ts)</code>
- **OnError**: throws <code>[RestApisApi.GetRestApiError](src/resources/rest-apis-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.restApisApi.getRestApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RestApi, RestApisApi.GetRestApiError&gt;</code>, with `result.value` of type <code>[RestApi](src/models/rest-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRestApis(request?: RestApisApi.GetRestApisRequest, options?: RequestOptions): ApiPromise&lt;RestApis, RestApisApi.GetRestApisError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the RestApis resources for your collection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.restApisApi.getRestApis();
  // TODO: Handle 'response' of type RestApis
} catch (err) {
  // TODO: Handle 'err' of type RestApisApi.GetRestApisError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.restApisApi.getRestApis().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RestApis
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>position?</code> | <code>string</code> | The current pagination position in the paged result set. |
| <code>limit?</code> | <code>number</code> | The maximum number of returned results per page. The default value is 25 and the maximum value is 500. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.restApisApi.getRestApis(request)`

- **OnSuccess**: <code>[RestApis](src/models/rest-apis.ts)</code>
- **OnError**: throws <code>[RestApisApi.GetRestApisError](src/resources/rest-apis-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.restApisApi.getRestApis(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RestApis, RestApisApi.GetRestApisError&gt;</code>, with `result.value` of type <code>[RestApis](src/models/rest-apis.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>importRestApi(request?: RestApisApi.ImportRestApiRequest, options?: RequestOptions): ApiPromise&lt;RestApi, RestApisApi.ImportRestApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A feature of the API Gateway control service for creating a new API from an external API definition file.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.restApisApi.importRestApi();
  // TODO: Handle 'response' of type RestApi
} catch (err) {
  // TODO: Handle 'err' of type RestApisApi.ImportRestApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.restApisApi.importRestApi().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RestApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>failonwarnings?</code> | <code>boolean</code> | A query parameter to indicate whether to rollback the API creation (true) or not (false) when a warning is encountered. The default value is false. |
| <code>body?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.restApisApi.importRestApi(request)`

- **OnSuccess**: <code>[RestApi](src/models/rest-api.ts)</code>
- **OnError**: throws <code>[RestApisApi.ImportRestApiError](src/resources/rest-apis-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.restApisApi.importRestApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RestApi, RestApisApi.ImportRestApiError&gt;</code>, with `result.value` of type <code>[RestApi](src/models/rest-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putRestApi(request: RestApisApi.PutRestApiRequest, options?: RequestOptions): ApiPromise&lt;RestApi, RestApisApi.PutRestApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A feature of the API Gateway control service for updating an existing API with an input of external API definitions. The update can take the form of merging the supplied definition into the existing API or overwriting the existing API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.restApisApi.putRestApi({ restApiId: "some example string" });
  // TODO: Handle 'response' of type RestApi
} catch (err) {
  // TODO: Handle 'err' of type RestApisApi.PutRestApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.restApisApi.putRestApi({ restApiId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RestApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>mode?</code> | <code>[Mode](src/models/mode.ts)</code> | The mode query parameter to specify the update mode. Valid values are "merge" and "overwrite". By default, the update mode is "merge". |
| <code>failonwarnings?</code> | <code>boolean</code> | A query parameter to indicate whether to rollback the API update (true) or not (false) when a warning is encountered. The default value is false. |
| <code>body?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.restApisApi.putRestApi(request)`

- **OnSuccess**: <code>[RestApi](src/models/rest-api.ts)</code>
- **OnError**: throws <code>[RestApisApi.PutRestApiError](src/resources/rest-apis-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.restApisApi.putRestApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RestApi, RestApisApi.PutRestApiError&gt;</code>, with `result.value` of type <code>[RestApi](src/models/rest-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRestApi(request: RestApisApi.UpdateRestApiRequest, options?: RequestOptions): ApiPromise&lt;RestApi, RestApisApi.UpdateRestApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes information about the specified API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.restApisApi.updateRestApi({ restApiId: "some example string" });
  // TODO: Handle 'response' of type RestApi
} catch (err) {
  // TODO: Handle 'err' of type RestApisApi.UpdateRestApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.restApisApi.updateRestApi({ restApiId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RestApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>body?</code> | <code>[RestapisRequestUpdateRestApi](src/models/restapis-request-update-rest-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.restApisApi.updateRestApi(request)`

- **OnSuccess**: <code>[RestApi](src/models/rest-api.ts)</code>
- **OnError**: throws <code>[RestApisApi.UpdateRestApiError](src/resources/rest-apis-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.restApisApi.updateRestApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RestApi, RestApisApi.UpdateRestApiError&gt;</code>, with `result.value` of type <code>[RestApi](src/models/rest-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Routeresponses

> Source: [Routeresponses](src/resources/routeresponses.ts)

<details>
<summary><code>createRouteResponse(request: Routeresponses.CreateRouteResponseRequest, options?: RequestOptions): ApiPromise&lt;CreateRouteResponseResponse, Routeresponses.CreateRouteResponseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a RouteResponse for a Route.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routeresponses.createRouteResponse({
    apiId: "some example string",
    routeId: "some example string",
  });
  // TODO: Handle 'response' of type CreateRouteResponseResponse
} catch (err) {
  // TODO: Handle 'err' of type Routeresponses.CreateRouteResponseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routeresponses
  .createRouteResponse({ apiId: "some example string", routeId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateRouteResponseResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>routeId</code> | <code>string</code> | The route ID. |
| <code>body?</code> | <code>[V2ApisRoutesRouteresponsesRequest](src/models/v2-apis-routes-routeresponses-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routeresponses.createRouteResponse(request)`

- **OnSuccess**: <code>[CreateRouteResponseResponse](src/models/create-route-response-response.ts)</code>
- **OnError**: throws <code>[Routeresponses.CreateRouteResponseError](src/resources/routeresponses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routeresponses.createRouteResponse(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateRouteResponseResponse, Routeresponses.CreateRouteResponseError&gt;</code>, with `result.value` of type <code>[CreateRouteResponseResponse](src/models/create-route-response-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRouteResponse(request: Routeresponses.DeleteRouteResponseRequest, options?: RequestOptions): ApiPromise&lt;string, Routeresponses.DeleteRouteResponseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a RouteResponse.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routeresponses.deleteRouteResponse({
    apiId: "some example string",
    routeId: "some example string",
    routeResponseId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Routeresponses.DeleteRouteResponseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routeresponses
  .deleteRouteResponse({
    apiId: "some example string",
    routeId: "some example string",
    routeResponseId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>routeId</code> | <code>string</code> | The route ID. |
| <code>routeResponseId</code> | <code>string</code> | The route response ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routeresponses.deleteRouteResponse(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Routeresponses.DeleteRouteResponseError](src/resources/routeresponses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routeresponses.deleteRouteResponse(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Routeresponses.DeleteRouteResponseError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRouteResponse(request: Routeresponses.GetRouteResponseRequest, options?: RequestOptions): ApiPromise&lt;GetRouteResponseResponse, Routeresponses.GetRouteResponseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a RouteResponse.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routeresponses.getRouteResponse({
    apiId: "some example string",
    routeId: "some example string",
    routeResponseId: "some example string",
  });
  // TODO: Handle 'response' of type GetRouteResponseResponse
} catch (err) {
  // TODO: Handle 'err' of type Routeresponses.GetRouteResponseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routeresponses
  .getRouteResponse({
    apiId: "some example string",
    routeId: "some example string",
    routeResponseId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRouteResponseResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>routeId</code> | <code>string</code> | The route ID. |
| <code>routeResponseId</code> | <code>string</code> | The route response ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routeresponses.getRouteResponse(request)`

- **OnSuccess**: <code>[GetRouteResponseResponse](src/models/get-route-response-response.ts)</code>
- **OnError**: throws <code>[Routeresponses.GetRouteResponseError](src/resources/routeresponses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routeresponses.getRouteResponse(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRouteResponseResponse, Routeresponses.GetRouteResponseError&gt;</code>, with `result.value` of type <code>[GetRouteResponseResponse](src/models/get-route-response-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRouteResponses(request: Routeresponses.GetRouteResponsesRequest, options?: RequestOptions): ApiPromise&lt;GetRouteResponsesResponse, Routeresponses.GetRouteResponsesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the RouteResponses for a Route.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routeresponses.getRouteResponses({
    apiId: "some example string",
    routeId: "some example string",
  });
  // TODO: Handle 'response' of type GetRouteResponsesResponse
} catch (err) {
  // TODO: Handle 'err' of type Routeresponses.GetRouteResponsesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routeresponses
  .getRouteResponses({ apiId: "some example string", routeId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRouteResponsesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>routeId</code> | <code>string</code> | The route ID. |
| <code>maxResults?</code> | <code>string</code> | The maximum number of elements to be returned for this resource. |
| <code>nextToken?</code> | <code>string</code> | The next page of elements from this collection. Not valid for the last element of the collection. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routeresponses.getRouteResponses(request)`

- **OnSuccess**: <code>[GetRouteResponsesResponse](src/models/get-route-responses-response.ts)</code>
- **OnError**: throws <code>[Routeresponses.GetRouteResponsesError](src/resources/routeresponses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routeresponses.getRouteResponses(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRouteResponsesResponse, Routeresponses.GetRouteResponsesError&gt;</code>, with `result.value` of type <code>[GetRouteResponsesResponse](src/models/get-route-responses-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRouteResponse(request: Routeresponses.UpdateRouteResponseRequest, options?: RequestOptions): ApiPromise&lt;UpdateRouteResponseResponse, Routeresponses.UpdateRouteResponseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a RouteResponse.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routeresponses.updateRouteResponse({
    apiId: "some example string",
    routeId: "some example string",
    routeResponseId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateRouteResponseResponse
} catch (err) {
  // TODO: Handle 'err' of type Routeresponses.UpdateRouteResponseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routeresponses
  .updateRouteResponse({
    apiId: "some example string",
    routeId: "some example string",
    routeResponseId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateRouteResponseResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>routeId</code> | <code>string</code> | The route ID. |
| <code>routeResponseId</code> | <code>string</code> | The route response ID. |
| <code>body?</code> | <code>[V2ApisRoutesRouteresponsesRouteResponseIdRequest](src/models/v2-apis-routes-routeresponses-route-response-id-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routeresponses.updateRouteResponse(request)`

- **OnSuccess**: <code>[UpdateRouteResponseResponse](src/models/update-route-response-response.ts)</code>
- **OnError**: throws <code>[Routeresponses.UpdateRouteResponseError](src/resources/routeresponses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routeresponses.updateRouteResponse(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateRouteResponseResponse, Routeresponses.UpdateRouteResponseError&gt;</code>, with `result.value` of type <code>[UpdateRouteResponseResponse](src/models/update-route-response-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Routes

> Source: [Routes](src/resources/routes.ts)

<details>
<summary><code>createRoute(request: Routes.CreateRouteRequest, options?: RequestOptions): ApiPromise&lt;CreateRouteResult, Routes.CreateRouteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Route for an API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routes.createRoute({ apiId: "some example string" });
  // TODO: Handle 'response' of type CreateRouteResult
} catch (err) {
  // TODO: Handle 'err' of type Routes.CreateRouteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routes.createRoute({ apiId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateRouteResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>body?</code> | <code>[V2ApisRoutesRequest](src/models/v2-apis-routes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routes.createRoute(request)`

- **OnSuccess**: <code>[CreateRouteResult](src/models/create-route-result.ts)</code>
- **OnError**: throws <code>[Routes.CreateRouteError](src/resources/routes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routes.createRoute(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateRouteResult, Routes.CreateRouteError&gt;</code>, with `result.value` of type <code>[CreateRouteResult](src/models/create-route-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRoute(request: Routes.DeleteRouteRequest, options?: RequestOptions): ApiPromise&lt;string, Routes.DeleteRouteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Route.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routes.deleteRoute({
    apiId: "some example string",
    routeId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Routes.DeleteRouteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routes
  .deleteRoute({ apiId: "some example string", routeId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>routeId</code> | <code>string</code> | The route ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routes.deleteRoute(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Routes.DeleteRouteError](src/resources/routes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routes.deleteRoute(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Routes.DeleteRouteError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRoute(request: Routes.GetRouteRequest, options?: RequestOptions): ApiPromise&lt;GetRouteResult, Routes.GetRouteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a Route.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routes.getRoute({
    apiId: "some example string",
    routeId: "some example string",
  });
  // TODO: Handle 'response' of type GetRouteResult
} catch (err) {
  // TODO: Handle 'err' of type Routes.GetRouteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routes
  .getRoute({ apiId: "some example string", routeId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRouteResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>routeId</code> | <code>string</code> | The route ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routes.getRoute(request)`

- **OnSuccess**: <code>[GetRouteResult](src/models/get-route-result.ts)</code>
- **OnError**: throws <code>[Routes.GetRouteError](src/resources/routes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routes.getRoute(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRouteResult, Routes.GetRouteError&gt;</code>, with `result.value` of type <code>[GetRouteResult](src/models/get-route-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRoutes(request: Routes.GetRoutesRequest, options?: RequestOptions): ApiPromise&lt;GetRoutesResponse, Routes.GetRoutesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the Routes for an API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routes.getRoutes({ apiId: "some example string" });
  // TODO: Handle 'response' of type GetRoutesResponse
} catch (err) {
  // TODO: Handle 'err' of type Routes.GetRoutesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routes.getRoutes({ apiId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRoutesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>maxResults?</code> | <code>string</code> | The maximum number of elements to be returned for this resource. |
| <code>nextToken?</code> | <code>string</code> | The next page of elements from this collection. Not valid for the last element of the collection. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routes.getRoutes(request)`

- **OnSuccess**: <code>[GetRoutesResponse](src/models/get-routes-response.ts)</code>
- **OnError**: throws <code>[Routes.GetRoutesError](src/resources/routes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routes.getRoutes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRoutesResponse, Routes.GetRoutesError&gt;</code>, with `result.value` of type <code>[GetRoutesResponse](src/models/get-routes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRoute(request: Routes.UpdateRouteRequest, options?: RequestOptions): ApiPromise&lt;UpdateRouteResult, Routes.UpdateRouteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a Route.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routes.updateRoute({
    apiId: "some example string",
    routeId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateRouteResult
} catch (err) {
  // TODO: Handle 'err' of type Routes.UpdateRouteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routes
  .updateRoute({ apiId: "some example string", routeId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateRouteResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>routeId</code> | <code>string</code> | The route ID. |
| <code>body?</code> | <code>[V2ApisRoutesRequestUpdateRoute](src/models/v2-apis-routes-request-update-route.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routes.updateRoute(request)`

- **OnSuccess**: <code>[UpdateRouteResult](src/models/update-route-result.ts)</code>
- **OnError**: throws <code>[Routes.UpdateRouteError](src/resources/routes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routes.updateRoute(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateRouteResult, Routes.UpdateRouteError&gt;</code>, with `result.value` of type <code>[UpdateRouteResult](src/models/update-route-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Routingrules

> Source: [Routingrules](src/resources/routingrules.ts)

<details>
<summary><code>createRoutingRule(request: Routingrules.CreateRoutingRuleRequest, options?: RequestOptions): ApiPromise&lt;CreateRoutingRuleResponse, Routingrules.CreateRoutingRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a RoutingRule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routingrules.createRoutingRule({ domainName: "some example string" });
  // TODO: Handle 'response' of type CreateRoutingRuleResponse
} catch (err) {
  // TODO: Handle 'err' of type Routingrules.CreateRoutingRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routingrules
  .createRoutingRule({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateRoutingRuleResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The domain name. |
| <code>domainNameId?</code> | <code>string</code> | The domain name ID. |
| <code>body?</code> | <code>[V2DomainnamesRoutingrulesRequest](src/models/v2-domainnames-routingrules-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routingrules.createRoutingRule(request)`

- **OnSuccess**: <code>[CreateRoutingRuleResponse](src/models/create-routing-rule-response.ts)</code>
- **OnError**: throws <code>[Routingrules.CreateRoutingRuleError](src/resources/routingrules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routingrules.createRoutingRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateRoutingRuleResponse, Routingrules.CreateRoutingRuleError&gt;</code>, with `result.value` of type <code>[CreateRoutingRuleResponse](src/models/create-routing-rule-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRoutingRule(request: Routingrules.DeleteRoutingRuleRequest, options?: RequestOptions): ApiPromise&lt;string, Routingrules.DeleteRoutingRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a routing rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routingrules.deleteRoutingRule({
    domainName: "some example string",
    routingRuleId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Routingrules.DeleteRoutingRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routingrules
  .deleteRoutingRule({ domainName: "some example string", routingRuleId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The domain name. |
| <code>routingRuleId</code> | <code>string</code> | The routing rule ID. |
| <code>domainNameId?</code> | <code>string</code> | The domain name ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routingrules.deleteRoutingRule(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Routingrules.DeleteRoutingRuleError](src/resources/routingrules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routingrules.deleteRoutingRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Routingrules.DeleteRoutingRuleError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRoutingRule(request: Routingrules.GetRoutingRuleRequest, options?: RequestOptions): ApiPromise&lt;GetRoutingRuleResponse, Routingrules.GetRoutingRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a routing rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routingrules.getRoutingRule({
    domainName: "some example string",
    routingRuleId: "some example string",
  });
  // TODO: Handle 'response' of type GetRoutingRuleResponse
} catch (err) {
  // TODO: Handle 'err' of type Routingrules.GetRoutingRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routingrules
  .getRoutingRule({ domainName: "some example string", routingRuleId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRoutingRuleResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The domain name. |
| <code>routingRuleId</code> | <code>string</code> | The routing rule ID. |
| <code>domainNameId?</code> | <code>string</code> | The domain name ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routingrules.getRoutingRule(request)`

- **OnSuccess**: <code>[GetRoutingRuleResponse](src/models/get-routing-rule-response.ts)</code>
- **OnError**: throws <code>[Routingrules.GetRoutingRuleError](src/resources/routingrules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routingrules.getRoutingRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRoutingRuleResponse, Routingrules.GetRoutingRuleError&gt;</code>, with `result.value` of type <code>[GetRoutingRuleResponse](src/models/get-routing-rule-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRoutingRules(request: Routingrules.ListRoutingRulesRequest, options?: RequestOptions): ApiPromise&lt;ListRoutingRulesResponse, Routingrules.ListRoutingRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists routing rules.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routingrules.listRoutingRules({ domainName: "some example string" });
  // TODO: Handle 'response' of type ListRoutingRulesResponse
} catch (err) {
  // TODO: Handle 'err' of type Routingrules.ListRoutingRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routingrules
  .listRoutingRules({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRoutingRulesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The domain name. |
| <code>domainNameId?</code> | <code>string</code> | The domain name ID. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of elements to be returned for this resource. |
| <code>nextToken?</code> | <code>string</code> | The next page of elements from this collection. Not valid for the last element of the collection. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routingrules.listRoutingRules(request)`

- **OnSuccess**: <code>[ListRoutingRulesResponse](src/models/list-routing-rules-response.ts)</code>
- **OnError**: throws <code>[Routingrules.ListRoutingRulesError](src/resources/routingrules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routingrules.listRoutingRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRoutingRulesResponse, Routingrules.ListRoutingRulesError&gt;</code>, with `result.value` of type <code>[ListRoutingRulesResponse](src/models/list-routing-rules-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putRoutingRule(request: Routingrules.PutRoutingRuleRequest, options?: RequestOptions): ApiPromise&lt;PutRoutingRuleResponse, Routingrules.PutRoutingRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a routing rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.routingrules.putRoutingRule({
    domainName: "some example string",
    routingRuleId: "some example string",
  });
  // TODO: Handle 'response' of type PutRoutingRuleResponse
} catch (err) {
  // TODO: Handle 'err' of type Routingrules.PutRoutingRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.routingrules
  .putRoutingRule({ domainName: "some example string", routingRuleId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutRoutingRuleResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The domain name. |
| <code>routingRuleId</code> | <code>string</code> | The routing rule ID. |
| <code>domainNameId?</code> | <code>string</code> | The domain name ID. |
| <code>body?</code> | <code>[V2DomainnamesRoutingrulesRequestPutRoutingRule](src/models/v2-domainnames-routingrules-request-put-routing-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.routingrules.putRoutingRule(request)`

- **OnSuccess**: <code>[PutRoutingRuleResponse](src/models/put-routing-rule-response.ts)</code>
- **OnError**: throws <code>[Routingrules.PutRoutingRuleError](src/resources/routingrules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.routingrules.putRoutingRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutRoutingRuleResponse, Routingrules.PutRoutingRuleError&gt;</code>, with `result.value` of type <code>[PutRoutingRuleResponse](src/models/put-routing-rule-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Sharingpolicy

> Source: [Sharingpolicy](src/resources/sharingpolicy.ts)

<details>
<summary><code>deletePortalProductSharingPolicy(request: Sharingpolicy.DeletePortalProductSharingPolicyRequest, options?: RequestOptions): ApiPromise&lt;string, Sharingpolicy.DeletePortalProductSharingPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the sharing policy for a portal product.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sharingpolicy.deletePortalProductSharingPolicy({
    portalProductId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Sharingpolicy.DeletePortalProductSharingPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sharingpolicy
  .deletePortalProductSharingPolicy({ portalProductId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalProductId</code> | <code>string</code> | The portal product identifier. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sharingpolicy.deletePortalProductSharingPolicy(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Sharingpolicy.DeletePortalProductSharingPolicyError](src/resources/sharingpolicy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sharingpolicy.deletePortalProductSharingPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Sharingpolicy.DeletePortalProductSharingPolicyError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPortalProductSharingPolicy(request: Sharingpolicy.GetPortalProductSharingPolicyRequest, options?: RequestOptions): ApiPromise&lt;GetPortalProductSharingPolicyResponse, Sharingpolicy.GetPortalProductSharingPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the sharing policy for a portal product.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sharingpolicy.getPortalProductSharingPolicy({
    portalProductId: "some example string",
  });
  // TODO: Handle 'response' of type GetPortalProductSharingPolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Sharingpolicy.GetPortalProductSharingPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sharingpolicy
  .getPortalProductSharingPolicy({ portalProductId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPortalProductSharingPolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalProductId</code> | <code>string</code> | The portal product identifier. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sharingpolicy.getPortalProductSharingPolicy(request)`

- **OnSuccess**: <code>[GetPortalProductSharingPolicyResponse](src/models/get-portal-product-sharing-policy-response.ts)</code>
- **OnError**: throws <code>[Sharingpolicy.GetPortalProductSharingPolicyError](src/resources/sharingpolicy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sharingpolicy.getPortalProductSharingPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPortalProductSharingPolicyResponse, Sharingpolicy.GetPortalProductSharingPolicyError&gt;</code>, with `result.value` of type <code>[GetPortalProductSharingPolicyResponse](src/models/get-portal-product-sharing-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putPortalProductSharingPolicy(request: Sharingpolicy.PutPortalProductSharingPolicyRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Sharingpolicy.PutPortalProductSharingPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the sharing policy for a portal product.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sharingpolicy.putPortalProductSharingPolicy({
    portalProductId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Sharingpolicy.PutPortalProductSharingPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sharingpolicy
  .putPortalProductSharingPolicy({ portalProductId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalProductId</code> | <code>string</code> | The portal product identifier. |
| <code>body?</code> | <code>[V2PortalproductsSharingpolicyRequest](src/models/v2-portalproducts-sharingpolicy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sharingpolicy.putPortalProductSharingPolicy(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Sharingpolicy.PutPortalProductSharingPolicyError](src/resources/sharingpolicy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sharingpolicy.putPortalProductSharingPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Sharingpolicy.PutPortalProductSharingPolicyError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## StagesApi

> Source: [StagesApi](src/resources/stages-api.ts)

<details>
<summary><code>createStage(request: StagesApi.CreateStageRequest, options?: RequestOptions): ApiPromise&lt;Stage, StagesApi.CreateStageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new Stage resource that references a pre-existing Deployment for the API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.stagesApi.createStage({ restApiId: "some example string" });
  // TODO: Handle 'response' of type Stage
} catch (err) {
  // TODO: Handle 'err' of type StagesApi.CreateStageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stagesApi.createStage({ restApiId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Stage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>body?</code> | <code>[RestapisStagesRequest](src/models/restapis-stages-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stagesApi.createStage(request)`

- **OnSuccess**: <code>[Stage](src/models/stage.ts)</code>
- **OnError**: throws <code>[StagesApi.CreateStageError](src/resources/stages-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stagesApi.createStage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Stage, StagesApi.CreateStageError&gt;</code>, with `result.value` of type <code>[Stage](src/models/stage.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createStageAmazonApiGatewayStagesApi(request: StagesApi.CreateStageAmazonApiGatewayStagesApiRequest, options?: RequestOptions): ApiPromise&lt;CreateStageResponse, StagesApi.CreateStageAmazonApiGatewayStagesApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Stage for an API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.stagesApi.createStageAmazonApiGatewayStagesApi({
    apiId: "some example string",
  });
  // TODO: Handle 'response' of type CreateStageResponse
} catch (err) {
  // TODO: Handle 'err' of type StagesApi.CreateStageAmazonApiGatewayStagesApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stagesApi
  .createStageAmazonApiGatewayStagesApi({ apiId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateStageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>body?</code> | <code>[V2ApisStagesRequest](src/models/v2-apis-stages-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stagesApi.createStageAmazonApiGatewayStagesApi(request)`

- **OnSuccess**: <code>[CreateStageResponse](src/models/create-stage-response.ts)</code>
- **OnError**: throws <code>[StagesApi.CreateStageAmazonApiGatewayStagesApiError](src/resources/stages-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stagesApi.createStageAmazonApiGatewayStagesApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateStageResponse, StagesApi.CreateStageAmazonApiGatewayStagesApiError&gt;</code>, with `result.value` of type <code>[CreateStageResponse](src/models/create-stage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteStage(request: StagesApi.DeleteStageRequest, options?: RequestOptions): ApiPromise&lt;string, StagesApi.DeleteStageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Stage resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.stagesApi.deleteStage({
    restApiId: "some example string",
    stageName: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type StagesApi.DeleteStageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stagesApi
  .deleteStage({ restApiId: "some example string", stageName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>stageName</code> | <code>string</code> | The name of the Stage resource to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stagesApi.deleteStage(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[StagesApi.DeleteStageError](src/resources/stages-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stagesApi.deleteStage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, StagesApi.DeleteStageError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteStageAmazonApiGatewayStagesApi(request: StagesApi.DeleteStageAmazonApiGatewayStagesApiRequest, options?: RequestOptions): ApiPromise&lt;string, StagesApi.DeleteStageAmazonApiGatewayStagesApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Stage.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.stagesApi.deleteStageAmazonApiGatewayStagesApi({
    apiId: "some example string",
    stageName: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type StagesApi.DeleteStageAmazonApiGatewayStagesApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stagesApi
  .deleteStageAmazonApiGatewayStagesApi({ apiId: "some example string", stageName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>stageName</code> | <code>string</code> | The stage name. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stagesApi.deleteStageAmazonApiGatewayStagesApi(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[StagesApi.DeleteStageAmazonApiGatewayStagesApiError](src/resources/stages-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stagesApi.deleteStageAmazonApiGatewayStagesApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, StagesApi.DeleteStageAmazonApiGatewayStagesApiError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStage(request: StagesApi.GetStageRequest, options?: RequestOptions): ApiPromise&lt;Stage, StagesApi.GetStageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a Stage resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.stagesApi.getStage({
    restApiId: "some example string",
    stageName: "some example string",
  });
  // TODO: Handle 'response' of type Stage
} catch (err) {
  // TODO: Handle 'err' of type StagesApi.GetStageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stagesApi
  .getStage({ restApiId: "some example string", stageName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Stage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>stageName</code> | <code>string</code> | The name of the Stage resource to get information about. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stagesApi.getStage(request)`

- **OnSuccess**: <code>[Stage](src/models/stage.ts)</code>
- **OnError**: throws <code>[StagesApi.GetStageError](src/resources/stages-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stagesApi.getStage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Stage, StagesApi.GetStageError&gt;</code>, with `result.value` of type <code>[Stage](src/models/stage.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStageAmazonApiGatewayStagesApi(request: StagesApi.GetStageAmazonApiGatewayStagesApiRequest, options?: RequestOptions): ApiPromise&lt;GetStageResponse, StagesApi.GetStageAmazonApiGatewayStagesApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a Stage.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.stagesApi.getStageAmazonApiGatewayStagesApi({
    apiId: "some example string",
    stageName: "some example string",
  });
  // TODO: Handle 'response' of type GetStageResponse
} catch (err) {
  // TODO: Handle 'err' of type StagesApi.GetStageAmazonApiGatewayStagesApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stagesApi
  .getStageAmazonApiGatewayStagesApi({ apiId: "some example string", stageName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetStageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>stageName</code> | <code>string</code> | The stage name. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stagesApi.getStageAmazonApiGatewayStagesApi(request)`

- **OnSuccess**: <code>[GetStageResponse](src/models/get-stage-response.ts)</code>
- **OnError**: throws <code>[StagesApi.GetStageAmazonApiGatewayStagesApiError](src/resources/stages-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stagesApi.getStageAmazonApiGatewayStagesApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetStageResponse, StagesApi.GetStageAmazonApiGatewayStagesApiError&gt;</code>, with `result.value` of type <code>[GetStageResponse](src/models/get-stage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStages(request: StagesApi.GetStagesRequest, options?: RequestOptions): ApiPromise&lt;Stages, StagesApi.GetStagesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about one or more Stage resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.stagesApi.getStages({ restApiId: "some example string" });
  // TODO: Handle 'response' of type Stages
} catch (err) {
  // TODO: Handle 'err' of type StagesApi.GetStagesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stagesApi.getStages({ restApiId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Stages
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>deploymentId?</code> | <code>string</code> | The stages' deployment identifiers. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stagesApi.getStages(request)`

- **OnSuccess**: <code>[Stages](src/models/stages.ts)</code>
- **OnError**: throws <code>[StagesApi.GetStagesError](src/resources/stages-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stagesApi.getStages(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Stages, StagesApi.GetStagesError&gt;</code>, with `result.value` of type <code>[Stages](src/models/stages.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStagesAmazonApiGatewayStagesApi(request: StagesApi.GetStagesAmazonApiGatewayStagesApiRequest, options?: RequestOptions): ApiPromise&lt;GetStagesResponse, StagesApi.GetStagesAmazonApiGatewayStagesApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the Stages for an API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.stagesApi.getStagesAmazonApiGatewayStagesApi({
    apiId: "some example string",
  });
  // TODO: Handle 'response' of type GetStagesResponse
} catch (err) {
  // TODO: Handle 'err' of type StagesApi.GetStagesAmazonApiGatewayStagesApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stagesApi
  .getStagesAmazonApiGatewayStagesApi({ apiId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetStagesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>maxResults?</code> | <code>string</code> | The maximum number of elements to be returned for this resource. |
| <code>nextToken?</code> | <code>string</code> | The next page of elements from this collection. Not valid for the last element of the collection. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stagesApi.getStagesAmazonApiGatewayStagesApi(request)`

- **OnSuccess**: <code>[GetStagesResponse](src/models/get-stages-response.ts)</code>
- **OnError**: throws <code>[StagesApi.GetStagesAmazonApiGatewayStagesApiError](src/resources/stages-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stagesApi.getStagesAmazonApiGatewayStagesApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetStagesResponse, StagesApi.GetStagesAmazonApiGatewayStagesApiError&gt;</code>, with `result.value` of type <code>[GetStagesResponse](src/models/get-stages-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateStage(request: StagesApi.UpdateStageRequest, options?: RequestOptions): ApiPromise&lt;Stage, StagesApi.UpdateStageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes information about a Stage resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.stagesApi.updateStage({
    restApiId: "some example string",
    stageName: "some example string",
  });
  // TODO: Handle 'response' of type Stage
} catch (err) {
  // TODO: Handle 'err' of type StagesApi.UpdateStageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stagesApi
  .updateStage({ restApiId: "some example string", stageName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Stage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>restApiId</code> | <code>string</code> | The string identifier of the associated RestApi. |
| <code>stageName</code> | <code>string</code> | The name of the Stage resource to change information about. |
| <code>body?</code> | <code>[RestapisStagesRequestUpdateStage](src/models/restapis-stages-request-update-stage.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stagesApi.updateStage(request)`

- **OnSuccess**: <code>[Stage](src/models/stage.ts)</code>
- **OnError**: throws <code>[StagesApi.UpdateStageError](src/resources/stages-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stagesApi.updateStage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Stage, StagesApi.UpdateStageError&gt;</code>, with `result.value` of type <code>[Stage](src/models/stage.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateStageAmazonApiGatewayStagesApi(request: StagesApi.UpdateStageAmazonApiGatewayStagesApiRequest, options?: RequestOptions): ApiPromise&lt;UpdateStageResponse, StagesApi.UpdateStageAmazonApiGatewayStagesApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a Stage.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.stagesApi.updateStageAmazonApiGatewayStagesApi({
    apiId: "some example string",
    stageName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateStageResponse
} catch (err) {
  // TODO: Handle 'err' of type StagesApi.UpdateStageAmazonApiGatewayStagesApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stagesApi
  .updateStageAmazonApiGatewayStagesApi({ apiId: "some example string", stageName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateStageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiId</code> | <code>string</code> | The API identifier. |
| <code>stageName</code> | <code>string</code> | The stage name. Stage names can contain only alphanumeric characters, hyphens, and underscores, or be $default. Maximum length is 128 characters. |
| <code>body?</code> | <code>[V2ApisStagesRequestUpdateStage](src/models/v2-apis-stages-request-update-stage.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stagesApi.updateStageAmazonApiGatewayStagesApi(request)`

- **OnSuccess**: <code>[UpdateStageResponse](src/models/update-stage-response.ts)</code>
- **OnError**: throws <code>[StagesApi.UpdateStageAmazonApiGatewayStagesApiError](src/resources/stages-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stagesApi.updateStageAmazonApiGatewayStagesApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateStageResponse, StagesApi.UpdateStageAmazonApiGatewayStagesApiError&gt;</code>, with `result.value` of type <code>[UpdateStageResponse](src/models/update-stage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TagsApi

> Source: [TagsApi](src/resources/tags-api.ts)

<details>
<summary><code>getTags(request: TagsApi.GetTagsRequest, options?: RequestOptions): ApiPromise&lt;Tags, TagsApi.GetTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the Tags collection for a given resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tagsApi.getTags({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Tags
} catch (err) {
  // TODO: Handle 'err' of type TagsApi.GetTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagsApi.getTags({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Tags
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of a resource that can be tagged. |
| <code>position?</code> | <code>string</code> | (Not currently supported) The current pagination position in the paged result set. |
| <code>limit?</code> | <code>number</code> | (Not currently supported) The maximum number of returned results per page. The default value is 25 and the maximum value is 500. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagsApi.getTags(request)`

- **OnSuccess**: <code>[Tags](src/models/tags.ts)</code>
- **OnError**: throws <code>[TagsApi.GetTagsError](src/resources/tags-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagsApi.getTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Tags, TagsApi.GetTagsError&gt;</code>, with `result.value` of type <code>[Tags](src/models/tags.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTagsAmazonApiGatewayTagsApi(request: TagsApi.GetTagsAmazonApiGatewayTagsApiRequest, options?: RequestOptions): ApiPromise&lt;GetTagsResponse, TagsApi.GetTagsAmazonApiGatewayTagsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a collection of Tag resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tagsApi.getTagsAmazonApiGatewayTagsApi({
    resourceArn: "some example string",
  });
  // TODO: Handle 'response' of type GetTagsResponse
} catch (err) {
  // TODO: Handle 'err' of type TagsApi.GetTagsAmazonApiGatewayTagsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagsApi
  .getTagsAmazonApiGatewayTagsApi({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetTagsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The resource ARN for the tag. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagsApi.getTagsAmazonApiGatewayTagsApi(request)`

- **OnSuccess**: <code>[GetTagsResponse](src/models/get-tags-response.ts)</code>
- **OnError**: throws <code>[TagsApi.GetTagsAmazonApiGatewayTagsApiError](src/resources/tags-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagsApi.getTagsAmazonApiGatewayTagsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetTagsResponse, TagsApi.GetTagsAmazonApiGatewayTagsApiError&gt;</code>, with `result.value` of type <code>[GetTagsResponse](src/models/get-tags-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: TagsApi.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;string, TagsApi.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or updates a tag on a given resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tagsApi.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type TagsApi.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagsApi.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of a resource that can be tagged. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagsApi.tagResource(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[TagsApi.TagResourceError](src/resources/tags-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagsApi.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, TagsApi.TagResourceError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource1(request: TagsApi.TagResource1Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, TagsApi.TagResource1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new Tag resource to represent a tag.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tagsApi.tagResource1({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type TagsApi.TagResource1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagsApi.tagResource1({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The resource ARN for the tag. |
| <code>body?</code> | <code>[V2TagsRequest](src/models/v2-tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagsApi.tagResource1(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[TagsApi.TagResource1Error](src/resources/tags-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagsApi.tagResource1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, TagsApi.TagResource1Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: TagsApi.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;string, TagsApi.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a tag from a given resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tagsApi.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type TagsApi.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagsApi
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of a resource that can be tagged. |
| <code>tagKeys</code> | <code>string[]</code> | The Tag keys to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagsApi.untagResource(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[TagsApi.UntagResourceError](src/resources/tags-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagsApi.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, TagsApi.UntagResourceError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource1(request: TagsApi.UntagResource1Request, options?: RequestOptions): ApiPromise&lt;string, TagsApi.UntagResource1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Tag.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tagsApi.untagResource1({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type TagsApi.UntagResource1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagsApi
  .untagResource1({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The resource ARN for the tag. |
| <code>tagKeys</code> | <code>string[]</code> | The Tag keys to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagsApi.untagResource1(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[TagsApi.UntagResource1Error](src/resources/tags-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagsApi.untagResource1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, TagsApi.UntagResource1Error&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## UsagePlansApi

> Source: [UsagePlansApi](src/resources/usage-plans-api.ts)

<details>
<summary><code>createUsagePlan(request?: UsagePlansApi.CreateUsagePlanRequest, options?: RequestOptions): ApiPromise&lt;UsagePlan, UsagePlansApi.CreateUsagePlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a usage plan with the throttle and quota limits, as well as the associated API stages, specified in the payload.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.usagePlansApi.createUsagePlan();
  // TODO: Handle 'response' of type UsagePlan
} catch (err) {
  // TODO: Handle 'err' of type UsagePlansApi.CreateUsagePlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.usagePlansApi.createUsagePlan().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UsagePlan
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UsageplansRequest](src/models/usageplans-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.usagePlansApi.createUsagePlan(request)`

- **OnSuccess**: <code>[UsagePlan](src/models/usage-plan.ts)</code>
- **OnError**: throws <code>[UsagePlansApi.CreateUsagePlanError](src/resources/usage-plans-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.usagePlansApi.createUsagePlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UsagePlan, UsagePlansApi.CreateUsagePlanError&gt;</code>, with `result.value` of type <code>[UsagePlan](src/models/usage-plan.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteUsagePlan(request: UsagePlansApi.DeleteUsagePlanRequest, options?: RequestOptions): ApiPromise&lt;string, UsagePlansApi.DeleteUsagePlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a usage plan of a given plan Id.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.usagePlansApi.deleteUsagePlan({ usagePlanId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type UsagePlansApi.DeleteUsagePlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.usagePlansApi
  .deleteUsagePlan({ usagePlanId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>usagePlanId</code> | <code>string</code> | The Id of the to-be-deleted usage plan. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.usagePlansApi.deleteUsagePlan(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[UsagePlansApi.DeleteUsagePlanError](src/resources/usage-plans-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.usagePlansApi.deleteUsagePlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, UsagePlansApi.DeleteUsagePlanError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUsagePlan(request: UsagePlansApi.GetUsagePlanRequest, options?: RequestOptions): ApiPromise&lt;UsagePlan, UsagePlansApi.GetUsagePlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a usage plan of a given plan identifier.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.usagePlansApi.getUsagePlan({ usagePlanId: "some example string" });
  // TODO: Handle 'response' of type UsagePlan
} catch (err) {
  // TODO: Handle 'err' of type UsagePlansApi.GetUsagePlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.usagePlansApi.getUsagePlan({ usagePlanId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UsagePlan
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>usagePlanId</code> | <code>string</code> | The identifier of the UsagePlan resource to be retrieved. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.usagePlansApi.getUsagePlan(request)`

- **OnSuccess**: <code>[UsagePlan](src/models/usage-plan.ts)</code>
- **OnError**: throws <code>[UsagePlansApi.GetUsagePlanError](src/resources/usage-plans-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.usagePlansApi.getUsagePlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UsagePlan, UsagePlansApi.GetUsagePlanError&gt;</code>, with `result.value` of type <code>[UsagePlan](src/models/usage-plan.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUsagePlans(request?: UsagePlansApi.GetUsagePlansRequest, options?: RequestOptions): ApiPromise&lt;UsagePlans, UsagePlansApi.GetUsagePlansError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets all the usage plans of the caller's account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.usagePlansApi.getUsagePlans();
  // TODO: Handle 'response' of type UsagePlans
} catch (err) {
  // TODO: Handle 'err' of type UsagePlansApi.GetUsagePlansError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.usagePlansApi.getUsagePlans().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UsagePlans
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>position?</code> | <code>string</code> | The current pagination position in the paged result set. |
| <code>keyId?</code> | <code>string</code> | The identifier of the API key associated with the usage plans. |
| <code>limit?</code> | <code>number</code> | The maximum number of returned results per page. The default value is 25 and the maximum value is 500. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.usagePlansApi.getUsagePlans(request)`

- **OnSuccess**: <code>[UsagePlans](src/models/usage-plans.ts)</code>
- **OnError**: throws <code>[UsagePlansApi.GetUsagePlansError](src/resources/usage-plans-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.usagePlansApi.getUsagePlans(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UsagePlans, UsagePlansApi.GetUsagePlansError&gt;</code>, with `result.value` of type <code>[UsagePlans](src/models/usage-plans.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateUsagePlan(request: UsagePlansApi.UpdateUsagePlanRequest, options?: RequestOptions): ApiPromise&lt;UsagePlan, UsagePlansApi.UpdateUsagePlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a usage plan of a given plan Id.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.usagePlansApi.updateUsagePlan({ usagePlanId: "some example string" });
  // TODO: Handle 'response' of type UsagePlan
} catch (err) {
  // TODO: Handle 'err' of type UsagePlansApi.UpdateUsagePlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.usagePlansApi
  .updateUsagePlan({ usagePlanId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UsagePlan
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>usagePlanId</code> | <code>string</code> | The Id of the to-be-updated usage plan. |
| <code>body?</code> | <code>[UsageplansRequestUpdateUsagePlan](src/models/usageplans-request-update-usage-plan.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.usagePlansApi.updateUsagePlan(request)`

- **OnSuccess**: <code>[UsagePlan](src/models/usage-plan.ts)</code>
- **OnError**: throws <code>[UsagePlansApi.UpdateUsagePlanError](src/resources/usage-plans-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.usagePlansApi.updateUsagePlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UsagePlan, UsagePlansApi.UpdateUsagePlanError&gt;</code>, with `result.value` of type <code>[UsagePlan](src/models/usage-plan.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## VpclinksApi

> Source: [VpclinksApi](src/resources/vpclinks-api.ts)

<details>
<summary><code>createVpcLink(request?: VpclinksApi.CreateVpcLinkRequest, options?: RequestOptions): ApiPromise&lt;VpcLink, VpclinksApi.CreateVpcLinkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a VPC link, under the caller's account in a selected region, in an asynchronous operation that typically takes 2-4 minutes to complete and become operational. The caller must have permissions to create and update VPC Endpoint services.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.vpclinksApi.createVpcLink();
  // TODO: Handle 'response' of type VpcLink
} catch (err) {
  // TODO: Handle 'err' of type VpclinksApi.CreateVpcLinkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vpclinksApi.createVpcLink().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type VpcLink
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[VpclinksRequest](src/models/vpclinks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vpclinksApi.createVpcLink(request)`

- **OnSuccess**: <code>[VpcLink](src/models/vpc-link.ts)</code>
- **OnError**: throws <code>[VpclinksApi.CreateVpcLinkError](src/resources/vpclinks-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vpclinksApi.createVpcLink(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;VpcLink, VpclinksApi.CreateVpcLinkError&gt;</code>, with `result.value` of type <code>[VpcLink](src/models/vpc-link.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createVpcLink1(request?: VpclinksApi.CreateVpcLink1Request, options?: RequestOptions): ApiPromise&lt;CreateVpcLinkResponse, VpclinksApi.CreateVpcLink1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a VPC link.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.vpclinksApi.createVpcLink1();
  // TODO: Handle 'response' of type CreateVpcLinkResponse
} catch (err) {
  // TODO: Handle 'err' of type VpclinksApi.CreateVpcLink1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vpclinksApi.createVpcLink1().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateVpcLinkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[V2VpclinksRequest](src/models/v2-vpclinks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vpclinksApi.createVpcLink1(request)`

- **OnSuccess**: <code>[CreateVpcLinkResponse](src/models/create-vpc-link-response.ts)</code>
- **OnError**: throws <code>[VpclinksApi.CreateVpcLink1Error](src/resources/vpclinks-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vpclinksApi.createVpcLink1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateVpcLinkResponse, VpclinksApi.CreateVpcLink1Error&gt;</code>, with `result.value` of type <code>[CreateVpcLinkResponse](src/models/create-vpc-link-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteVpcLink(request: VpclinksApi.DeleteVpcLinkRequest, options?: RequestOptions): ApiPromise&lt;string, VpclinksApi.DeleteVpcLinkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an existing VpcLink of a specified identifier.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.vpclinksApi.deleteVpcLink({ vpcLinkId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type VpclinksApi.DeleteVpcLinkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vpclinksApi.deleteVpcLink({ vpcLinkId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>vpcLinkId</code> | <code>string</code> | The identifier of the VpcLink. It is used in an Integration to reference this VpcLink. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vpclinksApi.deleteVpcLink(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[VpclinksApi.DeleteVpcLinkError](src/resources/vpclinks-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vpclinksApi.deleteVpcLink(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, VpclinksApi.DeleteVpcLinkError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteVpcLink1(request: VpclinksApi.DeleteVpcLink1Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, VpclinksApi.DeleteVpcLink1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a VPC link.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.vpclinksApi.deleteVpcLink1({ vpcLinkId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type VpclinksApi.DeleteVpcLink1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vpclinksApi.deleteVpcLink1({ vpcLinkId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>vpcLinkId</code> | <code>string</code> | The ID of the VPC link. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vpclinksApi.deleteVpcLink1(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[VpclinksApi.DeleteVpcLink1Error](src/resources/vpclinks-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vpclinksApi.deleteVpcLink1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, VpclinksApi.DeleteVpcLink1Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getVpcLink(request: VpclinksApi.GetVpcLinkRequest, options?: RequestOptions): ApiPromise&lt;VpcLink, VpclinksApi.GetVpcLinkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a specified VPC link under the caller's account in a region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.vpclinksApi.getVpcLink({ vpcLinkId: "some example string" });
  // TODO: Handle 'response' of type VpcLink
} catch (err) {
  // TODO: Handle 'err' of type VpclinksApi.GetVpcLinkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vpclinksApi.getVpcLink({ vpcLinkId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type VpcLink
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>vpcLinkId</code> | <code>string</code> | The identifier of the VpcLink. It is used in an Integration to reference this VpcLink. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vpclinksApi.getVpcLink(request)`

- **OnSuccess**: <code>[VpcLink](src/models/vpc-link.ts)</code>
- **OnError**: throws <code>[VpclinksApi.GetVpcLinkError](src/resources/vpclinks-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vpclinksApi.getVpcLink(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;VpcLink, VpclinksApi.GetVpcLinkError&gt;</code>, with `result.value` of type <code>[VpcLink](src/models/vpc-link.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getVpcLink1(request: VpclinksApi.GetVpcLink1Request, options?: RequestOptions): ApiPromise&lt;GetVpcLinkResponse, VpclinksApi.GetVpcLink1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a VPC link.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.vpclinksApi.getVpcLink1({ vpcLinkId: "some example string" });
  // TODO: Handle 'response' of type GetVpcLinkResponse
} catch (err) {
  // TODO: Handle 'err' of type VpclinksApi.GetVpcLink1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vpclinksApi.getVpcLink1({ vpcLinkId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetVpcLinkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>vpcLinkId</code> | <code>string</code> | The ID of the VPC link. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vpclinksApi.getVpcLink1(request)`

- **OnSuccess**: <code>[GetVpcLinkResponse](src/models/get-vpc-link-response.ts)</code>
- **OnError**: throws <code>[VpclinksApi.GetVpcLink1Error](src/resources/vpclinks-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vpclinksApi.getVpcLink1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetVpcLinkResponse, VpclinksApi.GetVpcLink1Error&gt;</code>, with `result.value` of type <code>[GetVpcLinkResponse](src/models/get-vpc-link-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getVpcLinks(request?: VpclinksApi.GetVpcLinksRequest, options?: RequestOptions): ApiPromise&lt;VpcLinks, VpclinksApi.GetVpcLinksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the VpcLinks collection under the caller's account in a selected region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.vpclinksApi.getVpcLinks();
  // TODO: Handle 'response' of type VpcLinks
} catch (err) {
  // TODO: Handle 'err' of type VpclinksApi.GetVpcLinksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vpclinksApi.getVpcLinks().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type VpcLinks
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>position?</code> | <code>string</code> | The current pagination position in the paged result set. |
| <code>limit?</code> | <code>number</code> | The maximum number of returned results per page. The default value is 25 and the maximum value is 500. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vpclinksApi.getVpcLinks(request)`

- **OnSuccess**: <code>[VpcLinks](src/models/vpc-links.ts)</code>
- **OnError**: throws <code>[VpclinksApi.GetVpcLinksError](src/resources/vpclinks-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vpclinksApi.getVpcLinks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;VpcLinks, VpclinksApi.GetVpcLinksError&gt;</code>, with `result.value` of type <code>[VpcLinks](src/models/vpc-links.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getVpcLinksAmazonApiGatewayVpclinksApi(request?: VpclinksApi.GetVpcLinksAmazonApiGatewayVpclinksApiRequest, options?: RequestOptions): ApiPromise&lt;GetVpcLinksResponse, VpclinksApi.GetVpcLinksAmazonApiGatewayVpclinksApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a collection of VPC links.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.vpclinksApi.getVpcLinksAmazonApiGatewayVpclinksApi();
  // TODO: Handle 'response' of type GetVpcLinksResponse
} catch (err) {
  // TODO: Handle 'err' of type VpclinksApi.GetVpcLinksAmazonApiGatewayVpclinksApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vpclinksApi.getVpcLinksAmazonApiGatewayVpclinksApi().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetVpcLinksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>string</code> | The maximum number of elements to be returned for this resource. |
| <code>nextToken?</code> | <code>string</code> | The next page of elements from this collection. Not valid for the last element of the collection. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vpclinksApi.getVpcLinksAmazonApiGatewayVpclinksApi(request)`

- **OnSuccess**: <code>[GetVpcLinksResponse](src/models/get-vpc-links-response.ts)</code>
- **OnError**: throws <code>[VpclinksApi.GetVpcLinksAmazonApiGatewayVpclinksApiError](src/resources/vpclinks-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vpclinksApi.getVpcLinksAmazonApiGatewayVpclinksApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetVpcLinksResponse, VpclinksApi.GetVpcLinksAmazonApiGatewayVpclinksApiError&gt;</code>, with `result.value` of type <code>[GetVpcLinksResponse](src/models/get-vpc-links-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateVpcLink(request: VpclinksApi.UpdateVpcLinkRequest, options?: RequestOptions): ApiPromise&lt;VpcLink, VpclinksApi.UpdateVpcLinkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing VpcLink of a specified identifier.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.vpclinksApi.updateVpcLink({ vpcLinkId: "some example string" });
  // TODO: Handle 'response' of type VpcLink
} catch (err) {
  // TODO: Handle 'err' of type VpclinksApi.UpdateVpcLinkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vpclinksApi.updateVpcLink({ vpcLinkId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type VpcLink
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>vpcLinkId</code> | <code>string</code> | The identifier of the VpcLink. It is used in an Integration to reference this VpcLink. |
| <code>body?</code> | <code>[VpclinksRequestUpdateVpcLink](src/models/vpclinks-request-update-vpc-link.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vpclinksApi.updateVpcLink(request)`

- **OnSuccess**: <code>[VpcLink](src/models/vpc-link.ts)</code>
- **OnError**: throws <code>[VpclinksApi.UpdateVpcLinkError](src/resources/vpclinks-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vpclinksApi.updateVpcLink(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;VpcLink, VpclinksApi.UpdateVpcLinkError&gt;</code>, with `result.value` of type <code>[VpcLink](src/models/vpc-link.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateVpcLink1(request: VpclinksApi.UpdateVpcLink1Request, options?: RequestOptions): ApiPromise&lt;UpdateVpcLinkResponse, VpclinksApi.UpdateVpcLink1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a VPC link.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.vpclinksApi.updateVpcLink1({ vpcLinkId: "some example string" });
  // TODO: Handle 'response' of type UpdateVpcLinkResponse
} catch (err) {
  // TODO: Handle 'err' of type VpclinksApi.UpdateVpcLink1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vpclinksApi.updateVpcLink1({ vpcLinkId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateVpcLinkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>vpcLinkId</code> | <code>string</code> | The ID of the VPC link. |
| <code>body?</code> | <code>[V2VpclinksRequestUpdateVpcLink](src/models/v2-vpclinks-request-update-vpc-link.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vpclinksApi.updateVpcLink1(request)`

- **OnSuccess**: <code>[UpdateVpcLinkResponse](src/models/update-vpc-link-response.ts)</code>
- **OnError**: throws <code>[VpclinksApi.UpdateVpcLink1Error](src/resources/vpclinks-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vpclinksApi.updateVpcLink1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateVpcLinkResponse, VpclinksApi.UpdateVpcLink1Error&gt;</code>, with `result.value` of type <code>[UpdateVpcLinkResponse](src/models/update-vpc-link-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AwsApiGatewayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

