import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The source of the API key for metering requests according to a usage plan. Valid values are:
 * HEADER to read the API key from the X-API-Key header of a request. AUTHORIZER to read the API key
 * from the UsageIdentifierKey from a custom authorizer.
 */
export const ApiKeySourceRestapisRequest = {
  Header: "HEADER",
  Authorizer: "AUTHORIZER",
} as const;
export type ApiKeySourceRestapisRequest =
  | (typeof ApiKeySourceRestapisRequest)[keyof typeof ApiKeySourceRestapisRequest]
  | (string & {});

export const apiKeySourceRestapisRequestSchema: EnumSchema<ApiKeySourceRestapisRequest> =
  s.enumOf<ApiKeySourceRestapisRequest>(ApiKeySourceRestapisRequest);
