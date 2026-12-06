import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateApiMappingResponse = {
  /** The API identifier. */
  apiId?: string;
  /** The API mapping identifier. */
  apiMappingId?: string;
  /** The API mapping key. */
  apiMappingKey?: string;
  /** The API stage. */
  stage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateApiMappingResponseSchema: Schema<UpdateApiMappingResponse> =
  s.object<UpdateApiMappingResponse>(
    {
      apiId: s.optional(s.string()),
      apiMappingId: s.optional(s.string()),
      apiMappingKey: s.optional(s.string()),
      stage: s.optional(s.string()),
      _keysMap: {
        apiId: "ApiId",
        apiMappingId: "ApiMappingId",
        apiMappingKey: "ApiMappingKey",
        stage: "Stage",
      },
    },
    { additionalProperties: s.json() },
  );
