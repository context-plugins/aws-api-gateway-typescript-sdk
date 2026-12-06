import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipAddressTypeEndpointConfigurationSchema,
  type IpAddressTypeEndpointConfiguration,
} from "./ip-address-type-endpoint-configuration.js";
import {
  typeAmazonApiGatewayDomainNamesApiSchema,
  type TypeAmazonApiGatewayDomainNamesApi,
} from "./type-amazon-api-gateway-domain-names-api.js";

export type EndpointConfiguration = {
  /**
   * A list of endpoint types of an API (RestApi) or its custom domain name (DomainName). For an
   * edge-optimized API and its custom domain name, the endpoint type is "EDGE". For a regional API
   * and its custom domain name, the endpoint type is REGIONAL. For a private API, the endpoint type
   * is PRIVATE.
   */
  types?: TypeAmazonApiGatewayDomainNamesApi[];
  /**
   * The IP address types that can invoke an API (RestApi) or a DomainName. Use ipv4 to allow only
   * IPv4 addresses to invoke an API or DomainName, or use dualstack to allow both IPv4 and IPv6
   * addresses to invoke an API or a DomainName. For the PRIVATE endpoint type, only dualstack is
   * supported.
   */
  ipAddressType?: IpAddressTypeEndpointConfiguration;
  /**
   * A list of VpcEndpointIds of an API (RestApi) against which to create Route53 ALIASes. It is
   * only supported for PRIVATE endpoint type.
   */
  vpcEndpointIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endpointConfigurationSchema: Schema<EndpointConfiguration> = s.object<EndpointConfiguration>(
  {
    types: s.optional(s.array(s.lazy(() => typeAmazonApiGatewayDomainNamesApiSchema))),
    ipAddressType: s.optional(s.lazy(() => ipAddressTypeEndpointConfigurationSchema)),
    vpcEndpointIds: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
