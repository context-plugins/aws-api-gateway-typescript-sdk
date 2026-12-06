import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThrottleSettings = {
  /**
   * The API target request burst rate limit. This allows more requests through for a period of time
   * than the target rate limit.
   */
  burstLimit?: number;
  /** The API target request rate limit. */
  rateLimit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const throttleSettingsSchema: Schema<ThrottleSettings> = s.object<ThrottleSettings>(
  {
    burstLimit: s.optional(s.int()),
    rateLimit: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
