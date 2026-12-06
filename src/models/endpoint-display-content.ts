import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { displayContentOverridesSchema, type DisplayContentOverrides } from "./display-content-overrides.js";

export type EndpointDisplayContent = {
  none?: Record<string, unknown>;
  overrides?: DisplayContentOverrides;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endpointDisplayContentSchema: Schema<EndpointDisplayContent> = s.object<EndpointDisplayContent>(
  {
    none: s.optional(s.record(s.string(), s.unknown())),
    overrides: s.optional(s.lazy(() => displayContentOverridesSchema)),
    _keysMap: {
      none: "None",
      overrides: "Overrides",
    },
  },
  { additionalProperties: s.json() },
);
