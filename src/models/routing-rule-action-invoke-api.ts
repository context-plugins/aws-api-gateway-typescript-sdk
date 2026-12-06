import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoutingRuleActionInvokeApi = {
  apiId: string;
  stage: string;
  /** The strip base path setting. */
  stripBasePath?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingRuleActionInvokeApiSchema: Schema<RoutingRuleActionInvokeApi> =
  s.object<RoutingRuleActionInvokeApi>(
    {
      apiId: s.string(),
      stage: s.string(),
      stripBasePath: s.optional(s.boolean()),
      _keysMap: {
        apiId: "ApiId",
        stage: "Stage",
        stripBasePath: "StripBasePath",
      },
    },
    { additionalProperties: s.json() },
  );
