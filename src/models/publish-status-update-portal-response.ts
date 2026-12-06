import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The publishStatus. */
export const PublishStatusUpdatePortalResponse = {
  Published: "PUBLISHED",
  PublishInProgress: "PUBLISH_IN_PROGRESS",
  PublishFailed: "PUBLISH_FAILED",
  DisableInProgress: "DISABLE_IN_PROGRESS",
  DisableFailed: "DISABLE_FAILED",
  Disabled: "DISABLED",
} as const;
export type PublishStatusUpdatePortalResponse =
  | (typeof PublishStatusUpdatePortalResponse)[keyof typeof PublishStatusUpdatePortalResponse]
  | (string & {});

export const publishStatusUpdatePortalResponseSchema: EnumSchema<PublishStatusUpdatePortalResponse> =
  s.enumOf<PublishStatusUpdatePortalResponse>(PublishStatusUpdatePortalResponse);
