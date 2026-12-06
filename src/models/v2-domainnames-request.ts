import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apigatewayMutualTlsAuthenticationInputSchema,
  type ApigatewayMutualTlsAuthenticationInput,
} from "./apigateway-mutual-tls-authentication-input.js";
import { domainNameConfigurationSchema, type DomainNameConfiguration } from "./domain-name-configuration.js";
import { routingModeSchema, type RoutingMode } from "./routing-mode.js";

export type V2DomainnamesRequest = {
  /** The domain name. */
  domainName: string;
  /** The domain name configurations. */
  domainNameConfigurations?: DomainNameConfiguration[];
  mutualTlsAuthentication?: ApigatewayMutualTlsAuthenticationInput;
  /** The routing mode. */
  routingMode?: RoutingMode;
  /** The collection of tags associated with a domain name. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainnamesRequestSchema: Schema<V2DomainnamesRequest> = s.object<V2DomainnamesRequest>(
  {
    domainName: s.string(),
    domainNameConfigurations: s.optional(s.array(s.lazy(() => domainNameConfigurationSchema))),
    mutualTlsAuthentication: s.optional(s.lazy(() => apigatewayMutualTlsAuthenticationInputSchema)),
    routingMode: s.optional(s.lazy(() => routingModeSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      domainName: "DomainName",
      domainNameConfigurations: "DomainNameConfigurations",
      mutualTlsAuthentication: "MutualTlsAuthentication",
      routingMode: "RoutingMode",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
