import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The stage's cache capacity in GB. For more information about choosing a cache size, see Enabling
 * API caching to enhance responsiveness.
 */
export const CacheClusterSize = {
  _05: "0.5",
  _16: "1.6",
  _61: "6.1",
  _135: "13.5",
  _284: "28.4",
  _582: "58.2",
  _118: "118",
  _237: "237",
} as const;
export type CacheClusterSize = (typeof CacheClusterSize)[keyof typeof CacheClusterSize] | (string & {});

export const cacheClusterSizeSchema: EnumSchema<CacheClusterSize> =
  s.enumOf<CacheClusterSize>(CacheClusterSize);
