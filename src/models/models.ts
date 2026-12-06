import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelSchema, type Model } from "./model.js";

export type Models = {
  /** The current page of elements from this collection. */
  items?: Model[];
  /** The current pagination position in the paged result set. */
  position?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelsSchema: Schema<Models> = s.object<Models>(
  {
    items: s.optional(s.array(s.lazy(() => modelSchema))),
    position: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
