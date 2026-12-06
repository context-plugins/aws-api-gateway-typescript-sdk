import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceSchema, type Resource } from "./resource.js";

export type Resources = {
  /** The current page of elements from this collection. */
  items?: Resource[];
  /** The current pagination position in the paged result set. */
  position?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourcesSchema: Schema<Resources> = s.object<Resources>(
  {
    items: s.optional(s.array(s.lazy(() => resourceSchema))),
    position: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
