import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cacheClusterSizeSchema, type CacheClusterSize } from "./cache-cluster-size.js";
import { canarySettingsSchema, type CanarySettings } from "./canary-settings.js";

export type RestapisStagesRequest = {
  /**
   * The name for the Stage resource. Stage names can only contain alphanumeric characters, hyphens,
   * and underscores. Maximum length is 128 characters.
   */
  stageName: string;
  /** The identifier of the Deployment resource for the Stage resource. */
  deploymentId: string;
  /** The description of the Stage resource. */
  description?: string;
  /** Whether cache clustering is enabled for the stage. */
  cacheClusterEnabled?: boolean;
  /**
   * The stage's cache capacity in GB. For more information about choosing a cache size, see
   * Enabling API caching to enhance responsiveness.
   */
  cacheClusterSize?: CacheClusterSize;
  /**
   * A map that defines the stage variables for the new Stage resource. Variable names can have
   * alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&=,]+.
   */
  variables?: Record<string, string>;
  /** The version of the associated API documentation. */
  documentationVersion?: string;
  canarySettings?: CanarySettings;
  /** Specifies whether active tracing with X-ray is enabled for the Stage. */
  tracingEnabled?: boolean;
  /**
   * The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up
   * to 128 characters and must not start with aws:. The tag value can be up to 256 characters.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restapisStagesRequestSchema: Schema<RestapisStagesRequest> = s.object<RestapisStagesRequest>(
  {
    stageName: s.string(),
    deploymentId: s.string(),
    description: s.optional(s.string()),
    cacheClusterEnabled: s.optional(s.boolean()),
    cacheClusterSize: s.optional(s.lazy(() => cacheClusterSizeSchema)),
    variables: s.optional(s.record(s.string(), s.string())),
    documentationVersion: s.optional(s.string()),
    canarySettings: s.optional(s.lazy(() => canarySettingsSchema)),
    tracingEnabled: s.optional(s.boolean()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
