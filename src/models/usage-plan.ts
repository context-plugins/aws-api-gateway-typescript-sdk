import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiStageSchema, type ApiStage } from "./api-stage.js";
import { quotaSettingsSchema, type QuotaSettings } from "./quota-settings.js";
import { throttleSettingsSchema, type ThrottleSettings } from "./throttle-settings.js";

export type UsagePlan = {
  /** The identifier of a UsagePlan resource. */
  id?: string;
  /** The name of a usage plan. */
  name?: string;
  /** The description of a usage plan. */
  description?: string;
  /** The associated API stages of a usage plan. */
  apiStages?: ApiStage[];
  throttle?: ThrottleSettings;
  quota?: QuotaSettings;
  /**
   * The Amazon Web Services Marketplace product identifier to associate with the usage plan as a
   * SaaS product on the Amazon Web Services Marketplace.
   */
  productCode?: string;
  /** The collection of tags. Each tag element is associated with a given resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usagePlanSchema: Schema<UsagePlan> = s.object<UsagePlan>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    apiStages: s.optional(s.array(s.lazy(() => apiStageSchema))),
    throttle: s.optional(s.lazy(() => throttleSettingsSchema)),
    quota: s.optional(s.lazy(() => quotaSettingsSchema)),
    productCode: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
