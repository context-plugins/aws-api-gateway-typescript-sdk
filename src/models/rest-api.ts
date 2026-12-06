import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiKeySourceSchema, type ApiKeySource } from "./api-key-source.js";
import { apiStatusSchema, type ApiStatus } from "./api-status.js";
import {
  endpointAccessModeAmazonApiGatewayRestApisApiSchema,
  type EndpointAccessModeAmazonApiGatewayRestApisApi,
} from "./endpoint-access-mode-amazon-api-gateway-rest-apis-api.js";
import { endpointConfigurationSchema, type EndpointConfiguration } from "./endpoint-configuration.js";
import {
  securityPolicyAmazonApiGatewayRestApisApiSchema,
  type SecurityPolicyAmazonApiGatewayRestApisApi,
} from "./security-policy-amazon-api-gateway-rest-apis-api.js";

export type RestApi = {
  /** The API's identifier. This identifier is unique across all of your APIs in API Gateway. */
  id?: string;
  /** The API's name. */
  name?: string;
  /** The API's description. */
  description?: string;
  /** The timestamp when the API was created. */
  createdDate?: Date;
  /** A version identifier for the API. */
  version?: string;
  /** The warning messages reported when failonwarnings is turned on during API import. */
  warnings?: string[];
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
   * >HEADER to read the API key from the X-API-Key header of a request. AUTHORIZER to read the API
   * key from the UsageIdentifierKey from a custom authorizer.
   */
  apiKeySource?: ApiKeySource;
  endpointConfiguration?: EndpointConfiguration;
  /**
   * A stringified JSON policy document that applies to this RestApi regardless of the caller and
   * Method configuration.
   */
  policy?: string;
  /** The collection of tags. Each tag element is associated with a given resource. */
  tags?: Record<string, string>;
  /**
   * Specifies whether clients can invoke your API by using the default execute-api endpoint. By
   * default, clients can invoke your API with the default
   * https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a
   * custom domain name to invoke your API, disable the default endpoint.
   */
  disableExecuteApiEndpoint?: boolean;
  /** The API's root resource ID. */
  rootResourceId?: string;
  /** The Transport Layer Security (TLS) version + cipher suite for this RestApi. */
  securityPolicy?: SecurityPolicyAmazonApiGatewayRestApisApi;
  /** The endpoint access mode of the RestApi. */
  endpointAccessMode?: EndpointAccessModeAmazonApiGatewayRestApisApi;
  /** The ApiStatus of the RestApi. */
  apiStatus?: ApiStatus;
  /**
   * The status message of the RestApi. When the status message is UPDATING you can still invoke it.
   */
  apiStatusMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restApiSchema: Schema<RestApi> = s.object<RestApi>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    createdDate: s.optional(s.dateTime()),
    version: s.optional(s.string()),
    warnings: s.optional(s.array(s.string())),
    binaryMediaTypes: s.optional(s.array(s.string())),
    minimumCompressionSize: s.optional(s.int()),
    apiKeySource: s.optional(s.lazy(() => apiKeySourceSchema)),
    endpointConfiguration: s.optional(s.lazy(() => endpointConfigurationSchema)),
    policy: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    disableExecuteApiEndpoint: s.optional(s.boolean()),
    rootResourceId: s.optional(s.string()),
    securityPolicy: s.optional(s.lazy(() => securityPolicyAmazonApiGatewayRestApisApiSchema)),
    endpointAccessMode: s.optional(s.lazy(() => endpointAccessModeAmazonApiGatewayRestApisApiSchema)),
    apiStatus: s.optional(s.lazy(() => apiStatusSchema)),
    apiStatusMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
