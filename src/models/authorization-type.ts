import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The authorization type for the route. For WebSocket APIs, valid values are NONE for open access,
 * AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs,
 * valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM
 * permissions, and CUSTOM for using a Lambda authorizer.
 */
export const AuthorizationType = {
  None: "NONE",
  AwsIam: "AWS_IAM",
  Custom: "CUSTOM",
  Jwt: "JWT",
} as const;
export type AuthorizationType = (typeof AuthorizationType)[keyof typeof AuthorizationType] | (string & {});

export const authorizationTypeSchema: EnumSchema<AuthorizationType> =
  s.enumOf<AuthorizationType>(AuthorizationType);
