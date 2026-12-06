import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routingRuleMatchBasePathsSchema,
  type RoutingRuleMatchBasePaths,
} from "./routing-rule-match-base-paths.js";
import { routingRuleMatchHeadersSchema, type RoutingRuleMatchHeaders } from "./routing-rule-match-headers.js";

export type RoutingRuleCondition = {
  matchBasePaths?: RoutingRuleMatchBasePaths;
  matchHeaders?: RoutingRuleMatchHeaders;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingRuleConditionSchema: Schema<RoutingRuleCondition> = s.object<RoutingRuleCondition>(
  {
    matchBasePaths: s.optional(s.lazy(() => routingRuleMatchBasePathsSchema)),
    matchHeaders: s.optional(s.lazy(() => routingRuleMatchHeadersSchema)),
    _keysMap: {
      matchBasePaths: "MatchBasePaths",
      matchHeaders: "MatchHeaders",
    },
  },
  { additionalProperties: s.json() },
);
