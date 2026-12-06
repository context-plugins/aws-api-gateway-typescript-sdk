import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The endpoint type. */
export const EndpointType = {
  Regional: "REGIONAL",
  Edge: "EDGE",
} as const;
export type EndpointType = (typeof EndpointType)[keyof typeof EndpointType] | (string & {});

export const endpointTypeSchema: EnumSchema<EndpointType> = s.enumOf<EndpointType>(EndpointType);
