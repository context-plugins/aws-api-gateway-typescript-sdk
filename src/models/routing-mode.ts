import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The routing mode. */
export const RoutingMode = {
  ApiMappingOnly: "API_MAPPING_ONLY",
  RoutingRuleOnly: "ROUTING_RULE_ONLY",
  RoutingRuleThenApiMapping: "ROUTING_RULE_THEN_API_MAPPING",
} as const;
export type RoutingMode = (typeof RoutingMode)[keyof typeof RoutingMode] | (string & {});

export const routingModeSchema: EnumSchema<RoutingMode> = s.enumOf<RoutingMode>(RoutingMode);
