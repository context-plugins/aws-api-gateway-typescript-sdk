import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routingRuleActionSchema, type RoutingRuleAction } from "./routing-rule-action.js";
import { routingRuleConditionSchema, type RoutingRuleCondition } from "./routing-rule-condition.js";

export type V2DomainnamesRoutingrulesRequestPutRoutingRule = {
  /** The routing rule action. */
  actions: RoutingRuleAction[];
  /** The routing rule condition. */
  conditions: RoutingRuleCondition[];
  /** The routing rule priority. */
  priority: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainnamesRoutingrulesRequestPutRoutingRuleSchema: Schema<V2DomainnamesRoutingrulesRequestPutRoutingRule> =
  s.object<V2DomainnamesRoutingrulesRequestPutRoutingRule>(
    {
      actions: s.array(s.lazy(() => routingRuleActionSchema)),
      conditions: s.array(s.lazy(() => routingRuleConditionSchema)),
      priority: s.int(),
      _keysMap: {
        actions: "Actions",
        conditions: "Conditions",
        priority: "Priority",
      },
    },
    { additionalProperties: s.json() },
  );
