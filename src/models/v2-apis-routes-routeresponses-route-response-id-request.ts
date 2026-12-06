import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterConstraintsSchema, type ParameterConstraints } from "./parameter-constraints.js";

export type V2ApisRoutesRouteresponsesRouteResponseIdRequest = {
  /** The model selection expression for the route response. Supported only for WebSocket APIs. */
  modelSelectionExpression?: string;
  /** The response models for the route response. */
  responseModels?: Record<string, string>;
  /** The route response parameters. */
  responseParameters?: Record<string, ParameterConstraints>;
  /** The route response key. */
  routeResponseKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2ApisRoutesRouteresponsesRouteResponseIdRequestSchema: Schema<V2ApisRoutesRouteresponsesRouteResponseIdRequest> =
  s.object<V2ApisRoutesRouteresponsesRouteResponseIdRequest>(
    {
      modelSelectionExpression: s.optional(s.string()),
      responseModels: s.optional(s.record(s.string(), s.string())),
      responseParameters: s.optional(
        s.record(
          s.string(),
          s.lazy(() => parameterConstraintsSchema),
        ),
      ),
      routeResponseKey: s.optional(s.string()),
      _keysMap: {
        modelSelectionExpression: "ModelSelectionExpression",
        responseModels: "ResponseModels",
        responseParameters: "ResponseParameters",
        routeResponseKey: "RouteResponseKey",
      },
    },
    { additionalProperties: s.json() },
  );
