import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the logging level for this route: INFO, ERROR, or OFF. This property affects the log
 * entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.
 */
export const LoggingLevel = {
  Error: "ERROR",
  Info: "INFO",
  Off: "OFF",
} as const;
export type LoggingLevel = (typeof LoggingLevel)[keyof typeof LoggingLevel] | (string & {});

export const loggingLevelSchema: EnumSchema<LoggingLevel> = s.enumOf<LoggingLevel>(LoggingLevel);
