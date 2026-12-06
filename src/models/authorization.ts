import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cognitoConfigSchema, type CognitoConfig } from "./cognito-config.js";

export type Authorization = {
  cognitoConfig?: CognitoConfig;
  none?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorizationSchema: Schema<Authorization> = s.object<Authorization>(
  {
    cognitoConfig: s.optional(s.lazy(() => cognitoConfigSchema)),
    none: s.optional(s.record(s.string(), s.unknown())),
    _keysMap: {
      cognitoConfig: "CognitoConfig",
      none: "None",
    },
  },
  { additionalProperties: s.json() },
);
