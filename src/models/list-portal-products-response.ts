import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portalProductSummarySchema, type PortalProductSummary } from "./portal-product-summary.js";

export type ListPortalProductsResponse = {
  /** The elements from this collection. */
  items?: PortalProductSummary[];
  /**
   * The next page of elements from this collection. Not valid for the last element of the
   * collection.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPortalProductsResponseSchema: Schema<ListPortalProductsResponse> =
  s.object<ListPortalProductsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => portalProductSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
