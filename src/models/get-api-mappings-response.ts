import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMappingSchema, type ApiMapping } from "./api-mapping.js";

export type GetApiMappingsResponse = {
  /** The elements from this collection. */
  items?: ApiMapping[];
  /**
   * The next page of elements from this collection. Not valid for the last element of the
   * collection.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getApiMappingsResponseSchema: Schema<GetApiMappingsResponse> = s.object<GetApiMappingsResponse>(
  {
    items: s.optional(s.array(s.lazy(() => apiMappingSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      items: "Items",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
