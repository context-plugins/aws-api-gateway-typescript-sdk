import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MethodResponse = {
  /** The method response's status code. */
  statusCode?: string;
  /**
   * A key-value map specifying required or optional response parameters that API Gateway can send
   * back to the caller. A key defines a method response header and the value specifies whether the
   * associated method response header is required or not. The expression of the key must match the
   * pattern method.response.header.{name}, where name is a valid and unique header name. API
   * Gateway passes certain integration response data to the method response headers specified here
   * according to the mapping you prescribe in the API's IntegrationResponse. The integration
   * response data that can be mapped include an
   */
  responseParameters?: Record<string, boolean>;
  /**
   * Specifies the Model resources used for the response's content-type. Response models are
   * represented as a key/value map, with a content-type as the key and a Model name as the value.
   */
  responseModels?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const methodResponseSchema: Schema<MethodResponse> = s.object<MethodResponse>(
  {
    statusCode: s.optional(s.string()),
    responseParameters: s.optional(s.record(s.string(), s.boolean())),
    responseModels: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
