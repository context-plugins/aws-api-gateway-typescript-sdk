import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routingRuleActionSchema, type RoutingRuleAction } from "./routing-rule-action.js";
import { routingRuleConditionSchema, type RoutingRuleCondition } from "./routing-rule-condition.js";

export type PutRoutingRuleResponse = {
  /** The routing rule action. */
  actions?: RoutingRuleAction[];
  /** The conditions of the routing rule. */
  conditions?: RoutingRuleCondition[];
  /** The routing rule priority. */
  priority?: number;
  /** The routing rule ARN. */
  routingRuleArn?: string;
  /** The routing rule ID. */
  routingRuleId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRoutingRuleResponseSchema: Schema<PutRoutingRuleResponse> = s.object<PutRoutingRuleResponse>(
  {
    actions: s.optional(s.array(s.lazy(() => routingRuleActionSchema))),
    conditions: s.optional(s.array(s.lazy(() => routingRuleConditionSchema))),
    priority: s.optional(s.int()),
    routingRuleArn: s.optional(s.string()),
    routingRuleId: s.optional(s.string()),
    _keysMap: {
      actions: "Actions",
      conditions: "Conditions",
      priority: "Priority",
      routingRuleArn: "RoutingRuleArn",
      routingRuleId: "RoutingRuleId",
    },
  },
  { additionalProperties: s.json() },
);
