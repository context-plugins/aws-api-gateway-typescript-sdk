import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RestapisResourcesMethodsHttpMethodResponsesStatusCodeRequest = {
  /**
   * A key-value map specifying required or optional response parameters that API Gateway can send
   * back to the caller. A key defines a method response header name and the associated value is a
   * Boolean flag indicating whether the method response parameter is required or not. The method
   * response header names must match the pattern of method.response.header.{name}, where name is a
   * valid and unique header name. The response parameter names defined here are available in the
   * integration response to be mapped from an integration response header expressed in
   * integration.response.header.{name}, a static val
   */
  responseParameters?: Record<string, boolean>;
  /**
   * Specifies the Model resources used for the response's content type. Response models are
   * represented as a key/value map, with a content type as the key and a Model name as the value.
   */
  responseModels?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restapisResourcesMethodsHttpMethodResponsesStatusCodeRequestSchema: Schema<RestapisResourcesMethodsHttpMethodResponsesStatusCodeRequest> =
  s.object<RestapisResourcesMethodsHttpMethodResponsesStatusCodeRequest>(
    {
      responseParameters: s.optional(s.record(s.string(), s.boolean())),
      responseModels: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
