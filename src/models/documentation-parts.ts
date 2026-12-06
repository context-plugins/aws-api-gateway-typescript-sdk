import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentationPartSchema, type DocumentationPart } from "./documentation-part.js";

export type DocumentationParts = {
  /** The current page of elements from this collection. */
  items?: DocumentationPart[];
  /** The current pagination position in the paged result set. */
  position?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentationPartsSchema: Schema<DocumentationParts> = s.object<DocumentationParts>(
  {
    items: s.optional(s.array(s.lazy(() => documentationPartSchema))),
    position: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
