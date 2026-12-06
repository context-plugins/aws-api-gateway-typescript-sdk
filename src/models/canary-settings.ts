import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CanarySettings = {
  /** The percent (0-100) of traffic diverted to a canary deployment. */
  percentTraffic?: number;
  /** The ID of the canary deployment. */
  deploymentId?: string;
  /**
   * Stage variables overridden for a canary release deployment, including new stage variables
   * introduced in the canary. These stage variables are represented as a string-to-string map
   * between stage variable names and their values.
   */
  stageVariableOverrides?: Record<string, string>;
  /** A Boolean flag to indicate whether the canary deployment uses the stage cache or not. */
  useStageCache?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canarySettingsSchema: Schema<CanarySettings> = s.object<CanarySettings>(
  {
    percentTraffic: s.optional(s.float64()),
    deploymentId: s.optional(s.string()),
    stageVariableOverrides: s.optional(s.record(s.string(), s.string())),
    useStageCache: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
