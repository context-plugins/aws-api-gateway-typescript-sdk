import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterConstraintsSchema, type ParameterConstraints } from "./parameter-constraints.js";

export type CreateRouteResponseResponse = {
  /**
   * Represents the model selection expression of a route response. Supported only for WebSocket
   * APIs.
   */
  modelSelectionExpression?: string;
  /** Represents the response models of a route response. */
  responseModels?: Record<string, string>;
  /** Represents the response parameters of a route response. */
  responseParameters?: Record<string, ParameterConstraints>;
  /** Represents the identifier of a route response. */
  routeResponseId?: string;
  /** Represents the route response key of a route response. */
  routeResponseKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRouteResponseResponseSchema: Schema<CreateRouteResponseResponse> =
  s.object<CreateRouteResponseResponse>(
    {
      modelSelectionExpression: s.optional(s.string()),
      responseModels: s.optional(s.record(s.string(), s.string())),
      responseParameters: s.optional(
        s.record(
          s.string(),
          s.lazy(() => parameterConstraintsSchema),
        ),
      ),
      routeResponseId: s.optional(s.string()),
      routeResponseKey: s.optional(s.string()),
      _keysMap: {
        modelSelectionExpression: "ModelSelectionExpression",
        responseModels: "ResponseModels",
        responseParameters: "ResponseParameters",
        routeResponseId: "RouteResponseId",
        routeResponseKey: "RouteResponseKey",
      },
    },
    { additionalProperties: s.json() },
  );
