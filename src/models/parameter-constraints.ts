import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParameterConstraints = {
  /** Whether or not the parameter is required. */
  required?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parameterConstraintsSchema: Schema<ParameterConstraints> = s.object<ParameterConstraints>(
  {
    required: s.optional(s.boolean()),
    _keysMap: {
      required: "Required",
    },
  },
  { additionalProperties: s.json() },
);
