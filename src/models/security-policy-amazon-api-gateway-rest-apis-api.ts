import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Transport Layer Security (TLS) version + cipher suite for this RestApi. */
export const SecurityPolicyAmazonApiGatewayRestApisApi = {
  Tls10: "TLS_1_0",
  Tls12: "TLS_1_2",
  SecurityPolicyTls1313202509: "SecurityPolicy_TLS13_1_3_2025_09",
  SecurityPolicyTls1313Fips202509: "SecurityPolicy_TLS13_1_3_FIPS_2025_09",
  SecurityPolicyTls1312PfsPq202509: "SecurityPolicy_TLS13_1_2_PFS_PQ_2025_09",
  SecurityPolicyTls1312FipsPq202509: "SecurityPolicy_TLS13_1_2_FIPS_PQ_2025_09",
  SecurityPolicyTls1312FipsPfsPq202509: "SecurityPolicy_TLS13_1_2_FIPS_PFS_PQ_2025_09",
  SecurityPolicyTls1312Ext2Pq202509: "SecurityPolicy_TLS13_1_2_Ext2_PQ_2025_09",
  SecurityPolicyTls1312Ext2FipsPq202509: "SecurityPolicy_TLS13_1_2_Ext2_FIPS_PQ_2025_09",
  SecurityPolicyTls1312Pq202509: "SecurityPolicy_TLS13_1_2_PQ_2025_09",
  SecurityPolicyTls1312202106: "SecurityPolicy_TLS13_1_2_2021_06",
  SecurityPolicyTls132025Edge: "SecurityPolicy_TLS13_2025_EDGE",
  SecurityPolicyTls12Pfs2025Edge: "SecurityPolicy_TLS12_PFS_2025_EDGE",
  SecurityPolicyTls122018Edge: "SecurityPolicy_TLS12_2018_EDGE",
} as const;
export type SecurityPolicyAmazonApiGatewayRestApisApi =
  | (typeof SecurityPolicyAmazonApiGatewayRestApisApi)[keyof typeof SecurityPolicyAmazonApiGatewayRestApisApi]
  | (string & {});

export const securityPolicyAmazonApiGatewayRestApisApiSchema: EnumSchema<SecurityPolicyAmazonApiGatewayRestApisApi> =
  s.enumOf<SecurityPolicyAmazonApiGatewayRestApisApi>(SecurityPolicyAmazonApiGatewayRestApisApi);
