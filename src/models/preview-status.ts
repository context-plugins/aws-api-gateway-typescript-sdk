import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the preview. */
export const PreviewStatus = {
  PreviewInProgress: "PREVIEW_IN_PROGRESS",
  PreviewFailed: "PREVIEW_FAILED",
  PreviewReady: "PREVIEW_READY",
} as const;
export type PreviewStatus = (typeof PreviewStatus)[keyof typeof PreviewStatus] | (string & {});

export const previewStatusSchema: EnumSchema<PreviewStatus> = s.enumOf<PreviewStatus>(PreviewStatus);
