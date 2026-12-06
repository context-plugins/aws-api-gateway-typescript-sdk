import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionTypeVariantBiczxfSchema,
  type ConnectionTypeVariantBiczxf,
} from "./connection-type-variant-biczxf.js";
import { contentHandlingSchema, type ContentHandling } from "./content-handling.js";
import {
  integrationResponseAmazonApiGatewayMethodsApiSchema,
  type IntegrationResponseAmazonApiGatewayMethodsApi,
} from "./integration-response-amazon-api-gateway-methods-api.js";
import { responseTransferModeSchema, type ResponseTransferMode } from "./response-transfer-mode.js";
import { tlsConfigSchema, type TlsConfig } from "./tls-config.js";
import {
  typeAmazonApiGatewayIntegrationsApiSchema,
  type TypeAmazonApiGatewayIntegrationsApi,
} from "./type-amazon-api-gateway-integrations-api.js";

export type IntegrationAmazonApiGatewayMethodsApi = {
  /**
   * Specifies an API method integration type. The valid value is one of the following: For the HTTP
   * and HTTP proxy integrations, each integration can specify a protocol (http/https), port and
   * path. Standard 80 and 443 ports are supported as well as custom ports above 1024. An HTTP or
   * HTTP proxy integration with a connectionType of VPC_LINK is referred to as a private
   * integration and uses a VpcLink to connect API Gateway to a network load balancer of a VPC.
   */
  type?: TypeAmazonApiGatewayIntegrationsApi;
  /**
   * Specifies the integration's HTTP method type. For the Type property, if you specify MOCK, this
   * property is optional. For Lambda integrations, you must set the integration method to POST. For
   * all other types, you must specify this property.
   */
  httpMethod?: string;
  /**
   * Specifies Uniform Resource Identifier (URI) of the integration endpoint. For HTTP or HTTP_PROXY
   * integrations, the URI must be a fully formed, encoded HTTP(S) URL according to the RFC-3986
   * specification for standard integrations. If connectionType is VPC_LINK specify the Network Load
   * Balancer DNS name. For AWS or AWS_PROXY integrations, the URI is of the form
   * arn:aws:apigateway:{region}:{subdomain.service|service}:path|action/{service_api}. Here,
   * {Region} is the API Gateway region (e.g., us-east-1); {service} is the name of the integrated
   * Amazon Web Services service (e.g., s3); and {subdomain}
   */
  uri?: string;
  /**
   * The type of the network connection to the integration endpoint. The valid value is INTERNET for
   * connections through the public routable internet or VPC_LINK for private connections between
   * API Gateway and a network load balancer in a VPC. The default value is INTERNET.
   */
  connectionType?: ConnectionTypeVariantBiczxf;
  /**
   * The ID of the VpcLink used for the integration when connectionType=VPC_LINK and undefined,
   * otherwise.
   */
  connectionId?: string;
  /**
   * Specifies the credentials required for the integration, if any. For AWS integrations, three
   * options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon
   * Resource Name (ARN). To require that the caller's identity be passed through from the request,
   * specify the string arn:aws:iam::\*:user/\*. To use resource-based permissions on supported
   * Amazon Web Services services, specify null.
   */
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
   * Specifies how the method request body of an unmapped content type will be passed through the
   * integration request to the back end without transformation. A content type is unmapped if no
   * mapping template is defined in the integration or the content type does not match any of the
   * mapped content types, as specified in requestTemplates. The valid value is one of the
   * following: WHEN_NO_MATCH: passes the method request body through the integration request to the
   * back end without transformation when the method request content type does not match any content
   * type associated with the mapping templates
   */
  passthroughBehavior?: string;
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
  /** Specifies the integration's responses. */
  integrationResponses?: Record<string, IntegrationResponseAmazonApiGatewayMethodsApi>;
  tlsConfig?: TlsConfig;
  /** The response transfer mode of the integration. */
  responseTransferMode?: ResponseTransferMode;
  /** The ALB or NLB listener to send the request to. */
  integrationTarget?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const integrationAmazonApiGatewayMethodsApiSchema: Schema<IntegrationAmazonApiGatewayMethodsApi> =
  s.object<IntegrationAmazonApiGatewayMethodsApi>(
    {
      type: s.optional(s.lazy(() => typeAmazonApiGatewayIntegrationsApiSchema)),
      httpMethod: s.optional(s.string()),
      uri: s.optional(s.string()),
      connectionType: s.optional(s.lazy(() => connectionTypeVariantBiczxfSchema)),
      connectionId: s.optional(s.string()),
      credentials: s.optional(s.string()),
      requestParameters: s.optional(s.record(s.string(), s.string())),
      requestTemplates: s.optional(s.record(s.string(), s.string())),
      passthroughBehavior: s.optional(s.string()),
      contentHandling: s.optional(s.lazy(() => contentHandlingSchema)),
      timeoutInMillis: s.optional(s.int()),
      cacheNamespace: s.optional(s.string()),
      cacheKeyParameters: s.optional(s.array(s.string())),
      integrationResponses: s.optional(
        s.record(
          s.string(),
          s.lazy(() => integrationResponseAmazonApiGatewayMethodsApiSchema),
        ),
      ),
      tlsConfig: s.optional(s.lazy(() => tlsConfigSchema)),
      responseTransferMode: s.optional(s.lazy(() => responseTransferModeSchema)),
      integrationTarget: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
