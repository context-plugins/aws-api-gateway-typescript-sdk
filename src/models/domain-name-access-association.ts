import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accessAssociationSourceTypeSchema,
  type AccessAssociationSourceType,
} from "./access-association-source-type.js";

export type DomainNameAccessAssociation = {
  /** The ARN of the domain name access association resource. */
  domainNameAccessAssociationArn?: string;
  /** The ARN of the domain name. */
  domainNameArn?: string;
  /** The type of the domain name access association source. */
  accessAssociationSourceType?: AccessAssociationSourceType;
  /**
   * The ARN of the domain name access association source. For a VPCE, the ARN must be a VPC
   * endpoint.
   */
  accessAssociationSource?: string;
  /** The collection of tags. Each tag element is associated with a given resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainNameAccessAssociationSchema: Schema<DomainNameAccessAssociation> =
  s.object<DomainNameAccessAssociation>(
    {
      domainNameAccessAssociationArn: s.optional(s.string()),
      domainNameArn: s.optional(s.string()),
      accessAssociationSourceType: s.optional(s.lazy(() => accessAssociationSourceTypeSchema)),
      accessAssociationSource: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
