import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { throttleSettingsSchema, type ThrottleSettings } from "./throttle-settings.js";

export type ApiStage = {
  /** API Id of the associated API stage in a usage plan. */
  apiId?: string;
  /** API stage name of the associated API stage in a usage plan. */
  stage?: string;
  /** Map containing method level throttling information for API stage in a usage plan. */
  throttle?: Record<string, ThrottleSettings>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiStageSchema: Schema<ApiStage> = s.object<ApiStage>(
  {
    apiId: s.optional(s.string()),
    stage: s.optional(s.string()),
    throttle: s.optional(
      s.record(
        s.string(),
        s.lazy(() => throttleSettingsSchema),
      ),
    ),
  },
  { additionalProperties: s.json() },
);
