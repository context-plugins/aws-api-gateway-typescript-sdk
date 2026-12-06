import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apigatewayIntegrationResponseSchema,
  type ApigatewayIntegrationResponse,
} from "./apigateway-integration-response.js";

export type GetIntegrationResponsesResponse = {
  /** The elements from this collection. */
  items?: ApigatewayIntegrationResponse[];
  /**
   * The next page of elements from this collection. Not valid for the last element of the
   * collection.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIntegrationResponsesResponseSchema: Schema<GetIntegrationResponsesResponse> =
  s.object<GetIntegrationResponsesResponse>(
    {
      items: s.optional(s.array(s.lazy(() => apigatewayIntegrationResponseSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
