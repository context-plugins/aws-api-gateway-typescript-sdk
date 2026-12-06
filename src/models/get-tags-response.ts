import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetTagsResponse = {
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTagsResponseSchema: Schema<GetTagsResponse> = s.object<GetTagsResponse>(
  {
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
