import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routingRuleSchema, type RoutingRule } from "./routing-rule.js";

export type ListRoutingRulesResponse = {
  nextToken?: string;
  /** The routing rules. */
  routingRules?: RoutingRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRoutingRulesResponseSchema: Schema<ListRoutingRulesResponse> =
  s.object<ListRoutingRulesResponse>(
    {
      nextToken: s.optional(s.string()),
      routingRules: s.optional(s.array(s.lazy(() => routingRuleSchema))),
      _keysMap: {
        nextToken: "NextToken",
        routingRules: "RoutingRules",
      },
    },
    { additionalProperties: s.json() },
  );
