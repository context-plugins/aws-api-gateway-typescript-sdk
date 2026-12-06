import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loggingLevelSchema, type LoggingLevel } from "./logging-level.js";

export type RouteSettings = {
  /**
   * Specifies whether (true) or not (false) data trace logging is enabled for this route. This
   * property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket
   * APIs.
   */
  dataTraceEnabled?: boolean;
  /** Specifies whether detailed metrics are enabled. */
  detailedMetricsEnabled?: boolean;
  /**
   * Specifies the logging level for this route: INFO, ERROR, or OFF. This property affects the log
   * entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.
   */
  loggingLevel?: LoggingLevel;
  /** Specifies the throttling burst limit. */
  throttlingBurstLimit?: number;
  /** Specifies the throttling rate limit. */
  throttlingRateLimit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeSettingsSchema: Schema<RouteSettings> = s.object<RouteSettings>(
  {
    dataTraceEnabled: s.optional(s.boolean()),
    detailedMetricsEnabled: s.optional(s.boolean()),
    loggingLevel: s.optional(s.lazy(() => loggingLevelSchema)),
    throttlingBurstLimit: s.optional(s.int()),
    throttlingRateLimit: s.optional(s.float64()),
    _keysMap: {
      dataTraceEnabled: "DataTraceEnabled",
      detailedMetricsEnabled: "DetailedMetricsEnabled",
      loggingLevel: "LoggingLevel",
      throttlingBurstLimit: "ThrottlingBurstLimit",
      throttlingRateLimit: "ThrottlingRateLimit",
    },
  },
  { additionalProperties: s.json() },
);
