import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The IP address types that can invoke your API or domain name. */
export const IpAddressTypeV2ApisRequest = {
  Ipv4: "ipv4",
  Dualstack: "dualstack",
} as const;
export type IpAddressTypeV2ApisRequest =
  | (typeof IpAddressTypeV2ApisRequest)[keyof typeof IpAddressTypeV2ApisRequest]
  | (string & {});

export const ipAddressTypeV2ApisRequestSchema: EnumSchema<IpAddressTypeV2ApisRequest> =
  s.enumOf<IpAddressTypeV2ApisRequest>(IpAddressTypeV2ApisRequest);
