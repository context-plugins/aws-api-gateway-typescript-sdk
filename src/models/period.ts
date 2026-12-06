import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The time period in which the limit applies. Valid values are "DAY", "WEEK" or "MONTH". */
export const Period = {
  Day: "DAY",
  Week: "WEEK",
  Month: "MONTH",
} as const;
export type Period = (typeof Period)[keyof typeof Period] | (string & {});

export const periodSchema: EnumSchema<Period> = s.enumOf<Period>(Period);
