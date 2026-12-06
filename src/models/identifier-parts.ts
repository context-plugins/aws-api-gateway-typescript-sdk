import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentifierParts = {
  /** The method of the product REST endpoint. */
  method: string;
  /** The path of the product REST endpoint. */
  path: string;
  /** The REST API ID of the product REST endpoint. */
  restApiId: string;
  /** The stage of the product REST endpoint. */
  stage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identifierPartsSchema: Schema<IdentifierParts> = s.object<IdentifierParts>(
  {
    method: s.string(),
    path: s.string(),
    restApiId: s.string(),
    stage: s.string(),
    _keysMap: {
      method: "Method",
      path: "Path",
      restApiId: "RestApiId",
      stage: "Stage",
    },
  },
  { additionalProperties: s.json() },
);
