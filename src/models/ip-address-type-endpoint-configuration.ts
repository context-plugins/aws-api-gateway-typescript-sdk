import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address types that can invoke an API (RestApi) or a DomainName. Use ipv4 to allow only
 * IPv4 addresses to invoke an API or DomainName, or use dualstack to allow both IPv4 and IPv6
 * addresses to invoke an API or a DomainName. For the PRIVATE endpoint type, only dualstack is
 * supported.
 */
export const IpAddressTypeEndpointConfiguration = {
  Ipv4: "ipv4",
  Dualstack: "dualstack",
} as const;
export type IpAddressTypeEndpointConfiguration =
  | (typeof IpAddressTypeEndpointConfiguration)[keyof typeof IpAddressTypeEndpointConfiguration]
  | (string & {});

export const ipAddressTypeEndpointConfigurationSchema: EnumSchema<IpAddressTypeEndpointConfiguration> =
  s.enumOf<IpAddressTypeEndpointConfiguration>(IpAddressTypeEndpointConfiguration);
