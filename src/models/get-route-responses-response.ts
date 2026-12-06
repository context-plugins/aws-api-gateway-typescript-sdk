import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeResponseSchema, type RouteResponse } from "./route-response.js";

export type GetRouteResponsesResponse = {
  /** The elements from this collection. */
  items?: RouteResponse[];
  /**
   * The next page of elements from this collection. Not valid for the last element of the
   * collection.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRouteResponsesResponseSchema: Schema<GetRouteResponsesResponse> =
  s.object<GetRouteResponsesResponse>(
    {
      items: s.optional(s.array(s.lazy(() => routeResponseSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
