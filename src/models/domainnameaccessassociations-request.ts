import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainnameaccessassociationsRequest = {
  /** The ARN of the domain name. */
  domainNameArn: string;
  /** The type of the domain name access association source. @default "VPCE" */
  accessAssociationSourceType?: "VPCE";
  /**
   * The identifier of the domain name access association source. For a VPCE, the value is the VPC
   * endpoint ID.
   */
  accessAssociationSource: string;
  /**
   * The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up
   * to 128 characters and must not start with aws:. The tag value can be up to 256 characters.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainnameaccessassociationsRequestSchema: Schema<DomainnameaccessassociationsRequest> =
  s.object<DomainnameaccessassociationsRequest>(
    {
      domainNameArn: s.string(),
      accessAssociationSourceType: s.defaulted(s.literal("VPCE"), "VPCE"),
      accessAssociationSource: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
