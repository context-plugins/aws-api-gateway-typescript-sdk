import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiKeySchema, type ApiKey } from "./api-key.js";

export type ApiKeys = {
  /**
   * A list of warning messages logged during the import of API keys when the failOnWarnings option
   * is set to true.
   */
  warnings?: string[];
  /** The current page of elements from this collection. */
  items?: ApiKey[];
  /** The current pagination position in the paged result set. */
  position?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiKeysSchema: Schema<ApiKeys> = s.object<ApiKeys>(
  {
    warnings: s.optional(s.array(s.string())),
    items: s.optional(s.array(s.lazy(() => apiKeySchema))),
    position: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
