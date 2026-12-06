import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apigatewayMutualTlsAuthenticationSchema,
  type ApigatewayMutualTlsAuthentication,
} from "./apigateway-mutual-tls-authentication.js";
import { domainNameConfigurationSchema, type DomainNameConfiguration } from "./domain-name-configuration.js";
import { routingModeSchema, type RoutingMode } from "./routing-mode.js";

export type UpdateDomainNameResponse = {
  /** The API mapping selection expression. */
  apiMappingSelectionExpression?: string;
  /** The name of the DomainName resource. */
  domainName?: string;
  /** The ARN of the DomainName resource. */
  domainNameArn?: string;
  /** The domain name configurations. */
  domainNameConfigurations?: DomainNameConfiguration[];
  mutualTlsAuthentication?: ApigatewayMutualTlsAuthentication;
  /** The routing mode. */
  routingMode?: RoutingMode;
  /** The collection of tags associated with a domain name. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDomainNameResponseSchema: Schema<UpdateDomainNameResponse> =
  s.object<UpdateDomainNameResponse>(
    {
      apiMappingSelectionExpression: s.optional(s.string()),
      domainName: s.optional(s.string()),
      domainNameArn: s.optional(s.string()),
      domainNameConfigurations: s.optional(s.array(s.lazy(() => domainNameConfigurationSchema))),
      mutualTlsAuthentication: s.optional(s.lazy(() => apigatewayMutualTlsAuthenticationSchema)),
      routingMode: s.optional(s.lazy(() => routingModeSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        apiMappingSelectionExpression: "ApiMappingSelectionExpression",
        domainName: "DomainName",
        domainNameArn: "DomainNameArn",
        domainNameConfigurations: "DomainNameConfigurations",
        mutualTlsAuthentication: "MutualTlsAuthentication",
        routingMode: "RoutingMode",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
