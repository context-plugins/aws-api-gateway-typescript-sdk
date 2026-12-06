import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApigatewayNotFoundException = {
  /** Describes the error encountered. */
  message?: string;
  /** The resource type. */
  resourceType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apigatewayNotFoundExceptionSchema: Schema<ApigatewayNotFoundException> =
  s.object<ApigatewayNotFoundException>(
    {
      message: s.optional(s.string()),
      resourceType: s.optional(s.string()),
      _keysMap: {
        message: "Message",
        resourceType: "ResourceType",
      },
    },
    { additionalProperties: s.json() },
  );
