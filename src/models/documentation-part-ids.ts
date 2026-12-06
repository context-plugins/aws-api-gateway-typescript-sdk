import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DocumentationPartIds = {
  /** A list of the returned documentation part identifiers. */
  ids?: string[];
  /** A list of warning messages reported during import of documentation parts. */
  warnings?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentationPartIdsSchema: Schema<DocumentationPartIds> = s.object<DocumentationPartIds>(
  {
    ids: s.optional(s.array(s.string())),
    warnings: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
