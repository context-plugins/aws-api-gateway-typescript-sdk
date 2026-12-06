import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routingRuleActionInvokeApiSchema,
  type RoutingRuleActionInvokeApi,
} from "./routing-rule-action-invoke-api.js";

export type RoutingRuleAction = {
  invokeApi: RoutingRuleActionInvokeApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingRuleActionSchema: Schema<RoutingRuleAction> = s.object<RoutingRuleAction>(
  {
    invokeApi: routingRuleActionInvokeApiSchema,
    _keysMap: {
      invokeApi: "InvokeApi",
    },
  },
  { additionalProperties: s.json() },
);
