import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apigatewayMutualTlsAuthenticationInputSchema,
  type ApigatewayMutualTlsAuthenticationInput,
} from "./apigateway-mutual-tls-authentication-input.js";
import { domainNameConfigurationSchema, type DomainNameConfiguration } from "./domain-name-configuration.js";
import { routingModeSchema, type RoutingMode } from "./routing-mode.js";

export type V2DomainnamesRequestUpdateDomainName = {
  /** The domain name configurations. */
  domainNameConfigurations?: DomainNameConfiguration[];
  mutualTlsAuthentication?: ApigatewayMutualTlsAuthenticationInput;
  /** The routing mode. */
  routingMode?: RoutingMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainnamesRequestUpdateDomainNameSchema: Schema<V2DomainnamesRequestUpdateDomainName> =
  s.object<V2DomainnamesRequestUpdateDomainName>(
    {
      domainNameConfigurations: s.optional(s.array(s.lazy(() => domainNameConfigurationSchema))),
      mutualTlsAuthentication: s.optional(s.lazy(() => apigatewayMutualTlsAuthenticationInputSchema)),
      routingMode: s.optional(s.lazy(() => routingModeSchema)),
      _keysMap: {
        domainNameConfigurations: "DomainNameConfigurations",
        mutualTlsAuthentication: "MutualTlsAuthentication",
        routingMode: "RoutingMode",
      },
    },
    { additionalProperties: s.json() },
  );
