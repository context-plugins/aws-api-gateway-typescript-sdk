import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EndpointConfigurationResponse = {
  /** The ARN of the ACM certificate. */
  certificateArn?: string;
  /** The domain name. */
  domainName?: string;
  /** The portal default domain name. This domain name is generated and managed by API Gateway. */
  portalDefaultDomainName: string;
  /** The portal domain hosted zone identifier. */
  portalDomainHostedZoneId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endpointConfigurationResponseSchema: Schema<EndpointConfigurationResponse> =
  s.object<EndpointConfigurationResponse>(
    {
      certificateArn: s.optional(s.string()),
      domainName: s.optional(s.string()),
      portalDefaultDomainName: s.string(),
      portalDomainHostedZoneId: s.string(),
      _keysMap: {
        certificateArn: "CertificateArn",
        domainName: "DomainName",
        portalDefaultDomainName: "PortalDefaultDomainName",
        portalDomainHostedZoneId: "PortalDomainHostedZoneId",
      },
    },
    { additionalProperties: s.json() },
  );
