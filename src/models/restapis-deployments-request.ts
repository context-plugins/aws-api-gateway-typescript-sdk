import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cacheClusterSizeSchema, type CacheClusterSize } from "./cache-cluster-size.js";
import {
  deploymentCanarySettingsSchema,
  type DeploymentCanarySettings,
} from "./deployment-canary-settings.js";

export type RestapisDeploymentsRequest = {
  /** The name of the Stage resource for the Deployment resource to create. */
  stageName?: string;
  /** The description of the Stage resource for the Deployment resource to create. */
  stageDescription?: string;
  /** The description for the Deployment resource to create. */
  description?: string;
  /** Enables a cache cluster for the Stage resource specified in the input. */
  cacheClusterEnabled?: boolean;
  /**
   * The stage's cache capacity in GB. For more information about choosing a cache size, see
   * Enabling API caching to enhance responsiveness.
   */
  cacheClusterSize?: CacheClusterSize;
  /**
   * A map that defines the stage variables for the Stage resource that is associated with the new
   * deployment. Variable names can have alphanumeric and underscore characters, and the values must
   * match [A-Za-z0-9-._~:/?#&=,]+.
   */
  variables?: Record<string, string>;
  canarySettings?: DeploymentCanarySettings;
  /** Specifies whether active tracing with X-ray is enabled for the Stage. */
  tracingEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restapisDeploymentsRequestSchema: Schema<RestapisDeploymentsRequest> =
  s.object<RestapisDeploymentsRequest>(
    {
      stageName: s.optional(s.string()),
      stageDescription: s.optional(s.string()),
      description: s.optional(s.string()),
      cacheClusterEnabled: s.optional(s.boolean()),
      cacheClusterSize: s.optional(s.lazy(() => cacheClusterSizeSchema)),
      variables: s.optional(s.record(s.string(), s.string())),
      canarySettings: s.optional(s.lazy(() => deploymentCanarySettingsSchema)),
      tracingEnabled: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
