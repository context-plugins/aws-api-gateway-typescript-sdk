import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentationVersionSchema, type DocumentationVersion } from "./documentation-version.js";

export type DocumentationVersions = {
  /** The current page of elements from this collection. */
  items?: DocumentationVersion[];
  /** The current pagination position in the paged result set. */
  position?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentationVersionsSchema: Schema<DocumentationVersions> = s.object<DocumentationVersions>(
  {
    items: s.optional(s.array(s.lazy(() => documentationVersionSchema))),
    position: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
