import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MethodSnapshot = {
  /**
   * The method's authorization type. Valid values are NONE for open access, AWS_IAM for using AWS
   * IAM permissions, CUSTOM for using a custom authorizer, or COGNITO_USER_POOLS for using a
   * Cognito user pool.
   */
  authorizationType?: string;
  /** Specifies whether the method requires a valid ApiKey. */
  apiKeyRequired?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const methodSnapshotSchema: Schema<MethodSnapshot> = s.object<MethodSnapshot>(
  {
    authorizationType: s.optional(s.string()),
    apiKeyRequired: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
