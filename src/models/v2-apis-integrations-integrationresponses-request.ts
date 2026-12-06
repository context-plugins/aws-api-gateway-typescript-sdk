import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contentHandlingStrategyV2ApisIntegrationsIntegrationresponsesRequestSchema,
  type ContentHandlingStrategyV2ApisIntegrationsIntegrationresponsesRequest,
} from "./content-handling-strategy-v2-apis-integrations-integrationresponses-request.js";

export type V2ApisIntegrationsIntegrationresponsesRequest = {
  /**
   * Specifies how to handle response payload content type conversions. Supported values are
   * CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors: CONVERT_TO_BINARY:
   * Converts a response payload from a Base64-encoded string to the corresponding binary blob.
   * CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string. If
   * this property is not defined, the response payload will be passed through from the integration
   * response to the route response or method response without modification.
   */
  contentHandlingStrategy?: ContentHandlingStrategyV2ApisIntegrationsIntegrationresponsesRequest;
  /** The integration response key. */
  integrationResponseKey: string;
  /**
   * A key-value map specifying response parameters that are passed to the method response from the
   * backend. The key is a method response header parameter name and the mapped value is an
   * integration response header value, a static value enclosed within a pair of single quotes, or a
   * JSON expression from the integration response body. The mapping key must match the pattern of
   * method.response.header.{name}, where {name} is a valid and unique header name. The mapped
   * non-static value must match the pattern of integration.response.header.{name} or
   * integration.response.body.{JSON-expression}, where {name}
   */
  responseParameters?: Record<string, string>;
  /**
   * The collection of response templates for the integration response as a string-to-string map of
   * key-value pairs. Response templates are represented as a key/value map, with a content-type as
   * the key and a template as the value.
   */
  responseTemplates?: Record<string, string>;
  /**
   * The template selection expression for the integration response. Supported only for WebSocket
   * APIs.
   */
  templateSelectionExpression?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2ApisIntegrationsIntegrationresponsesRequestSchema: Schema<V2ApisIntegrationsIntegrationresponsesRequest> =
  s.object<V2ApisIntegrationsIntegrationresponsesRequest>(
    {
      contentHandlingStrategy: s.optional(
        s.lazy(() => contentHandlingStrategyV2ApisIntegrationsIntegrationresponsesRequestSchema),
      ),
      integrationResponseKey: s.string(),
      responseParameters: s.optional(s.record(s.string(), s.string())),
      responseTemplates: s.optional(s.record(s.string(), s.string())),
      templateSelectionExpression: s.optional(s.string()),
      _keysMap: {
        contentHandlingStrategy: "ContentHandlingStrategy",
        integrationResponseKey: "IntegrationResponseKey",
        responseParameters: "ResponseParameters",
        responseTemplates: "ResponseTemplates",
        templateSelectionExpression: "TemplateSelectionExpression",
      },
    },
    { additionalProperties: s.json() },
  );
