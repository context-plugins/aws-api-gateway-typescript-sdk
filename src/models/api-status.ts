import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The ApiStatus of the RestApi. */
export const ApiStatus = {
  Updating: "UPDATING",
  Available: "AVAILABLE",
  Pending: "PENDING",
  Failed: "FAILED",
} as const;
export type ApiStatus = (typeof ApiStatus)[keyof typeof ApiStatus] | (string & {});

export const apiStatusSchema: EnumSchema<ApiStatus> = s.enumOf<ApiStatus>(ApiStatus);
