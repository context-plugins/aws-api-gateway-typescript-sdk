import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apigatewayTlsConfigSchema, type ApigatewayTlsConfig } from "./apigateway-tls-config.js";
import { connectionTypeSchema, type ConnectionType } from "./connection-type.js";
import { contentHandlingStrategySchema, type ContentHandlingStrategy } from "./content-handling-strategy.js";
import { integrationTypeSchema, type IntegrationType } from "./integration-type.js";
import { passthroughBehaviorSchema, type PassthroughBehavior } from "./passthrough-behavior.js";

export type CreateIntegrationResult = {
  /**
   * Specifies whether an integration is managed by API Gateway. If you created an API using using
   * quick create, the resulting integration is managed by API Gateway. You can update a managed
   * integration, but you can't delete it.
   */
  apiGatewayManaged?: boolean;
  /** The ID of the VPC link for a private integration. Supported only for HTTP APIs. */
  connectionId?: string;
  /**
   * The type of the network connection to the integration endpoint. Specify INTERNET for
   * connections through the public routable internet or VPC_LINK for private connections between
   * API Gateway and resources in a VPC. The default value is INTERNET.
   */
  connectionType?: ConnectionType;
  /**
   * Supported only for WebSocket APIs. Specifies how to handle response payload content type
   * conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following
   * behaviors: CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the
   * corresponding binary blob. CONVERT_TO_TEXT: Converts a response payload from a binary blob to a
   * Base64-encoded string. If this property is not defined, the response payload will be passed
   * through from the integration response to the route response or method response without
   * modification.
   */
  contentHandlingStrategy?: ContentHandlingStrategy;
  /**
   * Specifies the credentials required for the integration, if any. For AWS integrations, three
   * options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon
   * Resource Name (ARN). To require that the caller's identity be passed through from the request,
   * specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS
   * services, specify null.
   */
  credentialsArn?: string;
  /** Represents the description of an integration. */
  description?: string;
  /** Represents the identifier of an integration. */
  integrationId?: string;
  /** Specifies the integration's HTTP method type. */
  integrationMethod?: string;
  /**
   * The integration response selection expression for the integration. Supported only for WebSocket
   * APIs. See Integration Response Selection Expressions.
   */
  integrationResponseSelectionExpression?: string;
  /**
   * Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke.
   * To learn more, see Integration subtype reference.
   */
  integrationSubtype?: string;
  /**
   * The integration type of an integration. One of the following: AWS: for integrating the route or
   * method request with an AWS service action, including the Lambda function-invoking action. With
   * the Lambda function-invoking action, this is referred to as the Lambda custom integration. With
   * any other AWS service action, this is known as AWS integration. Supported only for WebSocket
   * APIs. AWS_PROXY: for integrating the route or method request with a Lambda function or other
   * AWS service action. This integration is also referred to as a Lambda proxy integration. HTTP:
   * for integrating the route or meth
   */
  integrationType?: IntegrationType;
  /**
   * For a Lambda integration, specify the URI of a Lambda function. For an HTTP integration,
   * specify a fully-qualified URL. For an HTTP API private integration, specify the ARN of an
   * Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service.
   * If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to
   * identify resources. You can use query parameters to target specific resources. To learn more,
   * see DiscoverInstances. For private integrations, all resources must be owned by the same AWS
   * account.
   */
  integrationUri?: string;
  /**
   * Specifies the pass-through behavior for incoming requests based on the Content-Type header in
   * the request, and the available mapping templates specified as the requestTemplates property on
   * the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and
   * NEVER. Supported only for WebSocket APIs. WHEN_NO_MATCH passes the request body for unmapped
   * content types through to the integration backend without transformation. NEVER rejects unmapped
   * content types with an HTTP 415 Unsupported Media Type response. WHEN_NO_TEMPLATES allows
   * pass-through when the integration has n
   */
  passthroughBehavior?: PassthroughBehavior;
  /**
   * Specifies the format of the payload sent to an integration. Required for HTTP APIs. Supported
   * values for Lambda proxy integrations are 1.0 and 2.0. For all other integrations, 1.0 is the
   * only supported value. To learn more, see Working with AWS Lambda proxy integrations for HTTP
   * APIs.
   */
  payloadFormatVersion?: string;
  /**
   * For WebSocket APIs, a key-value map specifying request parameters that are passed from the
   * method request to the backend. The key is an integration request parameter name and the
   * associated value is a method request parameter value or static value that must be enclosed
   * within single quotes and pre-encoded as required by the backend. The method request parameter
   * value must match the pattern of method.request.{location}.{name} , where {location} is
   * querystring, path, or header; and {name} must be a valid and unique method request parameter
   * name. For HTTP API integrations with a specified integra
   */
  requestParameters?: Record<string, string>;
  /**
   * Represents a map of Velocity templates that are applied on the request payload based on the
   * value of the Content-Type header sent by the client. The content type value is the key in this
   * map, and the template (as a String) is the value. Supported only for WebSocket APIs.
   */
  requestTemplates?: Record<string, string>;
  /**
   * Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a
   * backend integration before returning the response to clients. Specify a key-value map from a
   * selection key to response parameters. The selection key must be a valid HTTP status code within
   * the range of 200-599. Response parameters are a key-value map. The key must match pattern
   * &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be
   * append, overwrite or remove. The value can be a static value, or map to response data, stage
   * variables, or context variables that are e
   */
  responseParameters?: Record<string, string>;
  /** The template selection expression for the integration. Supported only for WebSocket APIs. */
  templateSelectionExpression?: string;
  /**
   * Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000
   * milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds
   * for HTTP APIs.
   */
  timeoutInMillis?: number;
  tlsConfig?: ApigatewayTlsConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIntegrationResultSchema: Schema<CreateIntegrationResult> =
  s.object<CreateIntegrationResult>(
    {
      apiGatewayManaged: s.optional(s.boolean()),
      connectionId: s.optional(s.string()),
      connectionType: s.optional(s.lazy(() => connectionTypeSchema)),
      contentHandlingStrategy: s.optional(s.lazy(() => contentHandlingStrategySchema)),
      credentialsArn: s.optional(s.string()),
      description: s.optional(s.string()),
      integrationId: s.optional(s.string()),
      integrationMethod: s.optional(s.string()),
      integrationResponseSelectionExpression: s.optional(s.string()),
      integrationSubtype: s.optional(s.string()),
      integrationType: s.optional(s.lazy(() => integrationTypeSchema)),
      integrationUri: s.optional(s.string()),
      passthroughBehavior: s.optional(s.lazy(() => passthroughBehaviorSchema)),
      payloadFormatVersion: s.optional(s.string()),
      requestParameters: s.optional(s.record(s.string(), s.string())),
      requestTemplates: s.optional(s.record(s.string(), s.string())),
      responseParameters: s.optional(s.record(s.string(), s.string())),
      templateSelectionExpression: s.optional(s.string()),
      timeoutInMillis: s.optional(s.int()),
      tlsConfig: s.optional(s.lazy(() => apigatewayTlsConfigSchema)),
      _keysMap: {
        apiGatewayManaged: "ApiGatewayManaged",
        connectionId: "ConnectionId",
        connectionType: "ConnectionType",
        contentHandlingStrategy: "ContentHandlingStrategy",
        credentialsArn: "CredentialsArn",
        description: "Description",
        integrationId: "IntegrationId",
        integrationMethod: "IntegrationMethod",
        integrationResponseSelectionExpression: "IntegrationResponseSelectionExpression",
        integrationSubtype: "IntegrationSubtype",
        integrationType: "IntegrationType",
        integrationUri: "IntegrationUri",
        passthroughBehavior: "PassthroughBehavior",
        payloadFormatVersion: "PayloadFormatVersion",
        requestParameters: "RequestParameters",
        requestTemplates: "RequestTemplates",
        responseParameters: "ResponseParameters",
        templateSelectionExpression: "TemplateSelectionExpression",
        timeoutInMillis: "TimeoutInMillis",
        tlsConfig: "TlsConfig",
      },
    },
    { additionalProperties: s.json() },
  );
