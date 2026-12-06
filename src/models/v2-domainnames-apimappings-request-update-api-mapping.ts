import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2DomainnamesApimappingsRequestUpdateApiMapping = {
  /** The API identifier. */
  apiId: string;
  /** The API mapping key. */
  apiMappingKey?: string;
  /** The API stage. */
  stage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainnamesApimappingsRequestUpdateApiMappingSchema: Schema<V2DomainnamesApimappingsRequestUpdateApiMapping> =
  s.object<V2DomainnamesApimappingsRequestUpdateApiMapping>(
    {
      apiId: s.string(),
      apiMappingKey: s.optional(s.string()),
      stage: s.optional(s.string()),
      _keysMap: {
        apiId: "ApiId",
        apiMappingKey: "ApiMappingKey",
        stage: "Stage",
      },
    },
    { additionalProperties: s.json() },
  );
