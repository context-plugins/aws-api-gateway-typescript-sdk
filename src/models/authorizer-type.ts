import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters.
 * Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).
 */
export const AuthorizerType = {
  Request: "REQUEST",
  Jwt: "JWT",
} as const;
export type AuthorizerType = (typeof AuthorizerType)[keyof typeof AuthorizerType] | (string & {});

export const authorizerTypeSchema: EnumSchema<AuthorizerType> = s.enumOf<AuthorizerType>(AuthorizerType);
