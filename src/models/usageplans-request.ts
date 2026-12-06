import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiStageSchema, type ApiStage } from "./api-stage.js";
import { quotaSettingsSchema, type QuotaSettings } from "./quota-settings.js";
import { throttleSettingsSchema, type ThrottleSettings } from "./throttle-settings.js";

export type UsageplansRequest = {
  /** The name of the usage plan. */
  name: string;
  /** The description of the usage plan. */
  description?: string;
  /** The associated API stages of the usage plan. */
  apiStages?: ApiStage[];
  throttle?: ThrottleSettings;
  quota?: QuotaSettings;
  /**
   * The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up
   * to 128 characters and must not start with aws:. The tag value can be up to 256 characters.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageplansRequestSchema: Schema<UsageplansRequest> = s.object<UsageplansRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    apiStages: s.optional(s.array(s.lazy(() => apiStageSchema))),
    throttle: s.optional(s.lazy(() => throttleSettingsSchema)),
    quota: s.optional(s.lazy(() => quotaSettingsSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
