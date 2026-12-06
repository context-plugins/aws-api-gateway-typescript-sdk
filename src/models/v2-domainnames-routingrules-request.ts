import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routingRuleActionSchema, type RoutingRuleAction } from "./routing-rule-action.js";
import { routingRuleConditionSchema, type RoutingRuleCondition } from "./routing-rule-condition.js";

export type V2DomainnamesRoutingrulesRequest = {
  /** Represents a routing rule action. The only supported action is invokeApi. */
  actions: RoutingRuleAction[];
  /**
   * Represents a condition. Conditions can contain up to two matchHeaders conditions and one
   * matchBasePaths conditions. API Gateway evaluates header conditions and base path conditions
   * together. You can only use AND between header and base path conditions.
   */
  conditions: RoutingRuleCondition[];
  /** Represents the priority of the routing rule. */
  priority: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainnamesRoutingrulesRequestSchema: Schema<V2DomainnamesRoutingrulesRequest> =
  s.object<V2DomainnamesRoutingrulesRequest>(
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
