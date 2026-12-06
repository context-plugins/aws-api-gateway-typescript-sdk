import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { basePathMappingSchema, type BasePathMapping } from "./base-path-mapping.js";

export type BasePathMappings = {
  /** The current page of elements from this collection. */
  items?: BasePathMapping[];
  /** The current pagination position in the paged result set. */
  position?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const basePathMappingsSchema: Schema<BasePathMappings> = s.object<BasePathMappings>(
  {
    items: s.optional(s.array(s.lazy(() => basePathMappingSchema))),
    position: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
