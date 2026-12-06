import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apigatewayDomainNameSchema, type ApigatewayDomainName } from "./apigateway-domain-name.js";

export type GetDomainNamesResponse = {
  /** The elements from this collection. */
  items?: ApigatewayDomainName[];
  /**
   * The next page of elements from this collection. Not valid for the last element of the
   * collection.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDomainNamesResponseSchema: Schema<GetDomainNamesResponse> = s.object<GetDomainNamesResponse>(
  {
    items: s.optional(s.array(s.lazy(() => apigatewayDomainNameSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      items: "Items",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
