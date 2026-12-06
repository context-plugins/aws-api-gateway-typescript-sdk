import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { corsSchema, type Cors } from "./cors.js";
import { ipAddressTypeSchema, type IpAddressType } from "./ip-address-type.js";
import { protocolTypeSchema, type ProtocolType } from "./protocol-type.js";

export type ReimportApiResponse = {
  /**
   * The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is
   * typically appended to this URI to form a complete path to a deployed API stage.
   */
  apiEndpoint?: string;
  /**
   * Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by
   * using API Gateway. A managed API can be deleted only through the tooling or service that
   * created it.
   */
  apiGatewayManaged?: boolean;
  /** The API ID. */
  apiId?: string;
  /**
   * An API key selection expression. Supported only for WebSocket APIs. See API Key Selection
   * Expressions.
   */
  apiKeySelectionExpression?: string;
  corsConfiguration?: Cors;
  /** The timestamp when the API was created. */
  createdDate?: Date;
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
  /**
   * The validation information during API import. This may include particular properties of your
   * OpenAPI definition which are ignored during import. Supported only for HTTP APIs.
   */
  importInfo?: string[];
  /** The IP address types that can invoke the API. */
  ipAddressType?: IpAddressType;
  /** The name of the API. */
  name?: string;
  /** The API protocol. */
  protocolType?: ProtocolType;
  /**
   * The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be
   * ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs.
   * This property is required for WebSocket APIs.
   */
  routeSelectionExpression?: string;
  /** A collection of tags associated with the API. */
  tags?: Record<string, string>;
  /** A version identifier for the API. */
  version?: string;
  /** The warning messages reported when failonwarnings is turned on during API import. */
  warnings?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reimportApiResponseSchema: Schema<ReimportApiResponse> = s.object<ReimportApiResponse>(
  {
    apiEndpoint: s.optional(s.string()),
    apiGatewayManaged: s.optional(s.boolean()),
    apiId: s.optional(s.string()),
    apiKeySelectionExpression: s.optional(s.string()),
    corsConfiguration: s.optional(s.lazy(() => corsSchema)),
    createdDate: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    disableSchemaValidation: s.optional(s.boolean()),
    disableExecuteApiEndpoint: s.optional(s.boolean()),
    importInfo: s.optional(s.array(s.string())),
    ipAddressType: s.optional(s.lazy(() => ipAddressTypeSchema)),
    name: s.optional(s.string()),
    protocolType: s.optional(s.lazy(() => protocolTypeSchema)),
    routeSelectionExpression: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    version: s.optional(s.string()),
    warnings: s.optional(s.array(s.string())),
    _keysMap: {
      apiEndpoint: "ApiEndpoint",
      apiGatewayManaged: "ApiGatewayManaged",
      apiId: "ApiId",
      apiKeySelectionExpression: "ApiKeySelectionExpression",
      corsConfiguration: "CorsConfiguration",
      createdDate: "CreatedDate",
      description: "Description",
      disableSchemaValidation: "DisableSchemaValidation",
      disableExecuteApiEndpoint: "DisableExecuteApiEndpoint",
      importInfo: "ImportInfo",
      ipAddressType: "IpAddressType",
      name: "Name",
      protocolType: "ProtocolType",
      routeSelectionExpression: "RouteSelectionExpression",
      tags: "Tags",
      version: "Version",
      warnings: "Warnings",
    },
  },
  { additionalProperties: s.json() },
);
