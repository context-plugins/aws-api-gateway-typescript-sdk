import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The publish status of a portal. */
export const PublishStatusGetPortalResponse = {
  Published: "PUBLISHED",
  PublishInProgress: "PUBLISH_IN_PROGRESS",
  PublishFailed: "PUBLISH_FAILED",
  DisableInProgress: "DISABLE_IN_PROGRESS",
  DisableFailed: "DISABLE_FAILED",
  Disabled: "DISABLED",
} as const;
export type PublishStatusGetPortalResponse =
  | (typeof PublishStatusGetPortalResponse)[keyof typeof PublishStatusGetPortalResponse]
  | (string & {});

export const publishStatusGetPortalResponseSchema: EnumSchema<PublishStatusGetPortalResponse> =
  s.enumOf<PublishStatusGetPortalResponse>(PublishStatusGetPortalResponse);
