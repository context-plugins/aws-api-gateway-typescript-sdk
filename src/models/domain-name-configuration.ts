import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainNameStatusSchema, type DomainNameStatus } from "./domain-name-status.js";
import { endpointTypeSchema, type EndpointType } from "./endpoint-type.js";
import {
  ipAddressTypeAmazonApiGatewayDomainNamesApiSchema,
  type IpAddressTypeAmazonApiGatewayDomainNamesApi,
} from "./ip-address-type-amazon-api-gateway-domain-names-api.js";
import { securityPolicySchema, type SecurityPolicy } from "./security-policy.js";

export type DomainNameConfiguration = {
  /** A domain name for the API. */
  apiGatewayDomainName?: string;
  /**
   * An AWS-managed certificate that will be used by the edge-optimized endpoint for this domain
   * name. AWS Certificate Manager is the only supported source.
   */
  certificateArn?: string;
  /**
   * The user-friendly name of the certificate that will be used by the edge-optimized endpoint for
   * this domain name.
   */
  certificateName?: string;
  /**
   * The timestamp when the certificate that was used by edge-optimized endpoint for this domain
   * name was uploaded.
   */
  certificateUploadDate?: Date;
  /**
   * The status of the domain name migration. The valid values are AVAILABLE, UPDATING,
   * PENDING_CERTIFICATE_REIMPORT, and PENDING_OWNERSHIP_VERIFICATION. If the status is UPDATING,
   * the domain cannot be modified further until the existing operation is complete. If it is
   * AVAILABLE, the domain can be updated.
   */
  domainNameStatus?: DomainNameStatus;
  /**
   * An optional text message containing detailed information about status of the domain name
   * migration.
   */
  domainNameStatusMessage?: string;
  /** The endpoint type. */
  endpointType?: EndpointType;
  /** The Amazon Route 53 Hosted Zone ID of the endpoint. */
  hostedZoneId?: string;
  /**
   * The IP address types that can invoke the domain name. Use ipv4 to allow only IPv4 addresses to
   * invoke your domain name, or use dualstack to allow both IPv4 and IPv6 addresses to invoke your
   * domain name.
   */
  ipAddressType?: IpAddressTypeAmazonApiGatewayDomainNamesApi;
  /**
   * The Transport Layer Security (TLS) version of the security policy for this domain name. The
   * valid values are TLS_1_0 and TLS_1_2.
   */
  securityPolicy?: SecurityPolicy;
  /**
   * The ARN of the public certificate issued by ACM to validate ownership of your custom domain.
   * Only required when configuring mutual TLS and using an ACM imported or private CA certificate
   * ARN as the regionalCertificateArn
   */
  ownershipVerificationCertificateArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainNameConfigurationSchema: Schema<DomainNameConfiguration> =
  s.object<DomainNameConfiguration>(
    {
      apiGatewayDomainName: s.optional(s.string()),
      certificateArn: s.optional(s.string()),
      certificateName: s.optional(s.string()),
      certificateUploadDate: s.optional(s.dateTime()),
      domainNameStatus: s.optional(s.lazy(() => domainNameStatusSchema)),
      domainNameStatusMessage: s.optional(s.string()),
      endpointType: s.optional(s.lazy(() => endpointTypeSchema)),
      hostedZoneId: s.optional(s.string()),
      ipAddressType: s.optional(s.lazy(() => ipAddressTypeAmazonApiGatewayDomainNamesApiSchema)),
      securityPolicy: s.optional(s.lazy(() => securityPolicySchema)),
      ownershipVerificationCertificateArn: s.optional(s.string()),
      _keysMap: {
        apiGatewayDomainName: "ApiGatewayDomainName",
        certificateArn: "CertificateArn",
        certificateName: "CertificateName",
        certificateUploadDate: "CertificateUploadDate",
        domainNameStatus: "DomainNameStatus",
        domainNameStatusMessage: "DomainNameStatusMessage",
        endpointType: "EndpointType",
        hostedZoneId: "HostedZoneId",
        ipAddressType: "IpAddressType",
        securityPolicy: "SecurityPolicy",
        ownershipVerificationCertificateArn: "OwnershipVerificationCertificateArn",
      },
    },
    { additionalProperties: s.json() },
  );
