import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portalSummarySchema, type PortalSummary } from "./portal-summary.js";

export type ListPortalsResponse = {
  /** The elements from this collection. */
  items?: PortalSummary[];
  /**
   * The next page of elements from this collection. Not valid for the last element of the
   * collection.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPortalsResponseSchema: Schema<ListPortalsResponse> = s.object<ListPortalsResponse>(
  {
    items: s.optional(s.array(s.lazy(() => portalSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      items: "Items",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
