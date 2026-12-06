import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The response type of the associated GatewayResponse. */
export const ResponseType = {
  Default4Xx: "DEFAULT_4XX",
  Default5Xx: "DEFAULT_5XX",
  ResourceNotFound: "RESOURCE_NOT_FOUND",
  Unauthorized: "UNAUTHORIZED",
  InvalidApiKey: "INVALID_API_KEY",
  AccessDenied: "ACCESS_DENIED",
  AuthorizerFailure: "AUTHORIZER_FAILURE",
  AuthorizerConfigurationError: "AUTHORIZER_CONFIGURATION_ERROR",
  InvalidSignature: "INVALID_SIGNATURE",
  ExpiredToken: "EXPIRED_TOKEN",
  MissingAuthenticationToken: "MISSING_AUTHENTICATION_TOKEN",
  IntegrationFailure: "INTEGRATION_FAILURE",
  IntegrationTimeout: "INTEGRATION_TIMEOUT",
  ApiConfigurationError: "API_CONFIGURATION_ERROR",
  UnsupportedMediaType: "UNSUPPORTED_MEDIA_TYPE",
  BadRequestParameters: "BAD_REQUEST_PARAMETERS",
  BadRequestBody: "BAD_REQUEST_BODY",
  RequestTooLarge: "REQUEST_TOO_LARGE",
  Throttled: "THROTTLED",
  QuotaExceeded: "QUOTA_EXCEEDED",
  WafFiltered: "WAF_FILTERED",
} as const;
export type ResponseType = (typeof ResponseType)[keyof typeof ResponseType] | (string & {});

export const responseTypeSchema: EnumSchema<ResponseType> = s.enumOf<ResponseType>(ResponseType);
