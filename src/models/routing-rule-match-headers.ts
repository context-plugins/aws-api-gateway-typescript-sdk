import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routingRuleMatchHeaderValueSchema,
  type RoutingRuleMatchHeaderValue,
} from "./routing-rule-match-header-value.js";

export type RoutingRuleMatchHeaders = {
  /**
   * The header name and header value glob to be matched. The matchHeaders condition is matched if
   * any of the header name and header value globs are matched.
   */
  anyOf: RoutingRuleMatchHeaderValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingRuleMatchHeadersSchema: Schema<RoutingRuleMatchHeaders> =
  s.object<RoutingRuleMatchHeaders>(
    {
      anyOf: s.array(s.lazy(() => routingRuleMatchHeaderValueSchema)),
      _keysMap: {
        anyOf: "AnyOf",
      },
    },
    { additionalProperties: s.json() },
  );
