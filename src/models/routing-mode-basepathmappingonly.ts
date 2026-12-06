import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The routing mode for this domain name. The routing mode determines how API Gateway sends traffic
 * from your custom domain name to your private APIs.
 */
export const RoutingModeBasepathmappingonly = {
  BasePathMappingOnly: "BASE_PATH_MAPPING_ONLY",
  RoutingRuleOnly: "ROUTING_RULE_ONLY",
  RoutingRuleThenBasePathMapping: "ROUTING_RULE_THEN_BASE_PATH_MAPPING",
} as const;
export type RoutingModeBasepathmappingonly =
  | (typeof RoutingModeBasepathmappingonly)[keyof typeof RoutingModeBasepathmappingonly]
  | (string & {});

export const routingModeBasepathmappingonlySchema: EnumSchema<RoutingModeBasepathmappingonly> =
  s.enumOf<RoutingModeBasepathmappingonly>(RoutingModeBasepathmappingonly);
