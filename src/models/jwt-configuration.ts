import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JwtConfiguration = {
  /**
   * A list of the intended recipients of the JWT. A valid JWT must provide an aud that matches at
   * least one entry in this list. See RFC 7519. Supported only for HTTP APIs.
   */
  audience?: string[];
  /**
   * The base domain of the identity provider that issues JSON Web Tokens. For example, an Amazon
   * Cognito user pool has the following format:
   * https://cognito-idp.{region}.amazonaws.com/{userPoolId} . Required for the JWT authorizer type.
   * Supported only for HTTP APIs.
   */
  issuer?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jwtConfigurationSchema: Schema<JwtConfiguration> = s.object<JwtConfiguration>(
  {
    audience: s.optional(s.array(s.string())),
    issuer: s.optional(s.string()),
    _keysMap: {
      audience: "Audience",
      issuer: "Issuer",
    },
  },
  { additionalProperties: s.json() },
);
