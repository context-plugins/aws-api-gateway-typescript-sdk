import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current publishing status of the portal. */
export const PublishStatus = {
  Published: "PUBLISHED",
  PublishInProgress: "PUBLISH_IN_PROGRESS",
  PublishFailed: "PUBLISH_FAILED",
  DisableInProgress: "DISABLE_IN_PROGRESS",
  DisableFailed: "DISABLE_FAILED",
  Disabled: "DISABLED",
} as const;
export type PublishStatus = (typeof PublishStatus)[keyof typeof PublishStatus] | (string & {});

export const publishStatusSchema: EnumSchema<PublishStatus> = s.enumOf<PublishStatus>(PublishStatus);
