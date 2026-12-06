import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CognitoConfig = {
  /** The app client ID. */
  appClientId: string;
  /** The user pool ARN. */
  userPoolArn: string;
  /** The user pool domain. */
  userPoolDomain: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cognitoConfigSchema: Schema<CognitoConfig> = s.object<CognitoConfig>(
  {
    appClientId: s.string(),
    userPoolArn: s.string(),
    userPoolDomain: s.string(),
    _keysMap: {
      appClientId: "AppClientId",
      userPoolArn: "UserPoolArn",
      userPoolDomain: "UserPoolDomain",
    },
  },
  { additionalProperties: s.json() },
);
