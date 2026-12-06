import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apigatewayVpcLinkSchema, type ApigatewayVpcLink } from "./apigateway-vpc-link.js";

export type GetVpcLinksResponse = {
  /** A collection of VPC links. */
  items?: ApigatewayVpcLink[];
  /**
   * The next page of elements from this collection. Not valid for the last element of the
   * collection.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getVpcLinksResponseSchema: Schema<GetVpcLinksResponse> = s.object<GetVpcLinksResponse>(
  {
    items: s.optional(s.array(s.lazy(() => apigatewayVpcLinkSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      items: "Items",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
