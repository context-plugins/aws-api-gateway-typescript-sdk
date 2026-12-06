import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { previewStatusSchema, type PreviewStatus } from "./preview-status.js";
import { statusExceptionSchema, type StatusException } from "./status-exception.js";

export type Preview = {
  /** The status of the preview. */
  previewStatus: PreviewStatus;
  /** The URL of the preview. */
  previewUrl?: string;
  statusException?: StatusException;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const previewSchema: Schema<Preview> = s.object<Preview>(
  {
    previewStatus: previewStatusSchema,
    previewUrl: s.optional(s.string()),
    statusException: s.optional(s.lazy(() => statusExceptionSchema)),
    _keysMap: {
      previewStatus: "PreviewStatus",
      previewUrl: "PreviewUrl",
      statusException: "StatusException",
    },
  },
  { additionalProperties: s.json() },
);
