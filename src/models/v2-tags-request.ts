import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2TagsRequest = {
  /** The collection of tags. Each tag element is associated with a given resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2TagsRequestSchema: Schema<V2TagsRequest> = s.object<V2TagsRequest>(
  {
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
