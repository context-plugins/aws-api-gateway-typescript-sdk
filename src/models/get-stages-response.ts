import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apigatewayStageSchema, type ApigatewayStage } from "./apigateway-stage.js";

export type GetStagesResponse = {
  /** The elements from this collection. */
  items?: ApigatewayStage[];
  /**
   * The next page of elements from this collection. Not valid for the last element of the
   * collection.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStagesResponseSchema: Schema<GetStagesResponse> = s.object<GetStagesResponse>(
  {
    items: s.optional(s.array(s.lazy(() => apigatewayStageSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      items: "Items",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
