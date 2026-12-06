import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routingRuleActionSchema, type RoutingRuleAction } from "./routing-rule-action.js";
import { routingRuleConditionSchema, type RoutingRuleCondition } from "./routing-rule-condition.js";

export type CreateRoutingRuleResponse = {
  /** Represents a routing rule action. The only supported action is invokeApi. */
  actions?: RoutingRuleAction[];
  /**
   * Represents a condition. Conditions can contain up to two matchHeaders conditions and one
   * matchBasePaths conditions. API Gateway evaluates header conditions and base path conditions
   * together. You can only use AND between header and base path conditions.
   */
  conditions?: RoutingRuleCondition[];
  /** Represents the priority of the routing rule. */
  priority?: number;
  /** The ARN of the domain name. */
  routingRuleArn?: string;
  /** The routing rule ID. */
  routingRuleId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRoutingRuleResponseSchema: Schema<CreateRoutingRuleResponse> =
  s.object<CreateRoutingRuleResponse>(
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
