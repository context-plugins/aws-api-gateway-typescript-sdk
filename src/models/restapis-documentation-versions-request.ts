import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RestapisDocumentationVersionsRequest = {
  /** The version identifier of the new snapshot. */
  documentationVersion: string;
  /** The stage name to be associated with the new documentation snapshot. */
  stageName?: string;
  /** A description about the new documentation snapshot. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restapisDocumentationVersionsRequestSchema: Schema<RestapisDocumentationVersionsRequest> =
  s.object<RestapisDocumentationVersionsRequest>(
    {
      documentationVersion: s.string(),
      stageName: s.optional(s.string()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
