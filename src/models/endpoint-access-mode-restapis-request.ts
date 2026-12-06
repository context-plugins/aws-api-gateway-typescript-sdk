import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The endpoint access mode of the RestApi. Only available for RestApis that use security policies
 * that start with SecurityPolicy_.
 */
export const EndpointAccessModeRestapisRequest = {
  Basic: "BASIC",
  Strict: "STRICT",
} as const;
export type EndpointAccessModeRestapisRequest =
  | (typeof EndpointAccessModeRestapisRequest)[keyof typeof EndpointAccessModeRestapisRequest]
  | (string & {});

export const endpointAccessModeRestapisRequestSchema: EnumSchema<EndpointAccessModeRestapisRequest> =
  s.enumOf<EndpointAccessModeRestapisRequest>(EndpointAccessModeRestapisRequest);
