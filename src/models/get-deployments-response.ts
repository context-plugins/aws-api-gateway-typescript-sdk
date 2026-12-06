import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apigatewayDeploymentSchema, type ApigatewayDeployment } from "./apigateway-deployment.js";

export type GetDeploymentsResponse = {
  /** The elements from this collection. */
  items?: ApigatewayDeployment[];
  /**
   * The next page of elements from this collection. Not valid for the last element of the
   * collection.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDeploymentsResponseSchema: Schema<GetDeploymentsResponse> = s.object<GetDeploymentsResponse>(
  {
    items: s.optional(s.array(s.lazy(() => apigatewayDeploymentSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      items: "Items",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
