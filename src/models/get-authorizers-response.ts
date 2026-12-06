import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apigatewayAuthorizerSchema, type ApigatewayAuthorizer } from "./apigateway-authorizer.js";

export type GetAuthorizersResponse = {
  /** The elements from this collection. */
  items?: ApigatewayAuthorizer[];
  /**
   * The next page of elements from this collection. Not valid for the last element of the
   * collection.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAuthorizersResponseSchema: Schema<GetAuthorizersResponse> = s.object<GetAuthorizersResponse>(
  {
    items: s.optional(s.array(s.lazy(() => apigatewayAuthorizerSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      items: "Items",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
