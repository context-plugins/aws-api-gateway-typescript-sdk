import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The endpoint access mode of the DomainName. Only available for DomainNames that use security
 * policies that start with SecurityPolicy_.
 */
export const EndpointAccessModeDomainnamesRequest = {
  Basic: "BASIC",
  Strict: "STRICT",
} as const;
export type EndpointAccessModeDomainnamesRequest =
  | (typeof EndpointAccessModeDomainnamesRequest)[keyof typeof EndpointAccessModeDomainnamesRequest]
  | (string & {});

export const endpointAccessModeDomainnamesRequestSchema: EnumSchema<EndpointAccessModeDomainnamesRequest> =
  s.enumOf<EndpointAccessModeDomainnamesRequest>(EndpointAccessModeDomainnamesRequest);
