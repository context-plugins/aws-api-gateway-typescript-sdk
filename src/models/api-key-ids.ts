import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiKeyIds = {
  /** A list of all the ApiKey identifiers. */
  ids?: string[];
  /** A list of warning messages. */
  warnings?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiKeyIdsSchema: Schema<ApiKeyIds> = s.object<ApiKeyIds>(
  {
    ids: s.optional(s.array(s.string())),
    warnings: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
