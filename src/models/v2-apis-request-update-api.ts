import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { corsSchema, type Cors } from "./cors.js";
import {
  ipAddressTypeV2ApisRequestSchema,
  type IpAddressTypeV2ApisRequest,
} from "./ip-address-type-v2-apis-request.js";

export type V2ApisRequestUpdateApi = {
  /**
   * An API key selection expression. Supported only for WebSocket APIs. See API Key Selection
   * Expressions.
   */
  apiKeySelectionExpression?: string;
  corsConfiguration?: Cors;
  /**
   * This property is part of quick create. It specifies the credentials required for the
   * integration, if any. For a Lambda integration, three options are available. To specify an IAM
   * Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the
   * caller's identity be passed through from the request, specify arn:aws:iam::*:user/*. To use
   * resource-based permissions on supported AWS services, don't specify this parameter. Currently,
   * this property is not used for HTTP integrations. If provided, this value replaces the
   * credentials associated with the quick create integrat
   */
  credentialsArn?: string;
  /** The description of the API. */
  description?: string;
  /** Avoid validating models when creating a deployment. Supported only for WebSocket APIs. */
  disableSchemaValidation?: boolean;
  /**
   * Specifies whether clients can invoke your API by using the default execute-api endpoint. By
   * default, clients can invoke your API with the default
   * https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a
   * custom domain name to invoke your API, disable the default endpoint.
   */
  disableExecuteApiEndpoint?: boolean;
  /** The IP address types that can invoke your API or domain name. */
  ipAddressType?: IpAddressTypeV2ApisRequest;
  /** The name of the API. */
  name?: string;
  /**
   * This property is part of quick create. If not specified, the route created using quick create
   * is kept. Otherwise, this value replaces the route key of the quick create route. Additional
   * routes may still be added after the API is updated. Supported only for HTTP APIs.
   */
  routeKey?: string;
  /**
   * The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be
   * ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs.
   * This property is required for WebSocket APIs.
   */
  routeSelectionExpression?: string;
  /**
   * This property is part of quick create. For HTTP integrations, specify a fully qualified URL.
   * For Lambda integrations, specify a function ARN. The type of the integration will be HTTP_PROXY
   * or AWS_PROXY, respectively. The value provided updates the integration URI and integration
   * type. You can update a quick-created target, but you can't remove it from an API. Supported
   * only for HTTP APIs.
   */
  target?: string;
  /** A version identifier for the API. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2ApisRequestUpdateApiSchema: Schema<V2ApisRequestUpdateApi> = s.object<V2ApisRequestUpdateApi>(
  {
    apiKeySelectionExpression: s.optional(s.string()),
    corsConfiguration: s.optional(s.lazy(() => corsSchema)),
    credentialsArn: s.optional(s.string()),
    description: s.optional(s.string()),
    disableSchemaValidation: s.optional(s.boolean()),
    disableExecuteApiEndpoint: s.optional(s.boolean()),
    ipAddressType: s.optional(s.lazy(() => ipAddressTypeV2ApisRequestSchema)),
    name: s.optional(s.string()),
    routeKey: s.optional(s.string()),
    routeSelectionExpression: s.optional(s.string()),
    target: s.optional(s.string()),
    version: s.optional(s.string()),
    _keysMap: {
      apiKeySelectionExpression: "ApiKeySelectionExpression",
      corsConfiguration: "CorsConfiguration",
      credentialsArn: "CredentialsArn",
      description: "Description",
      disableSchemaValidation: "DisableSchemaValidation",
      disableExecuteApiEndpoint: "DisableExecuteApiEndpoint",
      ipAddressType: "IpAddressType",
      name: "Name",
      routeKey: "RouteKey",
      routeSelectionExpression: "RouteSelectionExpression",
      target: "Target",
      version: "Version",
    },
  },
  { additionalProperties: s.json() },
);
