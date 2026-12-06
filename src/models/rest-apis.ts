import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { restApiSchema, type RestApi } from "./rest-api.js";

export type RestApis = {
  /** The current page of elements from this collection. */
  items?: RestApi[];
  /** The current pagination position in the paged result set. */
  position?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restApisSchema: Schema<RestApis> = s.object<RestApis>(
  {
    items: s.optional(s.array(s.lazy(() => restApiSchema))),
    position: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
