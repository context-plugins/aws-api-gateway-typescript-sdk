import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the cache cluster for the stage, if enabled. */
export const CacheClusterStatus = {
  CreateInProgress: "CREATE_IN_PROGRESS",
  Available: "AVAILABLE",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  NotAvailable: "NOT_AVAILABLE",
  FlushInProgress: "FLUSH_IN_PROGRESS",
} as const;
export type CacheClusterStatus = (typeof CacheClusterStatus)[keyof typeof CacheClusterStatus] | (string & {});

export const cacheClusterStatusSchema: EnumSchema<CacheClusterStatus> =
  s.enumOf<CacheClusterStatus>(CacheClusterStatus);
