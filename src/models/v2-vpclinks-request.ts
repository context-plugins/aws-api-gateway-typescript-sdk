import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2VpclinksRequest = {
  /** The name of the VPC link. */
  name: string;
  /** A list of security group IDs for the VPC link. */
  securityGroupIds?: string[];
  /** A list of subnet IDs to include in the VPC link. */
  subnetIds: string[];
  /** A list of tags. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2VpclinksRequestSchema: Schema<V2VpclinksRequest> = s.object<V2VpclinksRequest>(
  {
    name: s.string(),
    securityGroupIds: s.optional(s.array(s.string())),
    subnetIds: s.array(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      securityGroupIds: "SecurityGroupIds",
      subnetIds: "SubnetIds",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
