import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { throttleSettingsSchema, type ThrottleSettings } from "./throttle-settings.js";

export type Account = {
  /** The ARN of an Amazon CloudWatch role for the current Account. */
  cloudwatchRoleArn?: string;
  throttleSettings?: ThrottleSettings;
  /**
   * A list of features supported for the account. When usage plans are enabled, the features list
   * will include an entry of "UsagePlans".
   */
  features?: string[];
  /** The version of the API keys used for the account. */
  apiKeyVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountSchema: Schema<Account> = s.object<Account>(
  {
    cloudwatchRoleArn: s.optional(s.string()),
    throttleSettings: s.optional(s.lazy(() => throttleSettingsSchema)),
    features: s.optional(s.array(s.string())),
    apiKeyVersion: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
