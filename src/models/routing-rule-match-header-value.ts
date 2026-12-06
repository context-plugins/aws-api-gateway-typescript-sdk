import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoutingRuleMatchHeaderValue = {
  header: string;
  valueGlob: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingRuleMatchHeaderValueSchema: Schema<RoutingRuleMatchHeaderValue> =
  s.object<RoutingRuleMatchHeaderValue>(
    {
      header: s.string(),
      valueGlob: s.string(),
      _keysMap: {
        header: "Header",
        valueGlob: "ValueGlob",
      },
    },
    { additionalProperties: s.json() },
  );
