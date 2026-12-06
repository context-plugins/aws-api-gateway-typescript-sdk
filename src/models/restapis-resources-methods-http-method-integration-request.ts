import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionTypeVariantBiczxfSchema,
  type ConnectionTypeVariantBiczxf,
} from "./connection-type-variant-biczxf.js";
import { contentHandlingSchema, type ContentHandling } from "./content-handling.js";
import { responseTransferModeSchema, type ResponseTransferMode } from "./response-transfer-mode.js";
import { tlsConfigSchema, type TlsConfig } from "./tls-config.js";
import {
  typeRestapisResourcesMethodsHttpMethodIntegrationRequestSchema,
  type TypeRestapisResourcesMethodsHttpMethodIntegrationRequest,
} from "./type-restapis-resources-methods-http-method-integration-request.js";

export type RestapisResourcesMethodsHttpMethodIntegrationRequest = {
  /** Specifies a put integration input's type. */
  type: TypeRestapisResourcesMethodsHttpMethodIntegrationRequest;
  /** The HTTP method for the integration. */
  integrationHttpMethod?: string;
  /**
   * Specifies Uniform Resource Identifier (URI) of the integration endpoint. For HTTP or HTTP_PROXY
   * integrations, the URI must be a fully formed, encoded HTTP(S) URL according to the RFC-3986
   * specification, for either standard integration, where connectionType is not VPC_LINK, or
   * private integration, where connectionType is VPC_LINK. For a private HTTP integration, the URI
   * is not used for routing. For AWS or AWS_PROXY integrations, the URI is of the form
   * arn:aws:apigateway:{region}:{subdomain.service|service}:path|action/{service_api}. Here,
   * {Region} is the API Gateway region (e.g., us-east-1); {s
   */
  uri?: string;
  /**
   * The type of the network connection to the integration endpoint. The valid value is INTERNET for
   * connections through the public routable internet or VPC_LINK for private connections between
   * API Gateway and a network load balancer in a VPC. The default value is INTERNET.
   */
  connectionType?: ConnectionTypeVariantBiczxf;
  /**
   * The ID of the VpcLink used for the integration. Specify this value only if you specify VPC_LINK
   * as the connection type.
   */
  connectionId?: string;
  /** Specifies whether credentials are required for a put integration. */
  credentials?: string;
  /**
   * A key-value map specifying request parameters that are passed from the method request to the
   * back end. The key is an integration request parameter name and the associated value is a method
   * request parameter value or static value that must be enclosed within single quotes and
   * pre-encoded as required by the back end. The method request parameter value must match the
   * pattern of method.request.{location}.{name}, where location is querystring, path, or header and
   * name must be a valid and unique method request parameter name.
   */
  requestParameters?: Record<string, string>;
  /**
   * Represents a map of Velocity templates that are applied on the request payload based on the
   * value of the Content-Type header sent by the client. The content type value is the key in this
   * map, and the template (as a String) is the value.
   */
  requestTemplates?: Record<string, string>;
  /**
   * Specifies the pass-through behavior for incoming requests based on the Content-Type header in
   * the request, and the available mapping templates specified as the requestTemplates property on
   * the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and
   * NEVER.
   */
  passthroughBehavior?: string;
  /**
   * Specifies a group of related cached parameters. By default, API Gateway uses the resource ID as
   * the cacheNamespace. You can specify the same cacheNamespace across resources to return the same
   * cached data for requests to different resources.
   */
  cacheNamespace?: string;
  /**
   * A list of request parameters whose values API Gateway caches. To be valid values for
   * cacheKeyParameters, these parameters must also be specified for Method requestParameters.
   */
  cacheKeyParameters?: string[];
  /**
   * Specifies how to handle request payload content type conversions. Supported values are
   * CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors: If this property is not
   * defined, the request payload will be passed through from the method request to integration
   * request without modification, provided that the passthroughBehavior is configured to support
   * payload pass-through.
   */
  contentHandling?: ContentHandling;
  /**
   * Custom timeout between 50 and 29,000 milliseconds. The default value is 29,000 milliseconds or
   * 29 seconds. You can increase the default value to longer than 29 seconds for Regional or
   * private APIs only.
   */
  timeoutInMillis?: number;
  tlsConfig?: TlsConfig;
  /** The response transfer mode of the integration. */
  responseTransferMode?: ResponseTransferMode;
  /** The ALB or NLB listener to send the request to. */
  integrationTarget?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restapisResourcesMethodsHttpMethodIntegrationRequestSchema: Schema<RestapisResourcesMethodsHttpMethodIntegrationRequest> =
  s.object<RestapisResourcesMethodsHttpMethodIntegrationRequest>(
    {
      type: typeRestapisResourcesMethodsHttpMethodIntegrationRequestSchema,
      integrationHttpMethod: s.optional(s.string()),
      uri: s.optional(s.string()),
      connectionType: s.optional(s.lazy(() => connectionTypeVariantBiczxfSchema)),
      connectionId: s.optional(s.string()),
      credentials: s.optional(s.string()),
      requestParameters: s.optional(s.record(s.string(), s.string())),
      requestTemplates: s.optional(s.record(s.string(), s.string())),
      passthroughBehavior: s.optional(s.string()),
      cacheNamespace: s.optional(s.string()),
      cacheKeyParameters: s.optional(s.array(s.string())),
      contentHandling: s.optional(s.lazy(() => contentHandlingSchema)),
      timeoutInMillis: s.optional(s.int()),
      tlsConfig: s.optional(s.lazy(() => tlsConfigSchema)),
      responseTransferMode: s.optional(s.lazy(() => responseTransferModeSchema)),
      integrationTarget: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
