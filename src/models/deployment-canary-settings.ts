import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeploymentCanarySettings = {
  /** The percentage (0.0-100.0) of traffic routed to the canary deployment. */
  percentTraffic?: number;
  /**
   * A stage variable overrides used for the canary release deployment. They can override existing
   * stage variables or add new stage variables for the canary release deployment. These stage
   * variables are represented as a string-to-string map between stage variable names and their
   * values.
   */
  stageVariableOverrides?: Record<string, string>;
  /**
   * A Boolean flag to indicate whether the canary release deployment uses the stage cache or not.
   */
  useStageCache?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentCanarySettingsSchema: Schema<DeploymentCanarySettings> =
  s.object<DeploymentCanarySettings>(
    {
      percentTraffic: s.optional(s.float64()),
      stageVariableOverrides: s.optional(s.record(s.string(), s.string())),
      useStageCache: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
