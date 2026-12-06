import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RestapisGatewayresponsesRequest = {
  /** The HTTP status code of the GatewayResponse. */
  statusCode?: string;
  /**
   * Response parameters (paths, query strings and headers) of the GatewayResponse as a
   * string-to-string map of key-value pairs.
   */
  responseParameters?: Record<string, string>;
  /** Response templates of the GatewayResponse as a string-to-string map of key-value pairs. */
  responseTemplates?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restapisGatewayresponsesRequestSchema: Schema<RestapisGatewayresponsesRequest> =
  s.object<RestapisGatewayresponsesRequest>(
    {
      statusCode: s.optional(s.string()),
      responseParameters: s.optional(s.record(s.string(), s.string())),
      responseTemplates: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
