import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpclinksRequest = {
  /** The name used to label and identify the VPC link. */
  name: string;
  /** The description of the VPC link. */
  description?: string;
  /**
   * The ARN of the network load balancer of the VPC targeted by the VPC link. The network load
   * balancer must be owned by the same Amazon Web Services account of the API owner.
   */
  targetArns: string[];
  /**
   * The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up
   * to 128 characters and must not start with aws:. The tag value can be up to 256 characters.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpclinksRequestSchema: Schema<VpclinksRequest> = s.object<VpclinksRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    targetArns: s.array(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
