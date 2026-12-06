import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  productRestEndpointPageSummaryNoBodySchema,
  type ProductRestEndpointPageSummaryNoBody,
} from "./product-rest-endpoint-page-summary-no-body.js";

export type ListProductRestEndpointPagesResponse = {
  /** The elements from this collection. */
  items?: ProductRestEndpointPageSummaryNoBody[];
  /**
   * The next page of elements from this collection. Not valid for the last element of the
   * collection.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProductRestEndpointPagesResponseSchema: Schema<ListProductRestEndpointPagesResponse> =
  s.object<ListProductRestEndpointPagesResponse>(
    {
      items: s.optional(s.array(s.lazy(() => productRestEndpointPageSummaryNoBodySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
