import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  domainNameStatusDomainNameSchema,
  type DomainNameStatusDomainName,
} from "./domain-name-status-domain-name.js";
import { endpointAccessModeSchema, type EndpointAccessMode } from "./endpoint-access-mode.js";
import { endpointConfigurationSchema, type EndpointConfiguration } from "./endpoint-configuration.js";
import { mutualTlsAuthenticationSchema, type MutualTlsAuthentication } from "./mutual-tls-authentication.js";
import {
  routingModeBasepathmappingonlySchema,
  type RoutingModeBasepathmappingonly,
} from "./routing-mode-basepathmappingonly.js";
import {
  securityPolicySecurityPolicyTls1313202509Schema,
  type SecurityPolicySecurityPolicyTls1313202509,
} from "./security-policy-security-policy-tls1313202509.js";

export type DomainName = {
  /** The custom domain name as an API host name, for example, my-api.example.com. */
  domainName?: string;
  /**
   * The identifier for the domain name resource. Supported only for private custom domain names.
   */
  domainNameId?: string;
  /** The ARN of the domain name. */
  domainNameArn?: string;
  /**
   * The name of the certificate that will be used by edge-optimized endpoint or private endpoint
   * for this domain name.
   */
  certificateName?: string;
  /**
   * The reference to an Amazon Web Services-managed certificate that will be used by edge-optimized
   * endpoint or private endpoint for this domain name. Certificate Manager is the only supported
   * source.
   */
  certificateArn?: string;
  /**
   * The timestamp when the certificate that was used by edge-optimized endpoint or private endpoint
   * for this domain name was uploaded.
   */
  certificateUploadDate?: Date;
  /**
   * The domain name associated with the regional endpoint for this custom domain name. You set up
   * this association by adding a DNS record that points the custom domain name to this regional
   * domain name. The regional domain name is returned by API Gateway when you create a regional
   * endpoint.
   */
  regionalDomainName?: string;
  /**
   * The region-specific Amazon Route 53 Hosted Zone ID of the regional endpoint. For more
   * information, see Set up a Regional Custom Domain Name and AWS Regions and Endpoints for API
   * Gateway.
   */
  regionalHostedZoneId?: string;
  /** The name of the certificate that will be used for validating the regional domain name. */
  regionalCertificateName?: string;
  /**
   * The reference to an Amazon Web Services-managed certificate that will be used for validating
   * the regional domain name. Certificate Manager is the only supported source.
   */
  regionalCertificateArn?: string;
  /**
   * The domain name of the Amazon CloudFront distribution associated with this custom domain name
   * for an edge-optimized endpoint. You set up this association when adding a DNS record pointing
   * the custom domain name to this distribution name. For more information about CloudFront
   * distributions, see the Amazon CloudFront documentation.
   */
  distributionDomainName?: string;
  /**
   * The region-agnostic Amazon Route 53 Hosted Zone ID of the edge-optimized endpoint. The valid
   * value is Z2FDTNDATAQYW2 for all the regions. For more information, see Set up a Regional Custom
   * Domain Name and AWS Regions and Endpoints for API Gateway.
   */
  distributionHostedZoneId?: string;
  endpointConfiguration?: EndpointConfiguration;
  /**
   * The status of the DomainName migration. The valid values are AVAILABLE and UPDATING. If the
   * status is UPDATING, the domain cannot be modified further until the existing operation is
   * complete. If it is AVAILABLE, the domain can be updated.
   */
  domainNameStatus?: DomainNameStatusDomainName;
  /**
   * An optional text message containing detailed information about status of the DomainName
   * migration.
   */
  domainNameStatusMessage?: string;
  /** The Transport Layer Security (TLS) version + cipher suite for this DomainName. */
  securityPolicy?: SecurityPolicySecurityPolicyTls1313202509;
  /** The endpoint access mode of the DomainName. */
  endpointAccessMode?: EndpointAccessMode;
  /** The collection of tags. Each tag element is associated with a given resource. */
  tags?: Record<string, string>;
  mutualTlsAuthentication?: MutualTlsAuthentication;
  /**
   * The ARN of the public certificate issued by ACM to validate ownership of your custom domain.
   * Only required when configuring mutual TLS and using an ACM imported or private CA certificate
   * ARN as the regionalCertificateArn.
   */
  ownershipVerificationCertificateArn?: string;
  /**
   * A stringified JSON policy document that applies to the API Gateway Management service for this
   * DomainName. This policy document controls access for access association sources to create
   * domain name access associations with this DomainName. Supported only for private custom domain
   * names.
   */
  managementPolicy?: string;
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

export const domainNameSchema: Schema<DomainName> = s.object<DomainName>(
  {
    domainName: s.optional(s.string()),
    domainNameId: s.optional(s.string()),
    domainNameArn: s.optional(s.string()),
    certificateName: s.optional(s.string()),
    certificateArn: s.optional(s.string()),
    certificateUploadDate: s.optional(s.dateTime()),
    regionalDomainName: s.optional(s.string()),
    regionalHostedZoneId: s.optional(s.string()),
    regionalCertificateName: s.optional(s.string()),
    regionalCertificateArn: s.optional(s.string()),
    distributionDomainName: s.optional(s.string()),
    distributionHostedZoneId: s.optional(s.string()),
    endpointConfiguration: s.optional(s.lazy(() => endpointConfigurationSchema)),
    domainNameStatus: s.optional(s.lazy(() => domainNameStatusDomainNameSchema)),
    domainNameStatusMessage: s.optional(s.string()),
    securityPolicy: s.optional(s.lazy(() => securityPolicySecurityPolicyTls1313202509Schema)),
    endpointAccessMode: s.optional(s.lazy(() => endpointAccessModeSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    mutualTlsAuthentication: s.optional(s.lazy(() => mutualTlsAuthenticationSchema)),
    ownershipVerificationCertificateArn: s.optional(s.string()),
    managementPolicy: s.optional(s.string()),
    policy: s.optional(s.string()),
    routingMode: s.optional(s.lazy(() => routingModeBasepathmappingonlySchema)),
  },
  { additionalProperties: s.json() },
);
