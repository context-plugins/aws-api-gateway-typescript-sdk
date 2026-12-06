import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { periodSchema, type Period } from "./period.js";

export type QuotaSettings = {
  /** The target maximum number of requests that can be made in a given time period. */
  limit?: number;
  /** The number of requests subtracted from the given limit in the initial time period. */
  offset?: number;
  /** The time period in which the limit applies. Valid values are "DAY", "WEEK" or "MONTH". */
  period?: Period;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quotaSettingsSchema: Schema<QuotaSettings> = s.object<QuotaSettings>(
  {
    limit: s.optional(s.int()),
    offset: s.optional(s.int()),
    period: s.optional(s.lazy(() => periodSchema)),
  },
  { additionalProperties: s.json() },
);
