import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apigatewayIntegrationSchema, type ApigatewayIntegration } from "./apigateway-integration.js";

export type GetIntegrationsResponse = {
  /** The elements from this collection. */
  items?: ApigatewayIntegration[];
  /**
   * The next page of elements from this collection. Not valid for the last element of the
   * collection.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIntegrationsResponseSchema: Schema<GetIntegrationsResponse> =
  s.object<GetIntegrationsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => apigatewayIntegrationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
