import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  productPageSummaryNoBodySchema,
  type ProductPageSummaryNoBody,
} from "./product-page-summary-no-body.js";

export type ListProductPagesResponse = {
  /** The elements from this collection. */
  items?: ProductPageSummaryNoBody[];
  /**
   * The next page of elements from this collection. Not valid for the last element of the
   * collection.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProductPagesResponseSchema: Schema<ListProductPagesResponse> =
  s.object<ListProductPagesResponse>(
    {
      items: s.optional(s.array(s.lazy(() => productPageSummaryNoBodySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
