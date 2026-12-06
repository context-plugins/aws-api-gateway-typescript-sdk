import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address types that can invoke the domain name. Use ipv4 to allow only IPv4 addresses to
 * invoke your domain name, or use dualstack to allow both IPv4 and IPv6 addresses to invoke your
 * domain name.
 */
export const IpAddressTypeAmazonApiGatewayDomainNamesApi = {
  Ipv4: "ipv4",
  Dualstack: "dualstack",
} as const;
export type IpAddressTypeAmazonApiGatewayDomainNamesApi =
  | (typeof IpAddressTypeAmazonApiGatewayDomainNamesApi)[keyof typeof IpAddressTypeAmazonApiGatewayDomainNamesApi]
  | (string & {});

export const ipAddressTypeAmazonApiGatewayDomainNamesApiSchema: EnumSchema<IpAddressTypeAmazonApiGatewayDomainNamesApi> =
  s.enumOf<IpAddressTypeAmazonApiGatewayDomainNamesApi>(IpAddressTypeAmazonApiGatewayDomainNamesApi);
