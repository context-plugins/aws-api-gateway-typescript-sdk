import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apigatewayModelSchema, type ApigatewayModel } from "./apigateway-model.js";

export type GetModelsResponse = {
  /** The elements from this collection. */
  items?: ApigatewayModel[];
  /**
   * The next page of elements from this collection. Not valid for the last element of the
   * collection.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getModelsResponseSchema: Schema<GetModelsResponse> = s.object<GetModelsResponse>(
  {
    items: s.optional(s.array(s.lazy(() => apigatewayModelSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      items: "Items",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
