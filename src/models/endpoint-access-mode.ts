import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The endpoint access mode of the DomainName. */
export const EndpointAccessMode = {
  Basic: "BASIC",
  Strict: "STRICT",
} as const;
export type EndpointAccessMode = (typeof EndpointAccessMode)[keyof typeof EndpointAccessMode] | (string & {});

export const endpointAccessModeSchema: EnumSchema<EndpointAccessMode> =
  s.enumOf<EndpointAccessMode>(EndpointAccessMode);
