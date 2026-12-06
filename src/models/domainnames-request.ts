import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  endpointAccessModeDomainnamesRequestSchema,
  type EndpointAccessModeDomainnamesRequest,
} from "./endpoint-access-mode-domainnames-request.js";
import { endpointConfigurationSchema, type EndpointConfiguration } from "./endpoint-configuration.js";
import {
  mutualTlsAuthenticationInputSchema,
  type MutualTlsAuthenticationInput,
} from "./mutual-tls-authentication-input.js";
import {
  routingModeBasepathmappingonlySchema,
  type RoutingModeBasepathmappingonly,
} from "./routing-mode-basepathmappingonly.js";
import {
  securityPolicySecurityPolicyTls1313202509Schema,
  type SecurityPolicySecurityPolicyTls1313202509,
} from "./security-policy-security-policy-tls1313202509.js";

export type DomainnamesRequest = {
  /** The name of the DomainName resource. */
  domainName: string;
  /**
   * The user-friendly name of the certificate that will be used by edge-optimized endpoint or
   * private endpoint for this domain name.
   */
  certificateName?: string;
  /**
   * [Deprecated] The body of the server certificate that will be used by edge-optimized endpoint or
   * private endpoint for this domain name provided by your certificate authority.
   */
  certificateBody?: string;
  /** [Deprecated] Your edge-optimized endpoint's domain name certificate's private key. */
  certificatePrivateKey?: string;
  /**
   * [Deprecated] The intermediate certificates and optionally the root certificate, one after the
   * other without any blank lines, used by an edge-optimized endpoint for this domain name. If you
   * include the root certificate, your certificate chain must start with intermediate certificates
   * and end with the root certificate. Use the intermediate certificates that were provided by your
   * certificate authority. Do not include any intermediaries that are not in the chain of trust
   * path.
   */
  certificateChain?: string;
  /**
   * The reference to an Amazon Web Services-managed certificate that will be used by edge-optimized
   * endpoint or private endpoint for this domain name. Certificate Manager is the only supported
   * source.
   */
  certificateArn?: string;
  /**
   * The user-friendly name of the certificate that will be used by regional endpoint for this
   * domain name.
   */
  regionalCertificateName?: string;
  /**
   * The reference to an Amazon Web Services-managed certificate that will be used by regional
   * endpoint for this domain name. Certificate Manager is the only supported source.
   */
  regionalCertificateArn?: string;
  endpointConfiguration?: EndpointConfiguration;
  /**
   * The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up
   * to 128 characters and must not start with aws:. The tag value can be up to 256 characters.
   */
  tags?: Record<string, string>;
  /** The Transport Layer Security (TLS) version + cipher suite for this DomainName. */
  securityPolicy?: SecurityPolicySecurityPolicyTls1313202509;
  /**
   * The endpoint access mode of the DomainName. Only available for DomainNames that use security
   * policies that start with SecurityPolicy_.
   */
  endpointAccessMode?: EndpointAccessModeDomainnamesRequest;
  mutualTlsAuthentication?: MutualTlsAuthenticationInput;
  /**
   * The ARN of the public certificate issued by ACM to validate ownership of your custom domain.
   * Only required when configuring mutual TLS and using an ACM imported or private CA certificate
   * ARN as the regionalCertificateArn.
   */
  ownershipVerificationCertificateArn?: string;
  /**
   * A stringified JSON policy document that applies to the execute-api service for this DomainName
   * regardless of the caller and Method configuration. Supported only for private custom domain
   * names.
   */
  policy?: string;
  /**
   * The routing mode for this domain name. The routing mode determines how API Gateway sends
   * traffic from your custom domain name to your private APIs.
   */
  routingMode?: RoutingModeBasepathmappingonly;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainnamesRequestSchema: Schema<DomainnamesRequest> = s.object<DomainnamesRequest>(
  {
    domainName: s.string(),
    certificateName: s.optional(s.string()),
    certificateBody: s.optional(s.string()),
    certificatePrivateKey: s.optional(s.string()),
    certificateChain: s.optional(s.string()),
    certificateArn: s.optional(s.string()),
    regionalCertificateName: s.optional(s.string()),
    regionalCertificateArn: s.optional(s.string()),
    endpointConfiguration: s.optional(s.lazy(() => endpointConfigurationSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    securityPolicy: s.optional(s.lazy(() => securityPolicySecurityPolicyTls1313202509Schema)),
    endpointAccessMode: s.optional(s.lazy(() => endpointAccessModeDomainnamesRequestSchema)),
    mutualTlsAuthentication: s.optional(s.lazy(() => mutualTlsAuthenticationInputSchema)),
    ownershipVerificationCertificateArn: s.optional(s.string()),
    policy: s.optional(s.string()),
    routingMode: s.optional(s.lazy(() => routingModeBasepathmappingonlySchema)),
  },
  { additionalProperties: s.json() },
);
