import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoutingRuleMatchBasePaths = {
  /** The string of the case sensitive base path to be matched. */
  anyOf: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingRuleMatchBasePathsSchema: Schema<RoutingRuleMatchBasePaths> =
  s.object<RoutingRuleMatchBasePaths>(
    {
      anyOf: s.array(s.string()),
      _keysMap: {
        anyOf: "AnyOf",
      },
    },
    { additionalProperties: s.json() },
  );
