import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiKeySourceRestapisRequestSchema,
  type ApiKeySourceRestapisRequest,
} from "./api-key-source-restapis-request.js";
import {
  endpointAccessModeRestapisRequestSchema,
  type EndpointAccessModeRestapisRequest,
} from "./endpoint-access-mode-restapis-request.js";
import { endpointConfigurationSchema, type EndpointConfiguration } from "./endpoint-configuration.js";
import {
  securityPolicyAmazonApiGatewayRestApisApiSchema,
  type SecurityPolicyAmazonApiGatewayRestApisApi,
} from "./security-policy-amazon-api-gateway-rest-apis-api.js";

export type RestapisRequest = {
  /** The name of the RestApi. */
  name: string;
  /** The description of the RestApi. */
  description?: string;
  /** A version identifier for the API. */
  version?: string;
  /** The ID of the RestApi that you want to clone from. */
  cloneFrom?: string;
  /**
   * The list of binary media types supported by the RestApi. By default, the RestApi supports only
   * UTF-8-encoded text payloads.
   */
  binaryMediaTypes?: string[];
  /**
   * A nullable integer that is used to enable compression (with non-negative between 0 and 10485760
   * (10M) bytes, inclusive) or disable compression (with a null value) on an API. When compression
   * is enabled, compression or decompression is not applied on the payload if the payload size is
   * smaller than this value. Setting it to zero allows compression for any payload size.
   */
  minimumCompressionSize?: number;
  /**
   * The source of the API key for metering requests according to a usage plan. Valid values are:
   * HEADER to read the API key from the X-API-Key header of a request. AUTHORIZER to read the API
   * key from the UsageIdentifierKey from a custom authorizer.
   */
  apiKeySource?: ApiKeySourceRestapisRequest;
  endpointConfiguration?: EndpointConfiguration;
  /**
   * A stringified JSON policy document that applies to this RestApi regardless of the caller and
   * Method configuration.
   */
  policy?: string;
  /**
   * The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up
   * to 128 characters and must not start with aws:. The tag value can be up to 256 characters.
   */
  tags?: Record<string, string>;
  /**
   * Specifies whether clients can invoke your API by using the default execute-api endpoint. By
   * default, clients can invoke your API with the default
   * https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a
   * custom domain name to invoke your API, disable the default endpoint
   */
  disableExecuteApiEndpoint?: boolean;
  /** The Transport Layer Security (TLS) version + cipher suite for this RestApi. */
  securityPolicy?: SecurityPolicyAmazonApiGatewayRestApisApi;
  /**
   * The endpoint access mode of the RestApi. Only available for RestApis that use security policies
   * that start with SecurityPolicy_.
   */
  endpointAccessMode?: EndpointAccessModeRestapisRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restapisRequestSchema: Schema<RestapisRequest> = s.object<RestapisRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    version: s.optional(s.string()),
    cloneFrom: s.optional(s.string()),
    binaryMediaTypes: s.optional(s.array(s.string())),
    minimumCompressionSize: s.optional(s.int()),
    apiKeySource: s.optional(s.lazy(() => apiKeySourceRestapisRequestSchema)),
    endpointConfiguration: s.optional(s.lazy(() => endpointConfigurationSchema)),
    policy: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    disableExecuteApiEndpoint: s.optional(s.boolean()),
    securityPolicy: s.optional(s.lazy(() => securityPolicyAmazonApiGatewayRestApisApiSchema)),
    endpointAccessMode: s.optional(s.lazy(() => endpointAccessModeRestapisRequestSchema)),
  },
  { additionalProperties: s.json() },
);
