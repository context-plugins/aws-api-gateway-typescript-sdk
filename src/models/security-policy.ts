import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Transport Layer Security (TLS) version of the security policy for this domain name. The valid
 * values are TLS_1_0 and TLS_1_2.
 */
export const SecurityPolicy = {
  Tls10: "TLS_1_0",
  Tls12: "TLS_1_2",
} as const;
export type SecurityPolicy = (typeof SecurityPolicy)[keyof typeof SecurityPolicy] | (string & {});

export const securityPolicySchema: EnumSchema<SecurityPolicy> = s.enumOf<SecurityPolicy>(SecurityPolicy);
