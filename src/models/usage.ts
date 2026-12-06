import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Usage = {
  /** The plan Id associated with this usage data. */
  usagePlanId?: string;
  /** The starting date of the usage data. */
  startDate?: string;
  /** The ending date of the usage data. */
  endDate?: string;
  /**
   * The usage data, as daily logs of used and remaining quotas, over the specified time interval
   * indexed over the API keys in a usage plan. For example, {..., "values" : { "{api_key}" : [ [0,
   * 100], [10, 90], [100, 10]]}, where {api_key} stands for an API key value and the daily log
   * entry is of the format [used quota, remaining quota].
   */
  items?: Record<string, unknown>;
  /** The current pagination position in the paged result set. */
  position?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageSchema: Schema<Usage> = s.object<Usage>(
  {
    usagePlanId: s.optional(s.string()),
    startDate: s.optional(s.string()),
    endDate: s.optional(s.string()),
    items: s.optional(s.record(s.string(), s.unknown())),
    position: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
