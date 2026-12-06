import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routingRuleActionSchema, type RoutingRuleAction } from "./routing-rule-action.js";
import { routingRuleConditionSchema, type RoutingRuleCondition } from "./routing-rule-condition.js";

export type GetRoutingRuleResponse = {
  /**
   * The resulting action based on matching a routing rules condition. Only InvokeApi is supported.
   */
  actions?: RoutingRuleAction[];
  /** The conditions of the routing rule. */
  conditions?: RoutingRuleCondition[];
  /**
   * The order in which API Gateway evaluates a rule. Priority is evaluated from the lowest value to
   * the highest value.
   */
  priority?: number;
  /** The routing rule ARN. */
  routingRuleArn?: string;
  /** The routing rule ID. */
  routingRuleId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRoutingRuleResponseSchema: Schema<GetRoutingRuleResponse> = s.object<GetRoutingRuleResponse>(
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
