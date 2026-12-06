import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The authorizer type. Valid values are TOKEN for a Lambda function using a single authorization
 * token submitted in a custom header, REQUEST for a Lambda function using incoming request
 * parameters, and COGNITO_USER_POOLS for using an Amazon Cognito user pool.
 */
export const Type = {
  Token: "TOKEN",
  Request: "REQUEST",
  CognitoUserPools: "COGNITO_USER_POOLS",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
