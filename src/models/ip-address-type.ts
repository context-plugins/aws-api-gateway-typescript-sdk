import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The IP address types that can invoke the API. */
export const IpAddressType = {
  Ipv4: "ipv4",
  Dualstack: "dualstack",
} as const;
export type IpAddressType = (typeof IpAddressType)[keyof typeof IpAddressType] | (string & {});

export const ipAddressTypeSchema: EnumSchema<IpAddressType> = s.enumOf<IpAddressType>(IpAddressType);
