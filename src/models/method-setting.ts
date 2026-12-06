import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  unauthorizedCacheControlHeaderStrategySchema,
  type UnauthorizedCacheControlHeaderStrategy,
} from "./unauthorized-cache-control-header-strategy.js";

export type MethodSetting = {
  /** Specifies whether Amazon CloudWatch metrics are enabled for this method. */
  metricsEnabled?: boolean;
  /**
   * Specifies the logging level for this method, which affects the log entries pushed to Amazon
   * CloudWatch Logs. Valid values are OFF, ERROR, and INFO. Choose ERROR to write only error-level
   * entries to CloudWatch Logs, or choose INFO to include all ERROR events as well as extra
   * informational events.
   */
  loggingLevel?: string;
  /**
   * Specifies whether data trace logging is enabled for this method, which affects the log entries
   * pushed to Amazon CloudWatch Logs. This can be useful to troubleshoot APIs, but can result in
   * logging sensitive data. We recommend that you don't enable this option for production APIs.
   */
  dataTraceEnabled?: boolean;
  /** Specifies the throttling burst limit. */
  throttlingBurstLimit?: number;
  /** Specifies the throttling rate limit. */
  throttlingRateLimit?: number;
  /**
   * Specifies whether responses should be cached and returned for requests. A cache cluster must be
   * enabled on the stage for responses to be cached.
   */
  cachingEnabled?: boolean;
  /**
   * Specifies the time to live (TTL), in seconds, for cached responses. The higher the TTL, the
   * longer the response will be cached.
   */
  cacheTtlInSeconds?: number;
  /** Specifies whether the cached responses are encrypted. */
  cacheDataEncrypted?: boolean;
  /** Specifies whether authorization is required for a cache invalidation request. */
  requireAuthorizationForCacheControl?: boolean;
  /** Specifies how to handle unauthorized requests for cache invalidation. */
  unauthorizedCacheControlHeaderStrategy?: UnauthorizedCacheControlHeaderStrategy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const methodSettingSchema: Schema<MethodSetting> = s.object<MethodSetting>(
  {
    metricsEnabled: s.optional(s.boolean()),
    loggingLevel: s.optional(s.string()),
    dataTraceEnabled: s.optional(s.boolean()),
    throttlingBurstLimit: s.optional(s.int()),
    throttlingRateLimit: s.optional(s.float64()),
    cachingEnabled: s.optional(s.boolean()),
    cacheTtlInSeconds: s.optional(s.int()),
    cacheDataEncrypted: s.optional(s.boolean()),
    requireAuthorizationForCacheControl: s.optional(s.boolean()),
    unauthorizedCacheControlHeaderStrategy: s.optional(
      s.lazy(() => unauthorizedCacheControlHeaderStrategySchema),
    ),
  },
  { additionalProperties: s.json() },
);
