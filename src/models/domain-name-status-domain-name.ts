import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the DomainName migration. The valid values are AVAILABLE and UPDATING. If the
 * status is UPDATING, the domain cannot be modified further until the existing operation is
 * complete. If it is AVAILABLE, the domain can be updated.
 */
export const DomainNameStatusDomainName = {
  Available: "AVAILABLE",
  Updating: "UPDATING",
  Pending: "PENDING",
  PendingCertificateReimport: "PENDING_CERTIFICATE_REIMPORT",
  PendingOwnershipVerification: "PENDING_OWNERSHIP_VERIFICATION",
  Failed: "FAILED",
} as const;
export type DomainNameStatusDomainName =
  | (typeof DomainNameStatusDomainName)[keyof typeof DomainNameStatusDomainName]
  | (string & {});

export const domainNameStatusDomainNameSchema: EnumSchema<DomainNameStatusDomainName> =
  s.enumOf<DomainNameStatusDomainName>(DomainNameStatusDomainName);
