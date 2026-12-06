import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identifierPartsSchema, type IdentifierParts } from "./identifier-parts.js";

export type RestEndpointIdentifier = {
  identifierParts?: IdentifierParts;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restEndpointIdentifierSchema: Schema<RestEndpointIdentifier> = s.object<RestEndpointIdentifier>(
  {
    identifierParts: s.optional(s.lazy(() => identifierPartsSchema)),
    _keysMap: {
      identifierParts: "IdentifierParts",
    },
  },
  { additionalProperties: s.json() },
);
