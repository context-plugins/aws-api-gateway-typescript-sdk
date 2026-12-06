import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usagePlanKeySchema, type UsagePlanKey } from "./usage-plan-key.js";

export type UsagePlanKeys = {
  /** The current page of elements from this collection. */
  items?: UsagePlanKey[];
  /** The current pagination position in the paged result set. */
  position?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usagePlanKeysSchema: Schema<UsagePlanKeys> = s.object<UsagePlanKeys>(
  {
    items: s.optional(s.array(s.lazy(() => usagePlanKeySchema))),
    position: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
