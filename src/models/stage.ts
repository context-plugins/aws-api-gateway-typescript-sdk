import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessLogSettingsSchema, type AccessLogSettings } from "./access-log-settings.js";
import { cacheClusterSizeSchema, type CacheClusterSize } from "./cache-cluster-size.js";
import { cacheClusterStatusSchema, type CacheClusterStatus } from "./cache-cluster-status.js";
import { canarySettingsSchema, type CanarySettings } from "./canary-settings.js";
import { methodSettingSchema, type MethodSetting } from "./method-setting.js";

export type Stage = {
  /** The identifier of the Deployment that the stage points to. */
  deploymentId?: string;
  /** The identifier of a client certificate for an API stage. */
  clientCertificateId?: string;
  /**
   * The name of the stage is the first path segment in the Uniform Resource Identifier (URI) of a
   * call to API Gateway. Stage names can only contain alphanumeric characters, hyphens, and
   * underscores. Maximum length is 128 characters.
   */
  stageName?: string;
  /** The stage's description. */
  description?: string;
  /**
   * Specifies whether a cache cluster is enabled for the stage. To activate a method-level cache,
   * set CachingEnabled to true for a method.
   */
  cacheClusterEnabled?: boolean;
  /**
   * The stage's cache capacity in GB. For more information about choosing a cache size, see
   * Enabling API caching to enhance responsiveness.
   */
  cacheClusterSize?: CacheClusterSize;
  /** The status of the cache cluster for the stage, if enabled. */
  cacheClusterStatus?: CacheClusterStatus;
  /**
   * A map that defines the method settings for a Stage resource. Keys (designated as
   * /{method_setting_key below) are method paths defined as {resource_path}/{http_method} for an
   * individual method override, or /\*&#47;\* for overriding all methods in the stage.
   */
  methodSettings?: Record<string, MethodSetting>;
  /**
   * A map that defines the stage variables for a Stage resource. Variable names can have
   * alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&=,]+.
   */
  variables?: Record<string, string>;
  /** The version of the associated API documentation. */
  documentationVersion?: string;
  accessLogSettings?: AccessLogSettings;
  canarySettings?: CanarySettings;
  /** Specifies whether active tracing with X-ray is enabled for the Stage. */
  tracingEnabled?: boolean;
  /** The ARN of the WebAcl associated with the Stage. */
  webAclArn?: string;
  /** The collection of tags. Each tag element is associated with a given resource. */
  tags?: Record<string, string>;
  /** The timestamp when the stage was created. */
  createdDate?: Date;
  /** The timestamp when the stage last updated. */
  lastUpdatedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stageSchema: Schema<Stage> = s.object<Stage>(
  {
    deploymentId: s.optional(s.string()),
    clientCertificateId: s.optional(s.string()),
    stageName: s.optional(s.string()),
    description: s.optional(s.string()),
    cacheClusterEnabled: s.optional(s.boolean()),
    cacheClusterSize: s.optional(s.lazy(() => cacheClusterSizeSchema)),
    cacheClusterStatus: s.optional(s.lazy(() => cacheClusterStatusSchema)),
    methodSettings: s.optional(
      s.record(
        s.string(),
        s.lazy(() => methodSettingSchema),
      ),
    ),
    variables: s.optional(s.record(s.string(), s.string())),
    documentationVersion: s.optional(s.string()),
    accessLogSettings: s.optional(s.lazy(() => accessLogSettingsSchema)),
    canarySettings: s.optional(s.lazy(() => canarySettingsSchema)),
    tracingEnabled: s.optional(s.boolean()),
    webAclArn: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    createdDate: s.optional(s.dateTime()),
    lastUpdatedDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
