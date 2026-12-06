import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usagePlanSchema, type UsagePlan } from "./usage-plan.js";

export type UsagePlans = {
  /** The current page of elements from this collection. */
  items?: UsagePlan[];
  /** The current pagination position in the paged result set. */
  position?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usagePlansSchema: Schema<UsagePlans> = s.object<UsagePlans>(
  {
    items: s.optional(s.array(s.lazy(() => usagePlanSchema))),
    position: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
