import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  documentationPartLocationSchema,
  type DocumentationPartLocation,
} from "./documentation-part-location.js";

export type RestapisDocumentationPartsRequest = {
  location: DocumentationPartLocation;
  /**
   * The new documentation content map of the targeted API entity. Enclosed key-value pairs are
   * API-specific, but only OpenAPI-compliant key-value pairs can be exported and, hence, published.
   */
  properties: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restapisDocumentationPartsRequestSchema: Schema<RestapisDocumentationPartsRequest> =
  s.object<RestapisDocumentationPartsRequest>(
    {
      location: documentationPartLocationSchema,
      properties: s.string(),
    },
    { additionalProperties: s.json() },
  );
