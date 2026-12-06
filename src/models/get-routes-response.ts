import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeSchema, type Route } from "./route.js";

export type GetRoutesResponse = {
  /** The elements from this collection. */
  items?: Route[];
  /**
   * The next page of elements from this collection. Not valid for the last element of the
   * collection.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRoutesResponseSchema: Schema<GetRoutesResponse> = s.object<GetRoutesResponse>(
  {
    items: s.optional(s.array(s.lazy(() => routeSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      items: "Items",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
