import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { corsSchema, type Cors } from "./cors.js";
import { ipAddressTypeSchema, type IpAddressType } from "./ip-address-type.js";
import { protocolTypeSchema, type ProtocolType } from "./protocol-type.js";

export type V2ApisRequest = {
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
   * resource-based permissions on supported AWS services, specify null. Currently, this property is
   * not used for HTTP integrations. Supported only for HTTP APIs.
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
  /** The IP address types that can invoke the API. */
  ipAddressType?: IpAddressType;
  /** The name of the API. */
  name: string;
  /** The API protocol. */
  protocolType: ProtocolType;
  /**
   * This property is part of quick create. If you don't specify a routeKey, a default route of
   * $default is created. The $default route acts as a catch-all for any request made to your API,
   * for a particular stage. The $default route key can't be modified. You can add routes after
   * creating the API, and you can update the route keys of additional routes. Supported only for
   * HTTP APIs.
   */
  routeKey?: string;
  /**
   * The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be
   * ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs.
   * This property is required for WebSocket APIs.
   */
  routeSelectionExpression?: string;
  /** The collection of tags. Each tag element is associated with a given resource. */
  tags?: Record<string, string>;
  /**
   * This property is part of quick create. Quick create produces an API with an integration, a
   * default catch-all route, and a default stage which is configured to automatically deploy
   * changes. For HTTP integrations, specify a fully qualified URL. For Lambda integrations, specify
   * a function ARN. The type of the integration will be HTTP_PROXY or AWS_PROXY, respectively.
   * Supported only for HTTP APIs.
   */
  target?: string;
  /** A version identifier for the API. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2ApisRequestSchema: Schema<V2ApisRequest> = s.object<V2ApisRequest>(
  {
    apiKeySelectionExpression: s.optional(s.string()),
    corsConfiguration: s.optional(s.lazy(() => corsSchema)),
    credentialsArn: s.optional(s.string()),
    description: s.optional(s.string()),
    disableSchemaValidation: s.optional(s.boolean()),
    disableExecuteApiEndpoint: s.optional(s.boolean()),
    ipAddressType: s.optional(s.lazy(() => ipAddressTypeSchema)),
    name: s.string(),
    protocolType: protocolTypeSchema,
    routeKey: s.optional(s.string()),
    routeSelectionExpression: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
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
      protocolType: "ProtocolType",
      routeKey: "RouteKey",
      routeSelectionExpression: "RouteSelectionExpression",
      tags: "Tags",
      target: "Target",
      version: "Version",
    },
  },
  { additionalProperties: s.json() },
);
