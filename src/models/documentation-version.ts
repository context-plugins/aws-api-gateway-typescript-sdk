import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DocumentationVersion = {
  /** The version identifier of the API documentation snapshot. */
  version?: string;
  /** The date when the API documentation snapshot is created. */
  createdDate?: Date;
  /** The description of the API documentation snapshot. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentationVersionSchema: Schema<DocumentationVersion> = s.object<DocumentationVersion>(
  {
    version: s.optional(s.string()),
    createdDate: s.optional(s.dateTime()),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
