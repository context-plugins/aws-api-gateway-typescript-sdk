import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the domain name migration. The valid values are AVAILABLE, UPDATING,
 * PENDING_CERTIFICATE_REIMPORT, and PENDING_OWNERSHIP_VERIFICATION. If the status is UPDATING, the
 * domain cannot be modified further until the existing operation is complete. If it is AVAILABLE,
 * the domain can be updated.
 */
export const DomainNameStatus = {
  Available: "AVAILABLE",
  Updating: "UPDATING",
  PendingCertificateReimport: "PENDING_CERTIFICATE_REIMPORT",
  PendingOwnershipVerification: "PENDING_OWNERSHIP_VERIFICATION",
} as const;
export type DomainNameStatus = (typeof DomainNameStatus)[keyof typeof DomainNameStatus] | (string & {});

export const domainNameStatusSchema: EnumSchema<DomainNameStatus> =
  s.enumOf<DomainNameStatus>(DomainNameStatus);
