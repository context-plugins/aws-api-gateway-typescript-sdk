import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The publish status. */
export const PublishStatusPortalSummary = {
  Published: "PUBLISHED",
  PublishInProgress: "PUBLISH_IN_PROGRESS",
  PublishFailed: "PUBLISH_FAILED",
  DisableInProgress: "DISABLE_IN_PROGRESS",
  DisableFailed: "DISABLE_FAILED",
  Disabled: "DISABLED",
} as const;
export type PublishStatusPortalSummary =
  | (typeof PublishStatusPortalSummary)[keyof typeof PublishStatusPortalSummary]
  | (string & {});

export const publishStatusPortalSummarySchema: EnumSchema<PublishStatusPortalSummary> =
  s.enumOf<PublishStatusPortalSummary>(PublishStatusPortalSummary);
