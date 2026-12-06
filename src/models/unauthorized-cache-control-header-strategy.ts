import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies how to handle unauthorized requests for cache invalidation. */
export const UnauthorizedCacheControlHeaderStrategy = {
  FailWith403: "FAIL_WITH_403",
  SucceedWithResponseHeader: "SUCCEED_WITH_RESPONSE_HEADER",
  SucceedWithoutResponseHeader: "SUCCEED_WITHOUT_RESPONSE_HEADER",
} as const;
export type UnauthorizedCacheControlHeaderStrategy =
  | (typeof UnauthorizedCacheControlHeaderStrategy)[keyof typeof UnauthorizedCacheControlHeaderStrategy]
  | (string & {});

export const unauthorizedCacheControlHeaderStrategySchema: EnumSchema<UnauthorizedCacheControlHeaderStrategy> =
  s.enumOf<UnauthorizedCacheControlHeaderStrategy>(UnauthorizedCacheControlHeaderStrategy);
